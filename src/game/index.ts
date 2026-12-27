// Tide Clock: a canal runs through a clock tower, one lock after another. Turn
// valves to move water between the chambers of a lock, bring both sides of each
// gate level, and float the boat out on the far side. Nothing is timed and
// nothing can be lost: any move can be taken back.
//
// This file is the run. The rules are in rules.ts and the locks in levels.ts;
// board.ts, boat.ts and tower.ts build what is seen, effects.ts answers each
// move, view.ts frames it, overlay.ts writes on it, audio.ts is the sound, and
// skipper.ts is the advice a player can ask for.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { Board, UNIT } from './board';
import { buildBoat, type Boat } from './boat';
import { Cursor } from './cursor';
import { Effects } from './effects';
import { LEVELS } from './levels';
import { createMaterials, reflections } from './materials';
import { ACCENT, INK, Overlay, sailRefusal, SURFACE } from './overlay';
import { DRAUGHT, heightAt, isSolved, leaking, LockPlay, sail, turnValve, type Attempt, type Block } from './rules';
import { Skipper } from './skipper';
import { buildTower, CLOCK_REACH } from './tower';
import { View } from './view';

/** play: the player has the lock. leaving: it is solved and the view travels on. done: the last one is solved. */
type Stage = 'play' | 'leaving' | 'done';

const LINGER = 1.3; // seconds the solved lock stays in view before the canal moves on
const TRAVEL = 2.6;
const FAREWELL = 2.8;
const PERFECT = 1000;
const PER_EXTRA_MOVE = 40;
const LEAST = 400;

/** A boat on the canal, and where it is. The fleet's first is the one the player has sailed from the start. */
interface Ship { readonly boat: Boat; x: number; speed: number }

const ease = (t: number): number => { const c = Math.min(1, Math.max(0, t)); return c * c * c * (c * (c * 6 - 15) + 10); };

