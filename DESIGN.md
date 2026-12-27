# Tide Clock: design and validation

A canal lock puzzle in a brass and glass clock tower, built on the Tokies game template. This is
stage 2 of 3: the full set of eight locks, one-way gates, a leak, a second boat, score, and advice
the player can ask for. The game is plain
TypeScript in `src/game`. The kit in `src/platform` is protected and owns the renderer, the input, the
menus and their look.

## Install, preview, rebuild

```bash
npm install
npm run dev                          # play it from source
npm run build                        # publisher's source check, then the export into dist/
npx vite preview                     # serve the finished export
```

`dist/` uses relative URLs, so it works from any subpath. After the build, seven lines were added to
the `<head>` of `dist/index.html`: title, icon, description, `og:type`, `og:title`, `og:description` and
`og:image`. The template's own `index.html` is protected and has none of them. A rebuild writes a plain
`dist/index.html`, so copy the block between `<title>` and the first `<script>` across from the committed one.

## Overview

The player looks straight at a workbench. On it stands a lock: glass chambers in brass frames, with a
canal running in from the left and out to the right. Behind it are a lit clock and slow gears.

- One picture, one job. The lock is always whole, centred and the brightest thing at rest.
- Every fact is shown twice: water by its height and by a number, a gate by its signal arm and by
  its lamp, the chosen arrow by its size and by its glow. Colour never carries a fact alone.
- The result of a turn is drawn before it is made, as dashed lines at the new heights.
- The hour hand moves on one hour for each lock opened, and the light goes from afternoon to dusk.
- Every move answers at once: the arrow jumps, the wheel turns, the filling chamber's edge lights up,
  drops fly and a lamp flares. A refusal lights the chamber or gate that caused it red, with a reason in words.

## The locks

Eight, written by hand in `src/game/levels.ts`, each with its solving moves in a comment. The figures
come from a search of every position that can be reached.

| Lock | New in it | Fewest moves | Positions | Positions with no way out |
| --- | --- | --- | --- | --- |
| 1 First Water | The rule: what one chamber gains the other loses | 8 | 20 | 0% |
| 2 The High Shelf | A shelf, and a wide pipe that moves two marks | 13 | 30 | 7% |
| 3 No Way Back | A one-way gate in a pipe | 14 | 122 | 64% |
| 4 Dead Level | Two one-way gates that feed the same shelf | 15 | 201 | 76% |
| 5 The Slow Leak | A chamber that leaks one mark after every third move | 17 | 128 | 0% |
| 6 Against the Gate | The leak is the only way to fill the last chamber | 19 | 246 | 0% |
| 7 Two Lanterns | A second boat, which can be stranded | 22 | 1541 | 79% |
| 8 Full Tide | All of it together | 27 | 2277 | 0% |

A position with no way out is not a failure: nothing ends, and undo or restart always leads back. A player who
always takes the quickest way to the next open gate gets stuck in locks 2, 3, 4 and 7, and needs more than
the fewest moves in 5, 6 and 8.

A lock scores 1000, less 40 for each move over the fewest, and never less than 400. Undone moves do not count.

## Colors

Interface colours are constants in `src/game/overlay.ts`. The kit receives three of them as its theme.

| Name | Value | Job |
| --- | --- | --- |
| `INK` | `#f6ead2` | Numbers and prompt text |
| `ACCENT` | `#efb64f` | The two heights the boat has to join, and the kit's accent |
| `SURFACE` | `#11181a` | Text on a green key, and the kit's surface |
| `OPEN` | `#8ff0c4` | Heights are equal, the gate is open, Sail is ready |
| `LEAK` | `#8fe6f0` | The drops that count moves to the next leak |
| `PLATE` | `rgba(12, 17, 19, 0.9)` | Behind every number |
| `EDGE` | `rgba(239, 182, 79, 0.55)` | Ring of the not-equal sign |

Contrast calculated from these values, with the plate blended over white, water and oak: ink 12.4 to
15.6, accent 8.0 to 10.2, green 10.8 to 13.7, leak blue 10.3 over white and 12.0 over water. A key that does nothing at the moment is drawn at 55 percent:
4.9 over water, 5.3 over oak, 4.1 in the worst case, over white.

