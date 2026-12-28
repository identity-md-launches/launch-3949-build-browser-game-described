// Every texture in the game is painted here, in code, when the game starts.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';

export type Rgb = readonly [number, number, number];

/** Small repeatable random number generator, so the tower is the same every visit. */
export function makeRng(seed: number): () => number {
  let s = seed >>> 0;
  return () => {
    s = (s + 0x6d2b79f5) >>> 0;
    let t = s;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tiling noise, `size` square, values 0 to 1. The two periods set how long the grain runs each way. */
function noise(size: number, periodX: number, periodY: number, octaves: number, seed: number): Float32Array {
  const out = new Float32Array(size * size);
  const rand = makeRng(seed);
  let amp = 0.5;
  let total = 0;
  let px = periodX;
  let py = periodY;
  for (let o = 0; o < octaves; o += 1) {
    const lattice = new Float32Array(px * py);
    for (let i = 0; i < lattice.length; i += 1) lattice[i] = rand();
    for (let y = 0; y < size; y += 1) {
      const fy = (y / size) * py;
      const y0 = Math.floor(fy) % py;
      const y1 = (y0 + 1) % py;
      const ry = fy - Math.floor(fy);
      const ty = ry * ry * (3 - 2 * ry);
      for (let x = 0; x < size; x += 1) {
        const fx = (x / size) * px;
        const x0 = Math.floor(fx) % px;
        const x1 = (x0 + 1) % px;
        const rx = fx - Math.floor(fx);
        const tx = rx * rx * (3 - 2 * rx);
        const a = lattice[y0 * px + x0];
        const b = lattice[y0 * px + x1];
        const c = lattice[y1 * px + x0];
        const d = lattice[y1 * px + x1];
        out[y * size + x] += amp * (a + (b - a) * tx + (c - a) * ty + (a - b - c + d) * tx * ty);
      }
    }
    total += amp;
    amp *= 0.5;
    px *= 2;
    py *= 2;
  }
  for (let i = 0; i < out.length; i += 1) out[i] /= total;
  return out;
}

export function context(canvas: HTMLCanvasElement): CanvasRenderingContext2D {
  return canvas.getContext('2d') as CanvasRenderingContext2D;
}

function finish(canvas: HTMLCanvasElement, colour: boolean, repeat = true): THREE.CanvasTexture {
  const texture = new THREE.CanvasTexture(canvas);
  if (repeat) {
    texture.wrapS = THREE.RepeatWrapping;
    texture.wrapT = THREE.RepeatWrapping;
  }
  if (colour) texture.colorSpace = THREE.SRGBColorSpace;
  texture.anisotropy = 8;
  return texture;
}

/** Paints a square texture a pixel at a time. */
function paint(kit: Kit, size: number, colour: boolean, at: (i: number, x: number, y: number) => Rgb): THREE.CanvasTexture {
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  for (let i = 0; i < size * size; i += 1) {
    const [r, g, b] = at(i, i % size, Math.floor(i / size));
    image.data[i * 4] = r;
    image.data[i * 4 + 1] = g;
    image.data[i * 4 + 2] = b;
    image.data[i * 4 + 3] = 255;
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, colour);
}

/** A surface: its colour, and the same marks as height for the light to catch. */
export interface Surface {
  readonly map: THREE.CanvasTexture;
  readonly relief: THREE.CanvasTexture;
}

const mix = (a: Rgb, b: Rgb, t: number): Rgb => [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t, a[2] + (b[2] - a[2]) * t];
const grey = (v: number): Rgb => [v * 255, v * 255, v * 255];

/** Brushed metal: fine lines one way, tarnish in patches. Near white, so the material's colour tints it. */
export function metalSurface(kit: Kit): Surface {
  const size = 256;
  const lines = noise(size, 4, 64, 2, 5);
  const patch = noise(size, 3, 3, 4, 9);
  return {
    map: paint(kit, size, true, (i) => mix([250, 246, 238], [150, 138, 118], Math.min(1, Math.max(0, patch[i] * 1.7 - 0.6)) * 0.6 + (lines[i] - 0.5) * 0.13)),
    relief: paint(kit, size, false, (i) => grey(lines[i] * 0.28 + patch[i] * 0.72)),
  };
}

/** Oiled oak: long grain with darker rings. */
export function woodSurface(kit: Kit): Surface {
  const size = 512;
  const grain = noise(size, 2, 48, 3, 21);
  const warp = noise(size, 2, 5, 3, 33);
  const ring = (i: number, y: number): number => 0.5 + 0.5 * Math.sin((y / size) * Math.PI * 2 * 9 + warp[i] * 16);
  return {
    map: paint(kit, size, true, (i, _x, y) => mix([136, 97, 62], [66, 44, 28], ring(i, y) * 0.55 + grain[i] * 0.45)),
    relief: paint(kit, size, false, (i, _x, y) => grey(0.4 + ring(i, y) * 0.2 + grain[i] * 0.4)),
  };
}

/** Coursed blocks: the tower wall, the canal beds and the shelves. */
export function stoneSurface(kit: Kit): Surface {
  const size = 512;
  const rows = 6;
  const across = 4;
  const body = noise(size, 5, 5, 5, 41);
  const grit = noise(size, 48, 48, 2, 43);
  const rand = makeRng(47);
  const tones = Array.from({ length: rows * across }, () => rand());
  /** 0 in the joint, 1 on the face of a block, and which block. */
  const block = (i: number, x: number, y: number): [number, number] => {
    const row = Math.floor((y / size) * rows);
    const along = ((x / size) * across + (row % 2) * 0.5 + across) % across;
    const inX = along - Math.floor(along);
    const inY = (y / size) * rows - row;
    const edge = Math.min(inX * 1.5, (1 - inX) * 1.5, inY, 1 - inY) + (body[i] - 0.5) * 0.05;
    return [Math.min(1, Math.max(0, (edge - 0.02) / 0.06)), row * across + Math.floor(along)];
  };
  return {
    map: paint(kit, size, true, (i, x, y) => {
      const [face, which] = block(i, x, y);
      const stone = mix([104, 98, 92], [160, 148, 132], body[i] * 0.7 + tones[which] * 0.3);
      return mix([42, 38, 36], mix(stone, [80, 74, 68], grit[i] * 0.5), face);
    }),
    relief: paint(kit, size, false, (i, x, y) => grey(block(i, x, y)[0] * 0.7 + body[i] * 0.2 + grit[i] * 0.1)),
  };
}

/** Ripples, as a normal map that tiles. */
export function rippleNormals(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const h = noise(size, 5, 5, 3, 61);
  const at = (x: number, y: number): number => h[((y + size) % size) * size + ((x + size) % size)];
  return paint(kit, size, false, (_i, x, y) => {
    const dx = (at(x - 1, y) - at(x + 1, y)) * 7;
    const dy = (at(x, y - 1) - at(x, y + 1)) * 7;
    const length = Math.hypot(dx, dy, 1);
    return [(dx / length * 0.5 + 0.5) * 255, (dy / length * 0.5 + 0.5) * 255, (1 / length * 0.5 + 0.5) * 255];
  });
}

/** The back of a chamber: a scale from 0 at the bottom to `marks` at the top. */
export function gaugeTexture(kit: Kit, marks: number): THREE.CanvasTexture {
  const width = 256;
  const step = 96;
  const canvas = kit.canvas2d(width, step * marks);
  const ctx = context(canvas);
  const shade = ctx.createLinearGradient(0, 0, width, 0);
  shade.addColorStop(0, '#13242a');
  shade.addColorStop(0.5, '#1d343a');
  shade.addColorStop(1, '#13242a');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, width, canvas.height);
  ctx.font = '700 38px Georgia, serif';
  ctx.textBaseline = 'middle';
  for (let mark = 0; mark <= marks; mark += 1) {
    const y = canvas.height - mark * step;
    ctx.fillStyle = 'rgba(226, 190, 122, 0.78)';
    ctx.fillRect(0, y - 2, width, 4);
    if (mark === marks) continue;
    ctx.fillStyle = 'rgba(226, 190, 122, 0.4)';
    ctx.fillRect(0, y - step / 2 - 1, 30, 2);
    ctx.fillRect(width - 30, y - step / 2 - 1, 30, 2);
    if (mark > 0) {
      ctx.fillStyle = 'rgba(240, 214, 160, 0.92)';
      ctx.fillText(String(mark), 12, y - 24);
    }
  }
  return finish(canvas, true, false);
}

const NUMERALS = ['XII', 'I', 'II', 'III', 'IIII', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI'];

/** The clock: opal glass with painted hours. */
export function clockTexture(kit: Kit): THREE.CanvasTexture {
  const size = 1024;
  const half = size / 2;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const glow = ctx.createRadialGradient(half, half * 1.1, 40, half, half, half);
  glow.addColorStop(0, '#fff0c9');
  glow.addColorStop(0.65, '#efcf8e');
  glow.addColorStop(1, '#a97a3c');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, size, size);
  ctx.strokeStyle = '#2a1c10';
  ctx.fillStyle = '#2a1c10';
  ctx.lineWidth = 6;
  for (const radius of [0.95, 0.86, 0.55]) {
    ctx.beginPath();
    ctx.arc(half, half, half * radius, 0, Math.PI * 2);
    ctx.stroke();
  }
  for (let minute = 0; minute < 60; minute += 1) {
    const a = (minute / 60) * Math.PI * 2;
    ctx.lineWidth = minute % 5 === 0 ? 14 : 5;
    ctx.beginPath();
    ctx.moveTo(half + Math.sin(a) * half * 0.86, half - Math.cos(a) * half * 0.86);
    ctx.lineTo(half + Math.sin(a) * half * 0.95, half - Math.cos(a) * half * 0.95);
    ctx.stroke();
  }
  ctx.font = '700 104px Georgia, serif';
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  NUMERALS.forEach((text, hour) => {
    const a = (hour / 12) * Math.PI * 2;
    ctx.save();
    ctx.translate(half + Math.sin(a) * half * 0.7, half - Math.cos(a) * half * 0.7);
    ctx.rotate(a);
    ctx.fillText(text, 0, 0);
    ctx.restore();
  });
  return finish(canvas, true, false);
}

/** Clean glass: almost nothing, with soft streaks where a window lies on it. The strength is in the alpha. */
export function glassTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const canvas = kit.canvas2d(size, size);
  const ctx = context(canvas);
  const image = ctx.createImageData(size, size);
  const smear = noise(size, 4, 4, 3, 71);
  for (let i = 0; i < size * size; i += 1) {
    const x = i % size;
    const y = Math.floor(i / size);
    const along = ((x + y) / size) % 1; // tiles, because it wraps on both sides
    const streak = Math.max(0, 1 - Math.abs(along - 0.3) / 0.09) * 0.75 + Math.max(0, 1 - Math.abs(along - 0.46) / 0.025) * 0.5;
    image.data[i * 4] = 214;
    image.data[i * 4 + 1] = 240;
    image.data[i * 4 + 2] = 238;
    image.data[i * 4 + 3] = 12 + smear[i] * 12 + streak * 26;
  }
  ctx.putImageData(image, 0, 0);
  return finish(canvas, true);
}

