// The lock on the bench: glass chambers, gates, pipes and valves. It is built
// from a Level and shows a LockState; it decides nothing.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { Batch, grain } from './batch';
import { MARKS, type Materials } from './materials';
import { heightAt, leaking, sail, type Attempt, type Leak, type Level, type LockState, type Pipe, type Way } from './rules';
import type { WaterRig } from './water';

/** World height of one mark of water. */
export const UNIT = 0.7;
const CHAMBER = 2.1;
const WALL = 0.36;
/** How much of each canal belongs to the picture. The rest runs on out of view. */
const CANAL = 1.75;
/** From one boat to the next where they wait in a row. */
const BERTH = 1.9;
const RUN = 34;
const DEPTH = 1.5;
const TOP = MARKS * UNIT;
const PIPE_Y = -0.95;
const PIPE_Z = 0.5;
/** The bench the lock stands on. */
export const BENCH = -1.75;
/** Lowest and highest things the view must keep in sight. */
export const LOW = BENCH - 0.05;
export const HIGH = TOP + 1.05;

interface Water { body: THREE.Mesh; skin: THREE.Mesh; brim: THREE.Mesh; rig: WaterRig; still: boolean; bed: number; level: number; rock: number; flash: number; alarm: number }
interface Gate { leaf: THREE.Group; arm: THREE.Group; lamp: THREE.MeshStandardMaterial; x: number; open: number; alarm: number }
interface Arrow { group: THREE.Group; material: THREE.MeshStandardMaterial; way: Way; glow: number; press: number }
interface Valve { wheel: THREE.Group; turn: number; aim: number; jolt: number; arrows: Arrow[]; curve: THREE.CatmullRomCurve3 }
interface Drop { mesh: THREE.Mesh; valve: number; way: Way; age: number }

/** What the board shows this frame. */
export interface Showing {
  readonly state: LockState;
  /** The chosen arrow, or -1 for none. */
  readonly valve: number;
  readonly way: Way;
  /** What the chosen turn would do. */
  readonly preview: Attempt | null;
  /** Where each boat floats this moment, in the board's own space. */
  readonly boats: readonly number[];
  readonly still: boolean;
}

/** Where the leak's spout lets go of its drops. */
export interface Spout { readonly x: number; readonly y: number; readonly into: number }

const smooth = (t: number): number => { const c = Math.min(1, Math.max(0, t)); return c * c * (3 - 2 * c); };

export class Board {
  readonly group = new THREE.Group();
  readonly width: number;
  private readonly left: number;
  /** How much of the canal on the left is in the picture: enough for every boat that begins there. */
  private readonly mooring: number;
  readonly spout: Spout | null;
  private readonly count: number;
  private readonly waters: Water[] = [];
  private readonly gates: Gate[] = [];
  private readonly valves: Valve[] = [];
  private readonly drops: Drop[] = [];
  private readonly ghosts: THREE.Group[] = [];
  private nozzle: THREE.MeshStandardMaterial | null = null;
  private readonly made: Array<THREE.BufferGeometry | THREE.Material> = [];
  private readonly box: THREE.BoxGeometry;
  private readonly fixed = new Batch();
  /** How fast the water is moving anywhere in the lock, 0 to 1. */
  flow = 0;

  constructor(private readonly level: Level, private readonly materials: Materials) {
    this.count = level.chambers.length;
    const waiting = (level.boats ?? [-1]).filter((place) => place < 0).length;
    this.mooring = CANAL + Math.max(0, waiting - 1) * BERTH;
    this.width = this.mooring + CANAL + WALL + this.count * (CHAMBER + WALL);
    this.left = -this.width / 2;
    this.box = this.keep(new THREE.BoxGeometry(1, 1, 1));
    this.canal(-1);
    level.chambers.forEach((_chamber, i) => this.chamber(i));
    this.canal(this.count);
    for (let wall = 0; wall <= this.count; wall += 1) this.gate(wall);
    level.pipes.forEach((pipe, i) => this.valve(i, pipe));
    this.spout = level.leak ? this.leak(level.leak) : null;
    this.buildDrops();
    this.buildGhosts();
    this.made.push(...this.fixed.build(this.group));
  }

