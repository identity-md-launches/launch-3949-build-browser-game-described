// Tells a click from the start of a drag. Where the browser does not capture the
// mouse, the player holds a button and drags to pick an arrow, and that same
// button is Turn or Call. So a press waits a moment: if the view is dragged it was
// only a drag, and if it is let go, or held still, it was the action.
//
// Nothing waits once it is known that no drag can follow: the mouse has moved the
// view with no button held (then it is captured), or the arrow is picked with keys
// by a player who has not dragged. Touch buttons and controllers never wait. The
// kit reports F and the mouse button as one, so this is learned from what is moved.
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
  /** The mouse has moved the view with no button held. */
  private captured = false;
  /** An arrow has been picked with keys. */
  private keys = false;
  /** The mouse has been dragged with a button held. */
  private drags = false;
  /** The button now held is dragging the view. */
  dragging = false;

  /** Drops the press in progress. What is known of how the player picks stays. */
  reset(): void {
    this.waiting = null;
    this.down = false;
    this.dragging = false;
  }

  /** Play has stopped, and the mouse was let go with it. The browser may not capture it again. */
  release(): void {
    this.captured = false;
  }

  /** Reads one frame of input. The action that is due, if one is. */
  update(dt: number, input: InputState): Click | null {
    const down = input.held('primary') || input.held('secondary');
    const was = this.down;
    this.down = down;
    const desk = input.device === 'keyboard';
    // The frame a button is let go may still carry the end of its drag, so it says nothing.
    if (desk && !down && !was && input.look.x !== 0) this.captured = true;
    if (desk && input.move.x !== 0) this.keys = true;
    if (!down) this.dragging = false;

    if (this.waiting !== null) {
      this.age += dt;
      if (this.slips(input.look.x)) {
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
    if (click === null) {
      // A press that did not wait can still turn into a drag. From then on they do wait.
      if (desk && down && !this.captured && this.slips(input.look.x)) this.dragging = true;
      return null;
    }
    this.slid = 0;
    if (!desk || this.captured || (this.keys && !this.drags)) return click;
    this.age = 0;
    if (this.slips(input.look.x)) this.dragging = true;
    else this.waiting = click;
    return null;
  }

  /** Adds to the drag of the button now held. True once it has gone too far for a click. */
  private slips(look: number): boolean {
    this.slid += look;
    if (Math.abs(this.slid) <= SLIP) return false;
    this.drags = true;
    return true;
  }
}
