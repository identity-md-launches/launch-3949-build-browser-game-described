// The skipper looks ahead. Rung for, they say how many moves it takes from here,
// or how many to take back when the water can no longer bring the boats out. The
// search is spread over frames, so the picture never stops while they think.
import { isSolved, sail, turnValve, type Attempt, type Level, type LockPlay, type LockState, type Way } from './rules';

/** Moves still needed, after taking back this many. */
export interface Advice { readonly back: number; readonly moves: number }

const WAYS: readonly Way[] = [-1, 1];

/** Every state one move on. */
function onward(level: Level, state: LockState): LockState[] {
  const found: LockState[] = [];
  const keep = (attempt: Attempt): void => { if (attempt.next) found.push(attempt.next); };
  level.pipes.forEach((_pipe, valve) => { for (const way of WAYS) keep(turnValve(level, state, valve, way)); });
  state.boats.forEach((_place, boat) => keep(sail(level, state, boat)));
  return found;
}

/** A number of its own for every state of one lock. */
function keyOf(state: LockState): number {
  let key = state.drip;
  for (const height of state.water) key = key * 8 + height;
  for (const place of state.boats) key = key * 8 + place + 1;
  return key;
}

/** Walks outward from a state, one move at a time, until a solved one turns up. */
class Search {
  private readonly seen = new Set<number>();
  private ring: LockState[];
  private nextRing: LockState[] = [];
  private at = 0;
  private depth = 0;

  constructor(private readonly level: Level, start: LockState) {
    this.ring = [start];
    this.seen.add(keyOf(start));
  }

  /** Looks at up to `budget` states. A count of moves, -1 when there is no way out, or null while still looking. */
  step(budget: number): number | null {
    for (let n = 0; n < budget; n += 1) {
      if (this.at >= this.ring.length) {
        if (this.nextRing.length === 0) return -1;
        this.ring = this.nextRing;
        this.nextRing = [];
        this.at = 0;
        this.depth += 1;
      }
      const state = this.ring[this.at];
      this.at += 1;
      if (isSolved(this.level, state)) return this.depth;
      for (const next of onward(this.level, state)) {
        const key = keyOf(next);
        if (this.seen.has(key)) continue;
        this.seen.add(key);
        this.nextRing.push(next);
      }
    }
    return null;
  }
}

export class Skipper {
  private search: Search | null = null;
  private play: LockPlay | null = null;
  private asked: LockState | null = null;
  private back = 0;

  /** Begin to think about a lock as it stands now. */
  ask(play: LockPlay): void {
    this.play = play;
    this.asked = play.state;
    this.back = 0;
    this.search = new Search(play.level, play.state);
  }

  /** Think for one frame. The advice when it is ready, otherwise null. A move made meanwhile ends the thought. */
  think(budget = 300): Advice | null {
    const { play, search } = this;
    if (!play || !search) return null;
    if (play.state !== this.asked) { this.search = null; return null; }
    const moves = search.step(budget);
    if (moves === null) return null;
    if (moves >= 0) { this.search = null; return { back: this.back, moves }; }
    this.back += 1;
    const earlier = play.before(this.back);
    this.search = earlier ? new Search(play.level, earlier) : null;
    return null;
  }
}
