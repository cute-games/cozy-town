# Tennis round 2

| Item | Round 1 → round 2 |
| --- | --- |
| 1 | Toast-only friend result → Sunny names the winner and score on a bottom card. Both players get 6 Sports XP. Wins are counted in `S.tennis.w` and the day's first friend win pays 5 coins. Both players can choose Play again to restart with the same pair. |
| 2 | Some host departures silently ended play → the other player sees one farewell notice. Normal results have their own card. |
| 3 | Solo result was a score line → Sunny speaks the final score, a separate note shows the daily coin reward, and finishing earns 6 Sports XP in addition to rally XP. |
| 4 | Five-second HUD wait → a trophy above the winner, a cheer and Sunny's wave, then the card after about two seconds. Spectators see the friend trophy too. |
| 5 | Sunny stood in front of the benches → she watches and waves from the far sideline, then walks back. |
| 6 | Difficulty relied mostly on Sunny's fault rate → Medium and Hard put the ball into an open lane and narrow the hit window. Easy keeps the slide help. |
| 7 | Friend lane shots required quick joystick movement → idle players slide toward the incoming lane on both court ends. Manual movement takes priority. |
| 8 | Timing cue lived in the HUD → one floating “🎾 Hit!” cue per stroke, with the original swing-button glow. |
| 9 | Thin cream marker → thicker white bars with the game's ink outline, baked together. |
| 10 | Faceted trail dots → ball and its existing shadow. Removing the trail frees its draw calls. |
| 11 | Extra lower band and cream strap → original white strap and net. |
| 12 | Short level prompt → original Sunny greetings and how-to note, with emoji buttons in mint, butter and sky. |
| 13 | Dry missed-point toast → Sunny's encouraging lines and reaction above her. |
| 14 | Swing action stayed visible after the winner → action clears during the result. |
| 15 | Slide target could extend outside the court → it stops inside the singles sidelines. A solo result finishes before the walk-off check. |
| 16 | Wrapping score → football's single-line rule. |

## Checks

Three Chromium clients on the kit's local relay agreed on the ball and a 5–4 result. Checked a touch return, a keyboard return, the same-pair rematch, Sunny's result and daily rewards with an older save fixture, and light and dark screenshots at PC, iPad and sideways iPhone sizes. The older build joined the test room. A wide return was reachable without moving the joystick. Host Stop, walk-off, beach exit and relay disconnect each notified the guest exactly once. A stationary player lost a point on Hard, and a geometry probe confirmed that the projected Medium and Hard lanes exceed stationary reach while Easy's stays inside it. The assisted movement target stayed within both sidelines.

Beach mesh triangles were 55,809 on main, 55,813 in round 1 and 55,749 in round 2. JavaScript syntax, whitespace and diff scope checks passed.

Live Firebase, physical device performance, audio by ear and the full release kit were not run. The intermittent 3–3 solo exit was not reproduced. The build stamp, asset hashes and dance-test copy are deferred to merge.
