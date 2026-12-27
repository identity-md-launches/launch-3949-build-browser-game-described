// Tide Clock: a canal runs through a clock tower, one lock after another. Turn
// valves to move water between the chambers of a lock, bring both sides of each
// gate level, and float the boat out on the far side. Nothing is timed and
// nothing can be lost: any move can be taken back.
//
// This file is the run. The rules are in rules.ts and the locks in levels.ts;
// board.ts, boat.ts and tower.ts build what is seen, view.ts frames it,
// overlay.ts writes on it, audio.ts is the sound.
import * as THREE from 'three';
import { EffectComposer } from 'three/addons/postprocessing/EffectComposer.js';
import { OutputPass } from 'three/addons/postprocessing/OutputPass.js';
import { RenderPass } from 'three/addons/postprocessing/RenderPass.js';
import { UnrealBloomPass } from 'three/addons/postprocessing/UnrealBloomPass.js';
import type { Game, GameDefinition, InputState, Kit } from '../platform/kit/types';
import { createSound } from './audio';
import { Board } from './board';
import { buildBoat } from './boat';
import { Cursor } from './cursor';
import { LEVELS } from './levels';
import { createMaterials, reflections } from './materials';
import { ACCENT, INK, Overlay, sailRefusal, SURFACE } from './overlay';
import { DRAUGHT, heightAt, isSolved, LockPlay, sail, turnValve, type Attempt, type Block } from './rules';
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
  const boat = buildBoat(materials);
  scene.add(boat.group);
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
  let boatX = board.centre(-1); // in the board's own space while a lock is played
  let boatSpeed = 0;
  let elapsed = 0; // seconds into 'leaving' or 'done'
  let swapped = false;
  let slide = 0;
  let wasOpen = false;
  let device: InputState['device'] = 'keyboard';

  let solved = 0;
  let score = 0;
  let movesBefore = 0;
  let undos = 0;
  let restarts = 0;

  const level = () => LEVELS[index];

  const openLock = (next: number): void => {
    index = next;
    play = new LockPlay(level());
    board.dispose();
    board = new Board(level(), materials);
    board.snap(play.state);
    scene.add(board.group);
    cursor.reset(level().valves.length);
    boatX = board.centre(-1);
    boatSpeed = 0;
    wasOpen = false;
  };

  /** Tell the player which lock this is and what is new in it. */
  const announce = (): void => {
    kit.hud.objective(`Lock ${index + 1} of ${LEVELS.length}: ${level().name}`);
    kit.hud.say(level().lesson, 9);
  };

  const refusal = (block: Block): string => {
    const from = cursor.way > 0 ? 'left' : 'right';
    const to = cursor.way > 0 ? 'right' : 'left';
    if (block === 'aground') return `The boat needs ${DRAUGHT} mark of water under it. Take water from somewhere else.`;
    if (block === 'full') return `The chamber on the ${to} is full. Send water the other way first.`;
    return `The chamber on the ${from} has no more to give. Fill it first.`;
  };

  const solve = (): void => {
    solved += 1;
    score += Math.max(LEAST, PERFECT - PER_EXTRA_MOVE * Math.max(0, play.moves - level().par));
    movesBefore += play.moves;
    tower.strike(solved);
    sound.chime(solved);
    elapsed = 0;
    swapped = false;
    stage = solved === LEVELS.length ? 'done' : 'leaving';
    kit.hud.say(play.moves <= level().par
      ? `Through in ${play.moves} moves. No one could do it in fewer.`
      : `Through in ${play.moves} moves. It can be done in ${level().par}.`, 4);
  };

  const pickWith = (used: InputState['device']): string => (used === 'touch' ? 'Drag right' : used === 'gamepad' ? 'Push the stick right' : 'Press D');

  const act = (dt: number, input: InputState): void => {
    if (cursor.update(dt, input)) sound.pick();
    if (input.pressed('dash')) {
      if (play.undo()) { undos += 1; board.ripple(); sound.undo(); } else sound.blocked();
      return;
    }
    if (input.pressed('use')) {
      if (play.restart()) {
        restarts += 1;
        board.ripple();
        sound.restart();
        kit.hud.say('The lock is back as it began. Undo brings your moves back.', 4);
      } else sound.blocked();
      return;
    }
    if (input.pressed('primary')) {
      const { valve, way } = cursor;
      const attempt = turnValve(level(), play.state, valve, way);
      if (attempt.next) {
        play.apply(attempt.next);
        board.pour(valve, way);
        sound.pour(attempt.next.water[way > 0 ? valve + 1 : valve], level().valves[valve]);
      } else if (attempt.block) {
        board.knock(valve);
        sound.blocked();
        kit.hud.say(refusal(attempt.block), 4);
      }
      return;
    }
    if (input.pressed('jump')) {
      const attempt = sail(level(), play.state);
      if (attempt.next) {
        play.apply(attempt.next);
        sound.sail();
        if (isSolved(level(), attempt.next)) solve();
        else if (index === 0 && attempt.next.boat === 0) kit.hud.say(`Now level the next gate. ${pickWith(input.device)} to pick the other arrow.`, 7);
      } else {
        sound.blocked();
        kit.hud.say(sailRefusal(level(), play.state), 4);
      }
    }
  };

  const gateOpen = (): boolean => sail(level(), play.state).next !== null;

  /** The boat glides to where the rules say it is. */
  const steer = (dt: number): void => {
    const gap = board.centre(play.state.boat) - boatX;
    const wanted = Math.sign(gap) * Math.min(3.4, Math.abs(gap) * 3.2);
    boatSpeed += (wanted - boatSpeed) * (1 - Math.exp(-dt * 7));
    const step = boatSpeed * dt;
    boatX = Math.abs(step) >= Math.abs(gap) ? board.centre(play.state.boat) : boatX + step;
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
    if (!swapped) {
      slide = -reach * t * 2;
      boatX = board.centre(play.state.boat) * (1 - t * 2) - slide;
    } else {
      slide = kit.reducedMotion ? 0 : reach * (1 - t) * 2;
      boatX = board.centre(-1) * Math.max(0, t * 2 - 1) - slide;
      if (kit.reducedMotion) boatX = board.centre(-1);
    }
    boatSpeed = 2.4 * Math.sin(Math.PI * t);
    if (elapsed >= LINGER + TRAVEL) {
      slide = 0;
      boatX = board.centre(-1);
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

    const preview: Attempt | null = live && stage === 'play' ? turnValve(level(), play.state, cursor.valve, cursor.way) : null;
    board.group.position.x = slide;
    board.update(dt, time, play.state, live && stage === 'play' ? cursor.valve : -1, cursor.way, preview, boatX, still);
    boat.group.position.set(boatX + slide, board.surfaceAt(boatX), 0.12);
    boat.update(dt, time, boatSpeed, still);
    tower.update(dt, time, still);
    if (!still) materials.ripples.offset.set(time * 0.018, time * 0.011);

    if (!live) { overlay.clear(); return; }
    const open = stage === 'play' && gateOpen();
    if (open && !wasOpen) sound.gate();
    wasOpen = open;
    overlay.draw(layout, view, board, { level: level(), state: play.state, canUndo: play.canUndo, canRestart: play.moves > 0, open, device, live: stage === 'play' });
  };

  // ---- drawing with glow ---------------------------------------------------
  const size = new THREE.Vector2();
  const composedAt = new THREE.Vector2();
  let composer: EffectComposer | null = null;

  board.snap(play.state);
  cursor.reset(level().valves.length);

  return {
    scene,
    camera: view.camera,

    start() {
      solved = 0;
      score = 0;
      movesBefore = 0;
      undos = 0;
      restarts = 0;
      stage = 'play';
      slide = 0;
      tower.setHour(0);
      openLock(0);
      view.jump();
      announce();
      kit.hud.counter('moves', 'Moves', '0');
    },

    update(dt, input) {
      time += dt;
      device = input.device;
      sound.update(dt);
      if (stage === 'play') {
        act(dt, input);
        steer(dt);
        kit.hud.counter('moves', 'Moves', String(play.moves));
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
          boatAt: play.state.boat + 1,
          waterHere: heightAt(level(), play.state, play.state.boat),
          waterAhead: heightAt(level(), play.state, play.state.boat + 1),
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
  actions: { primary: 'Turn valve', jump: 'Sail', dash: 'Undo', use: 'Restart' },
  setup,
};
