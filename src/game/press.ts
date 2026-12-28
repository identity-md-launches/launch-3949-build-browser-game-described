// Tells a click from the start of a drag. Where the browser does not capture the
// mouse, the player holds a button and drags to pick an arrow, and that same
// button is Turn or Call. So a press waits a moment: if the view is dragged it was
// only a drag, and if it is let go, or held still, it was the action.
//
// Nothing waits when the mouse has just moved the view with no button held (then it
// is captured), nor for touch buttons and controllers.
import type { InputState } from '../platform/kit/types';

type Click = 'primary' | 'secondary';
const CLICKS: readonly Click[] = ['primary', 'secondary'];
/** Seconds a still press may last before it counts as the action. */
const PATIENCE = 0.2;
/** Look change that makes a press a drag, in radians: about eight pixels of mouse. */
const SLIP = 0.02;

export class Press {
  private waiting: Click | null = null;
  private age = 0;
  private slid = 0;
  private down = false;
  private captured = false;
  /** The button now held is dragging the view. */
  dragging = false;

  reset(): void {
    this.waiting = null;
    this.down = false;
    this.captured = false;
    this.dragging = false;
  }

  /** Reads one frame of input. The action that is due, if one is. */
  update(dt: number, input: InputState): Click | null {
    const down = input.held('primary') || input.held('secondary');
    const was = this.down;
    this.down = down;
    // The frame a button is let go may still carry the end of its drag, so it says nothing.
    if (!down && !was && input.look.x !== 0) this.captured = true;
    if (!down) this.dragging = false;

    if (this.waiting !== null) {
      this.age += dt;
      this.slid += input.look.x;
      if (Math.abs(this.slid) > SLIP) {
        this.waiting = null;
        this.dragging = down;
        return null;
      }
      const other = input.pressed('jump') || input.pressed('dash') || input.pressed('use') || input.move.x !== 0;
      if (input.held(this.waiting) && this.age < PATIENCE && !other) return null;
      const due = this.waiting;
      this.waiting = null;
      return due;
    }
    const click = CLICKS.find((action) => input.pressed(action)) ?? null;
    if (click === null) return null;
    const sure = input.device !== 'keyboard' || this.captured;
    this.captured = false;
    if (sure) return click;
    this.waiting = click;
    this.age = 0;
    this.slid = input.look.x;
    if (Math.abs(this.slid) > SLIP) { this.waiting = null; this.dragging = true; }
    return null;
  }
}
