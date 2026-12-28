// The light and the air behind the lock: tall windows on a sky that ages with
// the day, shafts of light that lean in through them, and dust that drifts there.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { Batch, grain } from './batch';
import type { Materials } from './materials';
import { blobTexture, cityTexture, makeRng, shaftTexture, skyTexture } from './textures';

export interface Air {
  /** `late` runs from 0, early afternoon, to 1, dusk. */
  update(dt: number, time: number, late: number, still: boolean): void;
}

const MOTES = 150;

/** An arch: straight sides and a round head. */
function arch(width: number, height: number): THREE.Shape {
  const half = width / 2;
  const shape = new THREE.Shape();
  shape.moveTo(-half, 0);
  shape.lineTo(half, 0);
  shape.lineTo(half, height - half);
  shape.absarc(0, height - half, half, 0, Math.PI, false);
  shape.lineTo(-half, 0);
  return shape;
}

export function buildAir(kit: Kit, scene: THREE.Scene, materials: Materials, wallZ: number): Air {
  const sky = skyTexture(kit);
  const city = cityTexture(kit);
  const skyMaterial = new THREE.MeshStandardMaterial({ color: 0x000000, emissive: 0xffffff, emissiveMap: sky, roughness: 1, fog: false });
  const cityMaterial = new THREE.MeshStandardMaterial({ color: 0x0c1014, map: city, emissive: 0xffb45e, emissiveMap: city, transparent: true, roughness: 1, fog: false });
  const frames = new Batch();
  const WIDTH = 3.3;
  const HEIGHT = 5.2;
  const pane = new THREE.ShapeGeometry(arch(WIDTH, HEIGHT), 24);
  const uv = pane.getAttribute('uv');
  for (let i = 0; i < uv.count; i += 1) uv.setXY(i, uv.getX(i) / WIDTH + 0.5, uv.getY(i) / HEIGHT);
  const rim = arch(WIDTH + 0.7, HEIGHT + 0.35);
  rim.holes.push(new THREE.Path(arch(WIDTH, HEIGHT).getPoints(24)));
  // Two beside the lock, two further out, and two high up for a tall view.
  for (const [x, y] of [[-9.6, 1.9], [9.6, 1.9], [-15.6, 1.9], [15.6, 1.9], [-4.9, 11.4], [4.9, 11.4]]) {
    const back = new THREE.Mesh(pane, skyMaterial);
    back.position.set(x, y, wallZ + 0.03);
    const roofs = new THREE.Mesh(pane, cityMaterial);
    roofs.position.set(x, y, wallZ + 0.06);
    scene.add(back, roofs);
    const stone = new THREE.ExtrudeGeometry(rim, { depth: 0.34, bevelEnabled: true, bevelSize: 0.03, bevelThickness: 0.03, bevelSegments: 1, curveSegments: 14 });
    stone.translate(x, y - 0.02, wallZ);
    frames.add(materials.stone, grain(stone, 0.3, 0.3));
    frames.bar(materials.stone, x - WIDTH / 2 - 0.55, x + WIDTH / 2 + 0.55, y - 0.26, y, wallZ, wallZ + 0.62, 0.3, 0.3);
    for (const dx of [-WIDTH / 6, WIDTH / 6]) frames.bar(materials.iron, x + dx - 0.045, x + dx + 0.045, y, y + HEIGHT - 0.2, wallZ + 0.08, wallZ + 0.18);
    for (const dy of [1.2, 2.4, HEIGHT - WIDTH / 2]) frames.bar(materials.iron, x - WIDTH / 2, x + WIDTH / 2, y + dy - 0.04, y + dy + 0.04, wallZ + 0.08, wallZ + 0.17);
  }
  frames.build(scene, false);

  // Shafts: soft planes of added light. They stay behind the lock, so nothing on it is washed out.
  const beam = shaftTexture(kit);
  const shafts: Array<{ material: THREE.MeshBasicMaterial; power: number; phase: number }> = [];
  const shaftShape = new THREE.PlaneGeometry(1, 1).translate(0, -0.5, 0);
  for (const [x, y, wide, long, tilt, z, power] of [
    [-9.4, 7, 2.6, 13, 0.72, -3.9, 0.34], [-8.6, 6, 1.2, 12, 0.66, -3.4, 0.26],
    [9.4, 7, 2.6, 13, -0.72, -3.9, 0.2], [-5, 16.5, 2.6, 17, 0.34, -3.7, 0.3], [5, 16.5, 2.2, 16, -0.3, -3.8, 0.2],
  ]) {
    const material = new THREE.MeshBasicMaterial({ color: 0xffffff, map: beam, transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    const mesh = new THREE.Mesh(shaftShape, material);
    mesh.position.set(x, y, z);
    mesh.rotation.z = tilt;
    mesh.scale.set(wide, long, 1);
    mesh.renderOrder = 1;
    scene.add(mesh);
    shafts.push({ material, power, phase: x });
  }

  // Dust.
  const rand = makeRng(77);
  const count = kit.quality === 'low' ? MOTES / 3 : MOTES;
  const home = new Float32Array(count * 3);
  for (let i = 0; i < count; i += 1) {
    home[i * 3] = (rand() - 0.5) * 24;
    home[i * 3 + 1] = -1.2 + rand() * 16;
    home[i * 3 + 2] = -4.2 + rand() * 6;
  }
  const cloud = new THREE.BufferGeometry();
  const at = new THREE.BufferAttribute(home.slice(), 3);
  cloud.setAttribute('position', at);
  const moteMaterial = new THREE.PointsMaterial({ color: 0xffd9a0, map: blobTexture(kit), size: 0.075, transparent: true, opacity: 0.55, blending: THREE.AdditiveBlending, depthWrite: false });
  const motes = new THREE.Points(cloud, moteMaterial);
  motes.frustumCulled = false;
  motes.renderOrder = 1;
  scene.add(motes);

  const day = new THREE.Color(0.95, 0.84, 0.66);
  const dusk = new THREE.Color(0.5, 0.3, 0.52);
  const gold = new THREE.Color(0xffd08a);
  const ember = new THREE.Color(0xff7a4a);
  return {
    update(_dt, time, late, still) {
      skyMaterial.emissive.copy(day).lerp(dusk, late);
      skyMaterial.emissiveIntensity = 0.62 - late * 0.12;
      cityMaterial.emissiveIntensity = 0.1 + late * 1.5;
      sky.offset.x = still ? 0 : time * 0.0022;
      for (const { material, power, phase } of shafts) {
        const breath = still ? 1 : 0.88 + Math.sin(time * 0.31 + phase) * 0.12;
        material.color.copy(gold).lerp(ember, late).multiplyScalar(power * breath * (1 - late * 0.45));
      }
      if (still) return;
      for (let i = 0; i < count; i += 1) {
        const x = home[i * 3];
        const y = home[i * 3 + 1];
        const rise = (y + 1.2 + time * (0.05 + (i % 7) * 0.012)) % 16;
        at.setXYZ(i, x + Math.sin(time * 0.17 + i) * 0.7, rise - 1.2, home[i * 3 + 2] + Math.cos(time * 0.13 + i * 2) * 0.4);
      }
      at.needsUpdate = true;
    },
  };
}
