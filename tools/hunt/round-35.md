# Cozy Town bug hunt · Round 35

## Build and multiplayer setup

The final test target was **2026120617**, commit **`e4cc1128`** on `claude/hunt-fixes`. The available main build was 2026120615. The first six-client pass, several batch checks and some geometry controls ran on 2026120616 (`3158c712`) while 2026120617 was being published. The intervening source diff changed the vet booking and exam code and the version stamp. The round 34 rechecks and the walk-in repro ran on 2026120617. The riding, cattle and save checks were repeated on that build.

The playthrough used local Chromium with SwiftShader and isolated saves served over localhost. PC was 1366 × 768 with keyboard and mouse, iPad landscape was 1180 × 820 with touch, and sideways iPhone was 844 × 390 with touch. The survey included daylight, night, winter snow, and light and dark UI. The six clients shared an isolated presence relay so each client ran the game’s normal multiplayer state and controls. The QA tools placed cameras and set eligibility and time for specific replays. The Mafia games ran through the real phase timers. Findings list the conditions used for confirmation.

## Rechecks on the latest published build

| Item | Result | Observation | Evidence |
| --- | --- | --- | --- |
| r34 C01 · Vet picker when a friend books | **Fixed** | With the card left open, a friend took 11:00–13:00 and the slot immediately changed to a disabled “taken” row on PC, iPad and sideways iPhone. | [iPhone 1](round-35/iphone-r35-vet-picker-1-other-booked.jpg) · [PC 2](round-35/pc-r35-vet-picker-2-other-booked.jpg) · [iPad 3](round-35/ipad-r35-vet-picker-3-other-booked.jpg) |
| r34 C02 · Cancel during a vet exam | **Fixed for booked exams** | The phone showed “Dr. Rūta is seeing your pets now” without Cancel. The existing appointment stayed reserved while the exam ran and one 50-coin charge was paid at completion. The separate walk-in route is C01 below. | [PC 1](round-35/pc-r35-vet-exam-1-booking.jpg) · [iPad 2](round-35/ipad-r35-vet-exam-repeat-1-no-cancel.jpg) · [iPhone 3](round-35/iphone-r35-vet-exam-repeat-2-no-cancel.jpg) |
| r34 A01 · Tree Park submits farm triangles | **Still reproduces · deferred** | HANDLED.md records the proposed split as deferred. At the landing, removing the nine farm instance draws cut 33,405 triangles with identical pixels on PC and iPad. At the entrance it saved the same submissions, with a small visible difference. The stables control changed the visible view. | [PC 1](round-35/pc-r34-farmdraw-tree-landing-baseline.jpg) · [PC 2](round-35/pc-r34-farmdraw-tree-landing-farm-only-removed.jpg) · [iPad 3](round-35/ipad-r34-farmdraw-tree-landing-baseline.jpg) |
| r34 B01 · Pink folded item in the Clothes Shop | **Still reproduces · batch 11** | The pink mesh still ends at x=−6.02 m, behind the x=−6.00 m wall. Rechecked in daylight and night on all three profiles. | [PC 1](round-35/pc-r35-clothes-folded-shelf-0.jpg) · [iPad 2](round-35/ipad-r35-clothes-folded-shelf-1.jpg) · [iPhone 3](round-35/iphone-r35-clothes-folded-shelf-1.jpg) |
| r34 B02 · Library greetings | **Still reproduces · batch 11** | Say hi still produced “Shopping is so fun!” and “This is my favorite store!” from browsing NPCs in the Library. | [PC 1](round-35/pc-r35-library-greeting-1.jpg) · [iPad 2](round-35/ipad-r35-library-greeting-3.jpg) · [iPhone 3](round-35/iphone-r35-library-greeting-0.jpg) |
| Full kit P32 · Riding lesson and Ride | Pass | Completed the five lesson steps, paid 100 coins once and mounted a paddock horse with one free Ride action. Checked trotting, galloping, the town route and dismount. | [PC](round-35/pc-r35-full-kit-P32.jpg) |
| Full kit P34 · Cows walk to the trough | Pass | The farthest cow went from 18.4 m from the trough to 1.6 m under the stepped farm simulation. | [PC](round-35/pc-r35-full-kit-P34.jpg) |
| Full kit P1 · Save round trip | Pass on two fixtures | The old save loaded as version 2. The stage 2 bowl retained 420 and its pets retained their locations. The live-rich fixture also matched the kit’s round-trip comparison. | [Stage 2 reload](round-35/ipad-r35-full-kit-save-save-pfu2-stage2-reload.jpg) · [Rich save reload](round-35/ipad-r35-full-kit-save-save-live-web-rich-reload.jpg) |
| Main · Mafia look-around | Pass | The same touch swipe changed yaw by 0.39 rad and pitch by 0.13 rad while the avatar stayed seated on both iPad and sideways iPhone. A reverse swipe returned the view and body selections continued working. | [iPad](round-35/ipad-r35-mafia-drag-g1-vote-body.jpg) · [iPhone](round-35/iphone-r35-mafia-drag-g1-vote-body.jpg) |
| Main · Coolmath darts | **Pass** | A tap stopped the horizontal sway. A tiny pull returned to aiming. Touch drag and release then completed three rounds, with a matching 59 points (23, 18, 18) on the player and watcher cards. | [iPhone 1](round-35/iphone-r35-darts-coolmath-finish.jpg) · [iPad 2](round-35/ipad-r35-darts-coolmath-watcher.jpg) |

## Codex batch 10 rechecks

