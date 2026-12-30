# TIDEHOUSE: Guard the Drifting Button — 8 Ends, 16 Stones, 6 Rival Skips, 4 Shot Calls

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
![Live rank](https://make.fun/badge/best-curling-game-20261228-2125/chaidir63/tidehouse-curling/rank.svg)
![Live reward](https://make.fun/badge/best-curling-game-20261228-2125/chaidir63/tidehouse-curling/reward.svg)

[Make the best curling game on make.fun](https://make.fun/bounty/best-curling-game-20261228-2125)

![Sweeping a red draw in the fifth end](screenshots/1-cover.jpg)

## Play locally

Run `python3 -m http.server 8000 --directory game` from the repository and open http://localhost:8000 in Chrome. The game needs no build, packages or external services.

## Read the tide

You throw red against a relay of six gold skips. Each end gives you eight throws apiece. The white marker on the tide rail shows the current button. **The button drifts during every end**, creeping up to 40 pixels toward next end's tide (2.5 pixels per delivery): the on-ice DRIFT arrow and dashed ghost show where it ends the end, the rail marker moves with it, and the panel reads the drift rate. Scoring uses the drifted button, so a guard on the opening line can leave the closing button exposed. The arrow and dashed circle also forecast next end's position. The sheet clears between ends.

Aim to leave your stone closest to the button. Only stones touching or inside the outer ring qualify. The closest team gets a point for each qualifying stone nearer than the other team’s best. The hammer icon marks the last throw. Scoring gives the other team the hammer next end. A blank preserves it. After eight ends the higher total wins. Equal totals play an extra end, with the hammer going to the non-scorer; a blank retains the hammer. Further ties play further extra ends. Rook closes the extra ends and the eight-step tide repeats.

## Controls

| Action | Mouse | Keyboard |
|---|---|---|
| Choose a call | Click its name | 1 Draw, 2 Guard, 3 Takeout, 4 Freeze |
| Aim | Move over the ice | Up / Down |
| Choose curl | Click a curved arrow | Q / E |
| Adjust weight | Click the meter | Left / Right |
| Deliver | Click the sheet or throw panel | Tap Space |
| Charge manually | Hold, then release | Hold Space, then release |
| Sweep | Hold again during travel | Hold Space again |
| Pause and read help | Pause icon | P or Escape |
| Restart | Pause, then Restart | P then R |
| Toggle sound | Speaker icon | M |
| Speed | Click F 1× / 2× / 4× | F cycles speed |
| Fast rival throws | Toggle RIVAL fast (1× by default; toggle raises rival travel speed) | Hold Enter during a rival throw |
| Continue or rematch | Click the outlined NEXT END / REMATCH button | Enter while its prompt is shown |

Pick a call and curl first. **Draw** aims at the button. **Guard** stops short to block the approach. **Takeout** adds enough speed to dislodge a rival. **Freeze** targets the near edge of a stone for gentle contact. Move the mouse to retarget a call or tap Space to use its setup weight. Player presets start 29 percentage points short of the nominal target: add weight with arrows/charge or use sweeping to carry. The mint band marks nominal target weight; the dashed line predicts unswept travel to first contact before a small random release error (±0.012 radians, ±2 weight points). Sweep to carry, release to hold line. Full hold extends the shot; it reduces drag by 12% and curl by 8%. Charge and input stay at normal speed even when travel is accelerated.

The first four delivered stones use a free-guard rule: an opposing stone outside the house, beyond the hog line and before the tee line, cannot be removed. A violation removes the shooter and restores every earlier stone to its pre-delivery position. This compact version uses stone centres to decide zone membership, omits the no-tick restriction, and protects removal rather than displacement. Only a delivered stone that never fully crosses the red hog line is hog-removed; an already crossed stone knocked back stays in play. Stones leaving the sheet are removed. Stones must keep their centres left of x=885 to protect the tide rail. Every end has 16 deliveries.

## Replay and package

Append `?shot=cover`, `?shot=draw`, `?shot=takeout` or `?shot=score` to replay a sequence of throws up to a saved moment. A key or click resumes play. Saved shot replays default to recorded seed 154. Add &seed=42 (or any integer) to override it. Ordinary new matches and rematches seed from Date.now() unless the URL supplies a seed.

Run `MAKEFUN_OUTPUT_DIR=../output node main.ts` with Node 24 to copy the static files and four captures and generate the dossier. All artwork is drawn with Canvas 2D. Web Audio synthesizes the sound effects. See [LICENSE](LICENSE) for MIT terms.

## Repair verification

Run node --no-warnings tools/verify-rules.mjs and node --no-warnings tools/verify-balance.mjs for rule regressions and five seeded complete-match comparisons. Mixed play cycles all four calls, adds nine weight points, and sweeps every delivery. With in-end drift, tap-only play loses the benchmark seeds while mixed full-sweep play stays competitive in fixed-step simulation (run the tool for current scores). This is a benchmark, not a guarantee that taps can never win a random match. See [repair design and asset notes](docs/repair-design.md).
