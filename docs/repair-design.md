# TIDEHOUSE repair design and asset record

The existing top-down Canvas 2D game uses a 1280×720 reference frame, uniformly letterboxed to fit the screen. The repair keeps that frame, the hand-drawn granite, navy ink, red player, gold rival, mint feedback and pale blue ice. It adds no downloaded, generated or licensed third-party art.

## Decisions and progression

Calls remain four distinct tactical choices: draw for counting position, guard for an approach obstruction, takeout for removal, freeze for soft contact. A nominal guide plus modest release dispersion and short setup weight makes choosing a call insufficient by itself. Players read blockers, weight and tide, then decide whether to carry or keep the line. The first four deliveries also require deciding whether an opposing guard can legally be removed. Simulation state is the source of truth; inputs cannot retarget a moving delivery. Free-guard restoration snapshots the full pre-delivery stone arrangement.

| End | Tide y offset | Skip | Intended beat |
|---|---:|---|---|
| 1 | 0 | Pip Shoal | Learn weight and sweeping on open ice |
| 2 | −56 | Finn Bell | Read the first large tide move and guard wall |
| 3 | +42 | Kit Reef | Pressure: takeouts through changing lines |
| 4 | 0 | Sol Haven | Reset the line; learn soft contact |
| 5 | +74 | Ivy North | Largest low shift, guard then strike |
| 6 | −70 | Rook Gale | Biggest tide reversal against an attacker |
| 7 | −24 | Ivy North | Smaller shift before the closer |
| 8 | +68 | Rook Gale | Climax against the most accurate skip |
| Extra | repeat tide | Rook Gale | Break a tied match; retain normal scoring and hammer |

All ring positions remain inside the sheet, all six skips appear, and every end has sixteen deliveries. This is a skip relay, not a campaign ladder. No grid solver or puzzle undo is appropriate to the competitive physics game; repeatable whole-match simulations serve as the decision/balance check.

## Visual target and manifest

The selected target is the existing vector artwork at native size. Two full-length broom handles converge from opposite sides onto broad padded heads immediately ahead of the moving stone, oriented with its direction of travel. Each pad is about 56×24 reference pixels, with a navy silhouette, mint backing and warm straw face. They scrub ±10 pixels without moving gameplay bodies. The swept trail uses translucent aqua ice polish, tapering from a narrow tail to a 52-pixel width near the stone, with fine edge glints. There is no repeating rectangular band or chevron stamping. Unswept travel leaves a fine, faint line.

| Runtime asset | Source / provenance | Technical frame | Validation |
|---|---|---|---|
| Broom pair | Original procedural geometry in game/src/sweeping.js; project MIT licence | Vector, transparent canvas composition; no collision role; follows active stone direction | Native cover replay inspected; two pads and shafts visible |
| Swept ice sheen | Original procedural geometry in the same file; project MIT licence | Vector polygons along real swept trajectory; no texture/filter/atlas import | Native cover replay and contact sheet inspected |
| Tide arrow / closing ghost | Original canvas geometry in game/src/tide-house.js; project MIT licence | Enlarged on-ice arrow and 26px radius forecast ghost | End-one reversal and draw inspected |
| Four proof captures | Real Chromium rendering, seeds and shot parameters in shots.json | 1280×720 JPEG, under 256 KiB each | Chromium viewport captures and reduced contact sheet inspected |

The new assets are code-native vectors, so separate raster sprites, alpha mattes, texture normalization and image generation are unnecessary. The screenshots are the raster QA family. Result screens retain the scene, dim inactive controls, and use both words and winner colour; the outlined result action visibly advertises Enter. Charging adds an “ON WEIGHT” message only near nominal weight. Sweeping combines pad motion, ice sheen, text and existing audio with no camera shake, strobe or input-blocking hit-stop.

## Kept rule scope

Free-guard zone membership is centre-based; guard displacement without removal is legal and no no-tick rule is implemented. Removal restores the pre-shot layout and removes the shooter. The hog check uses the trailing edge crossing the hog line during the delivery and never rechecks earlier stones. Lateral bounds remain the existing compact-sheet centre convention. The button drifts during each end (repair 3) and moves further between ends. Physics and AI retain their arcade scale. Keyboard/mouse/touch input and uniform letterboxing remain; a new gamepad system or UI text scaling is outside this repair.

## R2 verification

The cover uses seed 3 with a swept Draw and Guard followed by a swept Draw aimed 24 pixels above the closing button. It pauses 88 ticks into delivery five. The forecast compares the current layout at both button positions. The tide meter advances at launch. The scoreboard keeps the eight regulation columns and shows the latest extra end because every earlier extra must have been blank.

The player preset subtracts 29 weight points with a floor of zero. The benchmark uses seeds 154, 1, 42, 2026 and 20261229 in that order. Preset draws finish 2–8, 5–7, 3–7, 4–13 and 3–10. Mixed full sweep finishes 4–5, 5–8, 8–9, 9–4 and 5–6. The third and fifth mixed matches reach a ninth end. The player slide speed caps at 2× even when F selects 4×.