World colours are in `createMaterials` in `src/game/materials.ts`: brass `#c98f42`, valve red `#9c3324`,
water `#1b98a4`, its lit edge `#c9fbf4`, dashed preview `#ffd58a`. The player's boat is cream with a
red flag, the second boat teal with a gold one (`fleet` in `index.ts`).

## Typography

- Overlay: the system sans stack (`FACE` in `overlay.ts`), weight 700 for numbers and keys, 600 for labels.
- Heights are 68 percent of their plate, about 14 to 23 px. Keys are 13 px and prompt labels 14 px.
- Painted in the world: Georgia with a serif fallback, for the gauges and the clock (`textures.ts`).
- Menus, objective, notices and counters use the kit's type.

## Layout

`View` in `src/game/view.ts` frames the lock inside `kit.hud.layout().free` on every frame, so it never
stands under one of the kit's pieces. The camera is fixed, 30 degrees wide and 0.085 rad above level.

| View | What changes |
| --- | --- |
| Wide | Key prompts sit in a 40 px strip under the lock. The clock rises behind the glass. |
| Upright phone | The lock fills the width, less 8 px each side, and the whole clock hangs above it where there is room. |
| Phone on its side | The lock keeps to the height above the buttons, and the canals run to both edges. |
| Touch, any shape | No key prompts, because the kit's buttons name the actions. |

- Where the lock's name would reach over the clock, the clock hangs lower and at 80 percent.
- A lock where two boats start in the canal shows more of that canal, so both are in the picture.
- On a phone on its side the "Gates passed" bar is left out, because the lock needs the height.
- If the six prompts do not fit, the ones that would do nothing go first, then all but the ready one and the first two. If those do not fit, one does.

## Elevation & Depth

Depth is real: one shadow-casting light, two lamps, the clock, each boat's lantern, one lamp that flares with each move, haze behind the lock,
and a bloom pass that is skipped at low quality. The overlay has no shadows, only a plate and a 1.5 px edge.

## Shapes

Overlay plates and keys have a 6 px radius. The equal and not-equal sign is a circle, so it does not
read as another height. An arrow has one head for each mark of water it moves. A one-way gate is a round red
no-entry sign where the other arrow would be. The leak's count is a row of drops.

## Components

| Piece | Source | Notes |
| --- | --- | --- |
| Rules | `rules.ts` | Pure numbers, with the leak counted in moves, never seconds. `turnValve` and `sail` return the next state or the reason they refuse. `LockPlay` keeps the history. |
| Locks | `levels.ts` | Data only. Each lock starts at the height the last one ended, so the canal is continuous. |
| Board | `board.ts` | Builds any `Level`: water, gates, signals, pipes, valves, previews. |
| Boats, tower | `boat.ts`, `tower.ts` | Each boat glides to where the rules say it is. |
| Effects | `effects.ts` | One pool of drops and one lamp for every splash and flash. |
| Skipper | `skipper.ts` | Searches ahead a little each frame. Says how many moves are left, or how many to undo when there is no way out. |
| Arrow picker | `cursor.ts` | Stick, held key and drag all step along the same row of arrows. A one-way pipe has only one. |
| Overlay | `overlay.ts` | Heights, equal signs, leak count, mark over the chosen boat, key prompts. |
| Kit display | `readOut` in `index.ts` | Lock number and goal, gates passed, moves, fewest moves, score. |
| Sound | `audio.ts` | Water bed, chord, clock tick, and one sound for each action. |

| Action | Keyboard and mouse | Controller | Touch |
| --- | --- | --- | --- |
| Pick an arrow | A and D, or move the mouse | Either stick | Drag |
| Turn valve | F or left button | Right trigger | Button |
| Sail | Space | A | Button |
| Call | G or right button | Left trigger | Button |
| Undo | Shift | B | Button |
| Restart | E | X | Button |

Call rings for a boat: its skipper says how many moves are left. With two boats it also changes which one Sail
moves. If only the other boat's gate is open, Sail moves that one.

A restart can itself be undone. A move the lock does not allow is not counted; the game says why and
what to do instead.

Reduced motion removes the rocking, the ripples, the pulsing arrow, the drops, the flashes and the travel
between locks. The water's edge still brightens, more softly.

## Do's and Don'ts

