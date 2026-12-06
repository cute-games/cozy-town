# Cozy Town bug hunt · Round 36

Tested **2026120619**, commit **`9359d57b`** on `claude/hunt-fixes`. Playwright Chromium used PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. The checks used light and dark UI, daytime, night and winter snow. Multiplayer clients shared an isolated presence relay. Game handlers and controls ran in the browser, with QA fixtures for entry eligibility, camera coordinates and schedule boundaries.

Fix manifests [batch 11](https://github.com/cute-games/cozy-town/blob/9359d57b1fbef69ed2c3a014b639fcfae3b9cea9/tools/hunt/fixes/batch-11.md) and [batch 12](https://github.com/cute-games/cozy-town/blob/9359d57b1fbef69ed2c3a014b639fcfae3b9cea9/tools/hunt/fixes/batch-12.md).

## Fix rechecks

| Check | Result | Observation | Evidence |
| --- | --- | --- | --- |
| r35 C01 · Vet walk-in | 3/3 passed | The actor’s phone says “Dr. Rūta is seeing your pets now” and offers no time picker. The friend’s 11:00–13:00 row stays disabled and starting another exam in person is refused. | [PC](round-36/pc-r36-vet-1-walkin-phone.jpg) · [iPad](round-36/ipad-r36-vet-2-walkin-phone.jpg) · [Sideways iPhone](round-36/iphone-r36-vet-3-walkin-phone.jpg) · [iPad](round-36/ipad-r36-vet-1-friend-slot.jpg) · [Sideways iPhone](round-36/iphone-r36-vet-2-friend-slot.jpg) · [PC](round-36/pc-r36-vet-3-friend-slot.jpg) |
| r35 B01 · Lesson view | 3/3 passed | The teacher still sees the pupils in Math, English and History. The friend and their pet are visible in the guest view and hidden from the lesson camera. | [PC](round-36/pc-r36-class-1-teacher-camera.jpg) · [iPad](round-36/ipad-r36-class-2-teacher-camera.jpg) · [Sideways iPhone](round-36/iphone-r36-class-3-teacher-camera.jpg) · [iPad](round-36/ipad-r36-class-1-friend-in-aisle.jpg) · [Sideways iPhone](round-36/iphone-r36-class-2-friend-in-aisle.jpg) · [PC](round-36/pc-r36-class-3-friend-in-aisle.jpg) |
| Batch 11 · r34 B01 folded clothes | 3/3 passed | The four coloured folds sit inside the shop’s x = −6.00 m wall. | [PC](round-36/pc-r36-folds-clear.jpg) · [iPad](round-36/ipad-r36-folds-clear.jpg) · [Sideways iPhone](round-36/iphone-r36-folds-clear.jpg) |
| Batch 11 · r34 B02 Library greetings | 9/9 reading greetings | Used Say hi with Library browsers at daytime. | [PC](round-36/pc-r36-library-greeting-1.jpg) · [iPad](round-36/ipad-r36-library-greeting-1.jpg) · [Sideways iPhone](round-36/iphone-r36-library-greeting-1.jpg) |
| Batch 11 · r23 B04 Christmas gifts | Pass | The watcher tracked the avatar while two valid positions on opposite sides of a gift were sent. The largest observed residual overlap was iPad 0.0000 m, Sideways iPhone 0.0000 m, PC 0.0000 m. | [iPad](round-36/ipad-r36-xmas-gift-crossing-1.jpg) · [Sideways iPhone](round-36/iphone-r36-xmas-gift-crossing-2.jpg) · [PC](round-36/pc-r36-xmas-gift-crossing-3.jpg) |
| Batch 11 · r3 B01 Dress up framing | 1/1 sideways phones passed | Projected the head and hat outside the wardrobe card and checked the wider controls. | [PC](round-36/pc-r36-dress-head-hat.jpg) · [iPad](round-36/ipad-r36-dress-head-hat.jpg) · [Sideways iPhone](round-36/iphone-r36-dress-head-hat.jpg) |
| Batch 11 · r6 A03 Horse home path | 3/3 passed | All ten paths from east Tree Park ended at each horse’s home point in each profile. The second call reused the cached yard route. | [PC](round-36/pc-r36-horse-home-paths.jpg) · [iPad](round-36/ipad-r36-horse-home-paths.jpg) · [Sideways iPhone](round-36/iphone-r36-horse-home-paths.jpg) |
| Batch 11 · r14 A01 Hidden corner map | Pass | Canvas widths and draws over ten calls were PC 162 px / 10 paints, iPad 162 px / 10 paints, Sideways iPhone 0 px / 0 paints. | [PC](round-36/pc-r36-corner-map-layout.jpg) · [iPad](round-36/ipad-r36-corner-map-layout.jpg) · [Sideways iPhone](round-36/iphone-r36-corner-map-layout.jpg) |

## Batch 12 offscreen rendering

I rendered each view with normal culling and again with full draw ranges. Each setup used six camera directions, including a 180° reversal and a separate camera angle. The test kept the game’s camera projection, outline materials and shadow pass. The Salon mirrors were checked as scene fixtures. Each pixel comparison used a 440 × 260 render target with the profile’s camera projection.

Batch 12 rechecks cover Market r23/r33 A01, the food shops r27 A02, Vet r27 A01, Toy Store and Salon r28/r32 A01, darts r31 A01 and Pet Shop r24 A02. Batch 11’s classroom r25 A01 and Library r19 A01 are included in the same comparison.

Captured 42 setups and 252 image comparisons. The targeted meshes made 900 shadow submissions, with 0 shortened draw ranges. These comparisons used the same wind, animation and snow state across each paired image.

| Room and camera | Profile | Start view, culled / full triangles | Biggest saving at any angle | Largest pixel difference in one view | Evidence |
| --- | --- | ---: | ---: | ---: | --- |
| Market | PC light | 700 / 32,508 | 31,808 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-market-start.jpg) · [PC](round-36/pc-r36-cull-market-reversed.jpg) |
| Café | PC light | 892 / 12,604 | 11,712 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-cafe-start.jpg) · [PC](round-36/pc-r36-cull-cafe-reversed.jpg) |
| Bakery | PC light | 468 / 6,408 | 5,940 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-bakery-start.jpg) · [PC](round-36/pc-r36-cull-bakery-reversed.jpg) |
| Ice Cream Shop | PC light | 468 / 4,940 | 4,472 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-icecream-start.jpg) · [PC](round-36/pc-r36-cull-icecream-reversed.jpg) |
| Vet lobby | PC light | 1,668 / 13,146 | 11,478 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-vet-lobby-start.jpg) · [PC](round-36/pc-r36-cull-vet-lobby-reversed.jpg) |
| Vet upstairs | PC light | 4,626 / 8,778 | 7,216 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-vet-upper-start.jpg) · [PC](round-36/pc-r36-cull-vet-upper-reversed.jpg) |
| Toy Store | PC light | 532 / 16,640 | 16,108 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-toys-start.jpg) · [PC](round-36/pc-r36-cull-toys-reversed.jpg) |
| Salon | PC light | 828 / 4,468 | 3,640 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-salon-start.jpg) · [PC](round-36/pc-r36-cull-salon-reversed.jpg) |
| Salon Mirrors | PC light | 2,306 / 5,074 | 2,816 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-salon-mirrors-start.jpg) · [PC](round-36/pc-r36-cull-salon-mirrors-reversed.jpg) |
| Club darts lane | PC light | 2,380 / 21,232 | 18,852 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-darts-start.jpg) · [PC](round-36/pc-r36-cull-darts-reversed.jpg) |
| Pet Shop ground floor | PC light | 20,642 / 41,584 | 20,942 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-pet-shop-start.jpg) · [PC](round-36/pc-r36-cull-pet-shop-reversed.jpg) |
| Pet Shop floor 3 | PC light | 44,214 / 50,548 | 16,596 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-pet-upper-start.jpg) · [PC](round-36/pc-r36-cull-pet-upper-reversed.jpg) |
| English classroom | PC light | 804 / 4,952 | 4,148 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-classroom-start.jpg) · [PC](round-36/pc-r36-cull-classroom-reversed.jpg) |
| Library | PC light | 468 / 22,380 | 21,912 | 0 pixels (0 over 4 RGB levels) | [PC](round-36/pc-r36-cull-library-start.jpg) · [PC](round-36/pc-r36-cull-library-reversed.jpg) |
| Market | iPad dark | 700 / 32,508 | 31,808 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-market-start.jpg) |
| Café | iPad dark | 828 / 12,540 | 12,132 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-cafe-start.jpg) |
| Bakery | iPad dark | 468 / 6,408 | 5,940 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-bakery-start.jpg) |
| Ice Cream Shop | iPad dark | 468 / 4,940 | 4,472 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-icecream-start.jpg) |
| Vet lobby | iPad dark | 1,656 / 13,134 | 11,478 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-vet-lobby-start.jpg) |
| Vet upstairs | iPad dark | 4,626 / 8,778 | 7,216 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-vet-upper-start.jpg) |
| Toy Store | iPad dark | 532 / 16,640 | 16,108 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-toys-start.jpg) |
| Salon | iPad dark | 816 / 4,456 | 3,640 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-salon-start.jpg) |
| Salon Mirrors | iPad dark | 2,306 / 5,074 | 3,568 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-salon-mirrors-start.jpg) · [iPad](round-36/ipad-r36-cull-salon-mirrors-reversed.jpg) |
| Club darts lane | iPad dark | 2,380 / 21,232 | 18,948 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-darts-start.jpg) · [iPad](round-36/ipad-r36-cull-darts-reversed.jpg) |
| Pet Shop ground floor | iPad dark | 20,630 / 41,572 | 20,942 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-pet-shop-start.jpg) |
| Pet Shop floor 3 | iPad dark | 41,586 / 47,968 | 16,596 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-pet-upper-start.jpg) · [iPad](round-36/ipad-r36-cull-pet-upper-reversed.jpg) |
| English classroom | iPad dark | 792 / 4,940 | 4,148 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-classroom-start.jpg) |
| Library | iPad dark | 468 / 22,380 | 21,912 | 0 pixels (0 over 4 RGB levels) | [iPad](round-36/ipad-r36-cull-library-start.jpg) |
| Market | Sideways iPhone light | 764 / 32,572 | 31,808 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-market-start.jpg) |
| Café | Sideways iPhone light | 892 / 12,604 | 11,712 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-cafe-start.jpg) |
| Bakery | Sideways iPhone light | 468 / 6,408 | 5,940 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-bakery-start.jpg) |
| Ice Cream Shop | Sideways iPhone light | 532 / 5,004 | 4,472 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-icecream-start.jpg) |
| Vet lobby | Sideways iPhone light | 1,668 / 13,146 | 11,478 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-vet-lobby-start.jpg) |
| Vet upstairs | Sideways iPhone light | 5,604 / 9,756 | 7,216 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-vet-upper-start.jpg) |
| Toy Store | Sideways iPhone light | 532 / 16,640 | 16,108 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-toys-start.jpg) |
| Salon | Sideways iPhone light | 828 / 4,468 | 3,640 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-salon-start.jpg) |
| Salon Mirrors | Sideways iPhone light | 2,330 / 5,098 | 2,792 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-salon-mirrors-start.jpg) · [Sideways iPhone](round-36/iphone-r36-cull-salon-mirrors-reversed.jpg) |
| Club darts lane | Sideways iPhone light | 2,404 / 21,256 | 18,852 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-darts-start.jpg) · [Sideways iPhone](round-36/iphone-r36-cull-darts-reversed.jpg) |
| Pet Shop ground floor | Sideways iPhone light | 20,642 / 41,584 | 20,942 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-pet-shop-start.jpg) |
| Pet Shop floor 3 | Sideways iPhone light | 46,050 / 50,668 | 16,414 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-pet-upper-start.jpg) · [Sideways iPhone](round-36/iphone-r36-cull-pet-upper-reversed.jpg) |
| English classroom | Sideways iPhone light | 804 / 4,952 | 4,148 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-classroom-start.jpg) |
| Library | Sideways iPhone light | 468 / 22,380 | 21,912 | 0 pixels (0 over 4 RGB levels) | [Sideways iPhone](round-36/iphone-r36-cull-library-start.jpg) |

