# Cozy Town bug hunt · Round 42

The playtest ran on **2026120627** at **`9da93935`**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays cover light and dark themes, daylight and winter night. Test saves set dates, cash and eligibility. Cameras were staged for repeated measurements. Player actions used the game controls.

**New findings** · 1 lag · 3 scuff · 1 not working.

## VERIFY

The requested fixes were played on the pinned build. PC, iPad and sideways iPhone were covered across the replays, with light and dark themes.

| Round 41 item | Result | Evidence |
| --- | --- | --- |
| C01 · Riding lesson horse | In 2/2 later-pupil replays, the occupied horse offered no Get on and Stan left the second wallet unchanged. In 2/2 simultaneous-mount replays, both players initially mounted and only the smaller player ID stayed on horse 9. The other pupil saw “A friend got on the lesson horse first. Talk to Stan again in a minute!” | [Sideways iPhone](round-42/iphone-r42-lesson-new-pupil-offer-iphone.jpg) · [Sideways iPhone](round-42/iphone-r42-lesson-no-horse-iphone.jpg) · [PC](round-42/pc-r42-lesson-new-pupil-offer-pc.jpg) · [PC](round-42/pc-r42-lesson-no-horse-pc.jpg) · [PC](round-42/pc-r42-lesson-race-pc-iphone.jpg) · [Sideways iPhone](round-42/iphone-r42-lesson-race-pc-iphone.jpg) · [iPad](round-42/ipad-r42-lesson-race-pc-iphone.jpg) · [iPad](round-42/ipad-r42-lesson-race-ipad-pc.jpg) · [PC](round-42/pc-r42-lesson-race-ipad-pc.jpg) · [Sideways iPhone](round-42/iphone-r42-lesson-race-ipad-pc.jpg) |
| B01 · Café cake case | 12/12 views retained one transparent glass mesh with no triangles matching the old outline hull. Tested from the counter and from the side in daylight and at night. | [PC](round-42/pc-r42-verify-cafe-case-0-light.jpg) · [PC](round-42/pc-r42-verify-cafe-case-1-light.jpg) · [Sideways iPhone](round-42/iphone-r42-verify-cafe-case-0-dark.jpg) · [Sideways iPhone](round-42/iphone-r42-verify-cafe-case-1-dark.jpg) · [iPad](round-42/ipad-r42-verify-cafe-case-0-light.jpg) · [iPad](round-42/ipad-r42-verify-cafe-case-1-light.jpg) · [iPad](round-42/ipad-r42-verify-cafe-case-0-dark.jpg) · [iPad](round-42/ipad-r42-verify-cafe-case-1-dark.jpg) |
| B03 · Green mannequin and mirror | 2/2 walk-throughs reached and opened Try on clothes after passing the mannequin. Its origin is (2.00, −0.70), and the opaque-model probe found zero intersections with Ms. Stitch at (3.60, 1.25). | [Sideways iPhone](round-42/iphone-r42-verify-clothes-clear-dark.jpg) · [Sideways iPhone](round-42/iphone-r42-verify-clothes-mirror-path-dark.jpg) · [Sideways iPhone](round-42/iphone-r42-verify-clothes-mirror-open-dark.jpg) · [PC](round-42/pc-r42-verify-clothes-clear-dark.jpg) · [PC](round-42/pc-r42-verify-clothes-mirror-path-dark.jpg) · [PC](round-42/pc-r42-verify-clothes-mirror-open-dark.jpg) |
| Far hills · render comparison | The top edges still line up from the four tested cameras, and the new build redraws fewer triangles. Winter slopes are darker and bluer. See B01 and the before/after table. | [PC](round-42/pc-r42-horizon-farm-snow-day-prior-full.png) · [PC](round-42/pc-r42-horizon-farm-snow-day-current-full.png) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 2. 7/7 logged body taps selected their targets. 👻 Round 1, night: Tony Meatball was caught · 🗳️ Round 1, vote: Big Sal voted out (not Mafia) · 👻 Round 2, night: Nonna Rosa was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-42/ipad-r42-mafia-1-Fern-result.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-1-Pip-result.jpg) · [iPad](round-42/ipad-r42-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Doctor, Pip as Townsfolk, Ash as Detective. Town won in round 2. 10/10 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Gina Gelato voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [iPad](round-42/ipad-r42-mafia-2-Fern-result.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-2-Pip-result.jpg) · [iPad](round-42/ipad-r42-mafia-2-Ash-result.jpg)

**Follow-up match.** The same three Mafia profiles ran one additional game after the town team signed off.

**Mafia game 3.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 3. 12/12 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Tony Meatball voted out (not Mafia) · 👻 Round 2, night: Big Sal was caught · 👻 Round 3, night: Paulie Pasta was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-42/ipad-r42-mafia-3-Fern-result.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-3-Pip-result.jpg) · [iPad](round-42/ipad-r42-mafia-3-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Voted |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Doctor | No | 🩺 Doctor · 👆 Tap who to vote out |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-42/ipad-r42-mafia-3-Ash-eyes.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-1-Pip-eyes.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-2-Pip-eyes.jpg) · [iPad](round-42/ipad-r42-mafia-1-Ash-night-body.jpg) · [iPad](round-42/ipad-r42-mafia-1-Ash-vote-body.jpg) · [iPad](round-42/ipad-r42-mafia-1-Fern-night-body.jpg) · [iPad](round-42/ipad-r42-mafia-1-Fern-vote-body.jpg) · [iPad](round-42/ipad-r42-mafia-2-Ash-night-body.jpg) · [iPad](round-42/ipad-r42-mafia-2-Ash-vote-body.jpg) · [iPad](round-42/ipad-r42-mafia-2-Fern-night-body.jpg) · [iPad](round-42/ipad-r42-mafia-2-Fern-vote-body.jpg) · [iPad](round-42/ipad-r42-mafia-3-Ash-vote-body.jpg) · [iPad](round-42/ipad-r42-mafia-3-Fern-night-body.jpg) · [iPad](round-42/ipad-r42-mafia-3-Fern-vote-body.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-1-Pip-vote-body.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-3-Pip-night-body.jpg) · [Sideways iPhone](round-42/iphone-r42-mafia-3-Pip-vote-body.jpg) · [iPad](round-42/ipad-r42-door31-player.jpg)

Eliminations in the completed games were regulars. The human clients did not enter the eliminated-player view.

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Player actions and watcher

**School.** The player walked in from the hall, taught English, made 10 recorded lesson observations, graded homework and returned to free movement. The watcher visited the classroom during lesson and grading. The patrol also includes the Math and History boards, hall, lockers and trophy shelf. [Sideways iPhone](round-42/iphone-r42-school-english-classroom.jpg) · [Sideways iPhone](round-42/iphone-r42-school-english-started.jpg) · [Sideways iPhone](round-42/iphone-r42-school-english-lesson-0.jpg) · [Sideways iPhone](round-42/iphone-r42-school-english-lesson-15.jpg) · [Sideways iPhone](round-42/iphone-r42-school-english-lesson-32.jpg) · [iPad](round-42/ipad-r42-school-english-outside-0.jpg) · [iPad](round-42/ipad-r42-school-english-outside-15.jpg) · [iPad](round-42/ipad-r42-school-english-outside-32.jpg) · [Sideways iPhone](round-42/iphone-perf-r39-english-homework-active.jpg)

**Toy Store.** Paid for a claw attempt, set Stop and Drop and closed the result while the watcher stayed in the aisle. [Sideways iPhone](round-42/iphone-r42-claw-price.jpg) · [iPad](round-42/ipad-r42-claw-lift-watcher.jpg) · [Sideways iPhone](round-42/iphone-r42-claw-lift.jpg) · [Sideways iPhone](round-42/iphone-r42-claw-result.jpg) · [iPad](round-42/ipad-r42-claw-watches-done.jpg)

