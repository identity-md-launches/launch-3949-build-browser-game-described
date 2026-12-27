# Tide Clock: design and validation

A canal lock puzzle in a brass and glass clock tower, built on the Tokies game template. This is
stage 1 of 3: the world, the rules, the first two locks, undo and restart. The game is plain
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
- The hour hand moves on one hour for each lock opened.

## Colors

Interface colours are constants in `src/game/overlay.ts`. The kit receives three of them as its theme.

| Name | Value | Job |
| --- | --- | --- |
| `INK` | `#f6ead2` | Numbers and prompt text |
| `ACCENT` | `#efb64f` | The two heights the boat has to join, and the kit's accent |
| `SURFACE` | `#11181a` | Text on a green key, and the kit's surface |
| `OPEN` | `#8ff0c4` | Heights are equal, the gate is open, Sail is ready |
| `PLATE` | `rgba(12, 17, 19, 0.9)` | Behind every number |
| `EDGE` | `rgba(239, 182, 79, 0.55)` | Ring of the not-equal sign |

Contrast calculated from these values, with the plate blended over white, water and oak: ink 12.4 to
15.6, accent 8.0 to 10.2, green 10.8 to 13.7. A key that does nothing at the moment is drawn at 55 percent:
4.9 over water, 5.3 over oak, 4.1 in the worst case, over white.

World colours are in `createMaterials` in `src/game/materials.ts`: brass `#c98f42`, valve red `#9c3324`,
water `#1b98a4`, its lit edge `#c9fbf4`, dashed preview `#ffd58a`.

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
- If the five prompts do not fit, the ready one and the first two stay. If those do not fit, one does.

## Elevation & Depth

Depth is real: one shadow-casting light, two lamps, the clock, the boat's lantern, haze behind the lock,
and a bloom pass that is skipped at low quality. The overlay has no shadows, only a plate and a 1.5 px edge.

## Shapes

Overlay plates and keys have a 6 px radius. The equal and not-equal sign is a circle, so it does not
read as another height. An arrow has one head for each mark of water it moves.

## Components

| Piece | Source | Notes |
| --- | --- | --- |
| Rules | `rules.ts` | Pure numbers. `turnValve` and `sail` return the next state or the reason they refuse. `LockPlay` keeps the history. |
| Locks | `levels.ts` | Data only. Each lock starts at the height the last one ended, so the canal is continuous. |
| Board | `board.ts` | Builds any `Level`: water, gates, signals, pipes, valves, previews. |
| Boat, tower | `boat.ts`, `tower.ts` | The boat glides to where the rules say it is. |
| Arrow picker | `cursor.ts` | Stick, held key and drag all step along the same row of arrows. |
| Overlay | `overlay.ts` | Heights, equal sign, key prompts. |
| Sound | `audio.ts` | Water bed, chord, clock tick, and one sound for each action. |

| Action | Keyboard and mouse | Controller | Touch |
| --- | --- | --- | --- |
| Pick an arrow | A and D, or move the mouse | Either stick | Drag |
| Turn valve | F or left button | Right trigger | Button |
| Sail | Space | A | Button |
| Undo | Shift | B | Button |
| Restart | E | X | Button |

A restart can itself be undone. A move the lock does not allow is not counted; the game says why and
what to do instead.

Reduced motion removes the rocking, the ripples, the pulsing arrow and the travel between locks.

## Do's and Don'ts

- Do add a lock as data in `levels.ts`, start it at the height the last one ended, and set `par` from a search.
- Do place anything new on the overlay from `kit.hud.layout()`.
- Do keep green for "equal and open" only.
- Don't put anything in front of the canal above the waterline: it hides the boat.
- Don't use action names longer than about ten letters: on an upright phone they push the buttons over the notice.

---

# Validation

Checked on the final source and its export, in headless Chromium with software rendering.

## Commands and results

| Check | Result |
| --- | --- |
| `npm run build` | Passed. Source check clean (13 files), no build errors. |
| `npx tsc --noEmit` | Passed, no errors. |
| Search of every reachable state of both locks | Fewest moves are 8 and 13, matching `par`. |
| 400 random runs of the rules | Water is never gained or lost, never leaves a chamber's range, and undo returns every earlier state. |
| Full runs by keyboard, mouse, touch and controller | All four go from Play through both locks to the end screen and Play again. |
| Design probe (`taste.mjs`) at 320, 390 and 1440 | 15 of 16 passed. |

The keyboard run also checked these:

- Five minutes of doing nothing changes nothing.
- Shut gates, empty chambers and running aground are refused, each with its reason.
- Undo takes back one move, and restart puts the lock back and can be undone.
- Keys pressed between locks do nothing, and progress never falls.

How the runs were driven:

- Frames were stepped by the test, and 3D drawing was off except for screenshots, because the machine has no GPU.
- Keyboard, mouse and controller input was synthetic, sent to the kit's own listeners. Touch used the
  browser's touch events for drags and pointer events for the buttons.
- The probe also ran with 3D drawing off. It measures the page's text and controls.
- The touch run logged two WebGL warnings after the test faked a lost and restored graphics context.
  Runs that did not do that logged only three.js's notice that the kit's shadow type has been renamed.

## Better Interface review

| Domain | Coverage |
| --- | --- |
| Accessibility | Checked: input on four devices, reduced motion, facts not carried by colour alone, focus ring on Play. Not verified: screen reader, 200 percent zoom. The board is drawn on canvas, so a screen reader gets only the kit's objective, counter and notices. |
| Layout | Checked on screenshots at 320x568, 390x844, 844x390, 820x1100, 900x560 and 1280x720. |
| Writing | Checked: verbs on actions, one word for each thing, refusals that say what to do. |
| Typography | Checked: sizes and weights in source, legible at 320 wide. |
| Colors | Checked by calculation, above. Contrast on rendered pixels was not measured. |
| UI | Checked: ready, idle, blocked and open states. Menus belong to the kit. |

| Severity | Finding | Fix |
| --- | --- | --- |
| High | The canal's near rail and posts hid the boat | Nothing stands above the waterline in front (`board.ts`, `canal`); the boat is larger and paler (`boat.ts`) |
| High | On an upright phone "Restart lock" widened the buttons over the notice | The action is "Restart" (`index.ts`) and the notices are shorter (`levels.ts`) |
| Medium | Unchosen arrows were lost against the wood | Lighter, larger, faintly lit (`board.ts`, `arrow`) |
| Medium | Red signal lamps washed out to pink | Deeper colour, less power (`board.ts`, `update`) |
| Medium | Undo looked unavailable after a restart | It follows the history, not the move count (`overlay.ts`, `chips`) |
| Medium | On narrow views the lock's name ran over the bright clock | The clock hangs lower and smaller there (`index.ts`, `show`) |

## Limitations

- Frame rate on real hardware was not measured.
- Not tried on a physical phone or controller, or in Safari or Firefox.
- Sound was confirmed to be playing by its measured level, not by ear.
- The one failed probe check is the kit's title panel, which has both a border and a shadow. It is protected.
- `og:image` is a picture of the game held inside the page, because the brief allows no image files. Most
  link previews need a real image address and will not show it.
- `README.md` and `index.html` are unchanged, because the brief allows source changes only in `src/game`.
  The README still describes the template's sample game.
