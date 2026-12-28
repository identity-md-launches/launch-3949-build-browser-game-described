// The clock tower the lock stands in: wall, bench, clock, wheels and lamps.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { buildAir } from './air';
import { Batch, grain } from './batch';
import { BENCH } from './board';
import type { Materials } from './materials';
import { ceilingTexture, clockTexture } from './textures';

export interface Tower {
  /** Where the clock hangs and how big it is, so it suits a wide view and a tall one. */
  hang(y: number, scale: number): void;
  /** Keeps the head of the view in shadow, whatever its height, so the words there stay clear. */
  shade(head: number): void;
  /** Hour the short hand points at, in locks opened. */
  strike(hour: number): void;
  /** The lock was not opened after all: the hands go back to this hour and the works fall quiet. */
  recall(hour: number): void;
  setHour(hour: number): void;
  /** Fits the shadows to the quality setting. Costs nothing while it stays the same. */
  relight(quality: Kit['quality']): void;
  update(dt: number, time: number, still: boolean): void;
}

const WALL_Z = -5;
/** How far back the shadow under the ceiling hangs: before the wheels, behind the lock. */
export const SHADE_Z = -2;
/** From the middle of the clock to the outside of its frame, at scale 1. */
export const CLOCK_REACH = 2.95;

function gearShape(teeth: number, radius: number, spokes: number): THREE.Shape {
  const shape = new THREE.Shape();
  const depth = 0.2;
  for (let i = 0; i < teeth; i += 1) {
    const step = (Math.PI * 2) / teeth;
    const a = i * step;
    const ring: Array<[number, number]> = [[a, radius], [a + step * 0.22, radius + depth], [a + step * 0.5, radius + depth], [a + step * 0.72, radius]];
    ring.forEach(([angle, r], n) => {
      if (i === 0 && n === 0) shape.moveTo(Math.cos(angle) * r, Math.sin(angle) * r);
      else shape.lineTo(Math.cos(angle) * r, Math.sin(angle) * r);
    });
  }
  shape.closePath();
  const inner = radius * 0.8;
  const hub = radius * 0.24;
  for (let i = 0; i < spokes; i += 1) {
    const from = ((i + 0.14) / spokes) * Math.PI * 2;
    const to = ((i + 0.86) / spokes) * Math.PI * 2;
    const hole = new THREE.Path();
    hole.absarc(0, 0, inner, from, to, false);
    hole.absarc(0, 0, hub, to, from, true);
    hole.closePath();
    shape.holes.push(hole);
  }
  return shape;
}