**Salon.** Matched two customers’ requests and received five stars and 120 coins for each. [Sideways iPhone](round-42/iphone-r42-Biscuit-salon-client-1-wish.jpg) · [iPad](round-42/ipad-team-a-Watcher-r21-salon-client-1-styled.jpg) · [Sideways iPhone](round-42/iphone-r42-Biscuit-salon-client-1-style.jpg) · [Sideways iPhone](round-42/iphone-r42-Biscuit-salon-client-1-pay.jpg) · [Sideways iPhone](round-42/iphone-r42-Biscuit-salon-client-2-pay.jpg)

**Fire Station.** Used the pretend fire pole action and spoke to Chief Sparky. [Sideways iPhone](round-42/iphone-r42-fire-engine-cab.jpg) · [Sideways iPhone](round-42/iphone-r42-fire-pole-feedback.jpg) · [iPad](round-42/ipad-r42-fire-pole-watcher.jpg) · [Sideways iPhone](round-42/iphone-r42-fire-chief-chat.jpg)

**Bar and darts.** Ordered at the Back Bar and played a scored darts session while another customer watched. [Sideways iPhone](round-42/iphone-r42-bar-serve-1-player.jpg) · [iPad](round-42/ipad-r42-bar-serve-1-watcher.jpg) · [Sideways iPhone](round-42/iphone-r42-darts-throw-6.jpg) · [iPad](round-42/ipad-r42-darts-watch-6.jpg) · [Sideways iPhone](round-42/iphone-r42-darts-coolmath-finish.jpg)

**Phone and pet care.** Opened Messages, Job, Quest, Skills, Pets, Calendar and Map and used the dog’s care card. [Sideways iPhone](round-42/iphone-r42-phone-cal.jpg) · [Sideways iPhone](round-42/iphone-r42-phone-job.jpg) · [Sideways iPhone](round-42/iphone-r42-phone-map.jpg) · [Sideways iPhone](round-42/iphone-r42-phone-msg.jpg) · [Sideways iPhone](round-42/iphone-r42-phone-pets.jpg) · [Sideways iPhone](round-42/iphone-r42-phone-quest.jpg) · [Sideways iPhone](round-42/iphone-r42-phone-skills.jpg) · [Sideways iPhone](round-42/iphone-r42-pet-care.jpg)

**Pizza delivery.** Picked up a pepperoni pizza, checked the job through the phone and earned 40 coins for delivery to flat 15. The watcher looked on at pickup. [Sideways iPhone](round-42/iphone-r42-pizza-picked-up.jpg) · [iPad](round-42/ipad-r42-pizza-held-watcher.jpg) · [Sideways iPhone](round-42/iphone-r42-pizza-wallet-after.jpg)

**Dance-off.** Joined through a normal knock and completed a two-player song from the host’s room and guest copy. [Sideways iPhone](round-42/iphone-r42-dance-duet-result.jpg) · [iPad](round-42/ipad-r42-dance-duet-result.jpg)

**Apartment decorating.** Completed a current single-room booking in flat 24 with 2 pieces, 0 stars and 40 coins. [PC](round-42/pc-r42-single-room-placed.jpg) · [PC](round-42/pc-r42-single-room-result.jpg)

**Wardrobe.** Bought a blue cap, saved it at the wardrobe and cancelled a later change. The watcher saw the saved choice. [Sideways iPhone](round-42/iphone-r42-wardrobe-cap-bought.jpg) · [Sideways iPhone](round-42/iphone-r42-wardrobe-cap-selected.jpg) · [Sideways iPhone](round-42/iphone-r42-wardrobe-cancel-keeps-cap.jpg) · [iPad](round-42/ipad-r42-wardrobe-cap-seen.jpg)

**Player from the side.** The watcher saw alternating arm swing up to 0.43 rad, alternating leg swing up to 0.54 rad, 3.4 cm of torso bob and up to 1.57 rad of heading change. [View](round-42/r42-side-player-iphone.webm)

**Townsfolk from the side.** Across 17 captured views, the visible gait had 0.44 rad of arm swing, 0.55 rad of leg swing and 3.4 cm of bob. [View](round-42/r42-side-townsfolk.webm)

**Town Friend from the side.** Across 17 captured views, the visible gait had 0.44 rad of arm swing, 0.55 rad of leg swing and 3.1 cm of bob. [View](round-42/r42-side-town-friend.webm)

## Confirmed new findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Apartments by the park, flat 24, Designer room 1 side door (−2.36, 1.60) | A saved two-room Designer order opens in decoration mode. The side door has no usable action, so the player stays in Room 1. Finished sends the player to that door and provides no way to complete the job. | [PC](round-42/pc-r42-legacy-flat-side-door-light.jpg) · [PC](round-42/pc-r42-legacy-flat-finish-light.jpg) · [Sideways iPhone](round-42/iphone-r42-legacy-flat-side-door-dark.jpg) · [Sideways iPhone](round-42/iphone-r42-legacy-flat-finish-dark.jpg) |
| A01 | Lag | 1 | Apartments by the park, Floor 1 (−6.64, 0.37) | Static fittings and stair boxes are submitted as many small draws. A test-page batch of compatible opaque pieces cut the PC view from 148 to 106 draws and the iPad view from 143 to 101. Both kept the same triangle count and pixel output. | [PC](round-42/pc-r42-hall-restricted-apartments-park-hall1-light.jpg) · [iPad](round-42/ipad-r42-hall-restricted-apartments-park-hall1-dark.jpg) |
| B01 | Scuff | 1 | Town horizon · farm (−113, −107), crossroads (0, −50), Cozy Park and high Tree Park | The half-hill optimization keeps the skyline shape but tints snowy slopes darker blue and narrows the pale snow crown. Summer pairs kept the hill silhouette and produced no strong isolated pixel differences. | [PC](round-42/pc-r42-horizon-farm-snow-day-prior-full.png) · [PC](round-42/pc-r42-horizon-farm-snow-day-current-full.png) · [PC](round-42/pc-r42-horizon-farm-snow-day-prior-isolated.png) · [PC](round-42/pc-r42-horizon-farm-snow-day-current-isolated.png) · [PC](round-42/pc-r42-snow-coat-farm-snow-day-isolated.png) |
| B02 | Scuff | 1 | Pizzeria, oven (4.60, −2.70) | The oven mouth is a flat plate in front of the curved oven. From the side its top and outer edges stand clear of the dome, exposing the orange surface behind what reads as the oven opening. | [PC](round-42/pc-r42-pizza-oven-attachment-1-light.jpg) · [Sideways iPhone](round-42/iphone-r42-pizza-oven-attachment-1-dark.jpg) |
| B03 | Scuff | 1 | Toy Store · claw tray (−5.20, −1.75), watcher near (−3.18, −2.14) | The watcher sees the claw lift a capsule out of a vacant spot in their tray. The watcher’s original tray contents all stay in place as a new capsule appears under the grip. | [Sideways iPhone](round-42/iphone-r42-claw-watcher-tray-before-1.jpg) · [Sideways iPhone](round-42/iphone-r42-claw-watcher-capsule-lift-1.jpg) · [PC](round-42/pc-r42-claw-player-capsule-lift-1.jpg) · [PC](round-42/pc-r42-claw-watcher-tray-before-20.jpg) · [PC](round-42/pc-r42-claw-watcher-capsule-lift-20.jpg) · [iPad](round-42/ipad-r42-claw-player-capsule-lift-20.jpg) · [iPad](round-42/ipad-r42-claw-watcher-tray-before-30.jpg) · [iPad](round-42/ipad-r42-claw-watcher-capsule-lift-30.jpg) · [Sideways iPhone](round-42/iphone-r42-claw-player-capsule-lift-30.jpg) |

