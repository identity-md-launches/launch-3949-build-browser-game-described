# Tide Clock: design and validation

A canal lock puzzle in a brass and glass clock tower, built on the Tokies game template. This is
the finished game, stage 3 of 3: eight locks, one-way gates, a leak, a second boat, score, advice
the player can ask for, and the full look and sound. The game is plain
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
canal running in from the left and out to the right. Behind it are a lit clock, slow gears, and arched
windows on a sky that ages with the day. Behind the title, lock 1 works itself, so the game is seen before it is played.

- One picture, one job. The lock is always whole, centred and the brightest thing at rest.
- Every fact is shown twice: water by its height and by a number, a gate by its signal arm and by
  its lamp, the chosen arrow by its size and by its glow. Colour never carries a fact alone.
- The result of a turn is drawn before it is made, as dashed lines at the new heights.
- The hour hand moves on one hour for each lock opened. The light, the sky, the haze and the light shafts go from afternoon to dusk, and lamps come on in the town outside.
- Every move answers at once: the arrow jumps, the wheel turns and lets off steam, bubbles climb in the filling
  chamber, its edge lights up, drops fly and a lamp flares. A refusal lights the chamber or gate that caused it red, with a reason in words.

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

The sail that opens a lock can be undone too, while the lock stays in view: 1.3 seconds, or until the end screen
after the last one. The lock counts toward the score and progress only when the canal moves on. Restart works in that
moment as well. If Undo then brings the solved lock back, it is sent off again from the start, and the canal waits
until the boats have floated back to the exit.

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

The key light goes from `#ffe2b8` to `#ffb384`, the haze from `#2e2015` to `#1d1722` (`tower.ts`).

World colours are in `createMaterials` in `src/game/materials.ts`: brass `#e3a955`, iron `#5b6064`, valve red
`#9c3324`, dashed preview `#ffd58a`. Water is in `src/game/water.ts`: body `#1fa3ad`, its lit edge `#c9fbf4`. A
chosen arrow is gold `#e8b566`, or red `#a8321f` when the turn is not allowed. The player's boat is cream with a
red flag and a skipper in a yellow coat; the second is teal with a gold flag and a red coat (`fleet` in `index.ts`).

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
| Title and end screens | The lock stands beside the kit's panel. Upright, it fits the strip from 12 px under the panel to 12 px above the foot of the view, with no room kept for key prompts (`panelFoot` and `besidePanel` in `index.ts`). Where that strip is 50 px or less, as at 320x568, the tower fills the view behind the panel instead. |
| First frame of a run | Already framed for play. Only changes during play ease. |
| Touch, any shape | No key prompts, because the kit's buttons name the actions. |

- Where the lock's name would reach over the clock, the clock hangs lower and at 80 percent.
- A lock where two boats start in the canal shows more of that canal, so both are in the picture.
- On a phone on its side the "Gates passed" bar is left out, because the lock needs the height.
- If the six prompts do not fit, the ones that would do nothing go first, then all but the ready one and the first two. If those do not fit, one does.

## Elevation & Depth

Depth is real: one shadow-casting light, a cool fill, two lamps, the clock, each boat's lantern and one lamp that
flares with each move. Haze, light shafts and drifting dust stand behind the lock, never before it.

- Every surface is a lit material with its own roughness and a generated colour, bump or normal texture. Grain is
  laid on in world units (`grain` in `batch.ts`), so a long rail and a short post match.
- Everything reflects one room made in code, set as `scene.environment` (`reflections` in `materials.ts`).
- What stands on the bench casts a shadow and has a dark patch under it, so it still sits at low quality.
- A shadow hangs under the ceiling at whatever height the view ends, behind the kit's goal and counters.
- Bright things glow through a bloom pass. Low quality skips it, starts with fewer motes and halves each spray.
- The overlay has no shadows, only a plate and a 1.5 px edge.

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
| Batch | `batch.ts` | Joins everything that does not move into one mesh for each material. |
| Water | `water.ts` | Waves, depth and moving light, in a small shader on lit materials. Made once and lent to each lock. |
| Boats | `boat.ts` | Each glides to where the rules say it is. Its skipper looks about, waves when called and cheers when out. |
| Tower, air | `tower.ts`, `air.ts` | Bench, clock, gears and lamps; windows, sky, light shafts and dust. |
| Effects | `effects.ts` | A pool of drops, a pool of soft glows and one lamp for every splash, bubble, puff, spark and flash. |
| Skipper | `skipper.ts` | Searches ahead a little each frame. Says how many moves are left, or how many to undo when there is no way out. |
| Arrow picker | `cursor.ts` | Stick, held key and drag all step along the same row of arrows. A one-way pipe has only one. |
| Click or drag | `press.ts` | Where the mouse may not be captured, a press acts on release or after 0.2 s, and not at all once it has dragged about 8 px. Nothing waits once the mouse has moved the view with no button held, or an arrow has been picked with keys by a player who has not dragged. |
| Words | `words.ts` | The heights and the open gate in a sentence, and why a turn was refused, with a way on that the pipes allow. |
| Overlay | `overlay.ts` | Heights, equal signs, leak count, mark over the chosen boat, key prompts. |
| Kit display | `readOut` in `index.ts` | Lock number and goal, gates passed, moves, fewest moves, score. |
| Sound | `audio.ts` | A bed of water, a chord that changes every four seconds, a clock tick and a music box in time with it; a second part joins from lock 3. Rushing water and the boat's engine follow what moves. One sound for each action, a bell for each lock opened, and a run up the scale at the end. |