## Six-client play and new routes

The two teams shared one room. Camera, Player and Watcher patrolled town. Fern, Pip and Ash each saw the other five online on this build. [PC](round-36/pc-r36-mafia-parallel-town.jpg) · [iPad](round-36/ipad-r36-mafia-parallel-watcher.jpg)

Fern, Pip and Ash entered door 31 in the Apartments by the park and joined the same table. Four regulars filled the remaining chairs. [iPad](round-36/ipad-r36-door31-player.jpg)

The Mafia team used character-body taps and regular phase timers. I seeded the deals to exercise both Mafia and the two Town night roles. 26/26 recorded taps selected the intended character. [iPad](round-36/ipad-r36-mafia-Fern-g1-vote-body.jpg) · [Sideways iPhone](round-36/iphone-r36-mafia-Pip-g1-eyes.jpg) · [Sideways iPhone](round-36/iphone-r36-mafia-Ash-g2-night-body.jpg)

**Mafia game 1.** The Mafia won in round 3. Round 1, night — Tony Meatball was caught. Round 1, vote — Fern voted out (Mafia!). Round 2, night — Mama Mozzare… was caught. Round 3, night — Vinny Cannoli was caught. Round 3, vote — Lucky Lucia voted out (not Mafia). All three players received the result. [iPad](round-36/ipad-r36-mafia-Fern-g1-end.jpg) · [Sideways iPhone](round-36/iphone-r36-mafia-Pip-g1-end.jpg) · [iPad](round-36/ipad-r36-mafia-rematch-lobby-1.jpg)

**Mafia game 2.** The Mafia won in round 4. Round 1, night — Gina Gelato was caught. Round 1, vote — Big Sal voted out (Mafia!). Round 2, night — the Doctor saved someone. Round 2, vote — Lucky Lucia voted out (not Mafia). Round 3, night — the Doctor saved someone. Round 3, vote — Pip voted out (not Mafia). Round 4, night — Ash was caught. All three players received the result. [iPad](round-36/ipad-r36-mafia-Fern-g2-end.jpg) · [Sideways iPhone](round-36/iphone-r36-mafia-Pip-g2-end.jpg) · [iPad](round-36/ipad-r36-mafia-rematch-lobby-2.jpg)

A tied day vote in game one eliminated nobody. The ghost view kept the public Vote time heading and its own “You watch from the shadows” subtitle. The replay still showed the earlier round 35 rematch lobby chatter. [iPad](round-36/ipad-r36-mafia-rematch-lobby-1.jpg)

In the rematch, the Doctor protected Pip on nights two and three, and both dawns announced a save. The Detective used the body picks while the Townsfolk received the closed-eyes screen. [iPad](round-36/ipad-r36-mafia-Fern-g2-night-body.jpg) · [Sideways iPhone](round-36/iphone-r36-mafia-Ash-g2-night-body.jpg) · [Sideways iPhone](round-36/iphone-r36-mafia-Pip-g2-eyes.jpg)

**Beach bus.** Rode park to beach and beach to town through the normal boarding and arrival controls. The QA clock put both players at the scheduled stop. Both players paid 20 coins each way. [Sideways iPhone](round-36/iphone-r36-bus-park-window.jpg) · [iPad](round-36/ipad-r36-bus-park-watches-board.jpg) · [Sideways iPhone](round-36/iphone-r36-bus-park-arrival.jpg) · [Sideways iPhone](round-36/iphone-r36-bus-beach-window.jpg) · [Sideways iPhone](round-36/iphone-r36-bus-beach-arrival.jpg)

**Camp.** The player built the campsite, the watcher saw it and used the fire, and the campers took separate berths. [iPad](round-36/ipad-r36-camp-watches-built.jpg) · [iPad](round-36/ipad-r36-camp-marshmallow.jpg) · [Sideways iPhone](round-36/iphone-r36-camp-berth-1.jpg) · [iPad](round-36/ipad-r36-camp-berth-2.jpg)

**Pier.** Followed the deck from the beach to the lookout, then used Look out to sea. Sea collision stopped the player at the shoreline away from the pier. The earlier pier-footing report stays out of the new count. [PC](round-36/pc-r36-actual-pier-tip.jpg) · [Sideways iPhone](round-36/iphone-r36-actual-pier-tip.jpg) · [iPad](round-36/ipad-r36-beach-pier-walker.jpg)