The checks used ordinary controls where available and the game’s own handlers for staged boundaries and effects. The merge reverted the Flower Shop stand split. The published [batch manifest](https://github.com/cute-games/cozy-town/blob/e4cc1128e44dbc14101ea1f8f472c3727521df88/tools/hunt/fixes/batch-10.md) records the previously handled and skipped rows.

| Item | Result | Observation | Evidence |
| --- | --- | --- | --- |
| r33 B01 · Bakery rolls | **Pass** | All twelve roll locations had a visible front hit before the shelf backing. | [PC 1](round-35/pc-r35-batch10-r33-b01-0.jpg) · [iPad 2](round-35/ipad-r35-batch10-r33-b01-0.jpg) |
| r19 B01 · Toy train spacing | **Pass** | 44 samples per profile on PC, iPad and sideways iPhone. The outlined car footprints stayed apart. | [PC 1](round-35/pc-r35-batch10-r19-b01-20.jpg) · [iPhone 2](round-35/iphone-r35-batch10-r19-b01-20.jpg) |
| r10 C03 · Reload while grading | **Pass** | The real reload returned to paper 3 of 6 with the same pupil, three questions, marks and 11 of 11 goof-offs stopped. | [iPhone 1](round-35/iphone-r35-homework-part-marked-english.jpg) · [iPhone 2](round-35/iphone-r35-homework-after-reload-english.jpg) |
| r12 B03 · Seed stock over winter | **Pass** | The open autumn seed shop changed to kale, Brussels sprouts, Christmas roses and snowdrops at the winter boundary. | [iPhone 1](round-35/iphone-r35-batch10-r12-b03-autumn.jpg) · [iPhone 2](round-35/iphone-r35-batch10-r12-b03-winter-still-open.jpg) |
| r12 B05 · Green bus surfboard | **Pass** | The seated and forward controls showed a clear window. No tested sight ray crossed the relocated surfboard. | [iPhone 1](round-35/iphone-r35-batch10-r12-b05-surf-seat.jpg) · [iPhone 2](round-35/iphone-r35-batch10-r12-b05-surf-front.jpg) |
| r12 B06 · Butterfly results icon | **Pass for butterfly** | A staged butterfly elimination used the butterfly glyph. The separate sleeping glyph was confirmed in the result formatter. | [iPad 1](round-35/ipad-r35-batch10-r12-b06-butterfly-result.jpg) |
| r12 A02 · Butterfly cleanup | **Pass** | All seven owned geometries disposed after the normal fly-off. A second butterfly also disposed all seven when the show exited early. Repeated on all three profiles. | [PC 1](round-35/pc-r35-batch10-r12-a02-normal-disposal.jpg) · [iPad 2](round-35/ipad-r35-batch10-r12-a02-closed-1.jpg) |
| r13 C06 · First Tree Park miss | **Pass** | The fall cleared the attempt and displayed “Missed the first platform. Try again from the start pad!” on PC and sideways iPhone. | [PC 1](round-35/pc-r35-batch10-r13-c06-first-miss.jpg) · [iPhone 2](round-35/iphone-r35-batch10-r13-c06-first-miss.jpg) |
| r13 B02 · Tree Park rounded timer | **Pass** | 59.94 seconds formatted as 0:59.9, 59.965 as 1:00.0, and 119.965 as 2:00.0. | [PC 1](round-35/pc-r35-batch10-r13-b02-format.jpg) · [iPhone 2](round-35/iphone-r35-batch10-r13-b02-format.jpg) |
| r13 B03 · One practice pet on watch view | **Pass** | Selected Beans from two dogs with the same coat. The guest saw Beans dancing and Waffles hidden. | [iPad 1](round-35/ipad-r35-batch10-r13-b03-selected-same-coat.jpg) · [iPhone 2](round-35/iphone-r35-batch10-r13-b03-watcher-selected-only.jpg) |
| r14 C06 · Open phone home Messages badge | **Pass** | On the open phone home screen, a delivered Rosie message changed the unread count from zero to one and added the 1 badge in place. | [PC 1](round-35/pc-r35-batch10-r14-c06-home-no-message.jpg) · [PC 2](round-35/pc-r35-batch10-r14-c06-home-live-message.jpg) |
| r14 B01 · Flower Corner holiday badge | **Pass** | With the Big Map continuously open, the map cache key changed from Christmas to the ordinary view after the holiday date changed. The Flower Corner drawing was refreshed. | [PC 1](round-35/pc-r35-batch10-r14-b01-cache-christmas.jpg) · [PC 2](round-35/pc-r35-batch10-r14-b01-cache-new-year.jpg) |
| r14 B02 · Settings footer | **Pass** | The visible Settings text has no Notepad instructions on the checked PC and iPad profiles. | [PC 1](round-35/pc-r35-batch10-r14-b02.jpg) · [iPad 2](round-35/ipad-r35-batch10-r14-b02.jpg) |
| r14 B03 · Pet Shop wreath | **Pass** | The wreath appears on the current door. The sampled holiday mesh is in front of the frontage at x=18.00. | [iPhone 1](round-35/iphone-r35-batch10-r14-b03-wreath.jpg) |
| r14 B04 · Saved zoom control | **Pass** | The iPad retained zoom 96 with zoom-out disabled and zoom 16 with zoom-in disabled after reloading. The PC minimum control also passed. | [iPad 1](round-35/ipad-r35-batch10-r14-b04-saved-limit-96.jpg) · [iPad 2](round-35/ipad-r35-batch10-r14-b04-saved-limit-16.jpg) |
| r14 B05 · Map edge friend name | **Pass in PC check** | The canvas changed the label placement near both edges. | [PC 1](round-35/pc-r35-batch10-r14-b05-map-edge-0.jpg) · [PC 2](round-35/pc-r35-batch10-r14-b05-map-edge-1.jpg) |
| r15 B01 · Partner leaves during song reveal | **Pass** | With the song selection spinner visible, the guest disconnected. The leader’s result said the friend had to go. The spinner element and its state cleared. | [iPad 1](round-35/ipad-r35-batch10-r15-b01-disconnect-clears-reveal.jpg) |
| r15 C02 · Bread from inland Duck Dock | **Pass** | From the original inland dock position (59.78, 59.78), feeding used one bread and all three ducks picked different reachable water targets. | [iPhone 1](round-35/iphone-r35-batch10-r15-c02-ducks-before.jpg) · [iPhone 2](round-35/iphone-r35-batch10-r15-c02-ducks-after.jpg) |
| r15 C03 · Unclaimed pizza between shifts | **Pass** | Picked a Friday order and left it unclaimed. The same order stayed waiting while the shop was closed Saturday. The Monday reopening let the player take the same pizza with its full 120 seconds. | [PC 1](round-35/pc-r35-batch10-r15-c03-valid-saturday-after.jpg) · [PC 2](round-35/pc-r35-batch10-r15-c03-valid-monday-after.jpg) |
| r15 C04 · Sandcastle after reload | **Pass** | A complete fifth-stage castle and its 1.15 m collision survived a reload with the normal game clock. After the wave reset, another reload restored the empty plot. Stages 1 and 2 also passed separately. | [PC 1](round-35/pc-r35-batch10-r15-c04-full-natural-clock.jpg) · [PC 2](round-35/pc-r35-batch10-r15-c04-restored-natural-clock.jpg) · [PC 3](round-35/pc-r35-batch10-r15-c04-empty-natural-clock.jpg) |
| r16 B01 · Cut bun and curly hair | **Pass in iPad check** | Cut shorter changed long Bun and long Curly to shoulder length and kept each selected style. Replayed in the stylist’s chair using the cutter controls. | [iPad 1](round-35/ipad-r35-batch10-r16-b01-bun-cut.jpg) · [iPad 2](round-35/ipad-r35-batch10-r16-b01-curly-cut.jpg) |
| r16 B02 · Stop grading with Mrs. Maple | **Pass** | Mrs. Maple asked before ending the marking. Confirming filled the remaining marks and opened Class finished with 150 coins and a summary of the six pupils. | [iPad 1](round-35/ipad-r35-batch10-r16-b02-mrs-maple-confirm.jpg) · [iPad 2](round-35/ipad-r35-batch10-r16-b02-mrs-maple-result.jpg) |
| r16 B03 · Sick pet’s own care card | **Pass** | Waffles’s own card showed the illness line and Vet button. | [iPhone 1](round-35/iphone-r35-batch10-r16-b03-pet-own-care.jpg) |
| r17 A02 · Batch rivals around moving joints | **Pass** | The three rivals in the checked fixture had 15 meshes each after batching. The test did not use the same animal mix as the published 121→42 baseline. | [iPad 1](round-35/ipad-r35-batch10-r12-a02-active-0.jpg) |
| r17 A03 · Split Flower Shop stands | **Reverted upstream** | Commit 16863148 undid the split after the kit counted more pieces. E4cc1128 retains that decision. | — |
| r17 B02 · Cook confirmation in the card | **Pass** | Cooking cookies through the recipe’s handler added three cookies and put the confirmation in a status line inside the open recipe card. | [iPhone 1](round-35/iphone-r35-batch10-r17-b02-recipe-status.jpg) |
| r17 B03 · Missing winter strawberry | **Pass** | The Fruit Salad and Strawberry Milkshake ingredients show “grows outside winter” for missing strawberries. | [iPhone 1](round-35/iphone-r35-batch10-r17-b03-winter-recipe-note.jpg) |

## Six-client play

Camera, Player and Watcher patrolled the town. Fern, Pip and Ash entered door 31 in the Apartments by the park and joined the same table with four regulars. Each client saw the other five online. In the first pass, 19 taps hit the intended character body across two games. The iPad and sideways iPhone cast night picks and votes. One Town player’s eyes shut while active Doctor and Detective players could see at night. In the first match the Doctor protected the night target, Ash and Fern were voted out as Mafia, and the Town won in round three. In the second, the regulars caught Nonna Rosa and Paulie Pasta at night and the Town voted out Lucky Lucia and Vinny Cannoli by round two. All three clients saw the same ending both times. [iPad body tap](round-35/ipad-r35-mafia-Fern-g1-vote-body.jpg) · [Phone eyes](round-35/iphone-r35-mafia-Pip-g1-eyes.jpg) · [Match one result](round-35/ipad-r35-mafia-Fern-g1-end.jpg) · [Match two result](round-35/iphone-r35-mafia-Ash-g2-end.jpg)

The destination catalogue and town map had no separate Zoo entry. I used the three Pet Shop floors and farm enclosures for the animal exhibit pass. The Velvet Room had no Dance! action or disco floor in the current build. The dance-off uses the installed disco floor at home or at a friend’s home. [Farm enclosures](round-35/pc-r35-survey-animal-enclosures-day.jpg) · [Pet Shop floor 2](round-35/pc-r35-survey-pet-shop-floor2-day.jpg) · [Velvet Room](round-35/pc-r35-survey-club-floor-south-night.jpg)

The school route used the classroom door, teacher desk and child body taps before marking the first two papers and starting a third. [English homework](round-35/iphone-r35-homework-part-marked-english.jpg)

The home dance-floor duet finished twice, including a delayed rematch. Scores were 30–0, then 90–5, and both screens agreed on each dancer’s rating in these plays. The iPhone result note was below the button row. [PC 1](round-35/pc-r26-stable-duet-2-result-held-Biscuit.jpg) · [iPhone 2](round-35/iphone-r26-stable-duet-2-result-held-Poppy.jpg)

On 2026120617, the photographer revisited the three Pet Shop floors, the farm exhibits, the Pet Show, all three classrooms, and the Velvet Room from both sides of the table. The other town clients ordered at the Back Bar and used Darts 2. Both darts scorecards showed 59 after nine throws. The Mafia team’s iPad and phone look-around inputs each changed yaw and pitch without standing up. [Player at the bar](round-35/iphone-r33-bar-serve-1-player.jpg) · [Bar watcher](round-35/ipad-r33-bar-serve-1-watcher.jpg) · [Darts spectator](round-35/ipad-r35-darts-coolmath-watcher.jpg)

The follow-up on 2026120617 kept both teams connected while the Mafia team played through the live timers. Both games ended in round 2 with a win for the Mafia. 19 of 19 body inputs selected the intended player on iPad and sideways iPhone. [iPad game 1 result](round-35/ipad-r35-mafia-latest-Fern-g1-end.jpg) · [iPhone game 1 result](round-35/iphone-r35-mafia-latest-Pip-g1-end.jpg) · [Game 1 rematch lobby](round-35/ipad-r35-mafia-rematch-lobby-1.jpg) · [iPad game 2 result](round-35/ipad-r35-mafia-latest-Fern-g2-end.jpg) · [iPhone game 2 result](round-35/iphone-r35-mafia-latest-Pip-g2-end.jpg) · [Game 2 rematch lobby](round-35/ipad-r35-mafia-rematch-lobby-2.jpg)

The ghost view still uses the shared “Vote time!” heading and says to watch from the shadows. The ghost HUD offered Leave without a vote control. This is the known Round 26 B04 wording.

The two town clients also finished the shared Pet Show together on 2026120617. Both result cards paid out and agreed on the finishing order. [Player result](round-35/iphone-r35-show-complete.jpg) · [Watcher result](round-35/ipad-r35-show-complete.jpg)

The Pet Shop adoption added Pudding to the roster and charged 200 coins. [Adoption receipt](round-35/iphone-r35-pet-shop-adopt-paid.jpg) · [Friend’s view](round-35/ipad-r35-pet-shop-adoption-observer.jpg)

The school replay went from the classroom door through child taps, grading and a real reload. [Current paper after reload](round-35/iphone-r35-homework-after-reload-english.jpg) · [Class result](round-35/iphone-r35-homework-pay-english.jpg)

The home disco replay on 2026120617 included a visiting watcher and Alley Cat practice. [Player practice](round-35/iphone-r33-newest-dance-practice-playing.jpg) · [Friend watching](round-35/ipad-r33-newest-dance-practice-observer.jpg) · [Practice result](round-35/iphone-r33-newest-dance-practice-done.jpg)

## Owner’s stair and side-on walking checks

| Staircase | Does the top face a wall? | Evidence |
| --- | --- | --- |
| Own home · floors 2–6 | **Yes** on all five flights. The last steps face the pink wall and blue inset. The room appears after the transition. | [PC floor 2 top](round-35/pc-r34-stairs-home-2-top.jpg) · [iPad floor 6 top](round-35/ipad-r34-stairs-home-6-top.jpg) · [iPad arrival](round-35/ipad-r34-stairs-home-6-arrival.jpg) |
| Vet · floor 2 | **Yes.** Purple wall and blue inset straight ahead before the upper waiting room appears. | [PC top](round-35/pc-r34-stairs-vet-2-top.jpg) · [iPad top](round-35/ipad-r34-stairs-vet-2-top.jpg) · [iPad arrival](round-35/ipad-r34-stairs-vet-2-arrival.jpg) |
| Apartments by the park · floors 2 and 3 | **Yes** on both flights. The landing looks closed before the upper hall loads. | [PC floor 2 top](round-35/pc-r34-stairs-apartments-2-top.jpg) · [iPad floor 3 top](round-35/ipad-r34-stairs-apartments-3-top.jpg) · [iPad arrival](round-35/ipad-r34-stairs-apartments-3-arrival.jpg) |
| Friend’s house · floors 2 and 3 | **Yes** on both guest flights. Opening the host’s house through Friends Lane gave the same closed-looking top before arrival. | [PC top](round-35/pc-r34-stairs-guest-home-2-top.jpg) · [iPad top](round-35/ipad-r34-stairs-guest-home-3-top.jpg) |
| Club | **No internal stairs on the playable route.** Guests reach door 31 via the apartment stairs listed above. The club itself is level. | [Velvet Room](round-35/pc-r35-survey-club-floor-north-night.jpg) |
| Pet Shop · floors 2 and 3 | **No.** Both flights open onto the actual walkable landing. The capybara tub and upper window were visible before arrival. | [Floor 2 top](round-35/pc-r34-stairs-pet-shop-2-top.jpg) · [Floor 3 top](round-35/ipad-r34-stairs-pet-shop-3-top.jpg) |

From the iPad watcher’s side view, the phone player’s arms and legs swung in opposite pairs by about 0.38 rad and 0.47 rad from rest, with 3.5 cm of body bob. The character stopped at the sidewalk edge and turned by a quarter turn. The moving frames showed no rigid pose. [First pass side-on film](round-35/side-player-preflight.webm) · [Latest build film](round-35/side-player-continuous.webm) · [Moving frame](round-35/ipad-r33-side-player-continuous-02.jpg)

<details>
<summary>All last steps, tops and arrivals on PC and iPad</summary>

| Staircase | PC | iPad |
| --- | --- | --- |
| Home · floor 2 | [Last steps](round-35/pc-r34-stairs-home-2-last-steps.jpg) · [Top](round-35/pc-r34-stairs-home-2-top.jpg) · [Arrival](round-35/pc-r34-stairs-home-2-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-home-2-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-home-2-top.jpg) · [Arrival](round-35/ipad-r34-stairs-home-2-arrival.jpg) |
| Home · floor 3 | [Last steps](round-35/pc-r34-stairs-home-3-last-steps.jpg) · [Top](round-35/pc-r34-stairs-home-3-top.jpg) · [Arrival](round-35/pc-r34-stairs-home-3-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-home-3-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-home-3-top.jpg) · [Arrival](round-35/ipad-r34-stairs-home-3-arrival.jpg) |
| Home · floor 4 | [Last steps](round-35/pc-r34-stairs-home-4-last-steps.jpg) · [Top](round-35/pc-r34-stairs-home-4-top.jpg) · [Arrival](round-35/pc-r34-stairs-home-4-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-home-4-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-home-4-top.jpg) · [Arrival](round-35/ipad-r34-stairs-home-4-arrival.jpg) |
| Home · floor 5 | [Last steps](round-35/pc-r34-stairs-home-5-last-steps.jpg) · [Top](round-35/pc-r34-stairs-home-5-top.jpg) · [Arrival](round-35/pc-r34-stairs-home-5-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-home-5-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-home-5-top.jpg) · [Arrival](round-35/ipad-r34-stairs-home-5-arrival.jpg) |
| Home · floor 6 | [Last steps](round-35/pc-r34-stairs-home-6-last-steps.jpg) · [Top](round-35/pc-r34-stairs-home-6-top.jpg) · [Arrival](round-35/pc-r34-stairs-home-6-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-home-6-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-home-6-top.jpg) · [Arrival](round-35/ipad-r34-stairs-home-6-arrival.jpg) |
| Vet · floor 2 | [Last steps](round-35/pc-r34-stairs-vet-2-last-steps.jpg) · [Top](round-35/pc-r34-stairs-vet-2-top.jpg) · [Arrival](round-35/pc-r34-stairs-vet-2-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-vet-2-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-vet-2-top.jpg) · [Arrival](round-35/ipad-r34-stairs-vet-2-arrival.jpg) |
| Apartments · floor 2 | [Last steps](round-35/pc-r34-stairs-apartments-2-last-steps.jpg) · [Top](round-35/pc-r34-stairs-apartments-2-top.jpg) · [Arrival](round-35/pc-r34-stairs-apartments-2-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-apartments-2-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-apartments-2-top.jpg) · [Arrival](round-35/ipad-r34-stairs-apartments-2-arrival.jpg) |
| Apartments · floor 3 | [Last steps](round-35/pc-r34-stairs-apartments-3-last-steps.jpg) · [Top](round-35/pc-r34-stairs-apartments-3-top.jpg) · [Arrival](round-35/pc-r34-stairs-apartments-3-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-apartments-3-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-apartments-3-top.jpg) · [Arrival](round-35/ipad-r34-stairs-apartments-3-arrival.jpg) |
| Friend’s house · floor 2 | [Last steps](round-35/pc-r34-stairs-guest-home-2-last-steps.jpg) · [Top](round-35/pc-r34-stairs-guest-home-2-top.jpg) · [Arrival](round-35/pc-r34-stairs-guest-home-2-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-guest-home-2-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-guest-home-2-top.jpg) · [Arrival](round-35/ipad-r34-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 3 | [Last steps](round-35/pc-r34-stairs-guest-home-3-last-steps.jpg) · [Top](round-35/pc-r34-stairs-guest-home-3-top.jpg) · [Arrival](round-35/pc-r34-stairs-guest-home-3-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-guest-home-3-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-guest-home-3-top.jpg) · [Arrival](round-35/ipad-r34-stairs-guest-home-3-arrival.jpg) |
| Pet Shop · floor 2 | [Last steps](round-35/pc-r34-stairs-pet-shop-2-last-steps.jpg) · [Top](round-35/pc-r34-stairs-pet-shop-2-top.jpg) · [Arrival](round-35/pc-r34-stairs-pet-shop-2-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-pet-shop-2-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-pet-shop-2-top.jpg) · [Arrival](round-35/ipad-r34-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop · floor 3 | [Last steps](round-35/pc-r34-stairs-pet-shop-3-last-steps.jpg) · [Top](round-35/pc-r34-stairs-pet-shop-3-top.jpg) · [Arrival](round-35/pc-r34-stairs-pet-shop-3-arrival.jpg) | [Last steps](round-35/ipad-r34-stairs-pet-shop-3-last-steps.jpg) · [Top](round-35/ipad-r34-stairs-pet-shop-3-top.jpg) · [Arrival](round-35/ipad-r34-stairs-pet-shop-3-arrival.jpg) |

</details>

## Confirmed new findings

Severity 1 is visual or minor. Severity 2 interferes with a normal interaction. Severity 3 blocks a core activity or loses progress.

| ID | Kind | Severity | Room and local position | Problem and recheck | Screenshot |
| --- | --- | ---: | --- | --- | --- |

| C01 | Not working | 2 | Vet upper floor, Dr. Rūta’s exam spot (−3.45, −0.25), phone → Vet | Start a walk-in exam. Its 11:00–13:00 slot appears taken for a friend. Open Vet during that exam and book 13:00–15:00. The friend’s card frees 11:00–13:00, and the friend can then start a second walk-in while the first exam is still running. Repeated with iPhone/iPad and PC/iPhone. | [First slot taken](round-35/ipad-r35-walkin-exam-1-first-slot-locked.jpg) · [Slot freed](round-35/ipad-r35-walkin-exam-1-first-slot-freed.jpg) · [Second exam](round-35/ipad-r35-walkin-exam-1-friend-started-too.jpg) · [Repeat](round-35/iphone-r35-walkin-exam-2-friend-started-too.jpg) |
| B01 | Scuff | 2 | Math and English classrooms, teacher camera (0.00, −3.75), friend at (0.00, −1.70) | A friend standing in the aisle can hide the child you need to tap. In both rooms the friend blocked the center pupil’s body and head at about 2 m, with the pupil about 4 m away. Moving the friend 1.45 m to the side restored the view. | [Math](round-35/iphone-r35-class-pupil-math-blocking.jpg) · [English repeat](round-35/iphone-r35-class-pupil-english-blocking.jpg) · [Clear control](round-35/iphone-r35-class-pupil-english-clear-again.jpg) |
| B02 | Scuff | 1 | Math and History classrooms, teacher’s chair (0.00, −3.75) | The teacher’s dog is hidden on the teacher screen during class. A friend sees it 0.85 m above the floor behind the teacher, with its name over the teacher’s head and a Pet action still offered. The teacher’s seated pose itself looks correct. | [Math side view](round-35/ipad-r35-school-observer-side-math.jpg) · [History repeat](round-35/ipad-r35-school-observer-side-history.jpg) |
| B03 | Scuff | 1 | Math, English and History classrooms, front desk row at (0.00, −0.55) | The loose sheets are buried inside the white desks. Rays through the paper locations hit the solid desktop at y=0.700 m first, then the paper at y=0.692 m. Reproduced from two sides in each classroom across PC and iPad. | [Math](round-35/pc-r35-school-paper-buried-math-0.jpg) · [English](round-35/ipad-r35-school-paper-buried-english-1.jpg) · [History](round-35/pc-r35-school-paper-buried-history-1.jpg) |
| B04 | Scuff | 1 | Velvet Room, Mafia table, host seat (0.00, −2.34) | After Back to the table, the rematch lobby shows comments from the finished game. The text includes previous accusations from players and regulars who have already stood up. Both full matches on the first build and two follow-up replays on 2026120617 showed old text. The new role deal clears it. | [Host](round-35/ipad-r35-mafia-latest-lobby-replay-1-Fern.jpg) · [Guest](round-35/iphone-r35-mafia-latest-lobby-replay-1-Pip.jpg) · [Second replay](round-35/ipad-r35-mafia-latest-lobby-replay-2-Fern.jpg) |

## Suggested fix order

1. **C01 · Keep the active vet slot reserved.** In `js/03-game.js` (`vetPhone`, `vetStart`, `mpStamp`) and `js/04-panels.js` (`ACT.vetbk`), hold the exam slot until the exam ends. Keep the phone on the current check-up while the vet is seeing the pet.
2. **B01 · Keep the pupils visible.** In `js/07-designer.js` (`tcCut`), hide remote friend geometry and its name tags from the teacher’s lesson camera as it already does for local followers. Keep the friend’s walk and presence active.
3. **B02 · Keep pets off the teacher’s eye height.** In `js/03-game.js` (`mpStamp`, `mpPetsTick` and the classroom pose), have remote pets wait out of view during the lesson or place them at actual floor height. The teacher’s cutscene camera height is currently applied to the pet.
4. **B03 · Set sheets on top of the desk.** In `js/02-world.js` (`buildClassrooms`), lift the paper geometry clear of the white top and give it a slight colour separation.
5. **B04 · Give the rematch an empty log.** In `js/09-mainloop.js` (`mfEndGame`, `mfChat`, `mfUiDraw`), stop showing the previous game’s chat and speech bubbles when the table goes back to lobby or gather. Gate the messages on the match instance so an old presence packet cannot add them back.

## Self-review

A stepped Pet Show playthrough showed Waffles with 18 stars on its owner’s screen and 13 on the friend’s screen. The first real-clock replay timed out before both results. On 2026120617 both players finished, both screens showed 18 stars for each dog, and both put Waffles third and Daisy fourth. I excluded the initial mismatch from the confirmed counts. Diagnostic hiding of the Pet Shop staff on the upper floors did not save draw calls in the tested views. One heavily instrumented six-client pass reached the harness wait limit during night two. A second six-client session with fewer intermediate captures completed both games through the regular timers.

I replayed new observations before counting them. Existing closed-looking stair tops, shared club room bakes, classroom furniture batching and the Pet Shop shell were kept in the checklist or renderer tables because earlier rounds already recorded them. Harness exceptions were excluded from the game console counts. The six-client run collected no application errors.

## Patrol screenshots

The grid links the photographer’s first-person winter survey. Follow-up screens are linked with their respective checks.

| Area and view | Day | Night |
| --- | --- | --- |
| Animal enclosures | [Day](round-35/pc-r35-survey-animal-enclosures-day.jpg) | [Night](round-35/pc-r35-survey-animal-enclosures-night.jpg) |
| Animal henhouse | [Day](round-35/pc-r35-survey-animal-henhouse-day.jpg) | [Night](round-35/pc-r35-survey-animal-henhouse-night.jpg) |
| Clothes | [Day](round-35/pc-r35-survey-clothes-day.jpg) | [Night](round-35/pc-r35-survey-clothes-night.jpg) |
| Club back bar | [Day](round-35/pc-r35-survey-club-back-bar-day.jpg) | [Night](round-35/pc-r35-survey-club-back-bar-night.jpg) |
| Club darts | [Day](round-35/pc-r35-survey-club-darts-day.jpg) | [Night](round-35/pc-r35-survey-club-darts-night.jpg) |
| Club floor north | [Day](round-35/pc-r35-survey-club-floor-north-day.jpg) | [Night](round-35/pc-r35-survey-club-floor-north-night.jpg) |
| Club floor south | [Day](round-35/pc-r35-survey-club-floor-south-day.jpg) | [Night](round-35/pc-r35-survey-club-floor-south-night.jpg) |
| Club jukebox | [Day](round-35/pc-r35-survey-club-jukebox-day.jpg) | [Night](round-35/pc-r35-survey-club-jukebox-night.jpg) |
| Club table | [Day](round-35/pc-r35-survey-club-table-day.jpg) | [Night](round-35/pc-r35-survey-club-table-night.jpg) |
| English blackboard | [Day](round-35/pc-r35-survey-english-blackboard-day.jpg) | [Night](round-35/pc-r35-survey-english-blackboard-night.jpg) |
| History blackboard | [Day](round-35/pc-r35-survey-history-blackboard-day.jpg) | [Night](round-35/pc-r35-survey-history-blackboard-night.jpg) |
| Home disco | [Day](round-35/pc-r35-survey-home-disco-day.jpg) | [Night](round-35/pc-r35-survey-home-disco-night.jpg) |
| Library | [Day](round-35/pc-r35-survey-library-day.jpg) | [Night](round-35/pc-r35-survey-library-night.jpg) |
| Math blackboard | [Day](round-35/pc-r35-survey-math-blackboard-day.jpg) | [Night](round-35/pc-r35-survey-math-blackboard-night.jpg) |
| Math last row | [Day](round-35/pc-r35-survey-math-last-row-day.jpg) | [Night](round-35/pc-r35-survey-math-last-row-night.jpg) |
| Pet shop birds | [Day](round-35/pc-r35-survey-pet-shop-birds-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-birds-night.jpg) |
| Pet shop dogs | [Day](round-35/pc-r35-survey-pet-shop-dogs-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-dogs-night.jpg) |
| Pet shop entrance | [Day](round-35/pc-r35-survey-pet-shop-entrance-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-entrance-night.jpg) |
| Pet shop floor2 | [Day](round-35/pc-r35-survey-pet-shop-floor2-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-floor2-night.jpg) |
| Pet shop floor2 left | [Day](round-35/pc-r35-survey-pet-shop-floor2-left-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-floor2-left-night.jpg) |
| Pet shop floor3 | [Day](round-35/pc-r35-survey-pet-shop-floor3-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-floor3-night.jpg) |
| Pet shop floor3 left | [Day](round-35/pc-r35-survey-pet-shop-floor3-left-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-floor3-left-night.jpg) |
| Pet shop food | [Day](round-35/pc-r35-survey-pet-shop-food-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-food-night.jpg) |
| Pet shop mice | [Day](round-35/pc-r35-survey-pet-shop-mice-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-mice-night.jpg) |
| Pet shop stair | [Day](round-35/pc-r35-survey-pet-shop-stair-day.jpg) | [Night](round-35/pc-r35-survey-pet-shop-stair-night.jpg) |
| Pet show podium | [Day](round-35/pc-r35-survey-pet-show-podium-day.jpg) | [Night](round-35/pc-r35-survey-pet-show-podium-night.jpg) |
| Pet show return | [Day](round-35/pc-r35-survey-pet-show-return-day.jpg) | [Night](round-35/pc-r35-survey-pet-show-return-night.jpg) |
| Pet show stage | [Day](round-35/pc-r35-survey-pet-show-stage-day.jpg) | [Night](round-35/pc-r35-survey-pet-show-stage-night.jpg) |
| School hall | [Day](round-35/pc-r35-survey-school-hall-day.jpg) | [Night](round-35/pc-r35-survey-school-hall-night.jpg) |
| School hall return | [Day](round-35/pc-r35-survey-school-hall-return-day.jpg) | [Night](round-35/pc-r35-survey-school-hall-return-night.jpg) |
| Tree entrance | [Day](round-35/pc-r35-survey-tree-entrance-day.jpg) | [Night](round-35/pc-r35-survey-tree-entrance-night.jpg) |
| Tree landing | [Day](round-35/pc-r35-survey-tree-landing-day.jpg) | [Night](round-35/pc-r35-survey-tree-landing-night.jpg) |
| Vet lobby | [Day](round-35/pc-r35-survey-vet-lobby-day.jpg) | [Night](round-35/pc-r35-survey-vet-lobby-night.jpg) |
| Vet upper | [Day](round-35/pc-r35-survey-vet-upper-day.jpg) | [Night](round-35/pc-r35-survey-vet-upper-night.jpg) |

## Lag and geometry

Each timing window ran for at least 5 seconds and counted requestAnimationFrame callbacks that actually drew the main camera. Chromium ran with SwiftShader at pixel ratio 1. Browser clients, capture and other QA shared the host CPU during the concurrent sweep. FPS describes this setup. Triangle and draw-call counts come from the ranked main-camera frame adjacent to the timing window. The texture column counts the renderer’s loaded resources.

| View | Profile | Build | FPS | Seconds | Frames | Triangles | Draws | Textures | Screenshot |
| --- | --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Animal Enclosures | PC | 2026120617 | 0.87 | 5.75 | 5 | 143,075 | 160 | 40 | [View](round-35/pc-perf-r35-animal-enclosures.jpg) |
| Clothes | PC | 2026120617 | 0.76 | 5.27 | 4 | 6,278 | 44 | 106 | [View](round-35/pc-perf-r35-clothes.jpg) |
| Club Back Bar | PC | 2026120617 | 1.13 | 5.33 | 6 | 35,318 | 97 | 91 | [View](round-35/pc-perf-r35-club-back-bar.jpg) |
| Club Darts | PC | 2026120617 | 0.56 | 5.32 | 3 | 24,624 | 52 | 91 | [View](round-35/pc-perf-r35-club-darts.jpg) |
| Club Table | PC | 2026120617 | 0.69 | 5.80 | 4 | 49,320 | 400 | 78 | [View](round-35/pc-perf-r35-club-table.jpg) |
| English Blackboard | PC | 2026120617 | 1.76 | 5.10 | 9 | 5,140 | 18 | 57 | [View](round-35/pc-perf-r35-english-blackboard.jpg) |
| History Blackboard | PC | 2026120617 | 1.60 | 5.62 | 9 | 3,714 | 17 | 61 | [View](round-35/pc-perf-r35-history-blackboard.jpg) |
| Home Disco | PC | 2026120617 | 1.11 | 5.42 | 6 | 5,494 | 79 | 95 | [View](round-35/pc-perf-r35-home-disco.jpg) |
| Library | PC | 2026120617 | 0.70 | 5.70 | 4 | 26,170 | 38 | 103 | [View](round-35/pc-perf-r35-library.jpg) |
| Math Blackboard | PC | 2026120617 | 1.09 | 5.48 | 6 | 4,110 | 17 | 52 | [View](round-35/pc-perf-r35-math-blackboard.jpg) |
| Pet Shop Entrance | PC | 2026120617 | 0.37 | 5.38 | 2 | 87,476 | 356 | 28 | [View](round-35/pc-perf-r35-pet-shop-entrance.jpg) |
| Pet Shop Floor2 | PC | 2026120617 | 0.92 | 5.42 | 5 | 46,208 | 115 | 29 | [View](round-35/pc-perf-r35-pet-shop-floor2.jpg) |
| Pet Shop Floor3 | PC | 2026120617 | 0.09 | 11.25 | 1 | 50,668 | 104 | 30 | [View](round-35/pc-perf-r35-pet-shop-floor3.jpg) |
| Pet Show Stage | PC | 2026120617 | 0.39 | 7.60 | 3 | 442,718 | 214 | 39 | [View](round-35/pc-perf-r35-pet-show-stage.jpg) |
| School Hall | PC | 2026120617 | 1.35 | 5.17 | 7 | 6,806 | 44 | 48 | [View](round-35/pc-perf-r35-school-hall.jpg) |
| Tree Entrance | PC | 2026120617 | 0.33 | 6.02 | 2 | 114,403 | 41 | 98 | [View](round-35/pc-perf-r35-tree-entrance.jpg) |
| Tree Landing | PC | 2026120617 | 0.98 | 6.13 | 6 | 107,635 | 23 | 98 | [View](round-35/pc-perf-r35-tree-landing.jpg) |
| Vet Lobby | PC | 2026120617 | 0.19 | 10.78 | 2 | 16,080 | 31 | 99 | [View](round-35/pc-perf-r35-vet-lobby.jpg) |
| Vet Upper | PC | 2026120617 | 0.10 | 20.28 | 2 | 9,160 | 18 | 101 | [View](round-35/pc-perf-r35-vet-upper.jpg) |
| Club Back Bar | iPad | 2026120617 | 0.24 | 8.48 | 2 | 31,858 | 78 | 75 | [View](round-35/ipad-perf-r35-club-back-bar.jpg) |
| Club Darts | iPad | 2026120617 | 0.52 | 5.80 | 3 | 24,326 | 46 | 76 | [View](round-35/ipad-perf-r35-club-darts.jpg) |
| Club Table | iPad | 2026120617 | 0.36 | 5.58 | 2 | 45,466 | 359 | 63 | [View](round-35/ipad-perf-r35-club-table.jpg) |
| Math Blackboard | iPad | 2026120617 | 0.56 | 5.32 | 3 | 4,060 | 13 | 51 | [View](round-35/ipad-perf-r35-math-blackboard.jpg) |
| Pet Shop Floor3 | iPad | 2026120617 | 0.37 | 5.38 | 2 | 48,436 | 93 | 31 | [View](round-35/ipad-perf-r35-pet-shop-floor3.jpg) |
| Pet Show Stage | iPad | 2026120617 | 0.29 | 10.33 | 3 | 404,326 | 206 | 40 | [View](round-35/ipad-perf-r35-pet-show-stage.jpg) |
| School Hall | iPad | 2026120617 | 1.57 | 5.10 | 8 | 6,782 | 42 | 48 | [View](round-35/ipad-perf-r35-school-hall.jpg) |
| Club Back Bar | Sideways iPhone | 2026120617 | 0.88 | 5.67 | 5 | 36,746 | 113 | 88 | [View](round-35/iphone-perf-r35-club-back-bar.jpg) |
| Club Darts | Sideways iPhone | 2026120617 | 1.57 | 5.08 | 8 | 24,636 | 53 | 88 | [View](round-35/iphone-perf-r35-club-darts.jpg) |
| Club Table | Sideways iPhone | 2026120617 | 0.34 | 5.80 | 2 | 52,290 | 423 | 74 | [View](round-35/iphone-perf-r35-club-table.jpg) |
| Dance Active | Sideways iPhone | 2026120617 | 0.17 | 5.95 | 1 | 7,024 | 85 | 51 | [View](round-35/iphone-perf-r35-dance-active.jpg) |
| History Active | Sideways iPhone | 2026120617 | 1.35 | 5.18 | 7 | 15,946 | 102 | 41 | [View](round-35/iphone-perf-r35-history-active.jpg) |
| Math Blackboard | Sideways iPhone | 2026120617 | 2.91 | 5.15 | 15 | 4,112 | 18 | 57 | [View](round-35/iphone-perf-r35-math-blackboard.jpg) |
| Pet Shop Floor3 | Sideways iPhone | 2026120617 | 1.19 | 5.05 | 6 | 50,720 | 104 | 31 | [View](round-35/iphone-perf-r35-pet-shop-floor3.jpg) |
| Pet Show Active | Sideways iPhone | 2026120617 | 0.28 | 10.75 | 3 | 508,978 | 314 | 49 | [View](round-35/iphone-perf-r35-pet-show-active.jpg) |
| Pet Show Stage | Sideways iPhone | 2026120617 | 0.11 | 8.75 | 1 | 478,536 | 312 | 44 | [View](round-35/iphone-perf-r35-pet-show-stage.jpg) |
| School Hall | Sideways iPhone | 2026120617 | 3.99 | 5.02 | 20 | 6,806 | 44 | 52 | [View](round-35/iphone-perf-r35-school-hall.jpg) |

The highest triangle sample was **Pet Show Active**, with **508,978 triangles and 314 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline with **25,670 triangles**.

- **Club Table, PC.** mafia 40,572 tris / 339 draws, mafia items 8,676 tris / 55 draws. Estimated 12,620 eligible shadow-caster triangles and 10 transparent or glow meshes with 66 triangles. 5 active point lights. [View](round-35/pc-perf-r35-club-table.jpg)
- **Pet Shop Entrance, PC.** Group 45,728 tris / 341 draws, pets 41,676 tris / 9 draws. Estimated 30,040 eligible shadow-caster triangles and 0 transparent or glow meshes with 0 triangles. 1 active point lights. [View](round-35/pc-perf-r35-pet-shop-entrance.jpg)
- **Dance Active, Sideways iPhone.** home 3,226 tris / 7 draws, home items 2,062 tris / 61 draws. Estimated 2,278 eligible shadow-caster triangles and 7 transparent or glow meshes with 388 triangles. 2 active point lights. [View](round-35/iphone-perf-r35-dance-active.jpg)
- **Pet Show Active, Sideways iPhone.** city 384,981 tris / 182 draws, hills and far trees 52,012 tris / 3 draws. Estimated 222,590 eligible shadow-caster triangles and 1 transparent or glow meshes with 24 triangles. 0 active point lights. [View](round-35/iphone-perf-r35-pet-show-active.jpg)

### Geometry candidates

- **Pet Shop.** Give the three floors and smaller display bays separate bounds where the exterior silhouette stays identical. Remove captive faces under tanks and behind shelves. Reduce tiny tank feet and display trimmings before round animal silhouettes.

- **Pet Show and the farm.** Keep faces, paws, and judge cards readable. Try fewer segments on the small podium lip, fence knobs, and distant outline hulls. Chunk large farm batches by area if a camera can completely exclude a chunk.

- **School.** The static classroom desks and wall fixtures can be grouped by aisle or viewing zone. Trim concealed desk joins and shelves’ back faces. Preserve the pupils’ animated joints and the chalkboard graphics.

- **Velvet Room and dance.** Preserve the table-edge silhouette, board faces and hit positions. Test lower segments on small trim, bottles and hidden round furniture joins. Dynamic avatars, accessory hulls and effect meshes need their own culling or distance checks rather than changing the dance-floor artwork.

### Ten largest meshes submitted in each view

Counts include instancing in the main-camera draw. A copy count compares vertex-array shape, face side and per-copy triangle count across the draw. It includes matching instances and separately constructed matching meshes. The cast-shadow triangle estimate and number of transparent or glow meshes describe eligible work. The numbers do not isolate GPU time for each light or effect.

<details>
<summary>Animal Enclosures · PC · 143,075 triangles</summary>

View city (-141.80, -103.45) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 31,612 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-animal-enclosures.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Clothes · PC · 6,278 triangles</summary>

View clothes (1.06, 2.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 2,196 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-clothes.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop scene group · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Back Bar · PC · 35,318 triangles</summary>

View mafia (8.55, 0.80) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 13,456 shadow-caster triangles and 2 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts · PC · 24,624 triangles</summary>

View mafia (8.80, -5.33) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 11,476 shadow-caster triangles and 3 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfDartMesh, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfDartMesh, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfDartMesh, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | mfBuildRooms / mfDartMesh, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfDartMesh, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfDartMesh, batch 1 · Sphere | 0.84 × 0.42 × 0.84 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfDartMesh, batch 1 · Sphere | 0.10 × 0.10 × 0.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfDartMesh, batch 1 · Torus | 0.30 × 0.30 × 0.02 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfDartMesh, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfDartMesh, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Table · PC · 49,320 triangles</summary>

View mafia (0.01, 2.27) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 12,620 shadow-caster triangles and 10 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>English Blackboard · PC · 5,140 triangles</summary>

View cl_english (0.00, 2.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 2,232 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-english-blackboard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,160 | 1 | 2,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,988 | 1 | 1,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / tcSpawn, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>History Blackboard · PC · 3,714 triangles</summary>

View cl_history (0.00, 2.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 1,662 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-history-blackboard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / tcSpawn, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Disco · PC · 5,494 triangles</summary>

View home (2.22, 1.70) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The estimated main frustum included 1,642 shadow-caster triangles and 2 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-home-disco.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFurn / dnStage, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFurn / dnStage, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildFurn / dnStage, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFurn / dnStage, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library · PC · 26,170 triangles</summary>

View library (0.03, 3.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 13,184 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-library.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLibrary scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Math Blackboard · PC · 4,110 triangles</summary>

View cl_math (0.00, 2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 2,308 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-math-blackboard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 2,236 | 1 | 2,236 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / tcSpawn, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop Entrance · PC · 87,476 triangles</summary>

View pets (0.00, 3.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 30,040 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-pet-shop-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildPetShop / buildActors scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPetShop / buildActors scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop Floor2 · PC · 46,208 triangles</summary>

View pets (0.00, 0.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 29,302 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-pet-shop-floor2.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop Floor3 · PC · 50,668 triangles</summary>

View pets (1.80, 1.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 28,754 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-pet-shop-floor3.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Show Stage · PC · 442,718 triangles</summary>

View city (-30.65, 21.98) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 181,635 shadow-caster triangles and 1 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-pet-show-stage.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School Hall · PC · 6,806 triangles</summary>

View school (0.10, 2.85) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 3,408 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-school-hall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Tree Entrance · PC · 114,403 triangles</summary>

View city (96.30, -36.95) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 12,938 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-tree-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 5,438 | 1 | 5,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Tree Landing · PC · 107,635 triangles</summary>

View city (130.50, -35.92) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 11,692 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-tree-landing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 2,886 | 1 | 2,886 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Lobby · PC · 16,080 triangles</summary>

View vet (0.00, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 8,130 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-vet-lobby.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildVet / vetStaff, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper · PC · 9,160 triangles</summary>

View vet (2.30, 40.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 4,924 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/pc-perf-r35-vet-upper.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetStaff, batch 0 · baked mesh | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar · iPad · 31,858 triangles</summary>

View mafia (8.55, 0.80) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 11,940 shadow-caster triangles and 1 transparent or glow meshes. [Screenshot](round-35/ipad-perf-r35-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts · iPad · 24,326 triangles</summary>

View mafia (8.80, -5.33) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 11,464 shadow-caster triangles and 3 transparent or glow meshes. [Screenshot](round-35/ipad-perf-r35-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfDartMesh, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfDartMesh, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfDartMesh, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | mfBuildRooms / mfDartMesh, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfDartMesh, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfDartMesh, batch 1 · Sphere | 0.84 × 0.42 × 0.84 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfDartMesh, batch 1 · Sphere | 0.10 × 0.10 × 0.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfDartMesh, batch 1 · Torus | 0.30 × 0.30 × 0.02 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfDartMesh, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfDartMesh, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Table · iPad · 45,466 triangles</summary>

View mafia (0.01, 2.27) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 12,132 shadow-caster triangles and 10 transparent or glow meshes. [Screenshot](round-35/ipad-perf-r35-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Math Blackboard · iPad · 4,060 triangles</summary>

View cl_math (0.00, 2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 2,284 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/ipad-perf-r35-math-blackboard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 2,236 | 1 | 2,236 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / tcSpawn, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | cl_math root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pet Shop Floor3 · iPad · 48,436 triangles</summary>

View pets (1.80, 1.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 28,818 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/ipad-perf-r35-pet-shop-floor3.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Show Stage · iPad · 404,326 triangles</summary>

View city (-30.65, 21.98) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 163,131 shadow-caster triangles and 1 transparent or glow meshes. [Screenshot](round-35/ipad-perf-r35-pet-show-stage.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School Hall · iPad · 6,782 triangles</summary>

View school (0.10, 2.85) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 3,384 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/ipad-perf-r35-school-hall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Back Bar · Sideways iPhone · 36,746 triangles</summary>

View mafia (8.55, 0.80) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 14,180 shadow-caster triangles and 4 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts · Sideways iPhone · 24,636 triangles</summary>

View mafia (8.80, -5.33) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 11,488 shadow-caster triangles and 3 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfDartMesh, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfDartMesh, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfDartMesh, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | mfBuildRooms / mfDartMesh, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfDartMesh, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfDartMesh, batch 1 · Sphere | 0.84 × 0.42 × 0.84 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfDartMesh, batch 1 · Sphere | 0.10 × 0.10 × 0.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfDartMesh, batch 1 · Torus | 0.30 × 0.30 × 0.02 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfDartMesh, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfDartMesh, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Table · Sideways iPhone · 52,290 triangles</summary>

View mafia (0.01, 2.27) at 21:23. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The estimated main frustum included 13,348 shadow-caster triangles and 11 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Dance Active · Sideways iPhone · 7,024 triangles</summary>

View home (0.00, 1.44) at 21:48. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The estimated main frustum included 2,278 shadow-caster triangles and 7 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | scene builder, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>History Active · Sideways iPhone · 15,946 triangles</summary>

View cl_history (0.00, -3.75) at 12:09. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 7,398 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-history-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | Leo / tcSpawn · baked mesh | 0.66 × 0.63 × 0.60 | 1,524 | 1 | 1,524 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Leo / tcSpawn · baked mesh | 0.37 × 0.17 × 0.31 | 1,328 | 1 | 1,328 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Leo / tcSpawn · baked mesh outline | 0.39 × 0.15 × 0.30 | 1,200 | 1 | 1,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Leo / tcSpawn · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Sofia / tcSpawn · baked mesh | 0.68 × 0.51 × 0.56 | 928 | 1 | 928 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mason / tcSpawn · baked mesh | 0.62 × 0.73 × 0.54 | 656 | 1 | 656 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Sofia / tcSpawn · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Henry / tcSpawn · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Math Blackboard · Sideways iPhone · 4,112 triangles</summary>

View cl_math (0.00, 2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 2,308 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-math-blackboard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 2,236 | 1 | 2,236 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / tcSpawn, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop Floor3 · Sideways iPhone · 50,720 triangles</summary>

View pets (1.80, 1.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 28,818 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-pet-shop-floor3.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Show Active · Sideways iPhone · 508,978 triangles</summary>

View city (-32.90, 22.60) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 222,590 shadow-caster triangles and 1 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-pet-show-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Show Stage · Sideways iPhone · 478,536 triangles</summary>

View city (-30.65, 21.98) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. The estimated main frustum included 205,506 shadow-caster triangles and 1 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-pet-show-stage.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School Hall · Sideways iPhone · 6,806 triangles</summary>

View school (0.10, 2.85) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The estimated main frustum included 3,408 shadow-caster triangles and 0 transparent or glow meshes. [Screenshot](round-35/iphone-perf-r35-school-hall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in this draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>
