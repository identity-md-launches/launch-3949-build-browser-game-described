// What the game draws over the view: the height of every stretch of water, the
// sign between the two each boat has to join, the count of the leak, a mark over
// the chosen boat, and the keys. All of it stands inside the part of the view
// the kit's layout reports as free.
import type { HudLayout, InputState } from '../platform/kit/types';
import type { Board } from './board';
import { DRAUGHT, heightAt, leaking, sail, type Block, type Level, type LockState } from './rules';
import { PROMPT, type View } from './view';
import { context } from './textures';

export const INK = '#f6ead2';
export const ACCENT = '#efb64f';
export const SURFACE = '#11181a';
const OPEN = '#8ff0c4';
const LEAK = '#8fe6f0';
const PLATE = 'rgba(12, 17, 19, 0.9)';
const EDGE = 'rgba(239, 182, 79, 0.55)';
const FACE = 'ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';

export interface Reading {
  readonly level: Level;
  readonly state: LockState;
  /** The boat that Sail and Call speak to. */
  readonly chosen: number;
  /** Where the chosen boat floats this moment, in the board's own space. */
  readonly boatX: number;
  readonly canUndo: boolean;
  readonly canRestart: boolean;
  /** The gate ahead of the chosen boat is open. */
  readonly open: boolean;
  /** Only the other boat's gate is open: Call is the way to it. */
  readonly otherOpen: boolean;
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
    { keys: pad ? 'LT' : 'G', text: 'Call boat', tone: reading.otherOpen ? 'bright' : 'plain' },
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
    this.leak(view, board, reading);
    this.pointer(layout, view, board, reading);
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
    const { level, state, chosen } = reading;
    const pixels = view.project(1, 0, 0.8).x - view.project(0, 0, 0.8).x;
    const h = Math.max(20, Math.min(34, pixels * 0.52));
    const w = h * 1.12;
    const count = level.chambers.length;
    const from = state.boats[chosen];
    const open = sail(level, state, chosen).next !== null;
    for (let place = -1; place <= count; place += 1) {
      const at = view.project(board.centre(place), 0.34, 0.8);
      const near = from < count && (place === from || place === from + 1);
      const tone = near ? (open ? OPEN : ACCENT) : INK;
      this.plate(at.x, at.y, w, h, PLATE, near ? tone : 'rgba(246, 234, 210, 0.28)');
      ctx.fillStyle = tone;
      ctx.font = `700 ${Math.round(h * 0.68)}px ${FACE}`;
      ctx.fillText(String(heightAt(level, state, place)), at.x, at.y + 1);
    }
    // The chosen boat's sign last, so it is on top where both boats wait at one gate.
    state.boats.forEach((_place, boat) => { if (boat !== chosen) this.sign(view, board, reading, boat, h * 0.4, false); });
    this.sign(view, board, reading, chosen, h * 0.4, true);
  }

  /** Between the two stretches a boat has to join: equal, or not equal yet. */
  private sign(view: View, board: Board, reading: Reading, boat: number, r: number, chosen: boolean): void {
    const { ctx } = this;
    const { level, state } = reading;
    const place = state.boats[boat];
    if (place >= level.chambers.length) return;
    const attempt = sail(level, state, boat);
    if (attempt.block === 'behind') return;
    const open = attempt.next !== null;
    const at = view.project(board.wallX(place + 1), 0.34, 0.8);
    ctx.beginPath();
    ctx.arc(at.x, at.y, r, 0, Math.PI * 2);
    ctx.fillStyle = open ? OPEN : PLATE;
    ctx.fill();
    ctx.lineWidth = 1.5;
    ctx.strokeStyle = open ? OPEN : chosen ? EDGE : 'rgba(246, 234, 210, 0.45)';
    ctx.stroke();
    ctx.strokeStyle = open ? SURFACE : chosen ? ACCENT : INK;
    ctx.lineWidth = Math.max(1.5, r * 0.2);
    ctx.beginPath();
    for (const dy of [-0.22, 0.22]) {
      ctx.moveTo(at.x - r * 0.48, at.y + r * dy);
      ctx.lineTo(at.x + r * 0.48, at.y + r * dy);
    }
    if (!open) {
      ctx.moveTo(at.x - r * 0.3, at.y + r * 0.6);
      ctx.lineTo(at.x + r * 0.3, at.y - r * 0.6);
    }
    ctx.stroke();
  }

  /** Under the chamber that leaks: a drop for each move of its count, filled as the moves are made. */
  private leak(view: View, board: Board, reading: Reading): void {
    const { ctx } = this;
    const { level, state } = reading;
    if (!level.leak) return;
    const { chamber, every } = level.leak;
    const pixels = view.project(1, 0, 0.8).x - view.project(0, 0, 0.8).x;
    const r = Math.max(3.4, Math.min(6, pixels * 0.1));
    const step = r * 2.9;
    const under = view.project(board.centre(chamber), 0.34, 0.8).y + Math.max(20, Math.min(34, pixels * 0.52)) / 2;
    const spot = view.project(board.centre(chamber), -0.52, 0.8);
    const at = { x: spot.x, y: Math.max(spot.y, under + r * 2 + 3) }; // clear of the number above it, however small the view
    ctx.globalAlpha = leaking(level, state.water) ? 1 : 0.55;
    this.plate(at.x, at.y, step * every + r * 1.4, r * 4, PLATE, 'rgba(143, 230, 240, 0.5)');
    for (let i = 0; i < every; i += 1) {
      const x = at.x + (i - (every - 1) / 2) * step;
      ctx.beginPath();
      ctx.moveTo(x, at.y - r * 1.35);
      ctx.bezierCurveTo(x + r * 0.5, at.y - r * 0.6, x + r, at.y - r * 0.1, x + r, at.y + r * 0.35);
      ctx.arc(x, at.y + r * 0.35, r, 0, Math.PI);
      ctx.bezierCurveTo(x - r, at.y - r * 0.1, x - r * 0.5, at.y - r * 0.6, x, at.y - r * 1.35);
      if (i < state.drip) { ctx.fillStyle = LEAK; ctx.fill(); }
      ctx.lineWidth = 1.4;
      ctx.strokeStyle = LEAK;
      ctx.stroke();
    }
    ctx.globalAlpha = 1;
  }

  /** With two boats, a mark over the one that Sail speaks to. */
  private pointer(layout: HudLayout, view: View, board: Board, reading: Reading): void {
    const { ctx } = this;
    const { state, chosen } = reading;
    if (state.boats.length < 2 || state.boats[chosen] >= reading.level.chambers.length) return;
    const at = view.project(reading.boatX, board.surfaceAt(reading.boatX) + 1.62, 0.12);
    const y = Math.max(layout.free.top + 14, at.y);
    // On a plate of its own: the brass behind it is as bright as the mark.
    this.plate(at.x, y, 26, 20, PLATE, ACCENT);
    ctx.beginPath();
    ctx.moveTo(at.x - 7, y - 4);
    ctx.lineTo(at.x + 7, y - 4);
    ctx.lineTo(at.x, y + 5);
    ctx.closePath();
    ctx.fillStyle = ACCENT;
    ctx.fill();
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
    if (total(list) > room) list = measure(row.filter((chip) => chip.tone !== 'faint'));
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

/** Why a boat could not sail, in words that say what to do about it. */
export function sailRefusal(level: Level, state: LockState, boat: number, block: Block | null): string {
  if (block === 'taken') return 'The other boat is in the next chamber. Let it out first.';
  if (block === 'behind') return 'The other boat is in front. Sail that one first.';
  if (block === 'aground') return `The next chamber is too shallow. The boat needs ${DRAUGHT} mark of water under it.`;
  const here = heightAt(level, state, state.boats[boat]);
  const ahead = heightAt(level, state, state.boats[boat] + 1);
  return `The gate opens when both sides stand level. Here it is ${here}, ahead it is ${ahead}.`;
}