**Fire Station.** Checked the truck cab and used the fire-pole action. The feedback explicitly calls it a pretend slide. [Sideways iPhone](round-36/iphone-r36-fire-engine-cab.jpg) · [Sideways iPhone](round-36/iphone-r36-fire-pole-feedback.jpg) · [iPad](round-36/ipad-r36-fire-pole-watcher.jpg)

**Pizza delivery.** Collected a shift order, checked the box from the watcher’s view and finished the delivery. The wallet changed by +40 coins on delivery. [Sideways iPhone](round-36/iphone-r36-pizza-picked-up.jpg) · [iPad](round-36/ipad-r36-pizza-held-watcher.jpg) · [Sideways iPhone](round-36/iphone-r36-pizza-wallet-after.jpg)

**Toy Store.** Played the two-axis claw attempt with a watcher and returned to free movement through the result card. The sampled attempt ended with slip. [Sideways iPhone](round-36/iphone-r36-claw-lift.jpg) · [iPad](round-36/ipad-r36-claw-lift-watcher.jpg) · [Sideways iPhone](round-36/iphone-r36-claw-result.jpg)

The train and castle coverage uses the operating tabletop train and castle display in the Toy Store. I found no separate Castle Hill route in this build’s destination registry. [PC](round-36/pc-r36-toy-train-running.jpg) · [Sideways iPhone](round-36/iphone-r36-toy-train-running.jpg) · [PC](round-36/pc-r36-toys-castle-qualified.jpg)

**Farm riding.** Mounted at the paddock and rode 5 of 5 tracked trail legs to their waypoint. The watcher followed on the side. [Sideways iPhone](round-36/iphone-r36-farm-mounted.jpg) · [iPad](round-36/ipad-r36-actual-trail-observer-1.jpg) · [iPad](round-36/ipad-r36-actual-trail-observer-3.jpg) · [Sideways iPhone](round-36/iphone-r36-actual-trail-dismount.jpg)

**Darts.** The player used the two-part aim and release, and the watcher saw the results. [Sideways iPhone](round-36/iphone-r36-darts-coolmath-finish.jpg) · [iPad](round-36/ipad-r36-darts-coolmath-watcher.jpg)

**Dance and phone.** Played the home-disco practice to its result with a visiting watcher and opened the phone apps during the patrol. [Sideways iPhone](round-36/iphone-r36-newest-dance-practice-done.jpg) · [iPad](round-36/ipad-r36-newest-dance-practice-observer.jpg) · [Sideways iPhone](round-36/iphone-r36-phone-job.jpg) · [Sideways iPhone](round-36/iphone-r36-phone-map.jpg)

**Owner’s side-on walk.** The watcher saw alternating arm and leg swing, peaks of 0.44 rad and 0.55 rad from rest, with 3.5 cm of body-height change and a 1.50 rad turn across the recorded frames. [View](round-36/side-player-continuous.webm) · [iPad](round-36/ipad-r36-side-player-continuous-02.jpg)

**Pet and shop controls.** Petted Waffles and bought a 6-coin cocoa from the Café counter. [Sideways iPhone](round-36/iphone-r36-pet-care-action.jpg) · [Sideways iPhone](round-36/iphone-r36-cafe-menu.jpg) · [Sideways iPhone](round-36/iphone-r36-cafe-purchase.jpg)

Chromium logged 12 WebGL context-loss warnings across the six-client sessions. I repeated the affected interactions in fresh clients and excluded the context-loss warnings from the game findings.

The other six-client console entries numbered 187.

## Owner’s stair check

These are last-step, top and arrival frames from the player’s eyes. The blocked sightlines repeat the existing round 23 findings.

| Staircase | At the top | PC | iPad |
| --- | --- | --- | --- |
| Home, storeys 2–6 | Wall and window face the last steps. The new storey appears open after the fade. | [2 Steps](round-36/pc-r36-stairs-home-2-last-steps.jpg) · [2 Top](round-36/pc-r36-stairs-home-2-top.jpg) · [2 Arrival](round-36/pc-r36-stairs-home-2-arrival.jpg) · [3 Steps](round-36/pc-r36-stairs-home-3-last-steps.jpg) · [3 Top](round-36/pc-r36-stairs-home-3-top.jpg) · [3 Arrival](round-36/pc-r36-stairs-home-3-arrival.jpg) · [4 Steps](round-36/pc-r36-stairs-home-4-last-steps.jpg) · [4 Top](round-36/pc-r36-stairs-home-4-top.jpg) · [4 Arrival](round-36/pc-r36-stairs-home-4-arrival.jpg) · [5 Steps](round-36/pc-r36-stairs-home-5-last-steps.jpg) · [5 Top](round-36/pc-r36-stairs-home-5-top.jpg) · [5 Arrival](round-36/pc-r36-stairs-home-5-arrival.jpg) · [6 Steps](round-36/pc-r36-stairs-home-6-last-steps.jpg) · [6 Top](round-36/pc-r36-stairs-home-6-top.jpg) · [6 Arrival](round-36/pc-r36-stairs-home-6-arrival.jpg) | [2 Steps](round-36/ipad-r36-stairs-home-2-last-steps.jpg) · [2 Top](round-36/ipad-r36-stairs-home-2-top.jpg) · [2 Arrival](round-36/ipad-r36-stairs-home-2-arrival.jpg) · [3 Steps](round-36/ipad-r36-stairs-home-3-last-steps.jpg) · [3 Top](round-36/ipad-r36-stairs-home-3-top.jpg) · [3 Arrival](round-36/ipad-r36-stairs-home-3-arrival.jpg) · [4 Steps](round-36/ipad-r36-stairs-home-4-last-steps.jpg) · [4 Top](round-36/ipad-r36-stairs-home-4-top.jpg) · [4 Arrival](round-36/ipad-r36-stairs-home-4-arrival.jpg) · [5 Steps](round-36/ipad-r36-stairs-home-5-last-steps.jpg) · [5 Top](round-36/ipad-r36-stairs-home-5-top.jpg) · [5 Arrival](round-36/ipad-r36-stairs-home-5-arrival.jpg) · [6 Steps](round-36/ipad-r36-stairs-home-6-last-steps.jpg) · [6 Top](round-36/ipad-r36-stairs-home-6-top.jpg) · [6 Arrival](round-36/ipad-r36-stairs-home-6-arrival.jpg) |
| Vet clinic, upstairs | Wall and window face the last steps. The upstairs clinic is visible after the fade. | [2 Steps](round-36/pc-r36-stairs-vet-2-last-steps.jpg) · [2 Top](round-36/pc-r36-stairs-vet-2-top.jpg) · [2 Arrival](round-36/pc-r36-stairs-vet-2-arrival.jpg) | [2 Steps](round-36/ipad-r36-stairs-vet-2-last-steps.jpg) · [2 Top](round-36/ipad-r36-stairs-vet-2-top.jpg) · [2 Arrival](round-36/ipad-r36-stairs-vet-2-arrival.jpg) |
| Apartments by the park, floors 2 and 3 | Wall and window face the last steps. Each entrance opens onto the hall after the fade. | [2 Steps](round-36/pc-r36-stairs-apartments-2-last-steps.jpg) · [2 Top](round-36/pc-r36-stairs-apartments-2-top.jpg) · [2 Arrival](round-36/pc-r36-stairs-apartments-2-arrival.jpg) · [3 Steps](round-36/pc-r36-stairs-apartments-3-last-steps.jpg) · [3 Top](round-36/pc-r36-stairs-apartments-3-top.jpg) · [3 Arrival](round-36/pc-r36-stairs-apartments-3-arrival.jpg) | [2 Steps](round-36/ipad-r36-stairs-apartments-2-last-steps.jpg) · [2 Top](round-36/ipad-r36-stairs-apartments-2-top.jpg) · [2 Arrival](round-36/ipad-r36-stairs-apartments-2-arrival.jpg) · [3 Steps](round-36/ipad-r36-stairs-apartments-3-last-steps.jpg) · [3 Top](round-36/ipad-r36-stairs-apartments-3-top.jpg) · [3 Arrival](round-36/ipad-r36-stairs-apartments-3-arrival.jpg) |
| Friend’s house, storeys 2 and 3 | Wall and window face the last steps. The guest arrives in the open room. | [2 Steps](round-36/pc-r36-stairs-guest-home-2-last-steps.jpg) · [2 Top](round-36/pc-r36-stairs-guest-home-2-top.jpg) · [2 Arrival](round-36/pc-r36-stairs-guest-home-2-arrival.jpg) · [3 Steps](round-36/pc-r36-stairs-guest-home-3-last-steps.jpg) · [3 Top](round-36/pc-r36-stairs-guest-home-3-top.jpg) · [3 Arrival](round-36/pc-r36-stairs-guest-home-3-arrival.jpg) | [2 Steps](round-36/ipad-r36-stairs-guest-home-2-last-steps.jpg) · [2 Top](round-36/ipad-r36-stairs-guest-home-2-top.jpg) · [2 Arrival](round-36/ipad-r36-stairs-guest-home-2-arrival.jpg) · [3 Steps](round-36/ipad-r36-stairs-guest-home-3-last-steps.jpg) · [3 Top](round-36/ipad-r36-stairs-guest-home-3-top.jpg) · [3 Arrival](round-36/ipad-r36-stairs-guest-home-3-arrival.jpg) |
| Pet Shop, floors 2 and 3 | The upper floor is visible at the top and the camera walks directly into it. | [2 Steps](round-36/pc-r36-stairs-pet-shop-2-last-steps.jpg) · [2 Top](round-36/pc-r36-stairs-pet-shop-2-top.jpg) · [2 Arrival](round-36/pc-r36-stairs-pet-shop-2-arrival.jpg) · [3 Steps](round-36/pc-r36-stairs-pet-shop-3-last-steps.jpg) · [3 Top](round-36/pc-r36-stairs-pet-shop-3-top.jpg) · [3 Arrival](round-36/pc-r36-stairs-pet-shop-3-arrival.jpg) | [2 Steps](round-36/ipad-r36-stairs-pet-shop-2-last-steps.jpg) · [2 Top](round-36/ipad-r36-stairs-pet-shop-2-top.jpg) · [2 Arrival](round-36/ipad-r36-stairs-pet-shop-2-arrival.jpg) · [3 Steps](round-36/ipad-r36-stairs-pet-shop-3-last-steps.jpg) · [3 Top](round-36/ipad-r36-stairs-pet-shop-3-top.jpg) · [3 Arrival](round-36/ipad-r36-stairs-pet-shop-3-arrival.jpg) |
| Velvet Room | Door 31 opens into the ground-level club. The Velvet Room, Back Bar and darts routes use level passages. | [PC](round-36/pc-r36-apartment-door-31.jpg) · [PC](round-36/pc-r36-velvet-door-31-arrival.jpg) | [iPad](round-36/ipad-r36-apartment-door-31.jpg) · [iPad](round-36/ipad-r36-velvet-door-31-arrival.jpg) |
| School and shop controls | The tested school classrooms and shops use ground-floor doors. The Fire Station pole is a pretend action. | [PC](round-36/pc-r36-stairs-school-hall.jpg) · [PC](round-36/pc-r36-stairs-school-history.jpg) · [PC](round-36/pc-r36-stairs-control-fire.jpg) | [iPad](round-36/ipad-r36-stairs-school-hall.jpg) · [iPad](round-36/ipad-r36-stairs-school-history.jpg) · [iPad](round-36/ipad-r36-stairs-control-fire.jpg) |