  /** Middle of a place: -1 is the entry canal, the chamber count the exit canal. */
  centre(place: number): number {
    if (place < 0) return this.left + this.mooring - CANAL / 2;
    if (place >= this.count) return -this.left - CANAL / 2;
    return this.left + this.mooring + WALL + place * (CHAMBER + WALL) + CHAMBER / 2;
  }

  /** Middle of the wall on the left of a chamber. */
  wallX(wall: number): number {
    return this.left + this.mooring + WALL / 2 + wall * (CHAMBER + WALL);
  }

  /** Where a boat rests. Boats that share a canal wait in a row, the one furthest on in front. */
  berth(state: LockState, boat: number): number {
    const place = state.boats[boat];
    if (place < 0) return this.centre(place) - BERTH * state.boats.filter((other, i) => i < boat && other < 0).length;
    if (place >= this.count) return this.centre(place) + BERTH * state.boats.filter((other, i) => i > boat && other >= this.count).length;
    return this.centre(place);
  }

  /** World height of the water a boat sits on at x, as it stands on screen this moment. */
  surfaceAt(x: number): number {
    for (let wall = 0; wall <= this.count; wall += 1) {
      const at = this.wallX(wall);
      if (x < at - 0.4) return this.waters[wall].level;
      if (x < at + 0.4) {
        const t = smooth((x - at + 0.4) / 0.8);
        return this.waters[wall].level * (1 - t) + this.waters[wall + 1].level * t;
      }
    }
    return this.waters[this.count + 1].level;
  }

  /** Jump every surface to a state, with no motion. */
  snap(state: LockState): void {
    this.waters.forEach((water, i) => {
      water.level = heightAt(this.level, state, i - 1) * UNIT;
      water.rock = 0;
      water.flash = 0;
      water.alarm = 0;
    });
  }

  /** A turn went through: spin the wheel, send water down the pipe, rock both surfaces. */
  pour(valve: number, way: Way): void {
    const v = this.valves[valve];
    v.aim += way * Math.PI * -0.75;
    for (const arrow of v.arrows) if (arrow.way === way) arrow.press = 1;
    for (const water of [this.waters[valve + 1], this.waters[valve + 2]]) water.rock = 1;
    this.waters[way > 0 ? valve + 2 : valve + 1].flash = 1;
    this.waters[way > 0 ? valve + 1 : valve + 2].flash = 0.35;
    this.drops.forEach((drop, i) => {
      drop.valve = valve;
      drop.way = way;
      drop.age = -i * 0.045;
    });
  }

  /** A turn the lock does not allow: the wheel knocks and comes back, and the chamber that stopped it lights red. */
  knock(valve: number, chamber: number): void {
    this.valves[valve].jolt = 1;
    this.waters[chamber + 1].alarm = 1;
  }

  /** Nothing to take back: the wheel knocks and comes back. */
  jolt(valve: number): void {
    this.valves[valve].jolt = 1;
  }

  /** A gate that stays shut: its lamp flares, and the water on both sides lights red. */
  bar(wall: number): void {
    this.gates[wall].alarm = 1;
    this.waters[wall].alarm = 1;
    this.waters[wall + 1].alarm = 1;
  }

  /** The leak let a mark through into a chamber. */
  dripped(chamber: number): void {
    const water = this.waters[chamber + 1];
    water.flash = 1;
    water.rock = Math.max(water.rock, 0.7);
  }

  /** Something moved through the water at x. */
  stir(x: number, amount: number): void {
    for (let i = 0; i < this.waters.length; i += 1) {
      if (i <= this.count && x > this.wallX(i)) continue;
      this.waters[i].rock = Math.max(this.waters[i].rock, amount);
      return;
    }
  }

