// The boat: a small wooden launch with a brass lantern and a pennant.
import * as THREE from 'three';
import type { Materials } from './materials';

/** How far the middle of the hull rides above the water. */
const FREEBOARD = 0.09;

export interface Boat {
  readonly group: THREE.Group;
  /** Waves the flag and rocks the hull. `speed` leans it into its way. */
  update(dt: number, time: number, speed: number, still: boolean): void;
}

export function buildBoat(materials: Materials): Boat {
  const group = new THREE.Group();
  const hullGroup = new THREE.Group();
  hullGroup.scale.setScalar(1.22);
  group.add(hullGroup);
  const add = (geometry: THREE.BufferGeometry, material: THREE.Material, x: number, y: number, z: number): THREE.Mesh => {
    const mesh = new THREE.Mesh(geometry, material);
    mesh.position.set(x, y, z);
    mesh.castShadow = true;
    mesh.receiveShadow = true;
    hullGroup.add(mesh);
    return mesh;
  };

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
  const cream = painted(0xfff0d2);
  add(shaped(1.36, 0.38, 0.72), cream, 0, 0.03, 0);
  add(shaped(1.38, 0.1, 0.66), painted(0x1f5a55), 0, -0.1, 0);
  add(shaped(1.4, 0.07, 0.78), materials.paint, 0, 0.23, 0);
  add(new THREE.BoxGeometry(0.5, 0.26, 0.42), cream, -0.2, 0.38, 0);
  add(new THREE.BoxGeometry(0.6, 0.05, 0.52), materials.paint, -0.2, 0.53, 0);
  for (const x of [-0.32, -0.08]) add(new THREE.CylinderGeometry(0.065, 0.065, 0.44, 16).rotateX(Math.PI / 2), materials.brass, x, 0.4, 0);
  add(new THREE.CylinderGeometry(0.05, 0.06, 0.3, 14), materials.brass, -0.36, 0.7, 0);
  add(new THREE.CylinderGeometry(0.018, 0.022, 0.86, 10), materials.brass, 0.2, 0.64, 0);

  const flame = new THREE.MeshStandardMaterial({ color: 0x2a1a08, emissive: 0xffb14a, emissiveIntensity: 2.4, roughness: 0.4 });
  add(new THREE.SphereGeometry(0.075, 16, 12), flame, 0.5, 0.45, 0);
  add(new THREE.CylinderGeometry(0.06, 0.08, 0.05, 12), materials.brass, 0.5, 0.36, 0);
  add(new THREE.ConeGeometry(0.09, 0.07, 12), materials.brass, 0.5, 0.55, 0);
  const lantern = new THREE.PointLight(0xffb566, 2.2, 3.6, 1.8);
  lantern.position.set(0.5, 0.5, 0.35);
  hullGroup.add(lantern);

  const flag = new THREE.PlaneGeometry(0.4, 0.2, 10, 1);
  const flagAt = flag.getAttribute('position');
  for (let i = 0; i < flagAt.count; i += 1) flagAt.setY(i, flagAt.getY(i) * (0.5 - flagAt.getX(i) / 0.4));
  flag.translate(0.2, 0, 0);
  const cloth = materials.paint.clone();
  cloth.side = THREE.DoubleSide;
  cloth.metalness = 0;
  const pennant = add(flag, cloth, 0.2, 0.98, 0);
  pennant.rotation.y = Math.PI;

  let lean = 0;
  return {
    group,
    update(dt, time, speed, still) {
      lean += (speed * 0.035 - lean) * (1 - Math.exp(-dt * 5));
      hullGroup.rotation.z = still ? 0 : lean + Math.sin(time * 1.5) * 0.018;
      hullGroup.rotation.x = still ? 0 : Math.sin(time * 1.1 + 1) * 0.03;
      hullGroup.position.y = FREEBOARD + (still ? 0 : Math.sin(time * 1.9) * 0.012);
      if (still) return;
      for (let i = 0; i < flagAt.count; i += 1) flagAt.setZ(i, Math.sin(time * 6 - flagAt.getX(i) * 14) * 0.13 * flagAt.getX(i));
      flagAt.needsUpdate = true;
      lantern.intensity = 2.2 + Math.sin(time * 9) * 0.12 + Math.sin(time * 23) * 0.08;
    },
  };
}
