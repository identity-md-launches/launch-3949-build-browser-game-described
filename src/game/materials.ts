// One set of materials for the whole tower, and the room they reflect.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import { blobTexture, gaugeTexture, glassTexture, metalSurface, rippleNormals, stoneSurface, woodSurface } from './textures';
import { WaterRoom } from './water';

/** The highest mark any chamber has. */
export const MARKS = 6;
/** The most stretches of water a lock has: two canals and its chambers. */
const MOST_WATERS = 8;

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
  /** The water standing in a pipe. */
  readonly pipe: THREE.MeshStandardMaterial;
  /** Water for the canals and chambers of the lock on the bench. */
  readonly water: WaterRoom;
  readonly drop: THREE.MeshStandardMaterial;
  readonly ghost: THREE.MeshStandardMaterial;
  /** The dark patch under whatever stands on the bench. */
  readonly under: THREE.MeshStandardMaterial;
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
  panel(-7, 7, 6, 4, 4, 0xffc178, 11);
  panel(8, 6, 5, 3, 5, 0xffae62, 8);
  panel(0, 10, 2, 12, 3, 0xffd9a0, 3.2);
  // Two tall windows behind the player, one of them cool.
  panel(-5, 3, 12, 2.6, 7, 0xffe2b4, 3.4);
  panel(5, 3, 12, 2.6, 7, 0x8fc4d8, 2.6);
  panel(0, 0, 13, 22, 3, 0x5a4634, 1.6);
  panel(0, -7, 4, 20, 8, 0x5a3418, 1.3);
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
    brass: solid({ color: 0xe3a955, map: metal.map, bumpMap: metal.relief, bumpScale: 0.35, metalness: 0.92, roughness: 0.36 }),
    iron: solid({ color: 0x5b6064, map: metal.map, bumpMap: metal.relief, bumpScale: 0.45, metalness: 0.75, roughness: 0.5 }),
    paint: solid({ color: 0x9c3324, map: metal.map, bumpMap: metal.relief, bumpScale: 0.4, metalness: 0.15, roughness: 0.45 }),
    enamel: solid({ color: 0xfff0d2, map: metal.map, bumpMap: metal.relief, bumpScale: 0.3, roughness: 0.4 }),
    wood: solid({ color: 0xffffff, map: oak.map, bumpMap: oak.relief, bumpScale: 1.2, roughness: 0.62 }),
    wall: solid({ color: 0x8a7a6c, map: wallMap, bumpMap: wallRelief, bumpScale: 2, roughness: 0.94 }),
    stone: solid({ color: 0xb9aa97, map: blocks.map, bumpMap: blocks.relief, bumpScale: 1.2, roughness: 0.9 }),
    gauge: solid({ color: 0xffffff, map: gaugeTexture(kit, MARKS), roughness: 0.55, metalness: 0.1 }),
    glass: solid({ color: 0xffffff, map: glassTexture(kit), emissive: 0x9fd8d4, emissiveIntensity: 0.12, transparent: true, roughness: 0.05, metalness: 0.1, depthWrite: false }),
    pipe: solid({ color: 0x1fa3ad, emissive: 0x0b5560, emissiveIntensity: 0.9, transparent: true, opacity: 0.72, roughness: 0.12, normalMap: ripples, depthWrite: false }),
    water: new WaterRoom(MOST_WATERS, ripples),
    drop: solid({ color: 0xbdfaf2, normalMap: ripples, emissive: 0x6be8e0, emissiveIntensity: 1.3, roughness: 0.2 }),
    ghost: solid({ color: 0xffd58a, emissive: 0xffa632, emissiveIntensity: 1.1, roughness: 0.4 }),
    under: solid({ color: 0x050302, alphaMap: blobTexture(kit), transparent: true, opacity: 0.8, roughness: 1, envMapIntensity: 0, depthWrite: false }),
    ripples,
  };
}