- Do add a lock as data in `levels.ts`, start it at the height the last one ended, set `par` from a search and write the solving moves beside it.
- Do place anything new on the overlay from `kit.hud.layout()`.
- Do keep green for "equal and open" only.
- Don't put anything in front of the canal above the waterline: it hides the boat.
- Don't use action names longer than "Restart", or two long ones: on an upright phone they push the buttons over
  the notice. This is why the button says "Call" and the key prompt "Call boat".

---

# Validation

Stage 2, checked on the final source and its export, in headless Chromium with software rendering.

## Commands and results

| Check | Result |
| --- | --- |
| `npm run build` | Passed. Source check clean (15 files), no build errors. |
| `npx tsc --noEmit` | Passed, no errors. |
| Search of every reachable position of all eight locks | The fewest moves match `par`, and the moves written in each comment solve the lock in that number. |
| 300 random runs of the rules for each lock | Water is never gained or lost and never leaves a chamber's range, no boat runs aground or shares a chamber, undo returns every earlier position back to the start, restart returns the first one. |
| Full game by keyboard | 145 of 145 checks passed. |
| Full game by touch at 390x844, by controller, and with reduced motion | Passed: 14, 14 and 10 checks. |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 15 of 16 passed. |

The keyboard run also checked these, most of them in every lock:

- The lock number, the goal, the moves and the fewest moves are on screen.
- Undo takes back one move at a time to the start, and then says there is nothing left to undo.
- Restart puts the lock back, and the skipper's count then equals the fewest moves.
- In lock 3, after a wrong turn, the skipper says how many moves to undo, and that number is right.
- A shut gate and a boat stuck behind the other are refused with a reason. Call changes boats.
- A minute of doing nothing changes nothing, and keys pressed between locks do nothing.
- The last lock ends the game as won with 8,000 points, and Play again starts at lock 1.

How the runs were driven:

- Frames were stepped by the test, and 3D drawing was off except for screenshots, because the machine has no GPU.
- Keyboard, touch and controller input was synthetic, sent to the kit's own listeners.
- The probe also ran with 3D drawing off and fewer frames. It measures the page's text and controls.
- The console showed only three.js's notice that the kit's shadow type has been renamed, and the software
  renderer's own notes about reading the picture back.

## Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: input on four devices, reduced motion through the whole game, facts not carried by colour alone (signs, drops, signal arms, words). Not verified: screen reader, 200 percent zoom. The board is drawn on canvas, so a screen reader gets only the kit's goal, counters and notices. |
| Layout | Checked on screenshots at 320x568, 390x844, 844x390, 960x540 and 1280x720, with one and two boats. |
| Writing | Checked: verbs on actions, one word for each thing, refusals that say what to do. |
| Typography | Checked: sizes and weights in source, heights and counts legible at 320 wide. |
| Colors | Checked by calculation, above. Contrast on rendered pixels was not measured. |
| UI | Checked: ready, idle, blocked, open, leaking and solved states. Menus belong to the kit. |

| Severity | Finding | Fix |
| --- | --- | --- |
| High | On an upright phone a "Call boat" button widened the buttons over the notice | The action is "Call" (`index.ts`, `gameDefinition`) |
| Medium | The mark over the chosen boat was lost against bright brass | It sits on a dark plate (`overlay.ts`, `pointer`) |
| Medium | The goal ran over a gear lit almost to white | The two lamps are half as strong (`tower.ts`, `buildTower`) |
| Medium | At 320 wide the leak's count touched the height above it | It always keeps clear of that number (`overlay.ts`, `leak`) |

## Limitations

- No player has tried the locks yet. Their order rests on the figures in the table, not on play by people.
- Frame rate on real hardware was not measured.
- Not tried on a physical phone or controller, or in Safari or Firefox.
- The new sounds were not listened to.
- At 320 wide a long notice takes seven lines beside the buttons. It is readable and covers nothing.
- The one failed probe check is the kit's title panel, which has both a border and a shadow. It is protected.
- `og:image` is a picture of lock 1 held inside the page, because the brief allows no image files. Most
  link previews need a real image address and will not show it.
- `README.md` and `index.html` are unchanged, because the brief allows source changes only in `src/game`.
  The README covers install and build but still describes the template's sample game. The full steps are above.