## Suggested fix order

1. **C01.** Expose the existing dsGoRoom action from the client decoration bar or keep the side-door action available in decoration mode. See renderBar in js/03-game.js, dsFinishAsk in js/07-designer.js and action routing in js/09-mainloop.js.
2. **A01.** In buildAptFloor in js/02-world.js, batch opaque fittings by floor and material. Keep numbered plates, emissive bulbs and anything that moves separate. Validate the stair transition camera as well as standing hall views.
3. **B01.** Keep the full-sphere vertical range when baking SNOW_HILL weights on the new upper hemisphere. buildSky in js/02-world.js supplies the upper-half geometry, and bake in js/00-core.js scales coats against that mesh’s shorter bounds.
4. **B02.** Seat the rim of the oven opening into the dome in buildPizzeria in js/02-world.js. A shallow modeled join along the perimeter can keep the current front silhouette.
5. **B03.** Use shared tray layout and an identity for the picked capsule, or mirror the one capsule’s removal in clawWatch in js/07-designer.js when clawWire announces the pickup.

## Self-review

- **C01.** Loaded independent old-format bookings, entered by the normal apartment door and retried interaction on PC and sideways iPhone. The first room kept its saved furniture. The current single-room control accepted a new fireplace and reached its paid result.
- **A01.** Repeated the same-frame comparison on two profiles at the measured stair views. A larger all-hall batch moved a few pixels and increased triangle submission, so the clean comparison uses only compatible stair-end boxes.
- **B01.** An independent capture used the current geometry and the old height normalization. It removed the strong isolated pixel differences at the farm and crossroads both by day and by night.
- **B02.** Rechecked both approach angles on PC and touch. Horizontal probes measured mouth-face to dome-face separations up to 23 cm along the viewing axis, including the 6 cm thickness of the plate.
- **B03.** Repeated from separate player–watcher pairs. The player’s tray lost one capsule while the watchers retained every original capsule and drew one additional moving replica.

Previous reports already cover blank-area lesson taps, empty desks on the lesson watcher, the Salon ceiling and the old stationary claw. These did not contribute to the new-finding counts. The first lesson race reused profiles with a horse still returning to the paddock. The table uses fresh-profile race results. Shared-host FPS and a screenshot taken during a fade were excluded as confirmation of player-facing bugs.

## Staircase views

The last steps and arrivals are separate frames. Each used the ordinary stair action and fade. A front wall still fills the view before the fade on the tested apartment, home and vet flights. The Velvet Room entrance is a door from the third-floor hallway. The wall is the previously tracked staircase issue. [Round 41 captures](round-41.md#staircase-check)

| Destination | Profile | View before transition | Last steps / top / arrival |
| --- | --- | --- | --- |
| Apartments by the park · floor 2 | iPad | Camera turns toward a wall before fading | [Last-Steps](round-42/ipad-r42-stairs-apartments-2-last-steps.jpg) · [Top](round-42/ipad-r42-stairs-apartments-2-top.jpg) · [Arrival](round-42/ipad-r42-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 2 | PC | Camera turns toward a wall before fading | [Last-Steps](round-42/pc-r42-stairs-apartments-2-last-steps.jpg) · [Top](round-42/pc-r42-stairs-apartments-2-top.jpg) · [Arrival](round-42/pc-r42-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 3 | iPad | Camera turns toward a wall before fading | [Last-Steps](round-42/ipad-r42-stairs-apartments-3-last-steps.jpg) · [Top](round-42/ipad-r42-stairs-apartments-3-top.jpg) · [Arrival](round-42/ipad-r42-stairs-apartments-3-arrival.jpg) |
| Apartments by the park · floor 3 | PC | Camera turns toward a wall before fading | [Last-Steps](round-42/pc-r42-stairs-apartments-3-last-steps.jpg) · [Top](round-42/pc-r42-stairs-apartments-3-top.jpg) · [Arrival](round-42/pc-r42-stairs-apartments-3-arrival.jpg) |
| Own home · floor 2 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-42/ipad-r42-stairs-home-2-last-steps.jpg) · [Top](round-42/ipad-r42-stairs-home-2-top.jpg) · [Arrival](round-42/ipad-r42-stairs-home-2-arrival.jpg) |
| Own home · floor 2 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-42/pc-r42-stairs-home-2-last-steps.jpg) · [Top](round-42/pc-r42-stairs-home-2-top.jpg) · [Arrival](round-42/pc-r42-stairs-home-2-arrival.jpg) |
| Own home · floor 3 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-42/ipad-r42-stairs-home-3-last-steps.jpg) · [Top](round-42/ipad-r42-stairs-home-3-top.jpg) · [Arrival](round-42/ipad-r42-stairs-home-3-arrival.jpg) |
| Own home · floor 3 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-42/pc-r42-stairs-home-3-last-steps.jpg) · [Top](round-42/pc-r42-stairs-home-3-top.jpg) · [Arrival](round-42/pc-r42-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-42/ipad-r42-stairs-home-4-last-steps.jpg) · [Top](round-42/ipad-r42-stairs-home-4-top.jpg) · [Arrival](round-42/ipad-r42-stairs-home-4-arrival.jpg) |
| Own home · floor 4 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-42/pc-r42-stairs-home-4-last-steps.jpg) · [Top](round-42/pc-r42-stairs-home-4-top.jpg) · [Arrival](round-42/pc-r42-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-42/ipad-r42-stairs-home-5-last-steps.jpg) · [Top](round-42/ipad-r42-stairs-home-5-top.jpg) · [Arrival](round-42/ipad-r42-stairs-home-5-arrival.jpg) |
| Own home · floor 5 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-42/pc-r42-stairs-home-5-last-steps.jpg) · [Top](round-42/pc-r42-stairs-home-5-top.jpg) · [Arrival](round-42/pc-r42-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-42/ipad-r42-stairs-home-6-last-steps.jpg) · [Top](round-42/ipad-r42-stairs-home-6-top.jpg) · [Arrival](round-42/ipad-r42-stairs-home-6-arrival.jpg) |
| Own home · floor 6 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-42/pc-r42-stairs-home-6-last-steps.jpg) · [Top](round-42/pc-r42-stairs-home-6-top.jpg) · [Arrival](round-42/pc-r42-stairs-home-6-arrival.jpg) |
| Vet · floor 2 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-42/ipad-r42-stairs-vet-2-last-steps.jpg) · [Top](round-42/ipad-r42-stairs-vet-2-top.jpg) · [Arrival](round-42/ipad-r42-stairs-vet-2-arrival.jpg) |
| Vet · floor 2 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-42/pc-r42-stairs-vet-2-last-steps.jpg) · [Top](round-42/pc-r42-stairs-vet-2-top.jpg) · [Arrival](round-42/pc-r42-stairs-vet-2-arrival.jpg) |

## Far hills and horizon

Compared build 2026120626 at **00bfc932** with 2026120627 at **9da93935** from four fixed cameras. The scenery group contains hill solids, outline hulls and far trees. Total geometry in that group fell from **51,340 to 42,268 triangles**. A separate render kept the sky, distant scenery, lights and a flat screen occluder at y = 0. Its pixel counts avoid nearby moving characters, snow particles and shop scenery. Differences count 540 × 304 pixels with a greater than six-level shift in any channel.

