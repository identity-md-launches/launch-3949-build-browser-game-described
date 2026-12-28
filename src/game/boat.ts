// The boats: small wooden launches, each with a brass lantern, a pennant and a
// skipper at the tiller who looks ahead, waves when called and cheers.
import * as THREE from 'three';
import { Batch } from './batch';
import type { Materials } from './materials';

/** How far the middle of the hull rides above the water. */
const FREEBOARD = 0.09;

export interface Livery { readonly hull: number; readonly keel: number; readonly trim: number; readonly coat: number }

export interface Boat {
  readonly group: THREE.Group;
  /** A boat that has no part in the lock is out of sight. */
  show(visible: boolean): void;
  /** Its bell was rung: it bobs up and its lantern flares. */
  hop(): void;
  /** It tried a shut gate and was turned back. */
  nudge(): void;
  /** Out of the lock: the skipper throws up both arms. */
  cheer(): void;
  /** Waves the flag and rocks the hull. `speed` leans it into its way; `chosen` turns its lantern up. */
  update(dt: number, time: number, speed: number, chosen: boolean, still: boolean): void;
}

export function buildBoat(materials: Materials, livery: Livery): Boat {
  const group = new THREE.Group();
  const hullGroup = new THREE.Group();
  hullGroup.scale.setScalar(1.22);
  group.add(hullGroup);
  /** A piece that moves or glows by itself. */
  const part = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = hullGroup): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    parent.add(mesh);
    return mesh;
  };
  /** A piece of the hull: joined to the others of its material. */
  const joined = new Batch();
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number): void => joined.add(material, geometry.translate(x, y, z));

  // A box drawn in to a stem at the bow, narrower at the keel, with a sheer that rises at both ends.
  const shaped = (length: number, height: number, beam: number): THREE.BufferGeometry => {
    const geometry = new THREE.BoxGeometry(length, height, beam, 20, 4, 6);
    const at = geometry.getAttribute('position');
    for (let i = 0; i < at.count; i += 1) {
      const u = at.getX(i) / (length / 2);
      const v = Math.max(0, at.getY(i) / height + 0.5); // rounding can leave the keel a hair under 0
      const taper = u > 0 ? 1 - Math.pow(u, 2.6) * 0.94 : 1 - Math.pow(-u, 4) * 0.35;
      at.setZ(i, at.getZ(i) * taper * (0.55 + 0.45 * Math.sqrt(v)));
      at.setX(i, at.getX(i) * (0.84 + 0.16 * v));
      at.setY(i, at.getY(i) + u * u * 0.09 * v + (u > 0 ? Math.pow(u, 3) * 0.05 * v : 0));
    }
    geometry.computeVertexNormals();
    return geometry;
  };
  const painted = (color: number): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial({ color, map: materials.brass.map, bumpMap: materials.brass.bumpMap, bumpScale: 0.3, roughness: 0.45 });
  const cream = painted(livery.hull);
  const trim = painted(livery.trim);
  add(shaped(1.36, 0.38, 0.72), cream, 0, 0.03, 0);
  add(shaped(1.38, 0.1, 0.66), painted(livery.keel), 0, -0.1, 0);
  add(shaped(1.4, 0.07, 0.78), trim, 0, 0.23, 0);
  add(new THREE.BoxGeometry(0.5, 0.26, 0.42), cream, -0.2, 0.38, 0);
  add(new THREE.BoxGeometry(0.6, 0.05, 0.52), trim, -0.2, 0.53, 0);
  for (const x of [-0.32, -0.08]) add(new THREE.CylinderGeometry(0.065, 0.065, 0.44, 16).rotateX(Math.PI / 2), materials.brass, x, 0.4, 0);
  add(new THREE.CylinderGeometry(0.05, 0.06, 0.3, 14), materials.brass, -0.22, 0.7, 0);
  add(new THREE.CylinderGeometry(0.018, 0.022, 0.86, 10), materials.brass, 0.2, 0.64, 0);

  const flame = new THREE.MeshStandardMaterial({ color: 0x2a1a08, emissive: 0xffb14a, emissiveIntensity: 2.4, roughness: 0.4 });
  part(new THREE.SphereGeometry(0.075, 16, 12), flame, 0.5, 0.45, 0);
  add(new THREE.CylinderGeometry(0.06, 0.08, 0.05, 12), materials.brass, 0.5, 0.36, 0);
  add(new THREE.ConeGeometry(0.09, 0.07, 12), materials.brass, 0.5, 0.55, 0);
  const lantern = new THREE.PointLight(0xffb566, 2.2, 3.6, 1.8);
  lantern.position.set(0.5, 0.5, 0.35);
  group.add(lantern); // beside the hull, not in it: a light that comes and goes makes every surface compile again

  const flag = new THREE.PlaneGeometry(0.4, 0.2, 10, 1);
  const flagAt = flag.getAttribute('position');
  for (let i = 0; i < flagAt.count; i += 1) flagAt.setY(i, flagAt.getY(i) * (0.5 - flagAt.getX(i) / 0.4));
  flag.translate(0.2, 0, 0);
  const cloth = trim.clone();
  cloth.side = THREE.DoubleSide;
  const pennant = part(flag, cloth, 0.2, 0.98, 0);
  pennant.rotation.y = Math.PI;

  // The skipper.
  const skipper = new THREE.Group();
  skipper.position.set(-0.56, 0.26, 0);
  skipper.scale.setScalar(1.35);
  hullGroup.add(skipper);
  const coat = painted(livery.coat);
  const skin = painted(0xd99a6c);
  part(new THREE.CapsuleGeometry(0.085, 0.13, 6, 14), coat, 0, 0.13, 0, skipper);
  part(new THREE.TorusGeometry(0.062, 0.026, 8, 18).rotateX(Math.PI / 2), trim, 0, 0.245, 0, skipper);
  const head = new THREE.Group();
  head.position.set(0, 0.27, 0);
  skipper.add(head);
  part(new THREE.SphereGeometry(0.075, 18, 14), skin, 0, 0.055, 0, head);
  part(new THREE.SphereGeometry(0.018, 8, 6), skin, 0.075, 0.05, 0, head);
  part(new THREE.CylinderGeometry(0.084, 0.076, 0.06, 18), coat, -0.006, 0.12, 0, head);
  part(new THREE.CylinderGeometry(0.055, 0.055, 0.014, 16).scale(1.3, 1, 1), painted(0x16181a), 0.05, 0.094, 0, head);
  const arms = [1, -1].map((side) => {
    const arm = new THREE.Group();
    arm.position.set(0, 0.2, side * 0.09);
    skipper.add(arm);
    part(new THREE.CapsuleGeometry(0.03, 0.13, 4, 10), coat, 0, -0.075, 0, arm);
    part(new THREE.SphereGeometry(0.032, 10, 8), skin, 0, -0.17, 0, arm);
    return arm;
  });
  add(new THREE.CylinderGeometry(0.013, 0.016, 0.3, 8).rotateZ(1.1), materials.brass, -0.6, 0.33, 0.1);

  joined.build(hullGroup);

  let joy = 0;
  let lean = 0;
  let hop = 0;
  let nudge = 0;
  let glow = 1;
  let shown = true;
  return {
    group,
    show(visible) {
      shown = visible;
      hullGroup.visible = visible;
      if (!visible) lantern.intensity = 0;
    },
    hop() { hop = 1; },
    cheer() { joy = 1; },
    nudge() { nudge = 1; },
    update(dt, time, speed, chosen, still) {
      if (!shown) return;
      hop = Math.max(0, hop - dt * 1.7);
      nudge = Math.max(0, nudge - dt * 2.6);
      glow += ((chosen ? 1 : 0.35) - glow) * (1 - Math.exp(-dt * 9));
      const flare = still ? hop * 0.5 : hop * hop * 2;
      flame.emissiveIntensity = 0.6 + glow * 1.8 + flare;
      lantern.intensity = glow * 2.2 + flare * 2;
      lean += (speed * 0.035 - lean) * (1 - Math.exp(-dt * 5));
      const bounce = still ? 0 : Math.abs(Math.sin(hop * Math.PI * 2)) * hop * 0.16;
      hullGroup.position.x = still ? 0 : Math.sin(nudge * Math.PI) * 0.22;
      hullGroup.rotation.z = still ? 0 : lean + Math.sin(time * 1.5) * 0.018 - Math.sin(nudge * Math.PI * 2) * 0.07;
      hullGroup.rotation.x = still ? 0 : Math.sin(time * 1.1 + 1) * 0.03 + Math.sin(hop * 14) * hop * 0.08;
      hullGroup.position.y = FREEBOARD + bounce + (still ? 0 : Math.sin(time * 1.9) * 0.012);
      // Arms rest at the sides; one waves when the boat is called, both go up when it is out.
      joy = Math.max(0, joy - dt * 0.42);
      const up = Math.min(1, joy * 4);
      const wave = Math.min(1, hop * 3);
      const beat = still ? 0 : Math.sin(time * 13) * 0.28;
      arms[0].rotation.z = 0.35 + Math.max(up, wave) * (2.35 + beat);
      arms[1].rotation.z = 0.35 + up * (2.5 - beat);
      head.rotation.y = still ? 0 : Math.sin(time * 0.6 + livery.coat) * 0.35 * (1 - wave) - wave * 0.9;
      head.rotation.z = -Math.min(1, nudge * 2) * 0.3;
      skipper.position.y = 0.26 + (still ? 0 : Math.abs(Math.sin(time * 8)) * up * 0.07 + Math.sin(time * 2.2) * 0.004);
      if (still) return;
      for (let i = 0; i < flagAt.count; i += 1) flagAt.setZ(i, Math.sin(time * 6 - flagAt.getX(i) * 14) * 0.13 * flagAt.getX(i));
      flagAt.needsUpdate = true;
      lantern.intensity += glow * (Math.sin(time * 9) * 0.12 + Math.sin(time * 23) * 0.08);
    },
  };
}
