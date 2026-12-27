// The locks, built by hand. Each begins at the height the last one ended, so
// the whole game is one canal through the tower. `par` is the fewest moves
// that solve it, turns of a valve and sails counted alike.
//
// Beside each lock are the moves that solve it in par. A number is a valve,
// counted from the left; < sends the water left and > right. S sails the boat.
// In a lock with two boats, S1 sails the one furthest on and S2 the one behind.
import type { Level } from './rules';

export const LEVELS: readonly Level[] = [
  {
    // Solve: 1< 1< S 1> S 1> 1> S
    // The rule by itself: what one chamber gains the other loses.
    name: 'First Water',
    lesson: 'Raise the left chamber to 4, level with the canal, and the gate opens.',
    entry: 4,
    exit: 5,
    chambers: [
      { floor: 0, rim: 6, water: 2 },
      { floor: 0, rim: 6, water: 4 },
    ],
    pipes: [{ bore: 1 }],
    par: 8,
  },
  {
    // Solve: 1< 1< 2< 1< S 1> 2> 1> S S 1> 2> S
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
    pipes: [{ bore: 1 }, { bore: 2 }],
    par: 13,
  },
  {
    // Solve: 1< 1< 1< 1< 1< 2< S 1> 1> S 1> 1> S S
    // New: a one-way gate in a pipe. The last chamber can only fall, and it has one mark to
    // lose. Lowering it to meet the boat is the trap: the water the boat has left behind it
    // must be sent on ahead of it instead.
    name: 'No Way Back',
    lesson: 'The red sign is a one-way gate. Water you take from the last chamber can never go back.',
    entry: 5,
    exit: 5,
    chambers: [
      { floor: 0, rim: 6, water: 0 },
      { floor: 0, rim: 6, water: 5 },
      { floor: 0, rim: 6, water: 6 },
    ],
    pipes: [{ bore: 1 }, { bore: 1, only: -1 }],
    par: 14,
  },
  {
    // Solve: 1< 1< 1< 1< 1< S 1> 1> 1> 2> S 1> S S S
    // Two one-way gates that both run into the shelf. It fills two marks at a time and can
    // never be lowered, and the last chamber stands at the exit height already: touch it and
    // the lock is lost. Everything has to come to 3.
    name: 'Dead Level',
    lesson: 'Two one-way gates, and both run into the shelf. Look at the exit before you turn a valve.',
    entry: 5,
    exit: 3,
    chambers: [
      { floor: 0, rim: 6, water: 0 },
      { floor: 0, rim: 6, water: 6 },
      { floor: 1, rim: 5, water: 1 },
      { floor: 0, rim: 6, water: 3 },
    ],
    pipes: [{ bore: 1 }, { bore: 2, only: 1 }, { bore: 1, only: -1 }],
    par: 15,
  },
  {
    // Solve: 2< 1< 2< 1< 1< S 1> S 1> 1> 2> S 1< 1> 2> 2> S
    // New: a chamber that leaks. The wide pipe keeps the last chamber even and only the leak
    // makes it odd, so the leak has to be used, and near the end a move spent waiting for it.
    name: 'The Slow Leak',
    lesson: 'The last chamber leaks. After every third move, one mark runs left through the spout.',
    entry: 3,
    exit: 4,
    chambers: [
      { floor: 0, rim: 6, water: 0 },
      { floor: 0, rim: 6, water: 0 },
      { floor: 0, rim: 6, water: 4 },
    ],
    pipes: [{ bore: 1 }, { bore: 2 }],
    leak: { chamber: 2, to: -1, every: 3, crack: 1 },
    par: 17,
  },
  {
    // Solve: 3< 3< 2< 1< 1< S 1> 1> 2> 1> 3< S 1> S 2> S 2< 2> S
    // The leak and a one-way gate against each other: the pipe only empties the last chamber,
    // so the leak is the only thing that fills it. Waiting is a move, and has to be planned.
    name: 'Against the Gate',
    lesson: 'The last pipe only runs left. The leak runs right, from the shelf, and stops at 2.',
    entry: 4,
    exit: 4,
    chambers: [
      { floor: 0, rim: 6, water: 2 },
      { floor: 0, rim: 6, water: 0 },
      { floor: 1, rim: 5, water: 1 },
      { floor: 0, rim: 6, water: 3 },
    ],
    pipes: [{ bore: 1 }, { bore: 2 }, { bore: 1, only: -1 }],
    leak: { chamber: 2, to: 1, every: 3, crack: 2 },
    par: 19,
  },
  {
    // Solve: 1< 1< 1< 1< 3< 3< S2 1> 1> S2 2< S1 3> 3> S1 3< 3< S2 S2 3> 3> S2
    // New: a second boat. Open the way for the near one first and the far one is stranded: the
    // one-way gate will not give the water back. The far boat has to be let out in between.
    name: 'Two Lanterns',
    lesson: 'Two boats, and both must get out. Press Call to change which one you sail.',
    entry: 4,
    exit: 5,
    chambers: [
      { floor: 0, rim: 6, water: 0 },
      { floor: 0, rim: 6, water: 4 },
      { floor: 0, rim: 6, water: 2 },
      { floor: 0, rim: 6, water: 5 },
    ],
    pipes: [{ bore: 1 }, { bore: 1, only: -1 }, { bore: 1 }],
    boats: [2, -1],
    par: 22,
  },
  {
    // Solve: 1< 1< 1< 1< S1 1> 1> S1 2< S1 1< 1< S2 1> 1> 1< 1> 1> 3> S2 1> S1 2< S2 S1 S2 S2
    // Everything at once: a shelf, a wide pipe, a one-way gate, a leak against it, and two
    // boats that follow each other through the same water.
    name: 'Full Tide',
    lesson: 'Both boats start in the canal. Every piece you have met is here.',
    entry: 5,
    exit: 4,
    chambers: [
      { floor: 0, rim: 6, water: 1 },
      { floor: 1, rim: 6, water: 5 },
      { floor: 0, rim: 6, water: 3 },
      { floor: 2, rim: 6, water: 2 },
    ],
    pipes: [{ bore: 1 }, { bore: 1, only: -1 }, { bore: 2 }],
    leak: { chamber: 1, to: 1, every: 3, crack: 2 },
    boats: [-1, -1],
    par: 27,
  },
];
