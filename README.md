# TIDEHOUSE: Guard the Drifting Button — 8 Ends, 16 Stones, 6 Rival Skips, 4 Shot Calls

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
![Live rank](https://make.fun/badge/best-curling-game-20261228-2125/chaidir63/tidehouse-curling/rank.svg)
![Live reward](https://make.fun/badge/best-curling-game-20261228-2125/chaidir63/tidehouse-curling/reward.svg)

[Make the best curling game on make.fun](https://make.fun/bounty/best-curling-game-20261228-2125)

![End one, sweeping red while gold counts now and red counts at the closing button](screenshots/1-cover.jpg)

## Play locally

Run `python3 -m http.server 8000 --directory game` from the repository and open http://localhost:8000 in Chrome. The game needs no build, packages or external services.

## Read the tide

You throw red against a relay of six gold skips. Each end gives you eight throws apiece. The button moves at each launch, up to 2.5 pixels per stone and 40 pixels per end. The white rail marker follows the button. The arrow shows the direction of drift and the dashed ghost marks the scoring position after delivery 16. **NOW and FINAL compare the same stones at those two positions.** A guard on the opening line can leave the closing button exposed. The sheet clears between ends and the next end can open farther along the tide.

Aim to leave your stone closest to the button. Only stones touching or inside the outer ring qualify. The closest team gets a point for each qualifying stone nearer than the other team’s best. The hammer icon marks the last throw. Scoring gives the other team the hammer next end. A blank preserves it. After eight ends the higher total wins. Equal totals play an extra end, with the hammer going to the non-scorer; a blank retains the hammer. Further ties play further extra ends. Rook closes the extra ends and the eight-step tide repeats.

## Controls

| Action | Mouse | Keyboard |
|---|---|---|
| Choose a call | Click its name | 1 Draw, 2 Guard, 3 Takeout, 4 Freeze |
| Aim | Click or drag on ice, then release to set aim | Up / Down |
| Choose curl | Click a curved arrow | Q / E |
| Adjust weight | Click the meter | Left / Right |
| Deliver | Click THROW | Tap Space |
| Charge manually | Hold THROW, then release | Hold Space, then release |
| Sweep | Hold again during travel | Hold Space again |
| Pause and read help | Pause icon | P or Escape |
| Restart | Pause, then Restart | P then R |
| Toggle sound | Speaker icon | M |
| Speed | Click F 1× / 2× / 4× | F cycles speed (your slides cap at 2×) |
| Fast rival throws | Toggle RIVAL fast (1× by default; toggle raises rival travel speed) | Hold Enter during a rival throw |
| Continue or rematch | Click the outlined NEXT END / REMATCH button | Enter while its prompt is shown |

Pick a call and curl first. **Draw** aims at the button. **Guard** stops short to block the approach. **Takeout** adds enough speed to dislodge a rival. **Freeze** targets the near edge of a stone for gentle contact. Click or drag on the ice to retarget. Moving the pointer alone leaves the plan intact. Meter and arrow weight edits survive retargeting. Choosing a new call resets the preset.

Player presets start up to 29 percentage points short. The mint band spans four points either side of nominal weight, clipped to 0–100%. **SHORT** means add weight or sweep to carry. At **ON WEIGHT**, extra sweeping can overshoot. For **HEAVY**, reduce weight before throwing. The dashed line previews unswept travel to the first contact, sheet boundary or stop before release error (±0.012 radians, ±2 weight points). Takeout marks the first stone on that path only if contact occurs. Holding sweep reduces drag by 12% and curl by 8%. Charge and input stay at normal speed even when travel is accelerated.

The first four delivered stones use a free-guard rule: an opposing stone outside the house, beyond the hog line and before the tee line, cannot be removed. A violation removes the shooter and restores every earlier stone to its pre-delivery position. This compact version uses stone centres to decide zone membership, omits the no-tick restriction, and protects removal rather than displacement. Only a delivered stone that never fully crosses the red hog line is hog-removed; an already crossed stone knocked back stays in play. Stones leaving the sheet are removed. Stones must keep their centres left of x=885 to protect the tide rail. Every end has 16 deliveries.

## Replay and package

Append a query below to replay the recorded throws. A key or click resumes play. Each shot uses its listed seed by default. Add `&seed=42` to override it. Ordinary matches and rematches use the clock unless the URL supplies a seed.

| Replay | Seed | Captured moment |
|---|---:|---|
| `?shot=cover` | 3 | End 1, stone 5. Red sweeps a draw. Gold #2 counts now, red #1 counts at the closing button. |
| `?shot=draw` | 2 | Tied 1–1 in end 3. An on-weight draw has a clear line into the rings. |
| `?shot=takeout` | 169 | Tied 4–4 in end 6. Red #7 knocks gold #4 out of play and red counts after settlement. |
| `?shot=score` | 13 | Red wins 9–8 with the hammer in the first extra end. |

Run `MAKEFUN_OUTPUT_DIR=../output node main.ts` with Node 24 to copy the static files and four captures and generate the dossier. All artwork is drawn with Canvas 2D. Web Audio synthesizes the sound effects. See [LICENSE](LICENSE) for MIT terms.

## Repair verification

Run the following checks with Node 24. The repair check covers all four replays, pointer transit, shot feedback, sweep distance and the tenth-end display.

    node --no-warnings tools/verify-rules.mjs
    node --no-warnings tools/verify-repairs.mjs
    node --no-warnings tools/verify-balance.mjs

Mixed play cycles all four calls, adds nine weight points, and sweeps every delivery. With in-end drift, tap-only play loses the benchmark seeds while mixed full-sweep play stays competitive in fixed-step simulation (run the tool for current scores). This is a benchmark, not a guarantee that taps can never win a random match. See [repair design and asset notes](docs/repair-design.md).
