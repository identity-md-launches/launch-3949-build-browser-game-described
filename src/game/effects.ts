// Spray and flashes: the quick answer to every move. One pool of drops and one
// lamp serve the whole lock, so nothing is made while the player plays.
import * as THREE from 'three';
import type { Kit } from '../platform/kit/types';
import type { Materials } from './materials';

const POOL = 110;
const GRAVITY = 7.5;

interface Drop { x: number; y: number; z: number; vx: number; vy: number; age: number; life: number; size: number }

export class Effects {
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
    scene.add(this.mesh, this.lamp);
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
}