| Action | Keyboard and mouse | Controller | Touch |
| --- | --- | --- | --- |
| Pick an arrow | A and D, or move the mouse | Either stick | Drag |
| Turn valve | F or left button | Right trigger | Button |
| Sail | Space | A | Button |
| Call | G or right button | Left trigger | Button |
| Undo | Shift | B | Button |
| Restart | E | X | Button |

Call rings for a boat: its skipper says how many moves are left. With two boats it also changes which one Sail
moves. Sail only ever moves the marked boat. If that one is blocked and the other is not, the notice says to
press Call, and the Call key prompt turns green.

A restart can itself be undone. A move the lock does not allow is not counted; the game says why and
what to do instead. Undo or Restart with nothing to take back knocks the chosen wheel and blinks an amber lamp.

After each pick, turn, sail and undo the kit's notice says how the lock stands, because that line is the one a
screen reader hears. If it replaces the lock's lesson early, the lesson comes back once when play goes quiet.

The furthest lock reached is kept with `kit.store`. A new run always begins at lock 1. If an earlier run got
further, a notice offers its lock, and Restart before the first move goes there with that run's score and moves.

Reduced motion removes the waves, the rocking, the pulsing arrow, the drops, steam, sparks and flashes, the drifting
dust and sky, the lock that works itself behind the title, and the travel between locks. The water's edge still brightens, more softly.

## Do's and Don'ts

- Do add a lock as data in `levels.ts`, start it at the height the last one ended, set `par` from a search and write the solving moves beside it.
- Do place anything new on the overlay from `kit.hud.layout()`.
- Do keep green for "equal and open" only.
- Do put anything that never moves by itself through `Batch`, so a lock stays under about 260 draws a frame.
- Don't put anything in front of the canal above the waterline: it hides the boat.
- Don't use action names longer than "Restart", or two long ones: on an upright phone they push the buttons over
  the notice. This is why the button says "Call" and the key prompt "Call boat".

---

# Validation

Stage 3, third round: a fix to Undo during the send-off, and to when a press waits. Checked in headless Chromium
with software rendering.

## The export in `dist/` was not made by a build this round

The package registry could not be reached from the machine used, so no dependency could be installed: `npm ci` failed,
and `npm run build`, `npx tsc --noEmit` and the import part of the source check did not run on this round's source.
The bundle is the previous round's build with this round's changes to `index.ts` and `press.ts` written into it by
hand. Its name, `index-BHMcJGoq-patched.js`, says so. To replace it with a real build, run `npm ci` and `npm run build`.

## Commands and results

This round, on the export in `dist/`:

| Check | Result |
| --- | --- |
| `npm ci` | Failed: the registry was unreachable. |
| `npm run build`, `npx tsc --noEmit` | Not run, for that reason. Both passed on the round before. |
| Syntax of all 19 TypeScript files, with Node's own TypeScript reader | Passed. It does not check types. |
| `press.ts` against the same code in the export, 600,000 random frames | Same answer on every frame. |
| Lock 1 solved, Restart, Undo, on the earlier export | Stuck on lock 1; Sail then stops the game with an error. |
| The same on this export, also with reduced motion | Sent off again, lock 2 opens, 1,000 points. |
| Undo during the second send-off, and Restart and Undo twice in a row | The state before the last Sail comes back; the lock counts once. |
| Full game at 1280x720 by keyboard, controller and mouse without capture, and by touch at 390x844 and 844x390 | Passed, all five, with Restart and Undo in the send-off of every lock. |
| Frames from pressing F to the turn, after picking with D | 0. It was 12 on the earlier export. |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 15 of 16 passed. The one that failed is the kit's title panel, below. |

The round before, on a real build of its source, and not repeated: full games at 390x700 and 320x568 and with reduced
motion, the quality settings, the saved run in a framed page, and the overlay against the kit's own pieces 136 times a
game. Nothing that draws, lights or lays out the game has changed since.

Each full game solves all eight locks in the fewest moves and ends as won with 8,000 points and full progress. It
checks that every move counts once and that the last sail of each lock can be undone and made again.

How the runs were driven: frames were stepped by the test and 3D drawing was off except for screenshots, because the
machine has no GPU. This round all input was synthetic events inside the page, on every device.
Stage 3's first round also measured the sound in real time for about 25 seconds: never silent once play began, peak
0.22 of full scale. The sounds themselves have not changed since.

## Drawing cost

Measured at 1280x720, high quality, in the first round of stage 3. No frame rate on a real graphics card was measured.

