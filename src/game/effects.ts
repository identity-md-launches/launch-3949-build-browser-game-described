// Spray, bubbles, steam, sparks and flashes: the quick answer to every move. A
// pool of drops, a pool of soft glows and one lamp serve the whole lock, so
// nothing is made while the player plays.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Materials } from './materials';
import { blobTexture } from './textures';

const POOL = 110;
const GLOWS = 160;
const GRAVITY = 7.5;

interface Drop { x: number; y: number; z: number; vx: number; vy: number; age: number; life: number; size: number }
/** A soft spot of added light. It grows from one size to another and fades as it goes. */
interface Glow { x: number; y: number; z: number; vx: number; vy: number; fall: number; age: number; life: number; from: number; to: number; r: number; g: number; b: number }

export class Effects {
  private readonly haze: THREE.InstancedMesh;
  private readonly glows: Glow[] = [];
  private readonly tint = new THREE.Color();
  private nextGlow = 0;
  private lit = true;
  private readonly mesh: THREE.InstancedMesh;
  private readonly drops: Drop[] = [];
  private readonly lamp = new THREE.PointLight(0xffffff, 0, 6, 1.6);
  private readonly dummy = new THREE.Object3D();
  private next = 0;
  private power = 0;
  private busy = true;

  constructor(private readonly kit: Kit, scene: THREE.Scene, materials: Materials) {
    this.mesh = new THREE.InstancedMesh(new THREE.SphereGeometry(1, 8, 6), materials.drop, POOL);
    this.mesh.frustumCulled = false;
    this.mesh.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < POOL; i += 1) this.drops.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, age: 1, life: 1, size: 0 });
    const soft = new THREE.MeshBasicMaterial({ map: blobTexture(kit), transparent: true, blending: THREE.AdditiveBlending, depthWrite: false, fog: false });
    this.haze = new THREE.InstancedMesh(new THREE.PlaneGeometry(1, 1), soft, GLOWS);
    this.haze.frustumCulled = false;
    this.haze.renderOrder = 6;
    this.haze.instanceMatrix.setUsage(THREE.DynamicDrawUsage);
    for (let i = 0; i < GLOWS; i += 1) {
      this.glows.push({ x: 0, y: 0, z: 0, vx: 0, vy: 0, fall: 0, age: 1, life: 1, from: 0, to: 0, r: 0, g: 0, b: 0 });
      this.haze.setColorAt(i, this.tint.setRGB(0, 0, 0));
    }
    scene.add(this.mesh, this.haze, this.lamp);
  }

  /** Drops thrown up from a point. `spread` is how wide they start, `lift` how fast they rise. */
  splash(x: number, y: number, count: number, spread: number, lift: number): void {
    if (this.kit.reducedMotion) return;
    const amount = this.kit.quality === 'low' ? Math.ceil(count / 2) : count;
    for (let i = 0; i < amount; i += 1) {
      const drop = this.drops[this.next];
      this.next = (this.next + 1) % POOL;
      const side = Math.random() * 2 - 1;
      drop.x = x + side * spread;
      drop.y = y;
      drop.z = 0.2 + Math.random() * 0.55;
      drop.vx = side * 0.8;
      drop.vy = lift * (0.55 + Math.random() * 0.6);
      drop.age = -Math.random() * 0.08;
      drop.life = (2 * drop.vy) / GRAVITY;
      drop.size = 0.022 + Math.random() * 0.034;
    }
    this.busy = true;
  }

  /** One drop let go from a spout, falling to the water below it. */
  drip(x: number, from: number, to: number): void {
    if (this.kit.reducedMotion || from - to < 0.05) return;
    const drop = this.drops[this.next];
    this.next = (this.next + 1) % POOL;
    drop.x = x;
    drop.y = from;
    drop.z = 0.98;
    drop.vx = 0;
    drop.vy = 0;
    drop.age = 0;
    drop.life = Math.sqrt((2 * (from - to)) / GRAVITY);
    drop.size = 0.05;
    this.busy = true;
  }

  private glow(x: number, y: number, z: number, vx: number, vy: number, fall: number, life: number, from: number, to: number, r: number, g: number, b: number, wait = 0): void {
    const spot = this.glows[this.nextGlow];
    this.nextGlow = (this.nextGlow + 1) % GLOWS;
    Object.assign(spot, { x, y, z, vx, vy, fall, age: -wait, life, from, to, r, g, b });
    this.lit = true;
  }

  private few(count: number): number {
    return this.kit.reducedMotion ? 0 : this.kit.quality === 'low' ? Math.ceil(count / 2) : count;
  }

  /** Steam let off at a point: from a funnel, or a valve. */
  steam(x: number, y: number, z: number, count: number, drift = 0): void {
    for (let i = this.few(count); i > 0; i -= 1) {
      this.glow(x, y, z, drift + (Math.random() - 0.5) * 0.3, 0.5 + Math.random() * 0.5, -0.12, 1.1 + Math.random() * 0.8, 0.12, 0.6 + Math.random() * 0.4, 0.17, 0.155, 0.135, i * 0.06);
    }
  }

  /** Bubbles that climb to the surface where water comes in. */
  bubbles(x: number, from: number, to: number, count: number): void {
    const rise = to - from;
    if (rise < 0.1) return;
    for (let i = this.few(count); i > 0; i -= 1) {
      const speed = 1.2 + Math.random() * 1.1;
      const size = 0.05 + Math.random() * 0.07;
      this.glow(x + (Math.random() - 0.5) * 0.3, from, 0.62, (Math.random() - 0.5) * 0.35, speed, 0, rise / speed, size, size * 1.4, 0.3, 0.6, 0.56, i * 0.05);
    }
  }

  /** Bright sparks thrown out from a point. */
  sparks(x: number, y: number, count: number, wait = 0): void {
    for (let i = this.few(count); i > 0; i -= 1) {
      const angle = Math.random() * Math.PI * 2;
      const force = 1.2 + Math.random() * 2.6;
      this.glow(x, y, 0.5, Math.cos(angle) * force, Math.sin(angle) * force + 1.3, 2.8, 0.9 + Math.random() * 0.8, 0.17, 0.05, 2.4, 1.35, 0.45, wait + Math.random() * 0.08);
    }
  }

  /** A lamp that flares at a point and dies away. */
  flash(x: number, y: number, colour: number, power: number): void {
    if (this.kit.reducedMotion) return;
    this.lamp.position.set(x, y, 1.9);
    this.lamp.color.set(colour);
    this.power = power;
  }

  update(dt: number): void {
    this.power *= Math.exp(-dt * 5);
    this.lamp.intensity = this.power < 0.02 ? 0 : this.power;
    this.drift(dt);
    if (!this.busy) return;
    this.busy = false;
    this.drops.forEach((drop, i) => {
      const alive = drop.age < drop.life;
      if (alive) {
        this.busy = true;
        drop.age += dt;
        if (drop.age > 0) {
          drop.vy -= GRAVITY * dt;
          drop.x += drop.vx * dt;
          drop.y += drop.vy * dt;
        }
      }
      this.dummy.position.set(drop.x, drop.y, drop.z);
      this.dummy.scale.setScalar(alive && drop.age > 0 ? drop.size : 0);
      this.dummy.updateMatrix();
      this.mesh.setMatrixAt(i, this.dummy.matrix);
    });
    this.mesh.instanceMatrix.needsUpdate = true;
  }

  private drift(dt: number): void {
    if (!this.lit) return;
    this.lit = false;
    this.glows.forEach((spot, i) => {
      let size = 0;
      let left = 0;
      if (spot.age < spot.life) {
        this.lit = true;
        spot.age += dt;
        if (spot.age > 0) {
          spot.vy -= spot.fall * dt;
          spot.x += spot.vx * dt;
          spot.y += spot.vy * dt;
          const t = Math.min(1, spot.age / spot.life);
          size = spot.from + (spot.to - spot.from) * t;
          left = Math.min(1, t * 8) * (1 - t);
        }
      }
      this.dummy.position.set(spot.x, spot.y, spot.z);
      this.dummy.scale.setScalar(size);
      this.dummy.updateMatrix();
      this.haze.setMatrixAt(i, this.dummy.matrix);
      this.haze.setColorAt(i, this.tint.setRGB(spot.r * left, spot.g * left, spot.b * left));
    });
    this.haze.instanceMatrix.needsUpdate = true;
    if (this.haze.instanceColor) this.haze.instanceColor.needsUpdate = true;
  }
}