## Confirmed new findings

Severity 1 is minor. Severity 2 interferes with normal play. Severity 3 blocks a core activity or loses progress.

| ID | Kind | Severity | Room and local position | Problem and recheck | Screenshot |
| --- | --- | ---: | --- | --- | --- |
| B01 | Scuff | 2 | Toy Store claw machine (−5.20, −1.75), player at controls | On the sideways iPhone, the aiming card covers the capsule tray during both Stop and Drop. All 14 capsule centres projected under the card at both steps. The light-mode phone replay reproduced both steps. Temporarily hiding the card revealed the tray at the same camera pose. The PC control left all 14 centres above its card. | [Stop](round-36/iphone-r36-claw-edge-first-step.jpg) · [Drop](round-36/iphone-r36-claw-edge-second-step.jpg) · [Light replay](round-36/iphone-r36-claw-phone-light-drop.jpg) · [Tray revealed](round-36/iphone-r36-claw-phone-light-drop-uncovered.jpg) · [PC](round-36/pc-r36-claw-edge-first-step.jpg) |
| B02 | Scuff | 2 | Toy Store claw machine (−5.20, −1.75), friend at (−4.07, −1.75) | A friend standing in the aisle can fill the active claw camera and hide the entire tray. The friend was 0.62 m in front of the camera and occluded all 14 capsule centres, including on PC where the card leaves the tray visible. Repeated on PC and sideways iPhone. Moving the friend 1.18 m to the side cleared all 14 rays. | [PC blocked](round-36/pc-r36-claw-peer-2-blocking.jpg) · [PC clear](round-36/pc-r36-claw-peer-2-clear.jpg) · [Phone blocked](round-36/iphone-r36-claw-peer-1-blocking.jpg) |
| C01 | Not working | 1 | Toy Store claw machine (−5.20, −1.75), player at controls | Once an attempt starts, both aiming steps are locked. Stop and Drop are the only controls, and Escape leaves the same step active. I had to finish both steps and wait for Done to leave. Rechecked on PC and sideways iPhone. | [PC Stop](round-36/pc-r36-claw-edge-first-step.jpg) · [Phone Drop](round-36/iphone-r36-claw-edge-second-step.jpg) · [After Done](round-36/iphone-r36-claw-edge-after-done.jpg) |
| A01 | Lag | 1 | Fire Station door from (0.80, 2.54), Pizzeria door from (0.90, 2.90) | Facing the exits still submits two prop batches behind the camera. Suppressing only their main-camera draws removed 2,724 Fire Station triangles and 3,824 Pizzeria triangles, with identical pixels at these positions on PC and sideways iPhone. Looking back into each shop changed the image when the same draws were suppressed. | [Fire Station](round-36/pc-r36-props-fire-1-baseline.jpg) · [Fire diagnostic](round-36/pc-r36-props-fire-1-prop-draw-hidden.jpg) · [Pizzeria](round-36/iphone-r36-props-pizza-1-baseline.jpg) · [Pizza diagnostic](round-36/iphone-r36-props-pizza-1-prop-draw-hidden.jpg) |
| B03 | Scuff | 1 | Fire Station, truck’s near front wheel centred at (−1.65, 0.70), aisle views (0.15, −0.46) to (−0.39, 0.95) | The tyre outline breaks into pointed tabs with gaps around the lower rim. Walking around the side moves the break around the silhouette. Repeated from three normal aisle positions on PC and sideways iPhone. | [PC angle 1](round-36/pc-r36-fire-wheel-1.jpg) · [PC angle 3](round-36/pc-r36-fire-wheel-3.jpg) · [Phone](round-36/iphone-r36-fire-wheel-3.jpg) |
| B04 | Scuff | 1 | Farm riding trail, rider near (−203.36, −140.20) and (−211.61, −139.98) | From the side, the rider’s thighs disappear into the horse. A patch of trousers and the boot show through as disconnected pieces. The iPad watcher saw it along the ride, and a fresh PC watcher saw it from both sides. Rays to the centre of each leg mesh hit the horse first. | [iPad along the trail](round-36/ipad-r36-actual-trail-observer-3.jpg) · [PC left](round-36/pc-r36-horse-rider-side-1.jpg) · [PC right](round-36/pc-r36-horse-rider-side-3.jpg) |

## Suggested fix order

1. **B01 · Show the capsule tray while aiming.** In `js/07-designer.js` (`clawPanel`, `clawCut`) and the compact card styles, place the two aim prompts beside the tray or give them a shorter bottom layout. Keep the Stop and Drop buttons reachable and check both steps at 844 × 390.
2. **B02 · Keep the tray in view when a friend walks by.** In `js/07-designer.js` (`clawCut`), hide remote avatars and their pets in the active claw camera using the lesson-camera pattern. Confirm the watcher still sees the player at the machine.
3. **C01 · Add a way out of the aiming steps.** In `js/07-designer.js` (`clawPanel`, `clawEnd`) and the Escape handler in `js/03-game.js`, let Done or Escape end a paid attempt through the existing cleanup. Clearly show that the try has already been paid for.
4. **B04 · Keep the rider’s legs clear of the horse.** In `js/03-game.js` (`farmPeer`), adjust the remote riding pose’s thigh splay and saddle placement against the horse width. Compare from both sides at rest and in motion.
5. **A01 · Give the two prop bakes offscreen spans.** In `js/02-world.js` (`buildFireStation` and `buildPizzeria`), use the same camera-aware span option as the batch 12 shops. Run the existing tests for camera reversals and shadow draws with the forward views as controls.
6. **B03 · Give the engine tyre a continuous rim.** In `js/01-models.js` (`fireTruck`), compare the rotated wheel hull and floor contact. Try one continuous sidewall silhouette and keep the current axle height.