/** Banks of cloud over a pale horizon. Tiles from side to side, so it can drift. */
export function skyTexture(kit: Kit): THREE.CanvasTexture {
  const size = 256;
  const bank = noise(size, 3, 6, 5, 83);
  return paint(kit, size, true, (i, _x, y) => {
    const up = 1 - y / size;
    const clear = mix([255, 226, 170], [58, 92, 122], Math.min(1, up * 1.25));
    const cloud = Math.min(1, Math.max(0, bank[i] * 3.2 - 1.45)) * (0.35 + 0.65 * Math.min(1, up * 1.6));
    return mix(clear, mix([255, 214, 160], [172, 128, 112], up), cloud * 0.85);
  });
}

/** Roofs against the sky, with lamps in some of the windows. Only the lamps have colour. */
export function cityTexture(kit: Kit): THREE.CanvasTexture {
  const width = 256;
  const height = 400;
  const canvas = kit.canvas2d(width, height);
  const ctx = context(canvas);
  ctx.clearRect(0, 0, width, height);
  const rand = makeRng(91);
  for (let x = -10; x < width;) {
    const w = 24 + rand() * 34;
    const h = 60 + rand() * 90;
    const y = height - h;
    ctx.fillStyle = '#0a0806';
    ctx.fillRect(x, y, w, h);
    ctx.beginPath();
    ctx.moveTo(x - 3, y);
    ctx.lineTo(x + w / 2, y - 12 - rand() * 26);
    ctx.lineTo(x + w + 3, y);
    ctx.fill();
    ctx.fillRect(x + w * 0.7, y - 22, 6, 24);
    ctx.fillStyle = '#ffffff';
    for (let row = 0; row < 5; row += 1) for (let col = 0; col < 3; col += 1) if (rand() > 0.62) ctx.fillRect(x + 6 + col * (w / 3.4), y + 12 + row * 18, 4, 7);
    x += w - 1;
  }
  return finish(canvas, true, false);
}