  /** Water moved by an undo or a restart. */
  ripple(): void {
    for (const water of this.waters) {
      water.rock = Math.max(water.rock, 0.5);
      water.flash = Math.max(water.flash, 0.5);
    }
  }

  update(dt: number, time: number, showing: Showing): void {
    const { state, valve, way, preview, boats, still } = showing;
    let moving = 0;
    this.materials.water.tick(still ? 0 : time);
    this.waters.forEach((water, i) => {
      const goal = heightAt(this.level, state, i - 1) * UNIT;
      moving = Math.max(moving, Math.abs(goal - water.level));
      water.level += (goal - water.level) * (1 - Math.exp(-dt * 6));
      water.rock *= Math.exp(-dt * 1.7);
      water.rig.rock.value = still ? 0 : water.rock;
      water.rig.lean.value = still || water.still ? 0 : Math.sin(time * 7 + i) * 0.045 * water.rock;
      // An empty chamber shows its bed, not a film of water in the same place.
      const wet = water.level - water.bed > 0.03;
      water.body.visible = wet;
      water.skin.visible = wet;
      water.brim.visible = wet;
      water.body.scale.y = Math.max(0.001, water.level - water.bed);
      water.skin.position.y = water.level;
      water.brim.position.y = water.level - 0.012;
      water.flash *= Math.exp(-dt * 3.4);
      water.alarm *= Math.exp(-dt * 2.6);
      const red = Math.min(1, water.alarm * 1.4);
      const { brim } = water.rig;
      brim.emissive.setRGB(0.25 + red * 0.75, 0.87 - red * 0.75, 0.79 - red * 0.72);
      brim.emissiveIntensity = 0.75 + (still ? 0.5 : 2.2) * Math.max(water.flash, water.alarm);
      water.brim.scale.y = 1 + (still ? 0 : 1.6) * Math.max(water.flash, water.alarm);
    });
    this.flow = Math.min(1, moving / UNIT);

    this.gates.forEach((gate, wall) => {
      const ahead = state.boats.some((place, i) => place + 1 === wall && sail(this.level, state, i).next !== null);
      const passing = boats.some((x) => Math.abs(x - gate.x) < 1.05);
      const goal = ahead || passing ? 1 : 0;
      gate.open += (goal - gate.open) * (1 - Math.exp(-dt * 7));
      gate.leaf.rotation.y = gate.open * Math.PI * 0.49;
      gate.arm.rotation.z = gate.open * 0.95;
      gate.lamp.emissive.setRGB(0.75 - gate.open * 0.7, 0.03 + gate.open * 0.87, 0.015 + gate.open * 0.4);
      gate.alarm *= Math.exp(-dt * 2.6);
      gate.lamp.emissiveIntensity = 0.8 + gate.open * 1.2 + gate.alarm * (still ? 0.8 : 4);
    });

    this.valves.forEach((v, i) => {
      v.turn += (v.aim - v.turn) * (1 - Math.exp(-dt * 7));
      v.jolt = Math.max(0, v.jolt - dt * 3.2);
      v.wheel.rotation.z = v.turn + (still ? 0 : Math.sin(v.jolt * 22) * v.jolt * 0.16);
      v.arrows.forEach((arrow) => {
        const chosen = i === valve && arrow.way === way;
        arrow.press *= Math.exp(-dt * 6);
        arrow.glow += ((chosen ? 1 : 0) - arrow.glow) * (1 - Math.exp(-dt * 16));
        const blocked = chosen && preview !== null && preview.next === null;
        arrow.material.color.set(blocked ? 0xa8321f : 0xe8b566);
        arrow.material.emissive.setRGB(1, blocked ? 0.12 : 0.4, blocked ? 0.06 : 0.05);
        arrow.material.emissiveIntensity = 0.12 + arrow.glow * (blocked ? 0.4 : 0.85 + (still ? 0 : Math.sin(time * 5) * 0.18)) + arrow.press * (still ? 0.4 : 2.4);
        arrow.group.scale.setScalar(1 + arrow.glow * 0.28);
        arrow.group.position.z = PIPE_Z + 0.42 + arrow.glow * 0.08;
        arrow.group.position.x = v.wheel.position.x + arrow.way * (0.68 + (still ? 0 : arrow.press * 0.14));
      });
    });

    // Every chamber the turn would change, whether the pipe does it or the leak at the end of the move.
    const after = preview === null ? null : preview.next;
    this.ghosts.forEach((ghost, place) => {
      ghost.visible = after !== null && after.water[place] !== state.water[place];
      if (after !== null) ghost.position.y = after.water[place] * UNIT;
    });
    const running = leaking(this.level, state.water);
    if (this.nozzle) this.nozzle.emissiveIntensity = running ? 0.5 + state.drip * 0.45 : 0.05;

    for (const drop of this.drops) {
      if (drop.age > 1) { drop.mesh.visible = false; continue; }
      drop.age += dt * 1.7;
      drop.mesh.visible = drop.age > 0 && drop.age < 1;
      if (!drop.mesh.visible) continue;
      this.valves[drop.valve].curve.getPoint(smooth(drop.way > 0 ? drop.age : 1 - drop.age), drop.mesh.position);
    }
  }

