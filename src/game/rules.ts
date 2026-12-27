// The rules of a lock, as plain numbers. Nothing here draws, sounds or waits.
//
// A lock is a row of chambers between two canals. Water never enters or leaves
// it: a valve only moves water between the two chambers it joins, so raising
// one lowers the other. A boat floats on into the next stretch of water when
// both sides of the gate stand at the same height.
//
// Later locks add three things: a pipe that lets water through one way only, a
// cracked chamber that drips into its neighbour after every few moves, and a
// second boat. The drip counts moves, never seconds.

export interface Chamber {
  /** Height of the chamber's stone bed. */
  readonly floor: number;
  /** Height of its rim: water never stands higher. */
  readonly rim: number;
  /** Height the water stands at when the lock begins. */
  readonly water: number;
}

/** Which way a turn sends the water: -1 left, 1 right. */
export type Way = -1 | 1;

export interface Pipe {
  /** How many marks of water one turn moves. */
  readonly bore: 1 | 2;
  /** Set when a one-way gate in the pipe lets water through this way only. */
  readonly only?: Way;
}

/** A crack in one chamber's wall. */
export interface Leak {
  readonly chamber: number;
  /** The side the water runs to. */
  readonly to: Way;
  /** One mark runs through after this many moves. */
  readonly every: number;
  /** Height of the crack: nothing runs once the water is down to it. At least one mark over the bed, so a leak never grounds a boat. */
  readonly crack: number;
}

export interface Level {
  readonly name: string;
  /** Said once, as the lock begins. */
  readonly lesson: string;
  /** Height of the canal the boats come from. It is the exit height of the lock before. */
  readonly entry: number;
  /** Height of the canal the boats leave by. */
  readonly exit: number;
  readonly chambers: readonly Chamber[];
  /** One pipe with its valve for each pair of neighbours. */
  readonly pipes: readonly Pipe[];
  readonly leak?: Leak;
  /** Where each boat begins, the one furthest on first. Boats never pass each other. One boat on the entry canal when left out. */
  readonly boats?: readonly number[];
  /** The fewest moves (turns and sails) that solve it. */
  readonly par: number;
}

export interface LockState {
  /** Height of the water in each chamber. */
  readonly water: readonly number[];
  /** Where each boat is: -1 the entry canal, 0 and up a chamber, the chamber count the exit canal. */
  readonly boats: readonly number[];
  /** Moves since the crack last dripped. Always 0 in a lock with no crack. */
  readonly drip: number;
}

export type Block = 'dry' | 'full' | 'aground' | 'uneven' | 'gone' | 'oneway' | 'taken' | 'behind';

export interface Attempt {
  /** The state after the move, or null when the lock does not allow it. */
  readonly next: LockState | null;
  readonly block: Block | null;
  /** The crack let a mark of water through at the end of this move. */
  readonly dripped: boolean;
}

/** Water a boat needs under it. */
export const DRAUGHT = 1;

const ONE_BOAT: readonly number[] = [-1];

export function startOf(level: Level): LockState {
  return { water: level.chambers.map((chamber) => chamber.water), boats: level.boats ?? ONE_BOAT, drip: 0 };
}

/** Height of the water at a place, canals included. */
export function heightAt(level: Level, state: LockState, place: number): number {
  if (place < 0) return level.entry;
  if (place >= level.chambers.length) return level.exit;
  return state.water[place];
}

const refuse = (block: Block): Attempt => ({ next: null, block, dripped: false });

/** True when the crack will let water through once its count is up. */
export function leaking(level: Level, water: readonly number[]): boolean {
  const { leak } = level;
  if (!leak) return false;
  const to = leak.chamber + leak.to;
  return water[leak.chamber] > leak.crack && water[to] < level.chambers[to].rim;
}

/** Every move ends here: the crack counts it, and drips when its count is up. */
function settle(level: Level, water: readonly number[], boats: readonly number[], drip: number): Attempt {
  const { leak } = level;
  if (!leak) return { next: { water, boats, drip: 0 }, block: null, dripped: false };
  if (drip + 1 < leak.every) return { next: { water, boats, drip: drip + 1 }, block: null, dripped: false };
  if (!leaking(level, water)) return { next: { water, boats, drip: 0 }, block: null, dripped: false };
  const to = leak.chamber + leak.to;
  const after = water.map((height, i) => (i === leak.chamber ? height - 1 : i === to ? height + 1 : height));
  return { next: { water: after, boats, drip: 0 }, block: null, dripped: true };
}

/** One turn of a valve. */
export function turnValve(level: Level, state: LockState, valve: number, way: Way): Attempt {
  const pipe = level.pipes[valve];
  if (pipe.only !== undefined && pipe.only !== way) return refuse('oneway');
  const from = way > 0 ? valve : valve + 1;
  const to = way > 0 ? valve + 1 : valve;
  const giver = state.water[from] - pipe.bore;
  const taker = state.water[to] + pipe.bore;
  if (giver < level.chambers[from].floor) return refuse('dry');
  if (taker > level.chambers[to].rim) return refuse('full');
  if (state.boats.includes(from) && giver - level.chambers[from].floor < DRAUGHT) return refuse('aground');
  const water = state.water.map((height, i) => (i === from ? giver : i === to ? taker : height));
  return settle(level, water, state.boats, state.drip);
}

/** A boat floats on through the gate ahead of it. */
export function sail(level: Level, state: LockState, boat: number): Attempt {
  const place = state.boats[boat];
  const ahead = place + 1;
  const count = level.chambers.length;
  if (place >= count) return refuse('gone');
  if (place < 0 && boat > 0 && state.boats[boat - 1] < 0) return refuse('behind');
  if (ahead < count && state.boats.includes(ahead)) return refuse('taken');
  if (heightAt(level, state, place) !== heightAt(level, state, ahead)) return refuse('uneven');
  if (ahead < count && state.water[ahead] - level.chambers[ahead].floor < DRAUGHT) return refuse('aground');
  return settle(level, state.water, state.boats.map((at, i) => (i === boat ? ahead : at)), state.drip);
}

/** The rule that solves a lock: every boat is out on the far canal. */
export function isSolved(level: Level, state: LockState): boolean {
  return state.boats.every((place) => place >= level.chambers.length);
}

/** A lock being played: its state, and every state before it, so any move can be taken back. */
export class LockPlay {
  state: LockState;
  /** Moves that led here. A move taken back no longer counts. */
  moves = 0;
  private past: Array<{ state: LockState; moves: number }> = [];

  constructor(readonly level: Level) {
    this.state = startOf(level);
  }

  apply(next: LockState): void {
    this.past.push({ state: this.state, moves: this.moves });
    this.state = next;
    this.moves += 1;
  }

  get canUndo(): boolean {
    return this.past.length > 0;
  }

  /** The state undo would bring back after this many presses, or null when there are not that many. */
  before(steps: number): LockState | null {
    if (steps < 1) return this.state;
    return steps > this.past.length ? null : this.past[this.past.length - steps].state;
  }

  /** Takes back the last move, or the last restart. False when there is nothing to take back. */
  undo(): boolean {
    const before = this.past.pop();
    if (!before) return false;
    this.state = before.state;
    this.moves = before.moves;
    return true;
  }

  /** Puts the lock back as it began. The restart itself can be undone. False when nothing has moved. */
  restart(): boolean {
    if (this.moves === 0) return false;
    this.past.push({ state: this.state, moves: this.moves });
    this.state = startOf(this.level);
    this.moves = 0;
    return true;
  }
}