/** A soft round spot, white on black, for steam, sparks, dust and the dark under things. */
export function blobTexture(kit: Kit): THREE.CanvasTexture {
  const size = 64;
  return paint(kit, size, false, (_i, x, y) => {
    const far = Math.min(1, Math.hypot(x - 31.5, y - 31.5) / 31);
    return grey(Math.pow(1 - far, 1.7));
  });
}

/** A shaft of light: soft at both sides, strongest where it comes in. */
export function shaftTexture(kit: Kit): THREE.CanvasTexture {
  const size = 128;
  const streak = noise(size, 9, 1, 3, 97);
  const texture = paint(kit, size, true, (i, x, y) => {
    const side = Math.pow(Math.sin((x / (size - 1)) * Math.PI), 1.6);
    const down = y / (size - 1);
    return grey(side * Math.pow(1 - down, 1.5) * Math.min(1, down * 7) * (0.45 + streak[i] * 0.7));
  });
  texture.wrapS = THREE.ClampToEdgeWrapping;
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}

/** Shadow that thins from the top down. */
export function ceilingTexture(kit: Kit): THREE.CanvasTexture {
  const size = 64;
  const texture = paint(kit, size, false, (_i, _x, y) => {
    const up = 1 - y / (size - 1);
    return grey(up * up * (3 - 2 * up));
  });
  texture.wrapT = THREE.ClampToEdgeWrapping;
  return texture;
}
