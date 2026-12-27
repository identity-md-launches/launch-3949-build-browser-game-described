// The clock tower the lock stands in: wall, bench, clock, wheels and lamps.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { BENCH } from './board';
import type { Materials } from './materials';
import { clockTexture } from './textures';

export interface Tower {
  /** Where the clock hangs and how big it is, so it suits a wide view and a tall one. */
  hang(y: number, scale: number): void;
  /** Hour the short hand points at, in locks opened. */
  strike(hour: number): void;
  setHour(hour: number): void;
  update(dt: number, time: number, still: boolean): void;
}

const WALL_Z = -5;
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

  const wall = add(new THREE.PlaneGeometry(76, 76), materials.wall, 0, 8, WALL_Z);
  wall.castShadow = false;
  // The bench, and the cabinet under it.
  const slab = new THREE.BoxGeometry(70, 0.42, 8.2);
  const slabUv = slab.getAttribute('uv');
  for (let i = 0; i < slabUv.count; i += 1) slabUv.setXY(i, slabUv.getX(i) * 9, slabUv.getY(i) * 1.1);
  add(slab, materials.wood, 0, BENCH - 0.21, -1.2);
  const frontUv = new THREE.PlaneGeometry(70, 24);
  const uv = frontUv.getAttribute('uv');
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) * 12, uv.getY(i) * 5);
  const cabinet = materials.wood.clone();
  cabinet.color.set(0x7d6a5c);
  add(frontUv, cabinet, 0, BENCH - 12.4, 2.4);
  const strip = new THREE.BoxGeometry(70, 0.09, 0.08);
  add(strip, materials.brass, 0, BENCH - 0.5, 2.46);
  add(strip, materials.brass, 0, BENCH - 5.2, 2.46);
  for (let i = -6; i <= 6; i += 1) add(new THREE.BoxGeometry(0.2, 4.6, 0.1), materials.brass, i * 4.4 + 2.2, BENCH - 2.85, 2.44);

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
  wheel(-7.55, 6.75, 0.35, 14, 4, -0.343, materials.iron);
  wheel(-7.9, 3.1, 0.3, 24, 6, -0.2, materials.iron);
  wheel(5.4, 5.4, 0.35, 28, 6, -0.17, materials.brass);
  wheel(8, 3.75, 0.3, 14, 4, 0.34, materials.brass);
  wheel(8.4, 6.7, 0.35, 18, 5, 0.264, materials.iron);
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
    add(new THREE.CylinderGeometry(0.03, 0.03, 20, 8), materials.iron, x, 16.6, -2.2);
    add(shade, enamel, x, 6.5, -2.2);
    add(new THREE.SphereGeometry(0.17, 16, 12), bulb, x, 6.28, -2.2);
    const light = new THREE.PointLight(0xffb469, 15, 16, 1.7);
    light.position.set(x, 5.9, 0.2);
    scene.add(light);
  }

  const key = new THREE.DirectionalLight(0xffe2b8, 2.1);
  key.position.set(-6, 11, 11);
  key.target.position.set(0, 1, -1);
  key.castShadow = kit.quality !== 'low';
  const map = kit.quality === 'high' ? 2048 : 1024;
  key.shadow.mapSize.set(map, map);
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
  scene.add(fill, new THREE.HemisphereLight(0x9a8672, 0x20160e, 0.55));

  // The day goes by as the locks open: gold afternoon light at first, dusk by the last.
  const noon = new THREE.Color(0xffe2b8);
  const dusk = new THREE.Color(0xff9a5c);
  let hour = 0;
  let shownHour = 0;
  let ring = 0;
  return {
    hang(y, scale) {
      clock.position.y = y;
      clock.scale.setScalar(scale);
    },
    strike(next) { hour = next; ring = 1; },
    setHour(next) { hour = next; shownHour = next; ring = 0; },
    update(dt, time, still) {
      shownHour += (hour - shownHour) * (1 - Math.exp(-dt * 1.6));
      hourHand.rotation.z = (-shownHour / 12) * Math.PI * 2;
      // The long hand sweeps once round for each hour, and rests on twelve.
      minuteHand.rotation.z = -shownHour * Math.PI * 2;
      ring *= Math.exp(-dt * 0.9);
      const late = Math.min(1, shownHour / 8);
      key.color.copy(noon).lerp(dusk, late);
      key.intensity = 2.1 - late * 0.75;
      fill.intensity = 0.7 + late * 0.45;
      opal.emissiveIntensity = 0.62 + late * 0.12 + (still ? 0 : ring * 0.5);
      if (still) return;
      // Clockwork moves in beats: most of each second at rest, then one tooth on.
      const beat = Math.floor(time) + Math.min(1, (time % 1) * 5);
      for (const { mesh, rate } of wheels) mesh.rotation.z = beat * rate;
    },
  };
}
