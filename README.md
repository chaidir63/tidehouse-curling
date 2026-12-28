# TIDEHOUSE: Guard the Drifting Button — 8 Ends, 16 Stones, 6 Rival Skips, 4 Shot Calls

[![make.fun bounty](https://make.fun/badge/best-curling-game-20261228-2125.svg)](https://make.fun/bounty/best-curling-game-20261228-2125)
![Live rank](https://make.fun/badge/best-curling-game-20261228-2125/chaidir63/tidehouse-curling/rank.svg)
![Live reward](https://make.fun/badge/best-curling-game-20261228-2125/chaidir63/tidehouse-curling/reward.svg)

[Make the best curling game on make.fun](https://make.fun/bounty/best-curling-game-20261228-2125)

![Sweeping a red draw in the fifth end](screenshots/1-cover.jpg)

## Play locally

Run `python3 -m http.server 8000 --directory game` from the repository and open http://localhost:8000 in Chrome. The game needs no build, packages or external services.

## Read the tide

You throw red against a relay of six gold skips. Each end gives you eight throws apiece. The white marker on the tide rail shows the current button. The arrow and dashed circle forecast its next position. The sheet clears between ends. A guard on yesterday’s line can leave today’s button exposed.

Aim to leave your stone closest to the button. Only stones touching or inside the outer ring qualify. The closest team gets a point for each qualifying stone nearer than the other team’s best. The hammer icon marks the last throw. Scoring gives the other team the hammer next end. A blank preserves it. After eight ends the higher total wins, and equal totals draw.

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
| Continue or rematch | Click the sheet | Enter |

Pick a call and curl first. **Draw** aims at the button. **Guard** stops short to block the approach. **Takeout** adds enough speed to dislodge a rival. **Freeze** targets the near edge of a stone for gentle contact. Move the mouse to retarget a call or tap Space to use its preset. The dashed line predicts unswept travel to first contact. The mint band marks the suggested weight. Sweep briefly to reduce curl and carry farther. Stones that fail to clear the red line or leave the ice are removed.

## Replay and package

Append `?shot=cover`, `?shot=draw`, `?shot=takeout` or `?shot=score` to replay a sequence of throws up to a saved moment. A key or click resumes play.

Run `MAKEFUN_OUTPUT_DIR=../output node main.ts` with Node 24 to copy the static files and four captures and generate the dossier. All artwork is drawn with Canvas 2D. Web Audio synthesizes the sound effects. See [LICENSE](LICENSE) for MIT terms.
