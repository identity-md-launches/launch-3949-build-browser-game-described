// The arrow the player has picked. Every valve has two, one for each way it can
// send the water, or one where a one-way gate stops the other. They stand in a
// row from left to right. A push of the stick or a held key steps along the row;
// so does a drag of the mouse or thumb.
import type { InputState } from '../platform/kit/types';
import type { Pipe, Way } from './rules';

const PUSH = 0.5;
const FIRST_REPEAT = 0.34;
const NEXT_REPEAT = 0.16;
/** Look change that counts as one step, in radians: about a thumb's width of drag. */
const DRAG = 0.24;
/** The same with a mouse button held, where nothing fades: under a hundred pixels. */
const HELD_DRAG = 0.2;

interface Pick { readonly valve: number; readonly way: Way }

export class Cursor {
  private index = 0;
  private picks: Pick[] = [{ valve: 0, way: -1 }];
  private leaning = 0;
  private wait = 0;
  private dragged = 0;

  /** The pipes of a new lock. Starts on the first arrow. */
  reset(pipes: readonly Pipe[]): void {
    this.picks = [];
    pipes.forEach((pipe, valve) => {
      if (pipe.only !== 1) this.picks.push({ valve, way: -1 });
      if (pipe.only !== -1) this.picks.push({ valve, way: 1 });
    });
    this.index = 0;
    this.leaning = 0;
    this.dragged = 0;
  }

  get valve(): number { return this.picks[this.index].valve; }
  get way(): Way { return this.picks[this.index].way; }

  /** Reads one frame of input. True when a different arrow is picked. */
  update(dt: number, input: InputState, dragging: boolean): boolean {
    let steps = 0;
    const lean = input.move.x > PUSH ? 1 : input.move.x < -PUSH ? -1 : 0;
    if (lean !== this.leaning) {
      this.leaning = lean;
      this.wait = FIRST_REPEAT;
      steps += lean;
    } else if (lean !== 0) {
      this.wait -= dt;
      if (this.wait <= 0) { this.wait = NEXT_REPEAT; steps += lean; }
    }
    // A drag counts only while it goes on: small stray movements fade away.
    this.dragged = this.dragged * (dragging ? 1 : Math.exp(-dt * 2.5)) + input.look.x;
    if (Math.abs(this.dragged) > (dragging ? HELD_DRAG : DRAG)) {
      steps += Math.sign(this.dragged);
      this.dragged = 0;
    }
    const before = this.index;
    this.index = Math.min(this.picks.length - 1, Math.max(0, this.index + steps));
    return this.index !== before;
  }
}