| | Draws a frame | Triangles a frame | Software render |
| --- | --- | --- | --- |
| This game | 195 to 260 | 167,000 to 202,000 | about 345 ms |
| Stage 2 of this game | about 450 | 90,000 | about 250 ms |
| The kit's sample game | not counted | not counted | about 535 ms |

The software figure is only good for comparing: this game costs about a third less to draw than the sample the kit
ships with. The game's own work and three.js together take about 0.5 ms of processor time a frame in lock 8.

## Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: input on four devices, reduced motion through the whole game, facts not carried by colour alone (signs, drops, signal arms, words). The live notice gives the heights, the picked valve and the open gate, read back from Chromium's accessibility tree. Not verified: a real screen reader, 200 percent zoom. |
| Layout | Checked on screenshots at 320x568, 390x844, 844x390 and 1280x720: title, play with one and two boats and the end screen, plus the title at 390x700 and 390x640. |
| Writing | Checked: title, tagline and briefing within the first-screen word budget, verbs on actions, refusals that say what to do. |
| Typography | Checked: sizes and weights in source, heights and counts legible at 320 wide. |
| Colors | Overlay checked by calculation, above. Contrast of the kit's own text over the scene was looked at, not measured. |
| UI | Checked: ready, idle, blocked, open, leaking, solved, travelling and finished states, and low quality. Menus belong to the kit. |

| Severity | Finding | Fix |
| --- | --- | --- |
| Medium | On the title, the kit's panel covered the boat and half the lock | The lock is framed beside or below the panel (`index.ts`, `besidePanel`) |
| Medium | A lamp and a lit gear stood behind the goal text | Lamps hang higher, and a shadow under the ceiling darkens the head of the view (`tower.ts`, `shade`) |
| Medium | Texture stretched along every bar, so brass and iron looked like wood | Grain in world units, eased edges (`batch.ts`) |
| Medium | An arrow that would be refused glowed pale, close to one that would work | It turns red (`board.ts`, `update`) |
| High | The last sail of a lock could not be undone | Undo works while the lock is in view, and the lock counts afterwards (`index.ts`, `reopen` and `credit`) |
| High | At 390x700 the title panel hid the lock | It is framed in the strip under the panel (`index.ts`, `panelFoot`) |
| High | The first frames after Play drew the lock behind the touch buttons | A run starts already framed (`index.ts`, `start`) |
| Medium | Refusals gave advice the pipes did not allow, or called a chamber full when it was one mark short | They read the pipe, its neighbours and the leak (`words.ts`, `turnRefusal`) |
| Medium | Sail could move the boat that was not marked | It moves only the marked one (`index.ts`, `setSail`) |
| Medium | Shadows stayed off after a start in Low | The light follows the setting (`tower.ts`, `relight`) |
| Medium | A screen reader never heard the water or the gate | The notice says them (`words.ts`, `standing`) |
| High | Undo after a Restart in the send-off left a solved lock in play, and Sail then stopped the game | A solved lock brought back by Undo is sent off again (`index.ts`, `undo` and `travel`) |
| Low | An uncaptured mouse drag turned the valve | A press waits to see whether it is a drag (`press.ts`) |
| Low | That wait also held back F, and repeated clicks | It ends once keys pick the arrow or the mouse is known to be captured (`press.ts`) |
| Low | A drag just after a pause, or after touch, could turn the valve | Neither counts as a sign that the mouse is captured (`press.ts`, `release`) |
| Low | An empty chamber flickered between its bed and a film of water | Water under a thirtieth of a unit deep is not drawn (`board.ts`, `update`) |
| Low | The end screen spoke of one boat after a lock with two | It says both (`index.ts`) |

## Limitations

- The export was patched by hand this round, and this round's source has not been through the type checker. See above.
- Until an arrow has been picked with keys or the mouse has moved the view, F still acts on release or after 0.2 s: the
  kit reports F and the mouse button as the same thing. This is so for the first two turns of lock 1.
- A player who picks with keys and then drags with the mouse uncaptured turns the valve on the first drag. Undo takes it
  back, and later drags do not turn it.
- No player has tried the locks yet. Their order rests on the figures in the table, not on play by people.
- Thirty frames a second on a mid-range laptop is expected from the comparison above, not measured. The kit also lowers
  the resolution by itself where a machine falls behind.
- Not tried on a physical phone or controller, or in Safari or Firefox.
- The sound was measured, not listened to.
- At 320 wide a long notice takes up to eleven lines beside the buttons. It is readable and covers nothing.
- At 320x568 the title panel leaves no useful strip, so the lock is mostly hidden behind it until Play.
- The panel heights in `panelFoot` were measured, because the kit does not report them. New title text means measuring again.
- The furthest lock survives a reload only where the page that frames the game keeps the kit's saved data. Opened by itself, the page forgets it.
- The one failed probe check is the kit's title panel, which has both a border and a shadow. It is protected.
- `og:image` is a picture of lock 7 held inside the page, because the brief allows no image files. Most
  link previews need a real image address and will not show it.
- `README.md` and `index.html` are unchanged, because the brief allows source changes only in `src/game`.
  The README covers install and build but still describes the template's sample game. The full steps are above.
