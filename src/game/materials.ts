// One set of materials for the whole tower, and the room they reflect.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { gaugeTexture, metalSurface, rippleNormals, stoneSurface, woodSurface } from './textures';

/** The highest mark any chamber has. */
export const MARKS = 6;

export interface Materials {
  readonly brass: THREE.MeshStandardMaterial;
  readonly iron: THREE.MeshStandardMaterial;
  readonly paint: THREE.MeshStandardMaterial;
  readonly enamel: THREE.MeshStandardMaterial;
  readonly wood: THREE.MeshStandardMaterial;
  readonly wall: THREE.MeshStandardMaterial;
  readonly stone: THREE.MeshStandardMaterial;
  readonly gauge: THREE.MeshStandardMaterial;
  readonly glass: THREE.MeshStandardMaterial;
  readonly water: THREE.MeshStandardMaterial;
  readonly skin: THREE.MeshStandardMaterial;
  readonly brim: THREE.MeshStandardMaterial;
  readonly drop: THREE.MeshStandardMaterial;
  readonly ghost: THREE.MeshStandardMaterial;
  /** Moves the ripples. */
  readonly ripples: THREE.CanvasTexture;
}

/** A dim brass room with two lamps and a cool window, for everything to reflect. */
export function reflections(kit: Kit): THREE.Texture {
  const room = new THREE.Scene();
  room.background = new THREE.Color(0x120d09);
  const panel = (x: number, y: number, z: number, w: number, h: number, colour: number, power: number): void => {
    const material = new THREE.MeshBasicMaterial({ color: colour, side: THREE.DoubleSide });
    material.color.multiplyScalar(power);
    const mesh = new THREE.Mesh(new THREE.PlaneGeometry(w, h), material);
    mesh.position.set(x, y, z);
    mesh.lookAt(0, 0, 0);
    room.add(mesh);
  };
  panel(-7, 7, 6, 4, 4, 0xffb765, 9);
  panel(8, 6, 5, 3, 5, 0xffa04e, 6);
  panel(0, 10, 2, 12, 3, 0xffd9a0, 2);
  panel(0, 2, 12, 16, 5, 0x3f6f86, 1.1);
  panel(0, -7, 4, 20, 8, 0x3a2412, 1);
  const generator = new THREE.PMREMGenerator(kit.renderer);
  const texture = generator.fromScene(room, 0.04).texture;
  generator.dispose();
  return texture;
}

export function createMaterials(kit: Kit): Materials {
  const metal = metalSurface(kit);
  const oak = woodSurface(kit);
  const blocks = stoneSurface(kit);
  const wallMap = blocks.map.clone();
  const wallRelief = blocks.relief.clone();
  wallMap.repeat.set(9, 9);
  wallRelief.repeat.set(9, 9);
  const ripples = rippleNormals(kit);
  ripples.repeat.set(1.2, 0.8);
  const solid = (options: THREE.MeshStandardMaterialParameters): THREE.MeshStandardMaterial => new THREE.MeshStandardMaterial(options);
  return {
    brass: solid({ color: 0xc98f42, map: metal.map, bumpMap: metal.relief, bumpScale: 0.6, metalness: 0.95, roughness: 0.34 }),
    iron: solid({ color: 0x4a4a4c, map: metal.map, bumpMap: metal.relief, bumpScale: 0.8, metalness: 0.8, roughness: 0.55 }),
    paint: solid({ color: 0x9c3324, map: metal.map, bumpMap: metal.relief, bumpScale: 0.4, metalness: 0.15, roughness: 0.45 }),
    enamel: solid({ color: 0xfff0d2, map: metal.map, bumpMap: metal.relief, bumpScale: 0.3, roughness: 0.4 }),
    wood: solid({ color: 0xffffff, map: oak.map, bumpMap: oak.relief, bumpScale: 1.2, roughness: 0.62 }),
    wall: solid({ color: 0x8a7a6c, map: wallMap, bumpMap: wallRelief, bumpScale: 2, roughness: 0.94 }),
    stone: solid({ color: 0xb9aa97, map: blocks.map, bumpMap: blocks.relief, bumpScale: 1.2, roughness: 0.9 }),
    gauge: solid({ color: 0xffffff, map: gaugeTexture(kit, MARKS), roughness: 0.55, metalness: 0.1 }),
    glass: solid({ color: 0xcfeaea, transparent: true, opacity: 0.09, roughness: 0.04, metalness: 0.1, depthWrite: false }),
    water: solid({ color: 0x1b98a4, emissive: 0x0a4550, emissiveIntensity: 0.75, transparent: true, opacity: 0.66, roughness: 0.12, normalMap: ripples, depthWrite: false }),
    skin: solid({ color: 0x62d0d0, emissive: 0x11636c, emissiveIntensity: 0.6, transparent: true, opacity: 0.82, roughness: 0.08, normalMap: ripples, depthWrite: false }),
    brim: solid({ color: 0xc9fbf4, emissive: 0x8af0e6, emissiveIntensity: 0.75, roughness: 0.3 }),
    drop: solid({ color: 0xbdfaf2, emissive: 0x6be8e0, emissiveIntensity: 1.3, roughness: 0.2 }),
    ghost: solid({ color: 0xffd58a, emissive: 0xffa632, emissiveIntensity: 1.1, roughness: 0.4 }),
    ripples,
  };
}
