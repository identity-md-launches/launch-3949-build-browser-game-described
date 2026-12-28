// Everything on the lock that never moves by itself is joined into one mesh for
// each material, so a lock of a hundred bars costs a handful of draws. Grain is
// laid on in world units here, so a long rail and a short post have one texture.
import * as THREE from 'three';
import { RoundedBoxGeometry } from 'three/addons/geometries/RoundedBoxGeometry.js';
import { mergeGeometries } from 'three/addons/utils/BufferGeometryUtils.js';

interface Pile { readonly material: THREE.Material; readonly shadow: boolean; readonly order: number; readonly parts: THREE.BufferGeometry[] }

/** Lays a texture over a shape in world units, its grain along the longest side. */
export function grain(geometry: THREE.BufferGeometry, along: number, across: number): THREE.BufferGeometry {
  geometry.computeBoundingBox();
  const size = new THREE.Vector3();
  if (geometry.boundingBox) geometry.boundingBox.getSize(size);
  const at = geometry.getAttribute('position');
  const normal = geometry.getAttribute('normal');
  const uv = geometry.getAttribute('uv');
  for (let i = 0; i < uv.count; i += 1) {
    const x = at.getX(i);
    const y = at.getY(i);
    const z = at.getZ(i);
    const nx = Math.abs(normal.getX(i));
    const ny = Math.abs(normal.getY(i));
    const nz = Math.abs(normal.getZ(i));
    let a = x;
    let b = y;
    let turned = size.y > size.x;
    if (nx > ny && nx > nz) { a = z; turned = size.y > size.z; } else if (ny > nz) { b = z; turned = size.z > size.x; }
    uv.setXY(i, (turned ? b : a) * along, (turned ? a : b) * across);
  }
  return geometry;
}

export class Batch {
  private readonly piles = new Map<string, Pile>();

  /** Adds a shape where it stands. */
  add(material: THREE.Material, geometry: THREE.BufferGeometry, shadow = true, order = 0): void {
    const key = `${material.uuid} ${shadow ? 1 : 0} ${order}`;
    let pile = this.piles.get(key);
    if (!pile) {
      pile = { material, shadow, order, parts: [] };
      this.piles.set(key, pile);
    }
    pile.parts.push(geometry.index ? geometry.toNonIndexed() : geometry);
  }

  /** A bar between two corners, its edges eased so they catch the light unless it is too far off to show. */
  bar(material: THREE.Material, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, along = 0.31, across = 0.83, eased = true): void {
    const w = x1 - x0;
    const h = y1 - y0;
    const d = z1 - z0;
    const ease = Math.min(0.03, Math.min(w, h, d) * 0.3);
    const shape = eased ? new RoundedBoxGeometry(w, h, d, 1, ease) : new THREE.BoxGeometry(w, h, d);
    shape.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    this.add(material, grain(shape, along, across));
  }

  /** A pane between two corners. */
  pane(material: THREE.Material, x0: number, x1: number, y0: number, y1: number, z0: number, z1: number, order: number): void {
    const shape = new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0);
    shape.translate((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
    const at = shape.getAttribute('position');
    const uv = shape.getAttribute('uv');
    for (let i = 0; i < uv.count; i += 1) uv.setXY(i, at.getX(i) * 0.24, at.getY(i) * 0.24);
    this.add(material, shape, false, order);
  }

  /** Joins what was added and puts it in a group. `casts` is false for what no light gets behind. The caller disposes the shapes this returns. */
  build(group: THREE.Object3D, casts = true): THREE.BufferGeometry[] {
    const made: THREE.BufferGeometry[] = [];
    for (const { material, shadow, order, parts } of this.piles.values()) {
      const geometry = mergeGeometries(parts);
      const mesh = new THREE.Mesh(geometry, material);
      mesh.castShadow = shadow && casts;
      mesh.receiveShadow = shadow;
      mesh.renderOrder = order;
      group.add(mesh);
      made.push(geometry);
    }
    this.piles.clear();
    return made;
  }
}