## Self-review

- I replayed both claw aim steps in light and dark on the sideways iPhone. The PC view left the capsule tray above the card. Hiding the phone card for one comparison exposed the tray at the same camera pose.
- I also replayed the obstruction caused by a friend. The PC result isolates the avatar from the phone layout, and moving the friend away from the sightline restored all 14 capsule centres. The watcher’s stationary claw from round 22 remains a separate known finding.
- I repeated Escape at both paid aiming steps and then completed the normal Done path. The row describes the missing exit and makes no claim of a lost prize or balance.
- I compared the Fire Station and Pizzeria exit samples with the same draw ranges temporarily suppressed in the main camera. The two forward controls changed visibly, so the proposed reduction applies to the reported exit coordinates. The shadow checks were left enabled.
- I revisited the fire engine tyre from three valid positions in each of two profiles. The lower outline gaps persisted as the camera angle changed. The evidence supports a broken silhouette.
- I revisited the mounted rider from both sides in a fresh browser pair. The leg centres sat behind the horse’s solid body from each side. The original rider also dismounted successfully, so this is a watcher-view pose issue.
- The pier walk reached the actual lookout via the deck. Near-shore collision and the known pier-footing, fire-pole wording and stair sightline reports stay out of the new counts.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame and textures are the renderer’s loaded count. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Park Bus Stop | PC | 0.33 | 9.02 | 3 | 411,782 | 273 | 34 | [View](round-36/pc-perf-r36-park-bus-stop.jpg) |
| Beach Bus Stop | PC | 0.8 | 7.53 | 6 | 27,882 | 21 | 34 | [View](round-36/pc-perf-r36-beach-bus-stop.jpg) |
| Beach Cove | PC | 0.72 | 5.55 | 4 | 43,732 | 73 | 37 | [View](round-36/pc-perf-r36-beach-cove.jpg) |
| Beach Cove | iPad | 0.67 | 5.95 | 4 | 49,048 | 63 | 31 | [View](round-36/ipad-perf-r36-beach-cove.jpg) |
| Beach Lagoon | PC | 1.34 | 5.22 | 7 | 36,390 | 61 | 37 | [View](round-36/pc-perf-r36-beach-lagoon.jpg) |
| Beach Surf | PC | 1.68 | 5.35 | 9 | 43,028 | 65 | 39 | [View](round-36/pc-perf-r36-beach-surf.jpg) |
| Beach Pier Start | PC | 1.42 | 5.63 | 8 | 24,462 | 51 | 39 | [View](round-36/pc-perf-r36-beach-pier-start.jpg) |
| Beach Pier Rail | PC | 1.33 | 5.27 | 7 | 24,230 | 43 | 39 | [View](round-36/pc-perf-r36-beach-pier-rail.jpg) |
| Beach Pier Rail | iPad | 0.5 | 6.02 | 3 | 23,882 | 42 | 31 | [View](round-36/ipad-perf-r36-beach-pier-rail.jpg) |
| Beach Waterline | PC | 1.42 | 5.63 | 8 | 42,720 | 62 | 39 | [View](round-36/pc-perf-r36-beach-waterline.jpg) |
| Beach Waterline | Sideways iPhone | 1.09 | 5.48 | 6 | 43,576 | 62 | 29 | [View](round-36/iphone-perf-r36-beach-waterline.jpg) |
| Camp Fire | PC | 1.25 | 5.62 | 7 | 38,085 | 34 | 41 | [View](round-36/pc-perf-r36-camp-fire.jpg) |
| Camp Fire | iPad | 0.45 | 6.67 | 3 | 38,085 | 34 | 32 | [View](round-36/ipad-perf-r36-camp-fire.jpg) |
| Camp Fire | Sideways iPhone | 1.18 | 5.10 | 6 | 38,085 | 34 | 30 | [View](round-36/iphone-perf-r36-camp-fire.jpg) |
| Fire Engine | PC | 1.57 | 5.72 | 9 | 3,350 | 14 | 42 | [View](round-36/pc-perf-r36-fire-engine.jpg) |
| Fire Engine | Sideways iPhone | 1.29 | 5.42 | 7 | 3,508 | 20 | 32 | [View](round-36/iphone-perf-r36-fire-engine.jpg) |
| Fire Pole | PC | 1.82 | 5.48 | 10 | 3,310 | 15 | 42 | [View](round-36/pc-perf-r36-fire-pole.jpg) |
| Pizza Counter | PC | 1.5 | 5.33 | 8 | 5,492 | 28 | 45 | [View](round-36/pc-perf-r36-pizza-counter.jpg) |
| Pizza Counter | iPad | 0.59 | 5.05 | 3 | 5,480 | 27 | 35 | [View](round-36/ipad-perf-r36-pizza-counter.jpg) |
| Pizza Oven | PC | 1.45 | 5.53 | 8 | 4,284 | 14 | 46 | [View](round-36/pc-perf-r36-pizza-oven.jpg) |
| Toys Claw | PC | 0.65 | 6.12 | 4 | 11,170 | 58 | 50 | [View](round-36/pc-perf-r36-toys-claw.jpg) |
| Toys Claw | iPad | 0.57 | 5.27 | 3 | 8,730 | 52 | 38 | [View](round-36/ipad-perf-r36-toys-claw.jpg) |
| Toys Train | PC | 0.58 | 5.18 | 3 | 1,292 | 25 | 50 | [View](round-36/pc-perf-r36-toys-train.jpg) |
| Toys Train | Sideways iPhone | 1.11 | 6.28 | 7 | 1,292 | 25 | 33 | [View](round-36/iphone-perf-r36-toys-train.jpg) |
| Toys Castle | PC | 0.48 | 6.22 | 3 | 19,334 | 40 | 51 | [View](round-36/pc-perf-r36-toys-castle.jpg) |
| Farm Shop | PC | 0.47 | 6.42 | 3 | 161,933 | 401 | 52 | [View](round-36/pc-perf-r36-farm-shop.jpg) |
| Farm Stables | PC | 0.29 | 10.35 | 3 | 143,487 | 348 | 53 | [View](round-36/pc-perf-r36-farm-stables.jpg) |
| Farm Stables | iPad | 0.19 | 10.40 | 2 | 141,007 | 347 | 40 | [View](round-36/ipad-perf-r36-farm-stables.jpg) |
| Farm Paddock | PC | 0.16 | 12.82 | 2 | 326,189 | 487 | 54 | [View](round-36/pc-perf-r36-farm-paddock.jpg) |
| Farm Riding Trail | PC | 0.52 | 5.72 | 3 | 135,317 | 110 | 54 | [View](round-36/pc-perf-r36-farm-riding-trail.jpg) |
| Farm Jump Field | PC | 0.77 | 5.18 | 4 | 112,553 | 30 | 54 | [View](round-36/pc-perf-r36-farm-jump-field.jpg) |
| Farm Jump Field | Sideways iPhone | 0.48 | 6.22 | 3 | 112,529 | 28 | 33 | [View](round-36/iphone-perf-r36-farm-jump-field.jpg) |
| Club Round Table | PC | 0.68 | 5.90 | 4 | 37,916 | 386 | 72 | [View](round-36/pc-perf-r36-club-round-table.jpg) |
| Club Round Table | Sideways iPhone | 0.48 | 6.28 | 3 | 42,926 | 435 | 51 | [View](round-36/iphone-perf-r36-club-round-table.jpg) |
| Club Back Bar | PC | 0.79 | 5.05 | 4 | 32,952 | 116 | 85 | [View](round-36/pc-perf-r36-club-back-bar.jpg) |
| Club Darts Lane | PC | 1.28 | 5.45 | 7 | 2,392 | 23 | 85 | [View](round-36/pc-perf-r36-club-darts-lane.jpg) |
| Club Darts Lane | iPad | 1.37 | 5.83 | 8 | 2,380 | 22 | 45 | [View](round-36/ipad-perf-r36-club-darts-lane.jpg) |
| Market exit | PC | 0.73 | 5.48 | 4 | 764 | 13 | 86 | [View](round-36/pc-perf-r36-fix-market.jpg) |
| Café exit | PC | 0.23 | 8.88 | 2 | 1,176 | 14 | 87 | [View](round-36/pc-perf-r36-fix-cafe.jpg) |
| Bakery exit | PC | 1.12 | 5.37 | 6 | 532 | 12 | 88 | [View](round-36/pc-perf-r36-fix-bakery.jpg) |
| Ice Cream Shop exit | PC | 0.34 | 5.88 | 2 | 468 | 11 | 89 | [View](round-36/pc-perf-r36-fix-icecream.jpg) |
| Vet upstairs | PC | 0.39 | 7.75 | 3 | 4,626 | 14 | 90 | [View](round-36/pc-perf-r36-fix-vet-upper.jpg) |
| Vet upstairs | iPad | 0.96 | 5.20 | 5 | 4,626 | 14 | 47 | [View](round-36/ipad-perf-r36-fix-vet-upper.jpg) |
| Salon mirrors | PC | 1.65 | 5.47 | 9 | 2,318 | 14 | 92 | [View](round-36/pc-perf-r36-fix-salon-mirrors.jpg) |
| Pet Shop floor 3 | PC | 0.33 | 9.12 | 3 | 44,238 | 96 | 93 | [View](round-36/pc-perf-r36-fix-pet-upper.jpg) |
| Pet Shop floor 3 | Sideways iPhone | 0.11 | 17.87 | 2 | 46,050 | 104 | 52 | [View](round-36/iphone-perf-r36-fix-pet-upper.jpg) |
| Park Bus Cabin | Sideways iPhone | 0.14 | 7.32 | 1 | 489,328 | 322 | 57 | [View](round-36/iphone-perf-r36-park-bus-cabin.jpg) |
| Toys Claw Active | Sideways iPhone | 1.15 | 6.10 | 7 | 24,562 | 65 | 60 | [View](round-36/iphone-perf-r36-toys-claw-active.jpg) |
| Farm Saddle | Sideways iPhone | 0.13 | 8.00 | 1 | 339,929 | 349 | 63 | [View](round-36/iphone-perf-r36-farm-saddle.jpg) |
| Park Apartment Third | PC | 4.37 | 5.03 | 22 | 4,992 | 102 | 36 | [View](round-36/pc-perf-r36-park-apartment-third.jpg) |
| School Hall | PC | 4.54 | 5.07 | 23 | 5,374 | 30 | 42 | [View](round-36/pc-perf-r36-school-hall.jpg) |
| Fix Classroom | PC | 2.18 | 5.05 | 11 | 804 | 11 | 43 | [View](round-36/pc-perf-r36-fix-classroom.jpg) |
| Home Dance | PC | 3.48 | 5.17 | 18 | 5,494 | 79 | 48 | [View](round-36/pc-perf-r36-home-dance.jpg) |
| Clothes Folded Shelf | PC | 3.93 | 5.08 | 20 | 3,440 | 16 | 49 | [View](round-36/pc-perf-r36-clothes-folded-shelf.jpg) |
| Fix Library | PC | 2.8 | 5.35 | 15 | 468 | 11 | 50 | [View](round-36/pc-perf-r36-fix-library.jpg) |
| Fix Vet Lobby | PC | 2.82 | 5.32 | 15 | 1,668 | 12 | 50 | [View](round-36/pc-perf-r36-fix-vet-lobby.jpg) |
| Fix Pet Shop | PC | 3.25 | 5.23 | 17 | 20,642 | 12 | 50 | [View](round-36/pc-perf-r36-fix-pet-shop.jpg) |
| Fix Salon | PC | 3.3 | 5.15 | 17 | 828 | 12 | 51 | [View](round-36/pc-perf-r36-fix-salon.jpg) |

