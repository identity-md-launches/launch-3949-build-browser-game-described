// What the game says about the board in words: how it stands after a move, and
// why a turn was refused. A notice is the one part of the board that a screen
// reader hears, so each says what the picture shows.
import { DRAUGHT, heightAt, sail, turnValve, type Block, type Level, type LockState, type Way } from './rules';

const sideOf = (way: Way): string => (way > 0 ? 'right' : 'left');

/** "The boat", or which of the two it is. The first in the list is the one furthest on. */
export function nameOf(state: LockState, boat: number): string {
  if (state.boats.length < 2) return 'The boat';
  return boat === 0 ? 'The leading boat' : 'The boat behind';
}

/** Where a boat is, as a sentence. */
export function whereabouts(level: Level, state: LockState, boat: number): string {
  const place = state.boats[boat];
  const name = nameOf(state, boat);
  if (place < 0) return `${name} is in the entrance canal.`;
  return place < level.chambers.length ? `${name} is in chamber ${place + 1}.` : `${name} is out.`;
}

/** Every height from the entrance canal to the exit canal. */
export function heights(level: Level, state: LockState): string {
  const all: number[] = [];
  for (let place = -1; place <= level.chambers.length; place += 1) all.push(heightAt(level, state, place));
  return all.join(', ');
}

/** How the lock stands: every height, and the gate that is open. */
export function standing(level: Level, state: LockState, chosen: number): string {
  const water = `Water, entrance to exit: ${heights(level, state)}.`;
  const count = level.chambers.length;
  if (sail(level, state, chosen).next !== null) {
    const place = state.boats[chosen];
    if (place + 1 >= count) return `${water} The exit gate is open. Sail out.`;
    return `${water} The ${place < 0 ? 'entrance gate' : `gate to chamber ${place + 2}`} is open. Sail to enter chamber ${place + 2}.`;
  }
  return state.boats.some((_place, boat) => sail(level, state, boat).next !== null) ? `${water} The other boat's gate is open: press Call.` : water;
}

/** The arrow just picked, and the heights it would change. */
export function picked(level: Level, state: LockState, valve: number, way: Way): string {
  const shut = turnValve(level, state, valve, way).next === null;
  return `Valve ${valve + 1}, send ${sideOf(way)}${shut ? ', blocked' : ''}. Water: ${heights(level, state)}.`;
}

/** What can carry water out of a chamber (`out`) or into it, other than one pipe. */
function another(level: Level, chamber: number, out: boolean, except: number): string | null {
  // The pipe on the left of a chamber has the number before it.
  for (const valve of [chamber - 1, chamber]) {
    if (valve === except || valve < 0 || valve >= level.pipes.length) continue;
    const away: Way = valve === chamber ? 1 : -1;
    const { only } = level.pipes[valve];
    if (only === undefined || (only === away) === out) return `valve ${valve + 1}`;
  }
  const { leak } = level;
  if (leak && (out ? leak.chamber : leak.chamber + leak.to) === chamber) return 'the leak';
  return null;
}

/** Why a turn was refused, with a way on that the lock allows. */
export function turnRefusal(level: Level, state: LockState, valve: number, way: Way, block: Block): string {
  if (block === 'aground') return `A boat needs ${DRAUGHT} mark of water under it. Take water from somewhere else.`;
  const { bore, only } = level.pipes[valve];
  if (block === 'full') {
    const to = way > 0 ? valve + 1 : valve;
    const chamber = `The chamber on the ${sideOf(way)}`;
    const short = state.water[to] < level.chambers[to].rim;
    const why = short
      ? `The wide pipe moves ${bore} marks a turn. ${chamber} stands at ${state.water[to]} and holds ${level.chambers[to].rim}, so only one fits.`
      : `${chamber} is full.`;
    const way1 = another(level, to, true, valve);
    if (way1 !== null) return `${why} Let some out through ${way1} first.`;
    if (only !== undefined) return `${why} This valve only sends water into it. Undo a transfer into this chamber.`;
    return `${why} Send water the other way first.`;
  }
  const from = way > 0 ? valve : valve + 1;
  const chamber = `The chamber on the ${sideOf(way > 0 ? -1 : 1)}`;
  const why = state.water[from] > level.chambers[from].floor
    ? `The wide pipe moves ${bore} marks a turn. ${chamber} has only one to give.`
    : `${chamber} has no more to give.`;
  const way2 = another(level, from, false, valve);
  if (way2 !== null) return `${why} Fill it through ${way2} first.`;
  if (only !== undefined) return `${why} This valve only takes water from it. Undo a transfer out of this chamber.`;
  return `${why} Send water the other way first.`;
}