| View and camera (x, y, z) | Weather and hour | Submitted triangles · old → new | Changed isolated pixels | Before / after evidence |
| --- | --- | --- | --- | --- |
| Cozy Park (−22, 1.52, 13.80) | Summer 12:13 | 24,280 → 19,744 | 0 | [Old full](round-42/pc-r42-horizon-park-summer-day-prior-full.png) · [New full](round-42/pc-r42-horizon-park-summer-day-current-full.png) · [Old isolated](round-42/pc-r42-horizon-park-summer-day-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-park-summer-day-current-isolated.png) |
| Cozy Park (−22, 1.52, 13.80) | Summer 22:25 | 24,280 → 19,744 | 0 | [Old full](round-42/pc-r42-horizon-park-summer-night-prior-full.png) · [New full](round-42/pc-r42-horizon-park-summer-night-current-full.png) · [Old isolated](round-42/pc-r42-horizon-park-summer-night-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-park-summer-night-current-isolated.png) |
| Cozy Park (−22, 1.52, 13.80) | Winter snow 12:13 | 24,280 → 19,744 | 473 | [Old full](round-42/pc-r42-horizon-park-snow-day-prior-full.png) · [New full](round-42/pc-r42-horizon-park-snow-day-current-full.png) · [Old isolated](round-42/pc-r42-horizon-park-snow-day-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-park-snow-day-current-isolated.png) |
| Cozy Park (−22, 1.52, 13.80) | Winter snow 22:25 | 24,280 → 19,744 | 42 | [Old full](round-42/pc-r42-horizon-park-snow-night-prior-full.png) · [New full](round-42/pc-r42-horizon-park-snow-night-current-full.png) · [Old isolated](round-42/pc-r42-horizon-park-snow-night-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-park-snow-night-current-isolated.png) |
| Crossroads (0, 1.52, −50) | Summer 12:13 | 12,402 → 8,838 | 0 | [Old full](round-42/pc-r42-horizon-crossroads-summer-day-prior-full.png) · [New full](round-42/pc-r42-horizon-crossroads-summer-day-current-full.png) · [Old isolated](round-42/pc-r42-horizon-crossroads-summer-day-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-crossroads-summer-day-current-isolated.png) |
| Crossroads (0, 1.52, −50) | Summer 22:25 | 12,402 → 8,838 | 0 | [Old full](round-42/pc-r42-horizon-crossroads-summer-night-prior-full.png) · [New full](round-42/pc-r42-horizon-crossroads-summer-night-current-full.png) · [Old isolated](round-42/pc-r42-horizon-crossroads-summer-night-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-crossroads-summer-night-current-isolated.png) |
| Crossroads (0, 1.52, −50) | Winter snow 12:13 | 12,402 → 8,838 | 3,377 | [Old full](round-42/pc-r42-horizon-crossroads-snow-day-prior-full.png) · [New full](round-42/pc-r42-horizon-crossroads-snow-day-current-full.png) · [Old isolated](round-42/pc-r42-horizon-crossroads-snow-day-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-crossroads-snow-day-current-isolated.png) |
| Crossroads (0, 1.52, −50) | Winter snow 22:25 | 12,402 → 8,838 | 677 | [Old full](round-42/pc-r42-horizon-crossroads-snow-night-prior-full.png) · [New full](round-42/pc-r42-horizon-crossroads-snow-night-current-full.png) · [Old isolated](round-42/pc-r42-horizon-crossroads-snow-night-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-crossroads-snow-night-current-isolated.png) |
| Farm (−113, 1.52, −107) | Summer 12:13 | 15,716 → 11,504 | 0 | [Old full](round-42/pc-r42-horizon-farm-summer-day-prior-full.png) · [New full](round-42/pc-r42-horizon-farm-summer-day-current-full.png) · [Old isolated](round-42/pc-r42-horizon-farm-summer-day-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-farm-summer-day-current-isolated.png) |
| Farm (−113, 1.52, −107) | Summer 22:25 | 15,716 → 11,504 | 0 | [Old full](round-42/pc-r42-horizon-farm-summer-night-prior-full.png) · [New full](round-42/pc-r42-horizon-farm-summer-night-current-full.png) · [Old isolated](round-42/pc-r42-horizon-farm-summer-night-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-farm-summer-night-current-isolated.png) |
| Farm (−113, 1.52, −107) | Winter snow 12:13 | 15,716 → 11,504 | 7,663 | [Old full](round-42/pc-r42-horizon-farm-snow-day-prior-full.png) · [New full](round-42/pc-r42-horizon-farm-snow-day-current-full.png) · [Old isolated](round-42/pc-r42-horizon-farm-snow-day-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-farm-snow-day-current-isolated.png) |
| Farm (−113, 1.52, −107) | Winter snow 22:25 | 15,716 → 11,504 | 4,361 | [Old full](round-42/pc-r42-horizon-farm-snow-night-prior-full.png) · [New full](round-42/pc-r42-horizon-farm-snow-night-current-full.png) · [Old isolated](round-42/pc-r42-horizon-farm-snow-night-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-farm-snow-night-current-isolated.png) |
| High Tree Park (129.90, 12.25, −54.40) | Summer 12:13 | 24,280 → 19,744 | 0 | [Old full](round-42/pc-r42-horizon-high-tree-park-summer-day-prior-full.png) · [New full](round-42/pc-r42-horizon-high-tree-park-summer-day-current-full.png) · [Old isolated](round-42/pc-r42-horizon-high-tree-park-summer-day-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-high-tree-park-summer-day-current-isolated.png) |
| High Tree Park (129.90, 12.25, −54.40) | Summer 22:25 | 24,280 → 19,744 | 0 | [Old full](round-42/pc-r42-horizon-high-tree-park-summer-night-prior-full.png) · [New full](round-42/pc-r42-horizon-high-tree-park-summer-night-current-full.png) · [Old isolated](round-42/pc-r42-horizon-high-tree-park-summer-night-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-high-tree-park-summer-night-current-isolated.png) |
| High Tree Park (129.90, 12.25, −54.40) | Winter snow 12:13 | 24,280 → 19,744 | 7,875 | [Old full](round-42/pc-r42-horizon-high-tree-park-snow-day-prior-full.png) · [New full](round-42/pc-r42-horizon-high-tree-park-snow-day-current-full.png) · [Old isolated](round-42/pc-r42-horizon-high-tree-park-snow-day-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-high-tree-park-snow-day-current-isolated.png) |
| High Tree Park (129.90, 12.25, −54.40) | Winter snow 22:25 | 24,280 → 19,744 | 5,507 | [Old full](round-42/pc-r42-horizon-high-tree-park-snow-night-prior-full.png) · [New full](round-42/pc-r42-horizon-high-tree-park-snow-night-current-full.png) · [Old isolated](round-42/pc-r42-horizon-high-tree-park-snow-night-prior-isolated.png) · [New isolated](round-42/pc-r42-horizon-high-tree-park-snow-night-current-isolated.png) |