export function buildTower(kit: Kit, scene: THREE.Scene, materials: Materials): Tower {
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = scene): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };

  // Tall enough for the title on a small phone, where the lock is far off and the wall goes on above it.
  const height = 210;
  const brick = new THREE.PlaneGeometry(76, height);
  const uv = brick.getAttribute('uv');
  for (let i = 0; i < uv.count; i += 1) uv.setY(i, uv.getY(i) * (height / 76));
  const wall = add(brick, materials.wall, 0, height / 2 - 30, WALL_Z);
  wall.castShadow = false;
  // The bench, and the panelled cabinet under it.
  const joinery = new Batch();
  const cabinet = materials.wood.clone();
  cabinet.color.set(0x84705f);
  const panels = materials.wood.clone();
  panels.color.set(0xa8937f);
  const board = (material: THREE.Material, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number): void => joinery.bar(material, x0, x1, y0, y1, z0, z1, 0.16, 0.3, false);
  board(materials.wood, -36, 36, BENCH - 0.42, BENCH, -5.3, 2.9);
  board(cabinet, -36, 36, BENCH - 24, BENCH - 0.42, 2, 2.4);
  joinery.bar(materials.brass, -36, 36, BENCH - 0.55, BENCH - 0.45, 2.42, 2.52);
  for (let row = 0; row < 3; row += 1) {
    const top = BENCH - 0.9 - row * 4.9;
    joinery.bar(materials.brass, -36, 36, top - 4.72, top - 4.63, 2.4, 2.49, 0.31, 0.83, false);
    for (let i = -7; i <= 7; i += 1) {
      const x = i * 4.4;
      joinery.bar(materials.brass, x + 2.12, x + 2.28, top - 4.55, top + 0.22, 2.38, 2.5, 0.31, 0.83, false);
      // A drawer over a door, each a raised panel with a knob.
      board(cabinet, x - 1.95, x + 1.95, top - 1.25, top, 2.38, 2.52);
      board(panels, x - 1.72, x + 1.72, top - 1.06, top - 0.19, 2.5, 2.58);
      board(cabinet, x - 1.95, x + 1.95, top - 4.42, top - 1.45, 2.38, 2.52);
      board(panels, x - 1.66, x + 1.66, top - 4.12, top - 1.75, 2.5, 2.58);
      joinery.add(materials.brass, new THREE.SphereGeometry(0.13, 12, 8).translate(x, top - 0.62, 2.68));
      joinery.add(materials.brass, new THREE.SphereGeometry(0.11, 12, 8).translate(x + 1.44, top - 2.9, 2.68));
    }
  }
  // Pipes along the wall, and a ledge where it meets the bench.
  for (const [y, r] of [[-0.9, 0.12], [-0.45, 0.07]]) {
    joinery.add(materials.iron, grain(new THREE.CylinderGeometry(r, r, 72, 12).rotateZ(Math.PI / 2), 0.31, 0.83).translate(0, y, WALL_Z + 0.35));
    for (let i = -12; i <= 12; i += 1) joinery.add(materials.brass, new THREE.CylinderGeometry(r + 0.04, r + 0.04, 0.14, 14).rotateZ(Math.PI / 2).translate(i * 2.9 + 1, y, WALL_Z + 0.35));
  }
  joinery.bar(materials.stone, -36, 36, BENCH, BENCH + 0.32, WALL_Z, WALL_Z + 0.5, 0.3, 0.3);
  joinery.build(scene, false);

  // The clock.
  const clock = new THREE.Group();
  clock.position.set(0, 5, WALL_Z + 0.35);
  scene.add(clock);
  const face = clockTexture(kit);
  const opal = new THREE.MeshStandardMaterial({ color: 0x9a8560, map: face, emissive: 0xffdca0, emissiveMap: face, emissiveIntensity: 0.62, roughness: 0.4 });
  add(new THREE.CircleGeometry(2.5, 72), opal, 0, 0, 0, clock);
  add(new THREE.TorusGeometry(2.56, 0.17, 16, 88), materials.brass, 0, 0, 0.05, clock);
  add(new THREE.TorusGeometry(2.84, 0.07, 12, 88), materials.brass, 0, 0, -0.05, clock);
  const hand = (length: number, width: number, z: number): THREE.Group => {
    const pivot = new THREE.Group();
    pivot.position.z = z;
    clock.add(pivot);
    const shape = new THREE.Shape([new THREE.Vector2(-width / 2, -length * 0.18), new THREE.Vector2(width / 2, -length * 0.18), new THREE.Vector2(width * 0.8, length * 0.6), new THREE.Vector2(0, length), new THREE.Vector2(-width * 0.8, length * 0.6)]);
    add(new THREE.ExtrudeGeometry(shape, { depth: 0.04, bevelEnabled: false }), materials.iron, 0, 0, 0, pivot);
    return pivot;
  };
  const hourHand = hand(1.35, 0.17, 0.12);
  const minuteHand = hand(2.05, 0.1, 0.2);
  add(new THREE.SphereGeometry(0.15, 18, 12), materials.brass, 0, 0, 0.24, clock);
  const halo = new THREE.PointLight(0xffd596, 30, 14, 1.7);
  halo.position.set(0, 0.6, 3.6);
  clock.add(halo);

  // Wheels that keep it going. Neighbours turn opposite ways, at the rate their teeth allow.
  const wheels: Array<{ mesh: THREE.Mesh; rate: number }> = [];
  const wheel = (x: number, y: number, z: number, teeth: number, spokes: number, rate: number, material: THREE.Material): void => {
    const radius = teeth * 0.068;
    const mesh = add(new THREE.ExtrudeGeometry(gearShape(teeth, radius, spokes), { depth: 0.16, bevelEnabled: true, bevelSize: 0.02, bevelThickness: 0.02, bevelSegments: 1, curveSegments: 8 }), material, x, y, WALL_Z + z);
    wheels.push({ mesh, rate });
  };
  wheel(-5.3, 5.1, 0.35, 24, 5, 0.2, materials.brass);
  wheel(-7.55, 6.75, 0.5, 14, 4, -0.343, materials.iron);
  wheel(-7.9, 3.1, 0.5, 24, 6, -0.2, materials.iron);
  wheel(5.4, 5.4, 0.35, 28, 6, -0.17, materials.brass);
  wheel(8, 3.75, 0.5, 14, 4, 0.34, materials.brass);
  wheel(8.4, 6.7, 0.5, 18, 5, 0.264, materials.iron);
  wheel(-2.4, 13.4, 0.35, 32, 6, 0.15, materials.brass);
  wheel(1.5, 14.9, 0.35, 24, 5, -0.2, materials.iron);
  wheel(3.4, 12, 0.3, 14, 4, 0.343, materials.brass);

  // Lamps on long rods.
  const bulb = new THREE.MeshStandardMaterial({ color: 0x33200c, emissive: 0xffc473, emissiveIntensity: 2.2, roughness: 0.4 });
  const shade = new THREE.CylinderGeometry(0.12, 0.62, 0.42, 28, 1, true);
  const enamel = materials.paint.clone();
  enamel.color.set(0x1f4a44);
  enamel.side = THREE.DoubleSide;
  for (const x of [-7.4, 7.4]) {
    add(new THREE.CylinderGeometry(0.03, 0.03, 20, 8), materials.iron, x, 18, -2.2);
    add(shade, enamel, x, 7.9, -2.2);
    add(new THREE.SphereGeometry(0.17, 16, 12), bulb, x, 7.68, -2.2);
    const light = new THREE.PointLight(0xffb469, 15, 16, 1.7);
    light.position.set(x, 5.9, 0.2);
    scene.add(light);
  }

  const key = new THREE.DirectionalLight(0xffe2b8, 2.1);
  key.position.set(-6, 11, 11);
  key.target.position.set(0, 1, -1);
  key.shadow.camera.left = -14;
  key.shadow.camera.right = 14;
  key.shadow.camera.top = 11;
  key.shadow.camera.bottom = -11;
  key.shadow.camera.near = 2;
  key.shadow.camera.far = 34;
  key.shadow.bias = -0.0006;
  key.shadow.normalBias = 0.03;
  scene.add(key, key.target);
  const fill = new THREE.DirectionalLight(0x7fb6cc, 0.7);
  fill.position.set(8, 3, 10);
  scene.add(fill, new THREE.HemisphereLight(0xa8937e, 0x2c1e14, 0.75));

  const gloom = new THREE.Mesh(new THREE.PlaneGeometry(76, 3.4).translate(0, -1.7, 0), new THREE.MeshStandardMaterial({ color: 0x0b0806, alphaMap: ceilingTexture(kit), transparent: true, opacity: 0.86, roughness: 1, envMapIntensity: 0, depthWrite: false, fog: false }));
  gloom.position.z = SHADE_Z;
  gloom.renderOrder = 1;
  scene.add(gloom);

  const relight = (quality: Kit['quality']): void => {
    key.castShadow = quality !== 'low';
    const size = quality === 'high' ? 2048 : 1024;
    if (key.shadow.mapSize.x === size) return;
    key.shadow.mapSize.set(size, size);
    // The renderer makes the map once, at the size it finds then.
    key.shadow.map?.dispose();
    key.shadow.map = null;
  };
  relight(kit.quality);

  // The day goes by as the locks open: gold afternoon light at first, dusk by the last.
  const noon = new THREE.Color(0xffe2b8);
  const dusk = new THREE.Color(0xffb384);
  let hour = 0;
  let shownHour = 0;
  let ring = 0;
  let spin = 0;
  const air = buildAir(kit, scene, materials, WALL_Z);
  const haze = new THREE.Color(0x2e2015);
  const night = new THREE.Color(0x1d1722);
  return {
    hang(y, scale) {
      clock.position.y = y;
      clock.scale.setScalar(scale);
    },
    shade(head) { gloom.position.y = head + 0.05; },
    strike(next) { hour = next; ring = 1; },
    recall(next) { hour = next; ring = 0; },
    setHour(next) { hour = next; shownHour = next; ring = 0; },
    relight,
    update(dt, time, still) {
      shownHour += (hour - shownHour) * (1 - Math.exp(-dt * 1.6));
      hourHand.rotation.z = (-shownHour / 12) * Math.PI * 2;
      // The long hand sweeps once round for each hour, and rests on twelve.
      minuteHand.rotation.z = -shownHour * Math.PI * 2;
      ring *= Math.exp(-dt * 0.9);
      const late = Math.min(1, shownHour / 8);
      key.color.copy(noon).lerp(dusk, late);
      key.intensity = 2.5 - late * 0.45;
      fill.intensity = 0.7 + late * 0.45;
      opal.emissiveIntensity = 0.62 + late * 0.12 + (still ? 0 : ring * 0.5);
      if (scene.fog) scene.fog.color.copy(haze).lerp(night, late);
      air.update(dt, time, late, still);
      if (still) return;
      spin += dt * ring * ring * 9; // the works run on for a moment after each lock
      // Clockwork moves in beats: most of each second at rest, then one tooth on.
      const beat = Math.floor(time) + Math.min(1, (time % 1) * 5);
      for (const { mesh, rate } of wheels) mesh.rotation.z = (beat + spin) * rate;
    },
  };
}
