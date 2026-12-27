// The rules of a lock, as plain numbers. Nothing here draws, sounds or waits.
//
// A lock is a row of chambers between two canals. Water never enters or leaves
// it: a valve only moves water between the two chambers it joins, so raising
// one lowers the other. The boat floats on into the next stretch of water when
// both sides of the gate stand at the same height.

export interface Chamber {
  /** Height of the chamber's stone bed. */
  readonly floor: number;
  /** Height of its rim: water never stands higher. */
  readonly rim: number;
  /** Height the water stands at when the lock begins. */
  readonly water: number;
}

export interface Level {
  readonly name: string;
  /** Said once, as the lock begins. */
  readonly lesson: string;
  /** Height of the canal the boat comes from. It is the exit height of the lock before. */
  readonly entry: number;
  /** Height of the canal the boat leaves by. */
  readonly exit: number;
  readonly chambers: readonly Chamber[];
  /** One valve for each pair of neighbours: how many marks of water one turn moves. */
  readonly valves: readonly number[];
  /** The fewest moves (turns and sails) that solve it. */
  readonly par: number;
}

export interface LockState {
  /** Height of the water in each chamber. */
  readonly water: readonly number[];
  /** Where the boat is: -1 the entry canal, 0 and up a chamber, the chamber count the exit canal. */
  readonly boat: number;
}

/** Which way a turn sends the water: -1 left, 1 right. */
export type Way = -1 | 1;

export type Block = 'dry' | 'full' | 'aground' | 'uneven' | 'gone';

export interface Attempt {
  /** The state after the move, or null when the lock does not allow it. */
  readonly next: LockState | null;
  readonly block: Block | null;
}

/** Water the boat needs under it. */
export const DRAUGHT = 1;

export function startOf(level: Level): LockState {
  return { water: level.chambers.map((chamber) => chamber.water), boat: -1 };
}

/** Height of the water at a place, canals included. */
export function heightAt(level: Level, state: LockState, place: number): number {
  if (place < 0) return level.entry;
  if (place >= level.chambers.length) return level.exit;
  return state.water[place];
}

const refuse = (block: Block): Attempt => ({ next: null, block });

/** One turn of a valve. */
export function turnValve(level: Level, state: LockState, valve: number, way: Way): Attempt {
  const from = way > 0 ? valve : valve + 1;
  const to = way > 0 ? valve + 1 : valve;
  const amount = level.valves[valve];
  const giver = state.water[from] - amount;
  const taker = state.water[to] + amount;
  if (giver < level.chambers[from].floor) return refuse('dry');
  if (taker > level.chambers[to].rim) return refuse('full');
  if (state.boat === from && giver - level.chambers[from].floor < DRAUGHT) return refuse('aground');
  const water = state.water.map((height, i) => (i === from ? giver : i === to ? taker : height));
  return { next: { water, boat: state.boat }, block: null };
}

/** The boat floats on through the gate ahead of it. */
export function sail(level: Level, state: LockState): Attempt {
  const ahead = state.boat + 1;
  if (state.boat >= level.chambers.length) return refuse('gone');
  if (heightAt(level, state, state.boat) !== heightAt(level, state, ahead)) return refuse('uneven');
  if (ahead < level.chambers.length && state.water[ahead] - level.chambers[ahead].floor < DRAUGHT) return refuse('aground');
  return { next: { water: state.water, boat: ahead }, block: null };
}

/** The rule that solves a lock: the boat is out on the far canal. */
export function isSolved(level: Level, state: LockState): boolean {
  return state.boat >= level.chambers.length;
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