With only the new hill snow weights returned to the old vertical scale inside the test page, isolated changed pixels fell to zero above the six-level threshold in all 4 repeat views (Farm snow day 7,663 → 0 · Crossroads snow day 3,377 → 0 · Farm snow night 4,361 → 0 · Crossroads snow night 677 → 0). [PC](round-42/pc-r42-snow-coat-farm-snow-day-isolated.png) · [PC](round-42/pc-r42-snow-coat-crossroads-snow-day-isolated.png) · [PC](round-42/pc-r42-snow-coat-farm-snow-night-isolated.png) · [PC](round-42/pc-r42-snow-coat-crossroads-snow-night-isolated.png)

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The six-client and separate timing runs used the same software-rendering host. These FPS values also reflect host contention. They are measurements at the requested viewport sizes. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| School Hall | PC | 1.95 | 5.12 | 10 | 6,806 | 44 | 37 | [View](round-42/pc-perf-r42-school-hall.jpg) |
| Math Board Close | PC | 1.69 | 5.32 | 9 | 1,394 | 13 | 41 | [View](round-42/pc-perf-r42-math-board-close.jpg) |
| English Books | PC | 1.14 | 6.12 | 7 | 4,000 | 14 | 44 | [View](round-42/pc-perf-r42-english-books.jpg) |
| History Globe | PC | 1.81 | 5.52 | 10 | 2,366 | 13 | 46 | [View](round-42/pc-perf-r42-history-globe.jpg) |
| Toys Claw | PC | 0.9 | 5.55 | 5 | 11,170 | 58 | 50 | [View](round-42/pc-perf-r42-toys-claw.jpg) |
| Toys Shelf West | PC | 0.97 | 6.22 | 6 | 7,774 | 12 | 51 | [View](round-42/pc-perf-r42-toys-shelf-west.jpg) |
| Salon Counter | PC | 1.73 | 5.22 | 9 | 4,946 | 16 | 54 | [View](round-42/pc-perf-r42-salon-counter.jpg) |
| Fire Engine | PC | 1.32 | 5.30 | 7 | 2,890 | 14 | 55 | [View](round-42/pc-perf-r42-fire-engine.jpg) |
| Fire Engine Low | PC | 1.34 | 5.22 | 7 | 2,402 | 15 | 55 | [View](round-42/pc-perf-r42-fire-engine-low.jpg) |
| Pizza Oven | PC | 1.75 | 5.13 | 9 | 2,064 | 14 | 58 | [View](round-42/pc-perf-r42-pizza-oven.jpg) |
| Apartments by the park · floor hall1 | PC | 1.05 | 5.72 | 6 | 5,696 | 148 | 65 | [View](round-42/pc-perf-r42-apartments-park-hall1.jpg) |
| Apartments by the park · floor hall2 | PC | 0.45 | 6.70 | 3 | 4,118 | 139 | 72 | [View](round-42/pc-perf-r42-apartments-park-hall2.jpg) |
| Club Mafia Table | PC | 0.46 | 6.55 | 3 | 39,060 | 396 | 88 | [View](round-42/pc-perf-r42-club-mafia-table.jpg) |
| School East Door | iPad | 1.45 | 5.53 | 8 | 5,792 | 27 | 32 | [View](round-42/ipad-perf-r42-school-east-door.jpg) |
| English Side Wall | iPad | 0.79 | 5.03 | 4 | 4,922 | 13 | 36 | [View](round-42/ipad-perf-r42-english-side-wall.jpg) |
| Toys Claw Side | iPad | 0.93 | 6.45 | 6 | 21,914 | 68 | 40 | [View](round-42/ipad-perf-r42-toys-claw-side.jpg) |
| Salon Pink Mirror | iPad | 1.76 | 5.12 | 9 | 2,306 | 13 | 43 | [View](round-42/ipad-perf-r42-salon-pink-mirror.jpg) |
| Fire Pole | iPad | 1.76 | 5.12 | 9 | 1,622 | 15 | 44 | [View](round-42/ipad-perf-r42-fire-pole.jpg) |
| Pizza Counter | iPad | 1.6 | 5.63 | 9 | 3,056 | 28 | 47 | [View](round-42/ipad-perf-r42-pizza-counter.jpg) |
| Apartments by the park · floor hall3 | iPad | 0.18 | 5.43 | 1 | 1,190 | 40 | 49 | [View](round-42/ipad-perf-r42-apartments-park-hall3.jpg) |
| Club Darts Lane | iPad | 1.59 | 5.02 | 8 | 2,376 | 20 | 53 | [View](round-42/ipad-perf-r42-club-darts-lane.jpg) |
| School Hall Exit | Sideways iPhone | 2.52 | 5.17 | 13 | 4,384 | 15 | 31 | [View](round-42/iphone-perf-r42-school-hall-exit.jpg) |
| Math Desk Leg | Sideways iPhone | 3.52 | 5.12 | 18 | 4,216 | 19 | 36 | [View](round-42/iphone-perf-r42-math-desk-leg.jpg) |
| Toys Entrance | Sideways iPhone | 2.21 | 5.43 | 12 | 24,808 | 69 | 41 | [View](round-42/iphone-perf-r42-toys-entrance.jpg) |
| Salon Blue Chair | Sideways iPhone | 3.51 | 5.13 | 18 | 3,714 | 17 | 44 | [View](round-42/iphone-perf-r42-salon-blue-chair.jpg) |
| Fire Lockers | Sideways iPhone | 2.47 | 5.27 | 13 | 4,112 | 29 | 46 | [View](round-42/iphone-perf-r42-fire-lockers.jpg) |
| Pizza Table | Sideways iPhone | 2.27 | 5.72 | 13 | 4,192 | 14 | 47 | [View](round-42/iphone-perf-r42-pizza-table.jpg) |
| Apartments Stairs Turn | Sideways iPhone | 3.82 | 5.23 | 20 | 2,424 | 94 | 49 | [View](round-42/iphone-perf-r42-apartments-stairs-turn.jpg) |
| Club Back Bar | Sideways iPhone | 1.35 | 5.17 | 7 | 34,790 | 112 | 65 | [View](round-42/iphone-perf-r42-club-back-bar.jpg) |
| Horizon Park | PC | 0.39 | 5.12 | 2 | 373,643 | 327 | 46 | [View](round-42/pc-perf-r42-horizon-park.jpg) |
| Horizon Crossroads | PC | 0.36 | 5.48 | 2 | 111,531 | 57 | 46 | [View](round-42/pc-perf-r42-horizon-crossroads.jpg) |
| Horizon Farm | PC | 0.36 | 8.27 | 3 | 90,410 | 381 | 47 | [View](round-42/pc-perf-r42-horizon-farm.jpg) |
| Horizon High Tree Park | PC | 0.38 | 7.83 | 3 | 305,154 | 155 | 48 | [View](round-42/pc-perf-r42-horizon-high-tree-park.jpg) |
| Cafe Cake Case | PC | 1.33 | 5.27 | 7 | 2,894 | 17 | 50 | [View](round-42/pc-perf-r42-cafe-cake-case.jpg) |
| Clothes Mirror | PC | 2.04 | 5.40 | 11 | 4,398 | 20 | 53 | [View](round-42/pc-perf-r42-clothes-mirror.jpg) |
| Flat 24 | PC | 2.76 | 5.07 | 14 | 1,390 | 24 | 63 | [View](round-42/pc-perf-r42-flat-24.jpg) |
| English Homework Active | Sideways iPhone | 2.31 | 5.20 | 12 | 5,270 | 28 | 40 | [View](round-42/iphone-perf-r39-english-homework-active.jpg) |
| Home Dance Active | Sideways iPhone | 0.58 | 5.18 | 3 | 8,376 | 97 | 161 | [View](round-42/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Horizon Park** on PC, with **373,643 triangles and 327 draws**. [Heaviest view](round-42/pc-perf-r42-horizon-park.jpg)

The three slowest software-rendered samples were Apartments by the park · floor hall3 (iPad, 0.18 FPS), Horizon Crossroads (PC, 0.36 FPS), Horizon Farm (PC, 0.36 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

The park horizon was the largest outdoor sample. Its largest single submission was a 19,682-triangle farm static batch, and the main-frustum shadow-caster estimate was 215,995 triangles. The Mafia table was heavier indoors than the other active routes, with 396 main draws, five active point lights, an estimated 12,908 shadow-caster triangles and 66 transparent or glow triangles. The hall batching proof isolated draw overhead while preserving its rendered triangles.

### Geometry candidates

- **Outdoor skyline.** Keep the half-hill triangle savings and correct the snow weight. Consider smaller sections for distant tree and farm batches that can be excluded whole. Verify shadows and exposed silhouettes from the four horizon cameras.
- **School.** Remove concealed book and shelf faces from the two largest English shelf batches. Preserve visible book-spine separation at reading distance. Keep signs and papers.
- **Toy Store and Salon.** Work first on the repeated round shelf toys, display counters and distant bottles. Retain the close-up claw capsules and the stylist’s preview objects. Compare the opaque and outline batches as a pair.
- **Fire Station and Pizzeria.** Reduce small helmet, bell and topping segments where they do not affect the close outline. Remove faces where counter trim and the oven plinth meet. Keep the tyre silhouettes and the mouth of the oven.
- **Apartments.** The top hall meshes include roughly 17 cm doorknob outlines. Study lower outline segment counts and batch the steps, undersides and trim by landing. Keep door plates and the stair opening readable before the fade.
- **Club.** Use smaller round-part subdivisions on tiny fixture details and hidden furniture faces. Retain the visible lamp, dartboard and Mafia character silhouettes. Shadow work is listed separately.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>School Hall · PC · 6,806 triangles</summary>

View `school` (0.10, 2.85) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,408 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-school-hall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Math Board Close · PC · 1,394 triangles</summary>

View `cl_math` (1.72, -2.36) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,284 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-math-board-close.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / deskChair, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms / deskChair, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms / deskChair, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 284 | 1 | 284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / deskChair, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | cl_math root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | cl_math root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>English Books · PC · 4,000 triangles</summary>

View `cl_english` (-3.28, 1.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,232 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-english-books.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / bookcase, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 1,644 | 1 | 1,644 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / bookcase, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,560 | 1 | 1,560 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / bookcase, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>History Globe · PC · 2,366 triangles</summary>

View `cl_history` (-2.20, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,662 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-history-globe.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / deskChair, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 890 | 1 | 890 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms / deskChair, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 682 | 1 | 682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms / deskChair, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / deskChair, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys Claw · PC · 11,170 triangles</summary>

View `toys` (-3.63, -1.69) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,418 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-toys-claw.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / toyShelf / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / toyShelf / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Toys Shelf West · PC · 7,774 triangles</summary>

View `toys` (-3.70, -2.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,894 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-toys-shelf-west.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / toyShelf / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 4,300 | 1 | 4,300 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / toyShelf / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 3,028 | 1 | 3,028 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / toyShelf / clawAdd, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / toyShelf / clawAdd, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | toys root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Salon Counter · PC · 4,946 triangles</summary>

View `salon` (-1.12, 2.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,640 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-salon-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,720 | 1 | 1,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,600 | 1 | 1,600 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Engine · PC · 2,890 triangles</summary>

View `fire` (-2.45, 3.31) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-fire-engine.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,448 | 1 | 1,448 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 816 | 1 | 816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Engine Low · PC · 2,402 triangles</summary>

View `fire` (-0.75, 1.91) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-fire-engine-low.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,244 | 1 | 1,244 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 572 | 1 | 572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizza Oven · PC · 2,064 triangles</summary>

View `pizza` (-1.71, -0.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,560 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-pizza-oven.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,084 | 1 | 1,084 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 520 | 1 | 520 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments by the park · floor hall1 · PC · 5,696 triangles</summary>

View `apt1` (-6.64, 0.37) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 60 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-apartments-park-hall1.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor / doorAt / shaftAt, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartments by the park · floor hall2 · PC · 4,118 triangles</summary>

View `apt2` (-3.66, 0.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-apartments-park-hall2.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor / doorAt / shaftAt, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor / doorAt / shaftAt, batch 0 · baked mesh | 1.75 × 3.04 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Mafia Table · PC · 39,060 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,908 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-42/pc-perf-r42-club-mafia-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>School East Door · iPad · 5,792 triangles</summary>

View `school` (2.45, 0.36) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,736 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/ipad-perf-r42-school-east-door.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Maple / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mrs. Maple / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>English Side Wall · iPad · 4,922 triangles</summary>

View `cl_english` (-1.73, 1.96) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,208 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/ipad-perf-r42-english-side-wall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / bookcase, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,160 | 1 | 2,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / bookcase, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,988 | 1 | 1,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / bookcase, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | cl_english root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | cl_english root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Toys Claw Side · iPad · 21,914 triangles</summary>

View `toys` (-3.22, 0.13) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/ipad-perf-r42-toys-claw-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / toyShelf / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / toyShelf / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Salon Pink Mirror · iPad · 2,306 triangles</summary>

View `salon` (-1.60, -2.20) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/ipad-perf-r42-salon-pink-mirror.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 904 | 1 | 904 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 288 | 1 | 288 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Pole · iPad · 1,622 triangles</summary>

View `fire` (3.65, -0.70) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/ipad-perf-r42-fire-pole.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 696 | 1 | 696 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 340 | 1 | 340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizza Counter · iPad · 3,056 triangles</summary>

View `pizza` (2.00, -1.98) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/ipad-perf-r42-pizza-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 880 | 1 | 880 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Apartments by the park · floor hall3 · iPad · 1,190 triangles</summary>

View `apt3` (-3.70, 0.35) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 60 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/ipad-perf-r42-apartments-park-hall3.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / doorAt / shaftAt, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / doorAt / shaftAt, batch 0 · Cylinder | 0.84 × 0.16 × 0.84 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Darts Lane · iPad · 2,376 triangles</summary>

View `mafia` (8.80, -7.02) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-42/ipad-perf-r42-club-darts-lane.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>School Hall Exit · Sideways iPhone · 4,384 triangles</summary>

View `school` (-0.15, 2.10) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,788 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/iphone-perf-r42-school-hall-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Math Desk Leg · Sideways iPhone · 4,216 triangles</summary>

View `cl_math` (2.45, 1.72) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,604 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/iphone-perf-r42-math-desk-leg.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / deskChair, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 2,236 | 1 | 2,236 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / deskChair, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms / deskChair, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / deskChair, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys Entrance · Sideways iPhone · 24,808 triangles</summary>

View `toys` (0.12, 3.40) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,130 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/iphone-perf-r42-toys-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / toyShelf / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / toyShelf / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Salon Blue Chair · Sideways iPhone · 3,714 triangles</summary>

View `salon` (2.80, -1.52) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/iphone-perf-r42-salon-blue-chair.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,256 | 1 | 1,256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Lockers · Sideways iPhone · 4,112 triangles</summary>

View `fire` (1.73, 2.99) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,908 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/iphone-perf-r42-fire-lockers.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,572 | 1 | 1,572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.54 × 0.75 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chief Sparky / buildActors · baked mesh | 0.63 × 0.51 × 0.72 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFireStation / fireTruck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Chief Sparky / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Chief Sparky / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizza Table · Sideways iPhone · 4,192 triangles</summary>

View `pizza` (0.43, 1.07) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/iphone-perf-r42-pizza-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,284 | 1 | 2,284 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,324 | 1 | 1,324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments Stairs Turn · Sideways iPhone · 2,424 triangles</summary>

View `apt3` (3.56, 1.35) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/iphone-perf-r42-apartments-stairs-turn.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / doorAt / shaftAt, batch 0 · baked mesh | 1.75 × 3.04 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor / doorAt / shaftAt, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor / doorAt / shaftAt, batch 0 · Cylinder outline | 0.48 × 0.11 × 0.48 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Back Bar · Sideways iPhone · 34,790 triangles</summary>

View `mafia` (8.55, 0.80) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,800 shadow-caster triangles. 4 transparent or glow meshes with 8 triangles. [Screenshot](round-42/iphone-perf-r42-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 10,640 | 1 | 10,640 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,284 | 1 | 8,284 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Horizon Park · PC · 373,643 triangles</summary>

View `city` (-22.00, 13.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 215,995 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-42/pc-perf-r42-horizon-park.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,080 | 1 | 15,080 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,280 | 1 | 12,280 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 12,130 | 1 | 12,130 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,336 | 1 | 9,336 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Horizon Crossroads · PC · 111,531 triangles</summary>

View `city` (0.00, -50.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 89,129 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-horizon-crossroads.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,870 | 1 | 10,870 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 7,458 | 1 | 7,458 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 36.53 × 9.84 × 30.04 | 6,866 | 1 | 6,866 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 4,450 | 1 | 4,450 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 4,419 | 1 | 4,419 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 4,419 | 1 | 4,419 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 4,234 | 1 | 4,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Horizon Farm · PC · 90,410 triangles</summary>

View `city` (-112.96, -106.93) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,376 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-horizon-farm.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,120 | 1 | 5,120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,294 | 1 | 3,294 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 1,960 | 1 | 1,960 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Horizon High Tree Park · PC · 305,154 triangles</summary>

View `city` (129.90, -54.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 202,949 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-horizon-high-tree-park.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 7,824 | 1 | 7,824 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 7,482 | 1 | 7,482 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cafe Cake Case · PC · 2,894 triangles</summary>

View `cafe` (-2.20, -1.62) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,922 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-cafe-cake-case.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 1,240 | 1 | 1,240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 696 | 1 | 696 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe, batch 0 · baked mesh | 12.06 × 1.30 × 3.00 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes Mirror · PC · 4,398 triangles</summary>

View `clothes` (3.30, 0.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,392 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-clothes-mirror.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ms. Stitch / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Stitch / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Stitch / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flat 24 · PC · 1,390 triangles</summary>

View `client` (0.00, 1.80) at 12:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 336 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/pc-perf-r42-flat-24.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / buildFurn, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | client furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | client furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | client furniture · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | client furniture · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>English Homework Active · Sideways iPhone · 5,270 triangles</summary>

View `cl_english` (0.00, -3.65) at 13:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,540 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-42/iphone-perf-r39-english-homework-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / bookcase, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,088 | 1 | 2,088 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / bookcase, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,952 | 1 | 1,952 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / bookcase, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClassrooms / bookcase, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 23:22. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-42/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | dnFloor / dnLaneDraw, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | dnFloor / dnLaneDraw, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

67 day views and 67 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Apartments by the park · floor door31 | [Day](round-42/pc-r42-walk-apartments-door31-day.jpg) | [Night](round-42/pc-r42-walk-apartments-door31-night.jpg) |
| Apartments Park Entrance | [Day](round-42/pc-r42-walk-apartments-park-entrance-day.jpg) | [Night](round-42/pc-r42-walk-apartments-park-entrance-night.jpg) |
| Apartments by the park · floor hall1 | [Day](round-42/pc-r42-walk-apartments-park-hall1-day.jpg) | [Night](round-42/pc-r42-walk-apartments-park-hall1-night.jpg) |
| Apartments by the park · floor hall2 | [Day](round-42/pc-r42-walk-apartments-park-hall2-day.jpg) | [Night](round-42/pc-r42-walk-apartments-park-hall2-night.jpg) |
| Apartments by the park · floor hall3 | [Day](round-42/pc-r42-walk-apartments-park-hall3-day.jpg) | [Night](round-42/pc-r42-walk-apartments-park-hall3-night.jpg) |
| Apartments Row Doors | [Day](round-42/pc-r42-walk-apartments-row-doors-day.jpg) | [Night](round-42/pc-r42-walk-apartments-row-doors-night.jpg) |
| Apartments Stairs Turn | [Day](round-42/pc-r42-walk-apartments-stairs-turn-day.jpg) | [Night](round-42/pc-r42-walk-apartments-stairs-turn-night.jpg) |
| Apartments Upper Upstairs Sign | [Day](round-42/pc-r42-walk-apartments-upper-upstairs-sign-day.jpg) | [Night](round-42/pc-r42-walk-apartments-upper-upstairs-sign-night.jpg) |
| Club Back Bar | [Day](round-42/pc-r42-walk-club-back-bar-day.jpg) | [Night](round-42/pc-r42-walk-club-back-bar-night.jpg) |
| Club Bar Stools | [Day](round-42/pc-r42-walk-club-bar-stools-day.jpg) | [Night](round-42/pc-r42-walk-club-bar-stools-night.jpg) |
| Club Ceiling | [Day](round-42/pc-r42-walk-club-ceiling-day.jpg) | [Night](round-42/pc-r42-walk-club-ceiling-night.jpg) |
| Club Dance Space | [Day](round-42/pc-r42-walk-club-dance-space-day.jpg) | [Night](round-42/pc-r42-walk-club-dance-space-night.jpg) |
| Club Darts | [Day](round-42/pc-r42-walk-club-darts-day.jpg) | [Night](round-42/pc-r42-walk-club-darts-night.jpg) |
| Club Darts Lane | [Day](round-42/pc-r42-walk-club-darts-lane-day.jpg) | [Night](round-42/pc-r42-walk-club-darts-lane-night.jpg) |
| Club Entry | [Day](round-42/pc-r42-walk-club-entry-day.jpg) | [Night](round-42/pc-r42-walk-club-entry-night.jpg) |
| Club Floor North | [Day](round-42/pc-r42-walk-club-floor-north-day.jpg) | [Night](round-42/pc-r42-walk-club-floor-north-night.jpg) |
| Club Floor South | [Day](round-42/pc-r42-walk-club-floor-south-day.jpg) | [Night](round-42/pc-r42-walk-club-floor-south-night.jpg) |
| Club Jukebox | [Day](round-42/pc-r42-walk-club-jukebox-day.jpg) | [Night](round-42/pc-r42-walk-club-jukebox-night.jpg) |
| Club Mafia Table | [Day](round-42/pc-r42-walk-club-mafia-table-day.jpg) | [Night](round-42/pc-r42-walk-club-mafia-table-night.jpg) |
| Club Round Table | [Day](round-42/pc-r42-walk-club-round-table-day.jpg) | [Night](round-42/pc-r42-walk-club-round-table-night.jpg) |
| Club Table | [Day](round-42/pc-r42-walk-club-table-day.jpg) | [Night](round-42/pc-r42-walk-club-table-night.jpg) |
| English Blackboard | [Day](round-42/pc-r42-walk-english-blackboard-day.jpg) | [Night](round-42/pc-r42-walk-english-blackboard-night.jpg) |
| English Books | [Day](round-42/pc-r42-walk-english-books-day.jpg) | [Night](round-42/pc-r42-walk-english-books-night.jpg) |
| English Side Wall | [Day](round-42/pc-r42-walk-english-side-wall-day.jpg) | [Night](round-42/pc-r42-walk-english-side-wall-night.jpg) |
| Fire Engine | [Day](round-42/pc-r42-walk-fire-engine-day.jpg) | [Night](round-42/pc-r42-walk-fire-engine-night.jpg) |
| Fire Engine Low | [Day](round-42/pc-r42-walk-fire-engine-low-day.jpg) | [Night](round-42/pc-r42-walk-fire-engine-low-night.jpg) |
| Fire Engine Side | [Day](round-42/pc-r42-walk-fire-engine-side-day.jpg) | [Night](round-42/pc-r42-walk-fire-engine-side-night.jpg) |
| Fire Front Real | [Day](round-42/pc-r42-walk-fire-front-real-day.jpg) | [Night](round-42/pc-r42-walk-fire-front-real-night.jpg) |
| Fire Lockers | [Day](round-42/pc-r42-walk-fire-lockers-day.jpg) | [Night](round-42/pc-r42-walk-fire-lockers-night.jpg) |
| Fire Pole | [Day](round-42/pc-r42-walk-fire-pole-day.jpg) | [Night](round-42/pc-r42-walk-fire-pole-night.jpg) |
| Fire Pole Up | [Day](round-42/pc-r42-walk-fire-pole-up-day.jpg) | [Night](round-42/pc-r42-walk-fire-pole-up-night.jpg) |
| History Blackboard | [Day](round-42/pc-r42-walk-history-blackboard-day.jpg) | [Night](round-42/pc-r42-walk-history-blackboard-night.jpg) |
| History Globe | [Day](round-42/pc-r42-walk-history-globe-day.jpg) | [Night](round-42/pc-r42-walk-history-globe-night.jpg) |
| History Side Wall | [Day](round-42/pc-r42-walk-history-side-wall-day.jpg) | [Night](round-42/pc-r42-walk-history-side-wall-night.jpg) |
| Math Blackboard | [Day](round-42/pc-r42-walk-math-blackboard-day.jpg) | [Night](round-42/pc-r42-walk-math-blackboard-night.jpg) |
| Math Board Close | [Day](round-42/pc-r42-walk-math-board-close-day.jpg) | [Night](round-42/pc-r42-walk-math-board-close-night.jpg) |
| Math Desk Leg | [Day](round-42/pc-r42-walk-math-desk-leg-day.jpg) | [Night](round-42/pc-r42-walk-math-desk-leg-night.jpg) |
| Math Last Row | [Day](round-42/pc-r42-walk-math-last-row-day.jpg) | [Night](round-42/pc-r42-walk-math-last-row-night.jpg) |
| Pizza Counter | [Day](round-42/pc-r42-walk-pizza-counter-day.jpg) | [Night](round-42/pc-r42-walk-pizza-counter-night.jpg) |
| Pizza Menu Wall | [Day](round-42/pc-r42-walk-pizza-menu-wall-day.jpg) | [Night](round-42/pc-r42-walk-pizza-menu-wall-night.jpg) |
| Pizza Oven | [Day](round-42/pc-r42-walk-pizza-oven-day.jpg) | [Night](round-42/pc-r42-walk-pizza-oven-night.jpg) |
| Pizza Shop Front | [Day](round-42/pc-r42-walk-pizza-shop-front-day.jpg) | [Night](round-42/pc-r42-walk-pizza-shop-front-night.jpg) |
| Pizza Table | [Day](round-42/pc-r42-walk-pizza-table-day.jpg) | [Night](round-42/pc-r42-walk-pizza-table-night.jpg) |
| Pizza Window | [Day](round-42/pc-r42-walk-pizza-window-day.jpg) | [Night](round-42/pc-r42-walk-pizza-window-night.jpg) |
| Salon Blue Chair | [Day](round-42/pc-r42-walk-salon-blue-chair-day.jpg) | [Night](round-42/pc-r42-walk-salon-blue-chair-night.jpg) |
| Salon Counter | [Day](round-42/pc-r42-walk-salon-counter-day.jpg) | [Night](round-42/pc-r42-walk-salon-counter-night.jpg) |
| Salon Mirror Ceiling | [Day](round-42/pc-r42-walk-salon-mirror-ceiling-day.jpg) | [Night](round-42/pc-r42-walk-salon-mirror-ceiling-night.jpg) |
| Salon Pink Chair | [Day](round-42/pc-r42-walk-salon-pink-chair-day.jpg) | [Night](round-42/pc-r42-walk-salon-pink-chair-night.jpg) |
| Salon Pink Mirror | [Day](round-42/pc-r42-walk-salon-pink-mirror-day.jpg) | [Night](round-42/pc-r42-walk-salon-pink-mirror-night.jpg) |
| Salon Product Shelf | [Day](round-42/pc-r42-walk-salon-product-shelf-day.jpg) | [Night](round-42/pc-r42-walk-salon-product-shelf-night.jpg) |
| School Ceiling | [Day](round-42/pc-r42-walk-school-ceiling-day.jpg) | [Night](round-42/pc-r42-walk-school-ceiling-night.jpg) |
| School East Door | [Day](round-42/pc-r42-walk-school-east-door-day.jpg) | [Night](round-42/pc-r42-walk-school-east-door-night.jpg) |
| School Hall | [Day](round-42/pc-r42-walk-school-hall-day.jpg) | [Night](round-42/pc-r42-walk-school-hall-night.jpg) |
| School Hall Exit | [Day](round-42/pc-r42-walk-school-hall-exit-day.jpg) | [Night](round-42/pc-r42-walk-school-hall-exit-night.jpg) |
| School Hall Return | [Day](round-42/pc-r42-walk-school-hall-return-day.jpg) | [Night](round-42/pc-r42-walk-school-hall-return-night.jpg) |
| School Lockers | [Day](round-42/pc-r42-walk-school-lockers-day.jpg) | [Night](round-42/pc-r42-walk-school-lockers-night.jpg) |
| School Trophies | [Day](round-42/pc-r42-walk-school-trophies-day.jpg) | [Night](round-42/pc-r42-walk-school-trophies-night.jpg) |
| School West Door | [Day](round-42/pc-r42-walk-school-west-door-day.jpg) | [Night](round-42/pc-r42-walk-school-west-door-night.jpg) |
| School Yard | [Day](round-42/pc-r42-walk-school-yard-day.jpg) | [Night](round-42/pc-r42-walk-school-yard-night.jpg) |
| Toys Castle | [Day](round-42/pc-r42-walk-toys-castle-day.jpg) | [Night](round-42/pc-r42-walk-toys-castle-night.jpg) |
| Toys Castle Side | [Day](round-42/pc-r42-walk-toys-castle-side-day.jpg) | [Night](round-42/pc-r42-walk-toys-castle-side-night.jpg) |
| Toys Claw | [Day](round-42/pc-r42-walk-toys-claw-day.jpg) | [Night](round-42/pc-r42-walk-toys-claw-night.jpg) |
| Toys Claw Side | [Day](round-42/pc-r42-walk-toys-claw-side-day.jpg) | [Night](round-42/pc-r42-walk-toys-claw-side-night.jpg) |
| Toys Entrance | [Day](round-42/pc-r42-walk-toys-entrance-day.jpg) | [Night](round-42/pc-r42-walk-toys-entrance-night.jpg) |
| Toys Shelf West | [Day](round-42/pc-r42-walk-toys-shelf-west-day.jpg) | [Night](round-42/pc-r42-walk-toys-shelf-west-night.jpg) |
| Toys Train | [Day](round-42/pc-r42-walk-toys-train-day.jpg) | [Night](round-42/pc-r42-walk-toys-train-night.jpg) |
| Toys Train Side | [Day](round-42/pc-r42-walk-toys-train-side-day.jpg) | [Night](round-42/pc-r42-walk-toys-train-side-night.jpg) |