function setup(kit: Kit): Game {
  const scene = new THREE.Scene();
  scene.background = new THREE.Color(0x1a120c);
  const fog = new THREE.Fog(0x24180f, 20, 50);
  scene.fog = fog;
  scene.environment = reflections(kit);
  scene.environmentIntensity = 0.55;
  kit.renderer.toneMappingExposure = 1.08;

  const materials = createMaterials(kit);
  const tower = buildTower(kit, scene, materials);
  const fleet: Ship[] = [
    { hull: 0xfff0d2, keel: 0x1f5a55, trim: 0x9c3324 },
    { hull: 0x3f8f96, keel: 0x5a2a1c, trim: 0xf0c56a },
  ].map((livery) => ({ boat: buildBoat(materials, livery), x: 0, speed: 0 }));
  for (const ship of fleet) scene.add(ship.boat.group);
  const effects = new Effects(kit, scene, materials);
  const skipper = new Skipper();
  const view = new View();
  const overlay = new Overlay(kit.hud.canvas);
  const sound = createSound(kit);
  const cursor = new Cursor();

  let time = 0;
  let stage: Stage = 'play';
  let index = 0;
  let play = new LockPlay(LEVELS[0]);
  let board = new Board(LEVELS[0], materials);
  scene.add(board.group);
  let chosen = 0; // the boat that Sail and Call speak to
  let elapsed = 0; // seconds into 'leaving' or 'done'
  let swapped = false;
  let slide = 0;
  let openGates = 0;
  let dripWait = 0;
  let leakSeen = false;
  let device: InputState['device'] = 'keyboard';

  let solved = 0;
  let score = 0;
  let inFewest = 0; // locks opened in the fewest moves
  let movesBefore = 0;
  let undos = 0;
  let restarts = 0;

  const level = () => LEVELS[index];
  /** Boats are counted from the one furthest on; the player's first boat is always the last of them. */
  const shipOf = (boat: number): Ship => fleet[play.state.boats.length - 1 - boat];
  const isOut = (boat: number): boolean => play.state.boats[boat] >= level().chambers.length;
  /** The boats in the lock, with where each one is. */
  const eachBoat = (visit: (ship: Ship, boat: number) => void): void => play.state.boats.forEach((_place, boat) => visit(shipOf(boat), boat));
  const xs = (): number[] => play.state.boats.map((_place, boat) => shipOf(boat).x);

  const openLock = (next: number): void => {
    index = next;
    play = new LockPlay(level());
    board.dispose();
    board = new Board(level(), materials);
    board.snap(play.state);
    scene.add(board.group);
    cursor.reset(level().pipes);
    fleet.forEach((ship, i) => ship.boat.show(i < play.state.boats.length));
    eachBoat((ship, boat) => {
      ship.x = board.berth(play.state, boat);
      ship.speed = 0;
    });
    chosen = 0;
    openGates = 0;
    dripWait = 0;
  };

  /** The level, the goal and how it stands, on the kit's own display. */
  const readOut = (): void => {
    const { boats } = play.state;
    kit.hud.objective(`Lock ${index + 1} of ${LEVELS.length}: float ${boats.length > 1 ? 'both boats' : 'the boat'} out on the right`);
    kit.hud.counter('moves', 'Moves', String(play.moves));
    kit.hud.counter('fewest', 'Fewest', String(level().par));
    kit.hud.counter('score', 'Score', String(score));
    // On a phone on its side the lock needs the height more than the bar does.
    const passed = boats.reduce((sum, place) => sum + place + 1, 0) / (boats.length * (level().chambers.length + 1));
    kit.hud.meter('gates', 'Gates passed', kit.hud.layout().shape === 'short' ? null : passed);
  };

  /** Tell the player which lock this is and what is new in it. */
  const announce = (): void => {
    readOut();
    kit.hud.say(`${level().name}. ${level().lesson}`, 11);
  };

  const refusal = (block: Block): string => {
    const from = cursor.way > 0 ? 'left' : 'right';
    const to = cursor.way > 0 ? 'right' : 'left';
    if (block === 'aground') return `A boat needs ${DRAUGHT} mark of water under it. Take water from somewhere else.`;
    if (block === 'full') return `The chamber on the ${to} is full. Send water the other way first.`;
    return `The chamber on the ${from} has no more to give. Fill it first.`;
  };

  const solve = (): void => {
    solved += 1;
    if (play.moves <= level().par) inFewest += 1;
    score += Math.max(LEAST, PERFECT - PER_EXTRA_MOVE * Math.max(0, play.moves - level().par));
    movesBefore += play.moves;
    readOut();
    tower.strike(solved);
    sound.chime(solved);
    const out = board.centre(level().chambers.length);
    effects.splash(out, level().exit * UNIT, 40, 0.9, 3.4);
    effects.flash(out, level().exit * UNIT + 1.2, 0xffd58a, 26);
    elapsed = 0;
    swapped = false;
    stage = solved === LEVELS.length ? 'done' : 'leaving';
    kit.hud.say(play.moves <= level().par
      ? `Through in ${play.moves} moves. No one could do it in fewer.`
      : `Through in ${play.moves} moves. It can be done in ${level().par}.`, 4);
  };

  const pickWith = (used: InputState['device']): string => (used === 'touch' ? 'Drag right' : used === 'gamepad' ? 'Push the stick right' : 'Press D');

  /** A move went through: count it, and show the leak if it ran. */
  const commit = (attempt: Attempt): void => {
    if (!attempt.next) return;
    play.apply(attempt.next);
    const { leak } = level();
    if (!attempt.dripped || !leak || !board.spout) return;
    const { x, y, into } = board.spout;
    board.dripped(into);
    sound.drip();
    for (let i = 0; i < 5; i += 1) effects.drip(x + (i % 2) * 0.04, y - i * 0.07, attempt.next.water[into] * UNIT);
    effects.flash(x, y, 0x7fe9f5, 12);
    if (!leakSeen) {
      leakSeen = true;
      kit.hud.say(`The leak has run: one mark to the ${leak.to > 0 ? 'right' : 'left'}. The drops under the chamber count the moves to the next.`, 8);
    }
  };

  /** Keep the choice on a boat that is still in the lock. */
  const choose = (): void => {
    if (isOut(chosen)) chosen = Math.max(0, play.state.boats.findIndex((_place, boat) => !isOut(boat)));
  };

  const turn = (): void => {
    const { valve, way } = cursor;
    const attempt = turnValve(level(), play.state, valve, way);
    const into = way > 0 ? valve + 1 : valve;
    const from = way > 0 ? valve : valve + 1;
    if (attempt.next) {
      const { bore } = level().pipes[valve];
      board.pour(valve, way);
      sound.pour(play.state.water[into] + bore, bore);
      effects.splash(board.centre(into), (play.state.water[into] + bore) * UNIT, 9 * bore, 0.7, 1.7);
      effects.flash(board.wallX(valve + 1), -0.6, 0xffb65c, 9);
      commit(attempt);
    } else if (attempt.block) {
      board.knock(valve, attempt.block === 'full' ? into : from);
      if (attempt.block === 'aground') eachBoat((ship, boat) => { if (play.state.boats[boat] === from) ship.boat.hop(); });
      sound.blocked();
      effects.flash(board.wallX(valve + 1), -0.6, 0xff3a1c, 9);
      kit.hud.say(refusal(attempt.block), 4);
    }
  };

  const setSail = (): void => {
    let attempt = sail(level(), play.state, chosen);
    if (!attempt.next) {
      // If only the other boat has its gate open, it is the one the player means.
      const other = play.state.boats.findIndex((_place, boat) => sail(level(), play.state, boat).next !== null);
      if (other >= 0) {
        chosen = other;
        attempt = sail(level(), play.state, other);
      }
    }
    const from = play.state.boats[chosen];
    if (attempt.next) {
      const wall = board.wallX(from + 1);
      const height = heightAt(level(), play.state, from) * UNIT;
      sound.sail();
      effects.splash(wall - 0.7, height, 16, 0.5, 1.9);
      effects.flash(wall, height + 0.9, 0x8ff0c4, 14);
      commit(attempt);
      if (isSolved(level(), play.state)) solve();
      else if (index === 0 && play.state.boats[0] === 0) kit.hud.say(`Now level the next gate. ${pickWith(device)} to pick the other arrow.`, 7);
      else if (isOut(chosen)) kit.hud.say('One boat is out. Now the other: neither may be left behind.', 5);
      choose();
    } else {
      board.bar(from + 1);
      shipOf(chosen).boat.nudge();
      sound.blocked();
      effects.flash(board.wallX(from + 1), 2.4, 0xff3a1c, 10);
      kit.hud.say(sailRefusal(level(), play.state, chosen, attempt.block), 4);
    }
  };

  /** Ring for a boat: it answers, and its skipper looks ahead. With two boats, this is also how to change between them. */
  const callBoat = (): void => {
    const other = play.state.boats.findIndex((_place, boat) => boat !== chosen && !isOut(boat));
    if (other >= 0) chosen = other;
    const ship = shipOf(chosen);
    ship.boat.hop();
    sound.bell(play.state.boats.length - 1 - chosen);
    effects.flash(ship.x, board.surfaceAt(ship.x) + 1, 0xffc473, 12);
    skipper.ask(play);
  };

  const listen = (): void => {
    const advice = skipper.think();
    if (!advice) return;
    const count = (n: number): string => `${n} ${n === 1 ? 'move' : 'moves'}`;
    kit.hud.say(advice.back === 0
      ? `The skipper sees a way out from here in ${count(advice.moves)}.`
      : `The skipper sees no way out from here. Undo ${count(advice.back)} and there is one.`, 6);
  };

  const act = (dt: number, input: InputState): void => {
    if (cursor.update(dt, input)) sound.pick();
    if (input.pressed('dash')) {
      if (play.undo()) { undos += 1; choose(); board.ripple(); sound.undo(); } else {
        sound.blocked();
        kit.hud.say('This is how the lock began. There is nothing to undo.', 3);
      }
    } else if (input.pressed('use')) {
      if (play.restart()) {
        restarts += 1;
        chosen = 0;
        board.ripple();
        sound.restart();
        kit.hud.say('The lock is back as it began. Undo brings your moves back.', 4);
      } else {
        sound.blocked();
        kit.hud.say('The lock already stands as it began.', 3);
      }
    } else if (input.pressed('primary')) turn();
    else if (input.pressed('jump')) setSail();
    else if (input.pressed('secondary')) callBoat();
  };

  /** Every boat glides to where the rules say it is. */
  const steer = (dt: number): void => eachBoat((ship, boat) => {
    const goal = board.berth(play.state, boat);
    const gap = goal - ship.x;
    const wanted = Math.sign(gap) * Math.min(3.4, Math.abs(gap) * 3.2);
    ship.speed += (wanted - ship.speed) * (1 - Math.exp(-dt * 7));
    const step = ship.speed * dt;
    ship.x = Math.abs(step) >= Math.abs(gap) ? goal : ship.x + step;
  });

  /** While the leak can run, a drop falls from its spout now and then, more often as its count comes up. */
  const trickle = (dt: number): void => {
    if (!board.spout || !leaking(level(), play.state.water)) return;
    dripWait -= dt;
    if (dripWait > 0) return;
    dripWait = 1.5 - play.state.drip * 0.5;
    effects.drip(board.spout.x, board.spout.y, board.surfaceAt(board.centre(board.spout.into)));
  };

  /** The canal carries the view on to the next lock. The boat stays in sight; the lock slides out and the next slides in. */
  const travel = (dt: number): void => {
    elapsed += dt;
    if (elapsed < LINGER) { slide = 0; steer(dt); return; }
    const t = ease((elapsed - LINGER) / TRAVEL);
    if (kit.reducedMotion || t >= 0.5) {
      if (!swapped) {
        swapped = true;
        openLock(index + 1);
        if (kit.reducedMotion) elapsed = LINGER + TRAVEL;
      }
    }
    const reach = view.across / 2 + board.width / 2 + 1.5;
    slide = kit.reducedMotion ? 0 : swapped ? reach * (1 - t) * 2 : -reach * t * 2;
    const near = Math.abs(t * 2 - 1);
    eachBoat((ship, boat) => {
      const berth = board.berth(play.state, boat);
      const waiting = swapped && play.state.boats[boat] >= 0; // a boat met in the next lock comes in with it
      ship.speed = waiting ? 0 : 2.4 * Math.sin(Math.PI * t);
      if (kit.reducedMotion || waiting) { ship.x = berth; return; }
      // Boats under way keep to the middle of the view, one behind the other, while the canal goes by.
      const middle = ((play.state.boats.length - 1) / 2 - boat) * 1.9;
      ship.x = berth * near + middle * (1 - near) - slide;
    });
    if (elapsed >= LINGER + TRAVEL) {
      slide = 0;
      stage = 'play';
      announce();
    }
  };

  /** Everything seen, moved on by one step. */
  const show = (dt: number, live: boolean): void => {
    const still = kit.reducedMotion;
    const layout = kit.hud.layout();
    view.update(dt, layout, board.width, fog);
    // Upright, there is room above the lock for the whole clock. Otherwise it rises behind the glass.
    const ceiling = view.heightOf(live ? layout.free.top : layout.inset.top, -4.6);
    const roomy = ceiling - 4.8 > 5.4;
    if (roomy) tower.hang(Math.min(4.9 + (ceiling - 4.8) / 2, 9.4), Math.min(1.25, (ceiling - 5.2) / 6));
    else {
      // In a narrow view the lock's name reaches over the clock: hang it lower and smaller, clear of the words.
      const crowded = layout.objective !== null && layout.objective.right > view.project(-CLOCK_REACH, 4.7, -4.6).x;
      const scale = crowded ? 0.8 : 1;
      tower.hang(crowded ? Math.min(4.7, ceiling - CLOCK_REACH * scale) : 4.7, scale);
    }

    const playing = live && stage === 'play';
    const preview: Attempt | null = playing ? turnValve(level(), play.state, cursor.valve, cursor.way) : null;
    board.group.position.x = slide;
    const boats = xs();
    board.update(dt, time, { state: play.state, valve: playing ? cursor.valve : -1, way: cursor.way, preview, boats, still });
    eachBoat((ship, boat) => {
      ship.boat.group.position.set(ship.x + slide, board.surfaceAt(ship.x), 0.12);
      ship.boat.update(dt, time, ship.speed, boat === chosen || !playing, still);
    });
    if (playing) trickle(dt);
    effects.update(dt);
    tower.update(dt, time, still);
    if (!still) materials.ripples.offset.set(time * 0.018, time * 0.011);

    if (!live) { overlay.clear(); return; }
    const gates = playing ? play.state.boats.filter((_place, boat) => sail(level(), play.state, boat).next !== null).length : 0;
    if (gates > openGates) {
      sound.gate();
      eachBoat((_ship, boat) => {
        if (sail(level(), play.state, boat).next) effects.flash(board.wallX(play.state.boats[boat] + 1), 4.2, 0x6dffb4, 14);
      });
    }
    openGates = gates;
    overlay.draw(layout, view, board, {
      level: level(), state: play.state, chosen, boatX: boats[chosen], canUndo: play.canUndo, canRestart: play.moves > 0, open: gates > 0, device, live: playing,
    });
  };

  // ---- drawing with glow ---------------------------------------------------
  const size = new THREE.Vector2();
  const composedAt = new THREE.Vector2();
  let composer: EffectComposer | null = null;

  openLock(0);

  return {
    scene,
    camera: view.camera,

    start() {
      solved = 0;
      score = 0;
      inFewest = 0;
      leakSeen = false;
      movesBefore = 0;
      undos = 0;
      restarts = 0;
      stage = 'play';
      slide = 0;
      tower.setHour(0);
      openLock(0);
      view.jump();
      announce();
    },

    update(dt, input) {
      time += dt;
      device = input.device;
      sound.update(dt);
      if (stage === 'play') {
        act(dt, input);
        listen();
        steer(dt);
        readOut();
      } else if (stage === 'leaving') travel(dt);
      else {
        elapsed += dt;
        steer(dt);
      }
      show(dt, true);
      if (stage === 'done' && elapsed >= FAREWELL) {
        const fewest = LEVELS.reduce((sum, lock) => sum + lock.par, 0);
        kit.end({
          won: true,
          title: 'Out on the open water',
          reason: 'Every lock is behind you, and the boat floats out of the clock tower on the evening tide.',
          results: [
            { label: 'Locks opened', value: `${solved} of ${LEVELS.length}` },
            { label: 'Moves', value: String(movesBefore) },
            { label: 'Fewest possible', value: String(fewest) },
            { label: 'Opened in the fewest', value: `${inFewest} of ${LEVELS.length}` },
            { label: 'Moves undone', value: String(undos) },
          ],
        });
      }
    },

    idle(dt) {
      time += dt;
      sound.update(dt);
      show(dt, false);
    },

    resize() {
      view.jump();
    },

    snapshot() {
      return {
        score,
        progress: solved / LEVELS.length,
        health: 1,
        stats: {
          level: index + 1,
          levels: LEVELS.length,
          levelsSolved: solved,
          moves: play.moves,
          totalMoves: movesBefore + (stage === 'play' ? play.moves : 0),
          undos,
          restarts,
          boats: play.state.boats.length,
          boatsOut: play.state.boats.filter((_place, boat) => isOut(boat)).length,
          boat: chosen + 1,
          boatAt: play.state.boats[chosen] + 1,
          waterHere: heightAt(level(), play.state, play.state.boats[chosen]),
          waterAhead: heightAt(level(), play.state, play.state.boats[chosen] + 1),
          leakCount: play.state.drip,
          valve: cursor.valve + 1,
          way: cursor.way,
        },
      };
    },

    render(renderer) {
      if (kit.quality === 'low') {
        renderer.render(scene, view.camera);
        return;
      }
      renderer.getDrawingBufferSize(size);
      if (!composer) {
        composer = new EffectComposer(renderer, new THREE.WebGLRenderTarget(size.x, size.y, { type: THREE.HalfFloatType, samples: 4 }));
        composer.addPass(new RenderPass(scene, view.camera));
        composer.addPass(new UnrealBloomPass(new THREE.Vector2(size.x / 2, size.y / 2), 0.32, 0.6, 1));
        composer.addPass(new OutputPass());
      }
      if (!composedAt.equals(size)) {
        composedAt.copy(size);
        composer.setPixelRatio(1);
        composer.setSize(size.x, size.y);
      }
      composer.render();
    },
  };
}

export const gameDefinition: GameDefinition = {
  title: 'Tide Clock',
  tagline: 'A canal runs through the clock tower.',
  briefing: 'Turn valves to move water between the chambers. When both sides of a gate stand level it opens, and the boat can sail on. Nothing is timed, and any move can be undone.',
  theme: { accent: ACCENT, ink: INK, surface: SURFACE },
  actions: { primary: 'Turn valve', secondary: 'Call', jump: 'Sail', dash: 'Undo', use: 'Restart' },
  setup,
};
