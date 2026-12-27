// What the game draws over the view: the height of every stretch of water, the
// sign between the two the boat has to join, and the keys. All of it stands
// inside the part of the view the kit's layout reports as free.
import type { HudLayout, InputState } from '../platform/kit/types';
import type { Board } from './board';
import { DRAUGHT, heightAt, type Level, type LockState } from './rules';
import { PROMPT, type View } from './view';
import { context } from './textures';

export const INK = '#f6ead2';
export const ACCENT = '#efb64f';
export const SURFACE = '#11181a';
const OPEN = '#8ff0c4';
const PLATE = 'rgba(12, 17, 19, 0.9)';
const EDGE = 'rgba(239, 182, 79, 0.55)';
const FACE = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

export interface Reading {
  readonly level: Level;
  readonly state: LockState;
  readonly canUndo: boolean;
  readonly canRestart: boolean;
  /** The gate ahead of the boat is open. */
  readonly open: boolean;
  readonly device: InputState['device'];
  /** False between locks, when only the picture shows. */
  readonly live: boolean;
}

interface Chip { readonly keys: string; readonly text: string; readonly tone: 'plain' | 'bright' | 'faint' }

function chips(reading: Reading): Chip[] {
  const pad = reading.device === 'gamepad';
  return [
    { keys: pad ? 'Stick' : 'A D', text: 'Pick arrow', tone: 'plain' },
    { keys: pad ? 'RT' : 'F', text: 'Turn valve', tone: 'plain' },
    { keys: pad ? 'A' : 'Space', text: 'Sail', tone: reading.open ? 'bright' : 'faint' },
    { keys: pad ? 'B' : 'Shift', text: 'Undo', tone: reading.canUndo ? 'plain' : 'faint' },
    { keys: pad ? 'X' : 'E', text: 'Restart', tone: reading.canRestart ? 'plain' : 'faint' },
  ];
}

export class Overlay {
  private readonly ctx: CanvasRenderingContext2D;

  constructor(private readonly canvas: HTMLCanvasElement) {
    this.ctx = context(canvas);
  }

  clear(): void {
    this.ctx.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  draw(layout: HudLayout, view: View, board: Board, reading: Reading): void {
    this.clear();
    if (!reading.live) return;
    const { ctx } = this;
    const { free } = layout;
    ctx.save();
    ctx.beginPath();
    ctx.rect(free.left, free.top, free.right - free.left, free.bottom - free.top);
    ctx.clip();
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    this.heights(view, board, reading);
    if (!layout.touch) this.prompts(layout, chips(reading));
    ctx.restore();
  }

  private plate(x: number, y: number, w: number, h: number, fill: string, edge: string): void {
    const { ctx } = this;
    ctx.beginPath();
    ctx.roundRect(x - w / 2, y - h / 2, w, h, 6);
    ctx.fillStyle = fill;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = edge;
    ctx.stroke();
  }

  /** One row of numbers under the water, so any two can be compared at a glance. */
  private heights(view: View, board: Board, reading: Reading): void {
    const { ctx } = this;
    const { level, state } = reading;
    const pixels = view.project(1, 0, 0.8).x - view.project(0, 0, 0.8).x;
    const h = Math.max(20, Math.min(34, pixels * 0.52));
    const w = h * 1.12;
    const count = level.chambers.length;
    for (let place = -1; place <= count; place += 1) {
      const at = view.project(board.centre(place), 0.34, 0.8);
      const near = place === state.boat || place === state.boat + 1;
      const tone = near ? (reading.open ? OPEN : ACCENT) : INK;
      this.plate(at.x, at.y, w, h, PLATE, near ? tone : 'rgba(246, 234, 210, 0.28)');
      ctx.fillStyle = tone;
      ctx.font = `700 ${Math.round(h * 0.68)}px ${FACE}`;
      ctx.fillText(String(heightAt(level, state, place)), at.x, at.y + 1);
    }
    if (state.boat >= count) return;
    // Between the two the boat has to join: equal, or not equal yet.
    const at = view.project(board.wallX(state.boat + 1), 0.34, 0.8);
    const r = h * 0.4;
    ctx.beginPath();
    ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
    ctx.fillStyle = reading.open ? OPEN : PLATE;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = reading.open ? OPEN : EDGE;
    ctx.stroke();
    ctx.strokeStyle = reading.open ? SURFACE : ACCENT;
    ctx.lineWidth = Math.max(1.5, r * 0.2);
    ctx.beginPath();
    for (const dy of [-0.22, 0.22]) {
      ctx.moveTo(at.x - r * 0.48, at.y + r * dy);
      ctx.lineTo(at.x + r * 0.48, at.y + r * dy);
    }
    if (!reading.open) {
      ctx.moveTo(at.x - r * 0.3, at.y + r * 0.6);
      ctx.lineTo(at.x + r * 0.3, at.y - r * 0.6);
    }
    ctx.stroke();
  }

  /** The keys, along the foot of the free part. On touch the kit's buttons say it instead. */
  private prompts(layout: HudLayout, row: Chip[]): void {
    const { ctx } = this;
    const { free } = layout;
    const room = free.right - free.left - 24;
    const measure = (list: Chip[]): Array<{ chip: Chip; key: number; text: number }> => list.map((chip) => {
      ctx.font = `700 13px ${FACE}`;
      const key = Math.max(24, ctx.measureText(chip.keys).width + 14);
      ctx.font = `600 14px ${FACE}`;
      return { chip, key, text: ctx.measureText(chip.text).width };
    });
    const total = (list: Array<{ key: number; text: number }>): number => list.reduce((sum, item) => sum + item.key + item.text + 7, 0) + (list.length - 1) * 20;
    let list = measure(row);
    if (total(list) > room) list = measure(row.filter((chip) => chip.tone === 'bright').concat(row.slice(0, 2)));
    if (total(list) > room) list = list.slice(0, 1);
    let x = (free.left + free.right) / 2 - total(list) / 2;
    const y = free.bottom - PROMPT / 2;
    this.plate((free.left + free.right) / 2, y, total(list) + 24, 34, 'rgba(12, 17, 19, 0.82)', 'rgba(246, 234, 210, 0.16)');
    for (const { chip, key, text } of list) {
      ctx.globalAlpha = chip.tone === 'faint' ? 0.55 : 1;
      const bright = chip.tone === 'bright';
      this.plate(x + key / 2, y, key, 22, bright ? OPEN : 'rgba(246, 234, 210, 0.12)', bright ? OPEN : 'rgba(246, 234, 210, 0.5)');
      ctx.font = `700 13px ${FACE}`;
      ctx.fillStyle = bright ? SURFACE : INK;
      ctx.fillText(chip.keys, x + key / 2, y + 1);
      ctx.textAlign = 'left';
      ctx.font = `600 14px ${FACE}`;
      ctx.fillStyle = bright ? OPEN : INK;
      ctx.fillText(chip.text, x + key + 7, y + 1);
      ctx.textAlign = 'center';
      x += key + text + 27;
    }
    ctx.globalAlpha = 1;
  }
}

/** Why the lock did not allow a move, in words that say what to do about it. */
export function sailRefusal(level: Level, state: LockState): string {
  const here = heightAt(level, state, state.boat);
  const ahead = heightAt(level, state, state.boat + 1);
  if (here === ahead) return `The next chamber is too shallow. The boat needs ${DRAUGHT} mark of water under it.`;
  return `The gate opens when both sides stand level. Here it is ${here}, ahead it is ${ahead}.`;
}
