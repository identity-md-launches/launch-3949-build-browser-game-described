// The locks, built by hand. Each begins at the height the last one ended, so
// the whole game is one canal through the tower. `par` is the fewest moves
// that solve it, turns of a valve and sails counted alike.
import type { Level } from './rules';

export const LEVELS: readonly Level[] = [
  {
    name: 'First Water',
    lesson: 'Raise the left chamber to 4, level with the canal, and the gate opens.',
    entry: 4,
    exit: 5,
    chambers: [
      { floor: 0, rim: 6, water: 2 },
      { floor: 0, rim: 6, water: 4 },
    ],
    valves: [1],
    par: 8,
  },
  {
    // The middle chamber is a shelf: three marks at least to float the boat, four at most.
    // The wide pipe moves two marks a turn, so odd and even heights start to matter.
    name: 'The High Shelf',
    lesson: 'The wide pipe moves two marks a turn. The boat needs one mark of water under it.',
    entry: 5,
    exit: 5,
    chambers: [
      { floor: 0, rim: 6, water: 2 },
      { floor: 2, rim: 4, water: 4 },
      { floor: 1, rim: 6, water: 3 },
    ],
    valves: [1, 2],
    par: 13,
  },
];
