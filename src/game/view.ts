// The camera: fixed, side-on, a little above the lock. It frames the whole lock
// inside whatever part of the view the kit leaves free, in any shape of view.
import * as THREE from 'three';
import type { HudLayout, Rect } from '../platform/kit/types';
import { HIGH, LOW } from './board';

/** Height of the strip under the lock kept for the key prompts, in view pixels. */
export const PROMPT = 40;
const FOV = 30;
const PITCH = 0.085;
const FACE = 0.8;

interface Frame { scale: number; x: number; y: number }

export class View {
  readonly camera = new THREE.PerspectiveCamera(FOV, 16 / 9, 1, 160);
  private frame: Frame = { scale: 60, x: 0, y: 0 };
  private settled = false;
  private readonly point = new THREE.Vector3();
  private width = 1;
  private height = 1;

  /** Frame without easing the next time `update` runs. */
  jump(): void {
    this.settled = false;
  }

  /** World units across the view, at the front of the lock. */
  get across(): number {
    return this.width / this.frame.scale;
  }

  /** World height of a row of the view, at a depth behind the front of the lock. */
  heightOf(row: number, z: number): number {
    const distance = this.distance();
    const reach = (distance + (FACE - z)) / distance;
    const eye = (HIGH + LOW) / 2 + Math.sin(PITCH) * distance;
    const front = (HIGH + LOW) / 2 + (this.frame.y - row) / this.frame.scale;
    return eye + (front - eye) * reach;
  }

  private distance(): number {
    return this.height / 2 / Math.tan(THREE.MathUtils.degToRad(FOV / 2)) / this.frame.scale;
  }

  /** `keys`: a run is on, so room is kept under the lock for the key prompts. */
  update(dt: number, layout: HudLayout, free: Rect, boardWidth: number, fog: THREE.Fog, keys: boolean): void {
    this.width = layout.width;
    this.height = layout.height;
    const margin = layout.shape === 'upright' ? 8 : 20;
    const prompt = !keys ? 0 : layout.touch ? 8 : PROMPT;
    const wide = Math.max(40, free.right - free.left - margin * 2);
    const tall = Math.max(40, free.bottom - free.top - prompt - (keys ? 12 : 0));
    const scale = Math.min(wide / boardWidth, tall / (HIGH - LOW), 120);
    const goal: Frame = { scale, x: (free.left + free.right) / 2, y: free.top + (keys ? 6 : 0) + tall / 2 };
    const ease = this.settled ? 1 - Math.exp(-dt * 4) : 1;
    this.settled = true;
    const f = this.frame;
    this.frame = { scale: f.scale + (goal.scale - f.scale) * ease, x: f.x + (goal.x - f.x) * ease, y: f.y + (goal.y - f.y) * ease };

    const distance = this.distance();
    const middle = (HIGH + LOW) / 2;
    this.camera.position.set(0, middle + Math.sin(PITCH) * distance, FACE + Math.cos(PITCH) * distance);
    this.camera.lookAt(0, middle, FACE);
    this.camera.setViewOffset(this.width, this.height, this.width / 2 - this.frame.x, this.height / 2 - this.frame.y, this.width, this.height);
    this.camera.updateMatrixWorld();
    // The haze starts behind the lock however far off the camera stands.
    fog.near = distance + 1;
    fog.far = distance + 26;
  }

  /** Where a point of the world falls in the view, in pixels. */
  project(x: number, y: number, z: number): { x: number; y: number } {
    this.point.set(x, y, z).project(this.camera);
    return { x: (this.point.x * 0.5 + 0.5) * this.width, y: (0.5 - this.point.y * 0.5) * this.height };
  }
}