The largest camera sample was **Park Bus Cabin** on Sideways iPhone, with **489,328 triangles and 322 draws**. [Heaviest view](round-36/iphone-perf-r36-park-bus-cabin.jpg)

The three slowest software-rendered samples were Pet Shop floor 3 (Sideways iPhone, 0.11 FPS), Farm Saddle (Sideways iPhone, 0.13 FPS), Park Bus Cabin (Sideways iPhone, 0.14 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

### Geometry candidates

- **Beach and camp.** Keep the silhouette of the pier, sandcastle and tent. Cull small shore props and deck decorations by location. Remove interior overlaps under the deck and reduce segments on rail bolts and campsite stones.
- **Farm and stables.** Chunk distant trees and repeated fences by section, and use fewer round segments for far-away fittings. Keep horse joints and silhouettes intact.
- **Fire Station, Pizzeria and Toy Store.** Start with hidden faces and small display objects. Keep the train, claw controls, and pizza-box animation readable at close range. Preserve separate culling bounds when grouping static parts.
- **Club.** Keep the table and darts targets intact. Compare the small bottles and far trim first, along with outlines and the number of active room lights.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Park Bus Stop · PC · 411,782 triangles</summary>

View `city` (-15.35, 1.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 158,509 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-36/pc-perf-r36-park-bus-stop.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach Bus Stop · PC · 27,882 triangles</summary>

View `beach` (-31.00, 1.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 9,410 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/pc-perf-r36-beach-bus-stop.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 159.71 × 47.10 × 484.06 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 158.79 × 46.20 × 482.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Cove · PC · 43,732 triangles</summary>

View `beach` (-13.60, 1.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,644 shadow-caster triangles. 3 transparent or glow meshes with 14 triangles. [Screenshot](round-36/pc-perf-r36-beach-cove.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 159.71 × 47.10 × 484.06 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 158.79 × 46.20 × 482.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Cove · iPad · 49,048 triangles</summary>

View `beach` (-13.60, 1.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 17,932 shadow-caster triangles. 3 transparent or glow meshes with 14 triangles. [Screenshot](round-36/ipad-perf-r36-beach-cove.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 175.07 × 48.69 × 474.54 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 174.16 × 47.79 × 472.77 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Lagoon · PC · 36,390 triangles</summary>

View `beach` (2.45, 7.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,014 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/pc-perf-r36-beach-lagoon.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 159.71 × 47.10 × 484.06 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 158.79 × 46.20 × 482.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Surf · PC · 43,028 triangles</summary>

View `beach` (11.30, -7.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,878 shadow-caster triangles. 4 transparent or glow meshes with 32 triangles. [Screenshot](round-36/pc-perf-r36-beach-surf.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 159.71 × 47.10 × 484.06 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 158.79 × 46.20 × 482.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Start · PC · 24,462 triangles</summary>

View `beach` (8.55, -14.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/pc-perf-r36-beach-pier-start.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 159.71 × 47.10 × 484.06 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 158.79 × 46.20 × 482.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 7 · baked mesh | 38.43 × 11.02 × 16.04 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 10 · baked mesh | 40.01 × 10.56 × 19.40 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 6 · baked mesh | 31.89 × 11.37 × 18.09 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 9 · baked mesh | 31.35 × 11.18 × 17.46 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Rail · PC · 24,230 triangles</summary>

View `beach` (18.40, -14.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/pc-perf-r36-beach-pier-rail.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 159.71 × 47.10 × 484.06 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 158.79 × 46.20 × 482.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 10 · baked mesh | 40.01 × 10.56 × 19.40 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 7 · baked mesh | 38.43 × 11.02 × 16.04 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 6 · baked mesh | 31.89 × 11.37 × 18.09 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 9 · baked mesh | 31.35 × 11.18 × 17.46 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Rail · iPad · 23,882 triangles</summary>

View `beach` (18.40, -14.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,214 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/ipad-perf-r36-beach-pier-rail.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 175.07 × 48.69 × 474.54 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 174.16 × 47.79 × 472.77 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 10 · baked mesh | 38.67 × 10.08 × 15.05 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 6 · baked mesh | 31.63 × 9.81 × 13.85 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 9 · baked mesh | 31.64 × 10.77 × 16.08 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach Waterline · PC · 42,720 triangles</summary>

View `beach` (-1.60, 15.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,470 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/pc-perf-r36-beach-waterline.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 159.71 × 47.10 × 484.06 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 158.79 × 46.20 × 482.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Waterline · Sideways iPhone · 43,576 triangles</summary>

View `beach` (-1.60, 15.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,986 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/iphone-perf-r36-beach-waterline.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 175.80 × 46.54 × 470.30 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 174.89 × 45.64 × 468.52 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Camp Fire · PC · 38,085 triangles</summary>

View `beach` (-19.75, 4.00) at 21:21. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,538 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-36/pc-perf-r36-camp-fire.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campOn, batch 4 · baked mesh outline | 159.71 × 47.10 × 484.06 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campOn, batch 4 · baked mesh | 158.79 × 46.20 × 482.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campOn, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campOn, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campOn, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campOn, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campOn, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | busStopBeach / campOn, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / campOn, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campOn, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Camp Fire · iPad · 38,085 triangles</summary>

View `beach` (-19.75, 4.00) at 21:21. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,538 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-36/ipad-perf-r36-camp-fire.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campOn, batch 4 · baked mesh outline | 175.07 × 48.69 × 474.54 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campOn, batch 4 · baked mesh | 174.16 × 47.79 × 472.77 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campOn, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campOn, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campOn, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campOn, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campOn, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | busStopBeach / campOn, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / campOn, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campOn, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Camp Fire · Sideways iPhone · 38,085 triangles</summary>

View `beach` (-19.75, 4.00) at 21:21. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,538 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-36/iphone-perf-r36-camp-fire.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campOn, batch 4 · baked mesh outline | 175.80 × 46.54 × 470.30 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campOn, batch 4 · baked mesh | 174.89 × 45.64 × 468.52 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campOn, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campOn, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campOn, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campOn, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campOn, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | busStopBeach / campOn, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / campOn, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campOn, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Fire Engine · PC · 3,350 triangles</summary>

View `fire` (-2.45, 3.31) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fire-engine.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,572 | 1 | 1,572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Fire Engine · Sideways iPhone · 3,508 triangles</summary>

View `fire` (-2.45, 3.31) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,692 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/iphone-perf-r36-fire-engine.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,572 | 1 | 1,572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Chief Sparky / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 8 | Chief Sparky / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |
| 9 | Chief Sparky / buildActors · baked mesh | 0.19 × 0.62 × 0.27 | 24 | 1 | 24 | Already low polygon. |
| 10 | Chief Sparky / buildActors · baked mesh | 0.13 × 0.51 × 0.15 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Fire Pole · PC · 3,310 triangles</summary>

View `fire` (3.65, -0.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fire-pole.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,572 | 1 | 1,572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Pizza Counter · PC · 5,492 triangles</summary>

View `pizza` (2.00, -1.98) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-pizza-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizza Counter · iPad · 5,480 triangles</summary>

View `pizza` (2.00, -1.98) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,072 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/ipad-perf-r36-pizza-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizza Oven · PC · 4,284 triangles</summary>

View `pizza` (-1.71, -0.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,560 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-pizza-oven.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys Claw · PC · 11,170 triangles</summary>

View `toys` (-3.63, -1.69) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,418 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-toys-claw.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Toys Claw · iPad · 8,730 triangles</summary>

View `toys` (-3.63, -1.69) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,370 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/ipad-perf-r36-toys-claw.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Toys Train · PC · 1,292 triangles</summary>

View `toys` (3.40, 0.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-toys-train.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys Train · Sideways iPhone · 1,292 triangles</summary>

View `toys` (3.40, 0.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/iphone-perf-r36-toys-train.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys Castle · PC · 19,334 triangles</summary>

View `toys` (1.00, 0.04) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,774 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-toys-castle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,402 | 1 | 9,402 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,226 | 1 | 6,226 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildClaw scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildClaw scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildClaw scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / buildClaw scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Shop · PC · 161,933 triangles</summary>

View `city` (-107.40, -101.48) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,472 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-farm-shop.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Farm Stables · PC · 143,487 triangles</summary>

View `city` (-112.67, -106.99) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 27,011 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-36/pc-perf-r36-farm-stables.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Farm Stables · iPad · 141,007 triangles</summary>

View `city` (-113.00, -107.00) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 26,719 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-36/ipad-perf-r36-farm-stables.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Farm Paddock · PC · 326,189 triangles</summary>

View `city` (-105.80, -112.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 121,060 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-farm-paddock.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 5 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 6 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 7 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 8 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 9 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 3 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 10 | fa.sheep.adult.1 / farmFar · baked mesh outline | 0.90 × 1.12 × 1.54 | 10,224 | 3 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |

</details>

<details>
<summary>Farm Riding Trail · PC · 135,317 triangles</summary>

View `city` (-154.80, -110.94) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 24,866 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-farm-riding-trail.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Jump Field · PC · 112,553 triangles</summary>

View `city` (-178.00, -102.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,218 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-farm-jump-field.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Farm Jump Field · Sideways iPhone · 112,529 triangles</summary>

View `city` (-178.00, -102.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,206 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/iphone-perf-r36-farm-jump-field.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Club Round Table · PC · 37,916 triangles</summary>

View `mafia` (0.01, 2.27) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,180 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-36/pc-perf-r36-club-round-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Round Table · Sideways iPhone · 42,926 triangles</summary>

View `mafia` (0.01, 2.27) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,076 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-36/iphone-perf-r36-club-round-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Back Bar · PC · 32,952 triangles</summary>

View `mafia` (8.55, 0.80) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,980 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-36/pc-perf-r36-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,404 | 1 | 9,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,418 | 1 | 7,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Darts Lane · PC · 2,392 triangles</summary>

View `mafia` (8.80, -7.02) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/pc-perf-r36-club-darts-lane.jpg)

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
<summary>Club Darts Lane · iPad · 2,380 triangles</summary>

View `mafia` (8.80, -7.02) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-36/ipad-perf-r36-club-darts-lane.jpg)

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
<summary>Market exit · PC · 764 triangles</summary>

View `market` (0.10, 3.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-market.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Café exit · PC · 1,176 triangles</summary>

View `cafe` (0.00, 2.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,374 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-cafe.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCafe scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |
| 5 | buildCafe, batch 0 · baked mesh | 12.06 × 1.30 × 3.00 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery exit · PC · 532 triangles</summary>

View `bakery` (0.00, 2.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,664 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-bakery.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildBakery, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Shop exit · PC · 468 triangles</summary>

View `icecream` (0.00, 2.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,894 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-icecream.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildIceCream, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 10 | icecream root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Vet upstairs · PC · 4,626 triangles</summary>

View `vet` (1.68, 41.01) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,544 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-vet-upper.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 1,876 | 1 | 1,876 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,188 | 1 | 1,188 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet upstairs · iPad · 4,626 triangles</summary>

View `vet` (1.68, 41.01) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,544 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/ipad-perf-r36-fix-vet-upper.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 1,876 | 1 | 1,876 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,188 | 1 | 1,188 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon mirrors · PC · 2,318 triangles</summary>

View `salon` (-1.42, -2.81) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,628 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-salon-mirrors.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 904 | 1 | 904 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 288 | 1 | 288 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop floor 3 · PC · 44,238 triangles</summary>

View `pets` (1.80, 1.52) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,754 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-pet-upper.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,378 | 1 | 19,378 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,160 | 1 | 8,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop floor 3 · Sideways iPhone · 46,050 triangles</summary>

View `pets` (1.80, 1.52) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,754 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/iphone-perf-r36-fix-pet-upper.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 20,486 | 1 | 20,486 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,768 | 1 | 8,768 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Park Bus Cabin · Sideways iPhone · 489,328 triangles</summary>

View `city` (-17.75, 2.78) at 11:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 204,778 shadow-caster triangles. 22 transparent or glow meshes with 910 triangles. [Screenshot](round-36/iphone-perf-r36-park-bus-cabin.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Toys Claw Active · Sideways iPhone · 24,562 triangles</summary>

View `toys` (-3.45, -1.75) at 12:16. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,106 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/iphone-perf-r36-toys-claw-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,438 | 1 | 9,438 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,262 | 1 | 6,262 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Farm Saddle · Sideways iPhone · 339,929 triangles</summary>

View `city` (-110.82, -108.97) at 12:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 123,162 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/iphone-perf-r36-farm-saddle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 2 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 5 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | 11,460 | 2 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 6 | fa.sheep.baby.0 / farmFar · baked mesh outline | 0.95 × 1.12 × 1.46 | 10,224 | 2 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 7 | fa.sheep.baby.0 / farmFar · baked mesh outline | 0.95 × 1.12 × 1.46 | 10,224 | 2 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 5 | 6,000 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Park Apartment Third · PC · 4,992 triangles</summary>

View `apt3` (5.00, 1.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-park-apartment-third.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Hall · PC · 5,374 triangles</summary>

View `school` (0.00, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,448 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-school-hall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Owl / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Owl / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Fix Classroom · PC · 804 triangles</summary>

View `cl_english` (0.00, 3.63) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,232 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-classroom.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildClassrooms, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 10 | cl_english root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Home Dance · PC · 5,494 triangles</summary>

View `home` (2.22, 1.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,642 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-36/pc-perf-r36-home-dance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / home furniture, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / home furniture, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / home furniture, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / home furniture, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Folded Shelf · PC · 3,440 triangles</summary>

View `clothes` (-4.45, -0.66) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 824 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-clothes-folded-shelf.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fix Library · PC · 468 triangles</summary>

View `library` (0.00, 3.34) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,284 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-library.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildLibrary, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 10 | library root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Fix Vet Lobby · PC · 1,668 triangles</summary>

View `vet` (0.00, 2.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-vet-lobby.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildVet, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fix Pet Shop · PC · 20,642 triangles</summary>

View `pets` (0.00, 3.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,766 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-pet-shop.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 10,742 | 1 | 10,742 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 2,188 | 1 | 2,188 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Fix Salon · PC · 828 triangles</summary>

View `salon` (0.08, 3.09) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,000 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-36/pc-perf-r36-fix-salon.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildSalon, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |

</details>

## Photographer’s patrol

| View | Day | Winter night |
| --- | --- | --- |
| Beach Bus Stop | [Day](round-36/pc-r36-survey-beach-bus-stop-day.jpg) | [Night](round-36/pc-r36-survey-beach-bus-stop-night.jpg) |
| Beach Cove | [Day](round-36/pc-r36-survey-beach-cove-day.jpg) | [Night](round-36/pc-r36-survey-beach-cove-night.jpg) |
| Beach Lagoon | [Day](round-36/pc-r36-survey-beach-lagoon-day.jpg) | [Night](round-36/pc-r36-survey-beach-lagoon-night.jpg) |
| Beach Pier Rail | [Day](round-36/pc-r36-survey-beach-pier-rail-day.jpg) | [Night](round-36/pc-r36-survey-beach-pier-rail-night.jpg) |
| Beach Pier Start | [Day](round-36/pc-r36-survey-beach-pier-start-day.jpg) | [Night](round-36/pc-r36-survey-beach-pier-start-night.jpg) |
| Beach Pier Tip | [Day](round-36/pc-r36-survey-beach-pier-tip-day.jpg) | [Night](round-36/pc-r36-survey-beach-pier-tip-night.jpg) |
| Beach Surf | [Day](round-36/pc-r36-survey-beach-surf-day.jpg) | [Night](round-36/pc-r36-survey-beach-surf-night.jpg) |
| Beach Surf Side | [Day](round-36/pc-r36-survey-beach-surf-side-day.jpg) | [Night](round-36/pc-r36-survey-beach-surf-side-night.jpg) |
| Beach Waterline | [Day](round-36/pc-r36-survey-beach-waterline-day.jpg) | [Night](round-36/pc-r36-survey-beach-waterline-night.jpg) |
| Camp Fire | [Day](round-36/pc-r36-survey-camp-fire-day.jpg) | [Night](round-36/pc-r36-survey-camp-fire-night.jpg) |
| Camp Front | [Day](round-36/pc-r36-survey-camp-front-day.jpg) | [Night](round-36/pc-r36-survey-camp-front-night.jpg) |
| Camp Side | [Day](round-36/pc-r36-survey-camp-side-day.jpg) | [Night](round-36/pc-r36-survey-camp-side-night.jpg) |
| Club Back Bar | [Day](round-36/pc-r36-survey-club-back-bar-day.jpg) | [Night](round-36/pc-r36-survey-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-36/pc-r36-survey-club-darts-lane-day.jpg) | [Night](round-36/pc-r36-survey-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-36/pc-r36-survey-club-round-table-day.jpg) | [Night](round-36/pc-r36-survey-club-round-table-night.jpg) |
| Farm Jump Field | [Day](round-36/pc-r36-survey-farm-jump-field-day.jpg) | [Night](round-36/pc-r36-survey-farm-jump-field-night.jpg) |
| Farm Paddock | [Day](round-36/pc-r36-survey-farm-paddock-day.jpg) | [Night](round-36/pc-r36-survey-farm-paddock-night.jpg) |
| Farm Riding Trail | [Day](round-36/pc-r36-survey-farm-riding-trail-day.jpg) | [Night](round-36/pc-r36-survey-farm-riding-trail-night.jpg) |
| Farm Shop | [Day](round-36/pc-r36-survey-farm-shop-day.jpg) | [Night](round-36/pc-r36-survey-farm-shop-night.jpg) |
| Farm Stables | [Day](round-36/pc-r36-survey-farm-stables-day.jpg) | [Night](round-36/pc-r36-survey-farm-stables-night.jpg) |
| Farm Stables Trough | [Day](round-36/pc-r36-survey-farm-stables-trough-day.jpg) | [Night](round-36/pc-r36-survey-farm-stables-trough-night.jpg) |
| Fire Engine | [Day](round-36/pc-r36-survey-fire-engine-day.jpg) | [Night](round-36/pc-r36-survey-fire-engine-night.jpg) |
| Fire Engine Side | [Day](round-36/pc-r36-survey-fire-engine-side-day.jpg) | [Night](round-36/pc-r36-survey-fire-engine-side-night.jpg) |
| Fire Lockers | [Day](round-36/pc-r36-survey-fire-lockers-day.jpg) | [Night](round-36/pc-r36-survey-fire-lockers-night.jpg) |
| Fire Outside | [Day](round-36/pc-r36-survey-fire-outside-day.jpg) | [Night](round-36/pc-r36-survey-fire-outside-night.jpg) |
| Fire Pole | [Day](round-36/pc-r36-survey-fire-pole-day.jpg) | [Night](round-36/pc-r36-survey-fire-pole-night.jpg) |
| Home Dance | [Day](round-36/pc-r36-survey-home-dance-day.jpg) | [Night](round-36/pc-r36-survey-home-dance-night.jpg) |
| Park Bus Stop | [Day](round-36/pc-r36-survey-park-bus-stop-day.jpg) | [Night](round-36/pc-r36-survey-park-bus-stop-night.jpg) |
| Pizza Counter | [Day](round-36/pc-r36-survey-pizza-counter-day.jpg) | [Night](round-36/pc-r36-survey-pizza-counter-night.jpg) |
| Pizza Oven | [Day](round-36/pc-r36-survey-pizza-oven-day.jpg) | [Night](round-36/pc-r36-survey-pizza-oven-night.jpg) |
| Pizza Shop Front | [Day](round-36/pc-r36-survey-pizza-shop-front-day.jpg) | [Night](round-36/pc-r36-survey-pizza-shop-front-night.jpg) |
| Pizza Window | [Day](round-36/pc-r36-survey-pizza-window-day.jpg) | [Night](round-36/pc-r36-survey-pizza-window-night.jpg) |
| Toys Castle | [Day](round-36/pc-r36-survey-toys-castle-day.jpg) | [Night](round-36/pc-r36-survey-toys-castle-night.jpg) |
| Toys Claw | [Day](round-36/pc-r36-survey-toys-claw-day.jpg) | [Night](round-36/pc-r36-survey-toys-claw-night.jpg) |
| Toys Claw Side | [Day](round-36/pc-r36-survey-toys-claw-side-day.jpg) | [Night](round-36/pc-r36-survey-toys-claw-side-night.jpg) |
| Toys Entrance | [Day](round-36/pc-r36-survey-toys-entrance-day.jpg) | [Night](round-36/pc-r36-survey-toys-entrance-night.jpg) |
| Toys Train | [Day](round-36/pc-r36-survey-toys-train-day.jpg) | [Night](round-36/pc-r36-survey-toys-train-night.jpg) |
| Toys Train Side | [Day](round-36/pc-r36-survey-toys-train-side-day.jpg) | [Night](round-36/pc-r36-survey-toys-train-side-night.jpg) |