  dispose(): void {
    this.group.removeFromParent();
    for (const thing of this.made) thing.dispose();
  }

  // ---- building ------------------------------------------------------------

  private keep<T extends THREE.BufferGeometry | THREE.Material>(thing: T): T {
    this.made.push(thing);
    return thing;
  }

  private add(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = this.group, shadow = true): THREE.Mesh {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = shadow;
    mesh.receiveShadow = shadow;
    parent.add(mesh);
    return mesh;
  }

  /** A shape that never moves by itself: it is joined to the others of its material. */
  private fix(geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, turn = 0, shadow = true, order = 0): void {
    const shape = geometry.clone();
    if (turn !== 0) shape.rotateZ(turn);
    this.fixed.add(material, shape.translate(x, y, z), shadow, order);
  }

  /** The dark patch under a foot that stands on the bench. */
  private patch(x: number, z: number, wide: number, deep: number): void {
    this.fix(new THREE.PlaneGeometry(wide, deep).rotateX(-Math.PI / 2), this.materials.under, x, BENCH + 0.012, z, 0, false, 1);
  }

  /** Stone whose courses keep one size however long the piece is. */
  private masonry(x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void {
    const shape = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    shape.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const at = shape.getAttribute('position');
    const uv = shape.getAttribute('uv');
    const normal = shape.getAttribute('normal');
    for (let i = 0; i < uv.count; i += 1) {
      const side = Math.abs(normal.getX(i)) > 0.5;
      const flat = Math.abs(normal.getY(i)) > 0.5;
      uv.setXY(i, (side ? at.getZ(i) : at.getX(i)) * 0.32, (flat ? at.getZ(i) : at.getY(i)) * 0.32);
    }
    this.fixed.add(this.materials.stone, shape);
  }

  private water(x0: number, x1: number, bed: number, surface: number, still: boolean): void {
    const width = x1 - x0;
    const x = (x0 + x1) / 2;
    const steps = Math.ceil(width / 0.13);
    const rig = this.materials.water.rigs[this.waters.length];
    const bodyShape = this.keep(new THREE.BoxGeometry(width, 1, DEPTH - 0.08, steps, 1, 1).translate(0, 0.5, 0));
    const uv = bodyShape.getAttribute('uv');
    for (let i = 0; i < uv.count; i += 1) uv.setX(i, uv.getX(i) * width * 0.4);
    const body = this.add(bodyShape, rig.body, x, bed, 0, this.group, false);
    body.renderOrder = 2;
    const skinShape = this.keep(new THREE.PlaneGeometry(width, DEPTH - 0.08, steps, 1).rotateX(-Math.PI / 2));
    const skin = this.add(skinShape, rig.skin, x, surface, 0, this.group, false);
    skin.renderOrder = 3;
    const brim = this.add(this.keep(new THREE.BoxGeometry(width, 0.035, 0.03, steps, 1, 1)), rig.brim, x, surface, DEPTH / 2 - 0.03, this.group, false);
    // The waves are made on the graphics card, where the bounds of a flat box do not reach.
    for (const mesh of [body, skin, brim]) mesh.frustumCulled = false;
    this.waters.push({ body, skin, brim, rig, still, bed, level: surface, rock: 0, flash: 0, alarm: 0 });
  }

  private canal(place: number): void {
    const { brass, glass, iron } = this.materials;
    const entry = place < 0;
    const near = entry ? this.left + this.mooring : -this.left - CANAL;
    const far = entry ? near - RUN : near + RUN;
    const x0 = Math.min(near, far);
    const x1 = Math.max(near, far);
    const surface = (entry ? this.level.entry : this.level.exit) * UNIT;
    const bed = surface - 1.15;
    const under = Math.max(BENCH + 0.02, bed - 0.42);
    this.masonry(x0, x1, under, bed, -DEPTH / 2 - 0.12, DEPTH / 2 + 0.12);
    this.water(x0, x1, bed, surface, true);
    // Nothing on the near side stands above the water, so the boat is always in plain view.
    this.fixed.pane(glass, x0, x1, bed, surface, DEPTH / 2, DEPTH / 2 + 0.04, 4);
    this.fixed.bar(brass, x0, x1, surface + 0.28, surface + 0.38, -DEPTH / 2 - 0.1, -DEPTH / 2 + 0.03);
    this.fixed.bar(brass, x0, x1, under - 0.06, under + 0.05, DEPTH / 2 + 0.06, DEPTH / 2 + 0.2);
    // Piers and rail posts repeat along the canal, so its passing shows when the view travels.
    const step = entry ? -3.4 : 3.4;
    for (let i = 0; i < 10; i += 1) {
      const x = near + step * (i + 0.42);
      if (under > BENCH + 0.3) {
        this.patch(x, 0.05, 1.5, 2.3);
        this.fixed.bar(iron, x - 0.16, x + 0.16, BENCH, under, -0.5, 0.5);
        this.fixed.bar(brass, x - 0.26, x + 0.26, BENCH, BENCH + 0.14, -0.6, 0.6);
        this.fixed.bar(brass, x - 0.26, x + 0.26, under - 0.2, under - 0.06, -0.6, 0.6);
      }
      this.fixed.bar(brass, x - 0.05, x + 0.05, bed, surface - 0.06, DEPTH / 2, DEPTH / 2 + 0.1);
      this.fixed.bar(brass, x - 0.05, x + 0.05, bed, surface + 0.32, -DEPTH / 2 - 0.1, -DEPTH / 2);
    }
  }

  private chamber(i: number): void {
    const { brass, glass, gauge } = this.materials;
    const { floor, rim, water } = this.level.chambers[i];
    const x0 = this.centre(i) - CHAMBER / 2;
    const x1 = x0 + CHAMBER;
    const bed = floor * UNIT;
    const lip = rim * UNIT;
    const back = -DEPTH / 2;
    const front = DEPTH / 2;
    if (floor > 0) this.masonry(x0 - WALL / 2, x1 + WALL / 2, 0, bed, back, front);
    // The gauge behind the water: only the part of the scale this chamber has.
    const plate = new THREE.PlaneGeometry(CHAMBER + WALL, lip - bed);
    const uv = plate.getAttribute('uv');
    for (let n = 0; n < uv.count; n += 1) uv.setY(n, (floor + uv.getY(n) * (rim - floor)) / MARKS);
    this.fix(plate, gauge, this.centre(i), (bed + lip) / 2, back - 0.02);
    this.fixed.bar(brass, x0 - WALL / 2, x1 + WALL / 2, bed, lip, back - 0.12, back - 0.04);
    this.water(x0 - WALL / 2, x1 + WALL / 2, bed, water * UNIT, false);
    this.fixed.pane(glass, x0, x1, bed, lip, front, front + 0.04, 4);
    for (const z of [front + 0.03, back - 0.08]) {
      this.fixed.bar(brass, x0, x1, lip, lip + 0.13, z - 0.07, z + 0.07);
      this.fixed.bar(brass, x0, x1, bed - 0.05, bed + 0.05, z - 0.06, z + 0.08);
    }
    // Plinth.
    this.fixed.bar(brass, x0 - WALL / 2, x1 + WALL / 2, -0.24, 0, back - 0.16, front + 0.18);
    this.fixed.bar(brass, x0 - WALL / 2, x1 + WALL / 2, -0.32, -0.24, back - 0.22, front + 0.24);
  }

  private gate(wall: number): void {
    const { brass, iron, glass, paint } = this.materials;
    const x = this.wallX(wall);
    const back = -DEPTH / 2;
    const front = DEPTH / 2;
    const post = grain(new RoundedBoxGeometry(0.2, TOP + 0.45, 0.2, 2, 0.04), 0.31, 0.83);
    const knob = new THREE.SphereGeometry(0.14, 18, 12);
    for (const z of [front + 0.07, back - 0.1]) {
      this.fix(post, brass, x, TOP / 2 + 0.1, z);
      this.fix(knob, brass, x, TOP + 0.42, z);
    }
    this.patch(x, -0.3, 1.2, 1.9);
    this.fixed.bar(iron, x - 0.13, x + 0.13, BENCH, -0.3, -0.62, 0.02);
    this.fixed.bar(brass, x - 0.24, x + 0.24, BENCH, BENCH + 0.12, -0.75, 0.15);

    // The leaf hangs from the back post and swings on into the next stretch of water.
    const leaf = new THREE.Group();
    leaf.position.set(x, 0, back + 0.02);
    this.group.add(leaf);
    const reach = DEPTH - 0.12;
    const plate = this.add(this.box, glass, 0, TOP / 2, reach / 2, leaf, false);
    plate.scale.set(0.05, TOP, reach);
    const frame = new Batch();
    for (const [y, z, h, d] of [[TOP / 2, 0.04, TOP, 0.08], [TOP / 2, reach - 0.05, TOP, 0.1], [0.05, reach / 2, 0.1, reach], [TOP - 0.05, reach / 2, 0.1, reach], [TOP / 2, reach / 2, 0.08, reach]]) {
      frame.bar(iron, -0.045, 0.045, y - h / 2, y + h / 2, z - d / 2, z + d / 2);
    }
    this.made.push(...frame.build(leaf));

    // A signal on the front post: arm down and red for shut, arm up and green for open.
    const lamp = this.keep(new THREE.MeshStandardMaterial({ color: 0x1a1210, emissive: 0xff2a14, roughness: 0.25 }));
    this.add(this.keep(new THREE.CylinderGeometry(0.115, 0.115, 0.09, 20).rotateX(Math.PI / 2)), lamp, x, TOP + 0.14, front + 0.2);
    this.fix(new THREE.TorusGeometry(0.125, 0.026, 8, 24), brass, x, TOP + 0.14, front + 0.24);
    const arm = new THREE.Group();
    arm.position.set(x, TOP + 0.42, front + 0.17);
    this.group.add(arm);
    const blade = this.add(this.box, paint, 0.34, 0, 0, arm);
    blade.scale.set(0.5, 0.13, 0.035);
    this.gates.push({ leaf, arm, lamp, x, open: 0, alarm: 0 });
  }

  private valve(index: number, pipe: Pipe): void {
    const { bore } = pipe;
    const { brass, glass, paint, iron } = this.materials;
    const x = this.wallX(index + 1);
    const a = this.centre(index) + 0.48;
    const b = this.centre(index + 1) - 0.48;
    const radius = bore > 1 ? 0.19 : 0.12;
    const at = (px: number, py: number): THREE.Vector3 => new THREE.Vector3(px, py, PIPE_Z);
    const curve = new THREE.CatmullRomCurve3([at(a, -0.2), at(a, -0.55), at(a + 0.1, PIPE_Y + 0.1), at(a + 0.32, PIPE_Y), at(x, PIPE_Y), at(b - 0.32, PIPE_Y), at(b - 0.1, PIPE_Y + 0.1), at(b, -0.55), at(b, -0.2)], false, 'catmullrom', 0.4);
    this.fix(new THREE.TubeGeometry(curve, 56, radius, 14), glass, 0, 0, 0, 0, false, 4);
    this.fix(new THREE.TubeGeometry(curve, 56, radius * 0.8, 12), this.materials.pipe, 0, 0, 0, 0, false, 2);
    const collar = new THREE.CylinderGeometry(radius + 0.06, radius + 0.06, 0.13, 22);
    for (const px of [a, b]) this.fix(collar, brass, px, -0.38, PIPE_Z);
    for (const px of [a + 0.34, b - 0.34]) this.fix(collar, brass, px, PIPE_Y, PIPE_Z, Math.PI / 2);
    this.fix(new THREE.CylinderGeometry(radius + 0.13, radius + 0.13, 0.42, 24), brass, x, PIPE_Y, PIPE_Z, Math.PI / 2);
    this.patch(x, PIPE_Z, 1.7, 0.9);

    const wheel = new THREE.Group();
    wheel.position.set(x, PIPE_Y, PIPE_Z + 0.5);
    this.group.add(wheel);
    const parts = new Batch();
    parts.add(iron, new THREE.CylinderGeometry(0.05, 0.05, 0.5, 12).rotateX(Math.PI / 2).translate(0, 0, -0.2));
    parts.add(paint, new THREE.TorusGeometry(0.34, 0.052, 12, 40));
    parts.add(brass, new THREE.SphereGeometry(0.1, 16, 12).translate(0, 0, 0.02));
    for (let spoke = 0; spoke < 5; spoke += 1) {
      parts.add(paint, new RoundedBoxGeometry(0.34, 0.06, 0.05, 1, 0.015).translate(0.17, 0, 0).rotateZ((spoke / 5) * Math.PI * 2));
    }
    this.made.push(...parts.build(wheel));
    const arrows: Arrow[] = [];
    if (pipe.only !== 1) arrows.push(this.arrow(x, -1, bore));
    if (pipe.only !== -1) arrows.push(this.arrow(x, 1, bore));
    if (pipe.only !== undefined) this.oneWay(x, pipe.only, radius);
    this.valves.push({ wheel, turn: 0, aim: 0, jolt: 0, arrows, curve });
  }

  /** An arrow beside the wheel: one head for each mark of water it moves. */
  private arrow(x: number, way: Way, bore: number): Arrow {
    const group = new THREE.Group();
    group.position.set(x + way * 0.68, PIPE_Y, PIPE_Z + 0.42);
    if (way < 0) group.rotation.z = Math.PI;
    this.group.add(group);
    const material = this.keep(this.materials.brass.clone());
    material.color.set(0xe8b566);
    material.metalness = 0.5;
    const shape = new THREE.Shape([new THREE.Vector2(-0.16, -0.24), new THREE.Vector2(0.2, 0), new THREE.Vector2(-0.16, 0.24), new THREE.Vector2(-0.07, 0)]);
    const head = this.keep(new THREE.ExtrudeGeometry(shape, { depth: 0.06, bevelEnabled: true, bevelSize: 0.015, bevelThickness: 0.015, bevelSegments: 2 }));
    for (let i = 0; i < bore; i += 1) this.add(head, material, (i - (bore - 1) / 2) * 0.23, 0, 0, group);
    return { group, material, way, glow: 0, press: 0 };
  }

  /** The one-way gate: a brass box round the pipe, and a no-entry sign where the other arrow would be. */
  private oneWay(x: number, only: Way, radius: number): void {
    const { brass, paint, enamel } = this.materials;
    const side = x - only * 0.68;
    this.fix(new RoundedBoxGeometry(0.34, radius * 2 + 0.3, radius * 2 + 0.24, 2, 0.05), brass, side, PIPE_Y, PIPE_Z);
    this.fix(new THREE.CylinderGeometry(0.25, 0.25, 0.07, 30).rotateX(Math.PI / 2), paint, side, PIPE_Y, PIPE_Z + 0.42);
    this.fix(new THREE.TorusGeometry(0.255, 0.028, 8, 32), brass, side, PIPE_Y, PIPE_Z + 0.45);
    this.fix(new THREE.BoxGeometry(0.32, 0.1, 0.03), enamel, side, PIPE_Y, PIPE_Z + 0.47);
  }

  /** The leak: a spout from one chamber, at the height of its crack, bent down over the next. */
  private leak(leak: Leak): Spout {
    const { brass, iron } = this.materials;
    const wall = this.wallX(leak.to > 0 ? leak.chamber + 1 : leak.chamber);
    const y = leak.crack * UNIT + 0.07;
    const z = DEPTH / 2 + 0.23;
    const at = (dx: number, dy: number, dz = 0): THREE.Vector3 => new THREE.Vector3(wall + leak.to * dx, y + dy, z + dz);
    const curve = new THREE.CatmullRomCurve3([at(-0.52, 0, -0.3), at(-0.5, 0, -0.1), at(-0.36, 0.01), at(0, 0.02), at(0.36, 0.02), at(0.5, -0.04), at(0.53, -0.2)], false, 'catmullrom', 0.4);
    this.fix(new THREE.TubeGeometry(curve, 40, 0.062, 12), brass, 0, 0, 0);
    this.fix(new THREE.CylinderGeometry(0.17, 0.17, 0.05, 24).rotateX(Math.PI / 2), iron, wall - leak.to * 0.52, y, DEPTH / 2 + 0.06);
    this.fix(new THREE.CylinderGeometry(0.095, 0.075, 0.1, 18), brass, wall + leak.to * 0.53, y - 0.2, z);
    const nozzle = this.keep(new THREE.MeshStandardMaterial({ color: 0x1c5a62, emissive: 0x6be8e0, emissiveIntensity: 0.1, roughness: 0.25 }));
    this.add(this.keep(new THREE.SphereGeometry(0.062, 14, 10)), nozzle, wall + leak.to * 0.53, y - 0.25, z);
    this.nozzle = nozzle;
    return { x: wall + leak.to * 0.53, y: y - 0.3, into: leak.chamber + leak.to };
  }

  private buildDrops(): void {
    const shape = this.keep(new THREE.SphereGeometry(0.065, 10, 8));
    for (let i = 0; i < 12; i += 1) {
      const mesh = this.add(shape, this.materials.drop, 0, 0, 0, this.group, false);
      mesh.visible = false;
      this.drops.push({ mesh, valve: 0, way: 1, age: 2 });
    }
  }

  /** Dashed lines in each chamber where the water would stand after the chosen turn. */
  private buildGhosts(): void {
    for (let place = 0; place < this.count; place += 1) {
      const ghost = new THREE.Group();
      for (let i = 0; i < 6; i += 1) {
        const dash = this.add(this.box, this.materials.ghost, (i - 2.5) * 0.31, 0, 0, ghost, false);
        dash.scale.set(0.17, 0.05, 0.03);
      }
      ghost.position.set(this.centre(place), 0, DEPTH / 2 + 0.1);
      ghost.visible = false;
      this.group.add(ghost);
      this.ghosts.push(ghost);
    }
  }
}
