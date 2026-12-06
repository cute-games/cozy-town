# Cozy Town bug hunt · Round 32

Tested **`766db1485dbcdd563f7d0070ac51749191c3cff2`** on `claude/hunt-codex-fixes`, with the in-game stamp **2026120611**. The requested fallback contains batch 8. At setup, `main` was `d80b5aa` and `claude/hunt-fixes` was `e6eb87c`, with batch 7 still the latest integrated batch. The closing fetch showed `main` at `3956dd1` and `claude/hunt-fixes` at `608080c` (build `2026120612`, Mafia v3 and Darts 2). Batch 8 was still absent from `claude/hunt-fixes`, so the requested fallback remained the tested build. This report and its media are on `claude/hunt-codex`.

Playwright Chromium ran PC **1366×768**, iPad **1180×820** with touch, and sideways iPhone **844×390** with touch. Captures include light and dark themes, winter daylight, and snowy night. The six-player room used independent saves and a local presence relay feeding the game’s normal multiplayer receiver. The relay covers in-game state exchange. Device sizes are emulated. Multiplayer timing was measured locally. Test fixtures staged booked work, seasons, and the arrival position for specific rechecks. Keyboard and touch actions ran through the game’s controls, and the Mafia timers used elapsed time. Local room and beach coordinates are x,z. Severity **1** affects feedback, presentation or resource use, **2** disrupts an ordinary activity, and **3** blocks play or causes lasting loss.

## Fix rechecks, run first

| Original | Outcome | Observation | Evidence |
| --- | --- | --- | --- |
| R30 A01 · Holiday bulb cleanup | **Pass** | The old tree detached after each New Year rollover. All eight tracked private materials, four per tree, emitted one disposal each. Later frames did not dispose any of them again. | [Lit tree](round-32/pc-r32-winter-bulbs-live-0.jpg), [First cleanup](round-32/pc-r32-winter-bulbs-retired-0.jpg), [Second cleanup](round-32/pc-r32-winter-bulbs-retired-1.jpg) |
| R30 B03 · Ceiling lamp and tall item | **Pass** | Both placement orders refused a chandelier and parasol sharing the same spot. The chair-under-chandelier control still placed. Verified on PC, iPad, sideways iPhone. | [Lamp first](round-32/pc-r32-ceiling-lamp-first.jpg), [Tall item first](round-32/ipad-r32-ceiling-item-first.jpg), [Short furniture control](round-32/iphone-r32-ceiling-short-item-control.jpg) |
| R30 B04 · Phone camera after contested bus seat | **Pass** | At the Park and Beach stops, the two sideways phones started in seat 4. One moved to the free seat 0, on the other side. The reseated phone yaw turned 2.36 radians to its new window at both stops. | [Park seat](round-32/iphone-r32-bus-order-dark-park-same-seat.jpg), [Beach seat](round-32/iphone-r32-bus-order-dark-beach-same-seat.jpg), [Staggered seat control](round-32/iphone-r32-bus-order-dark-beach-different-seat.jpg) |
| R30 B02 · Pet Show rival names | **Pass** | Two shared shows kept identical rival names, owners, species and scoring data across both pages. The host privately owned a pet named Teddy in one test and Pepper in the other, matching a seeded town rival. | [iPad host](round-32/ipad-r32-show-npc-0-owner.jpg), [iPhone guest](round-32/iphone-r32-show-npc-0-friend.jpg), [PC guest repeat](round-32/pc-r32-show-npc-1-friend.jpg) |
| R30 B01 · Finish supports in the landing view | **Pass** | The two previously blocked eye-height sightlines on Easy and Medium cleared. The ray test covered two camera headings at each finish, with 12 of 12 rays missing the obby props. The follow-up completed 4 staged rides using the course action. | [Easy centre](round-32/pc-r32-zip-ray-easy-0.jpg), [Medium centre](round-32/ipad-r32-zip-ray-medium-0.jpg), [Phone Medium](round-32/iphone-r32-zip-ray-medium-0.jpg), [Medium ride](round-32/pc-r32-zip-control-ride-medium.jpg) |
| R19 C02 · Two Library shelves | **Pass** | Both entrance-side shelves displayed **Read a book** and each tap showed a book fact. Tested on PC, iPad and sideways iPhone. | [PC west](round-32/pc-r32-library-shelf-west.jpg), [iPad east](round-32/ipad-r32-library-shelf-east.jpg), [iPhone east](round-32/iphone-r32-library-shelf-east.jpg) |
| R10 C04 · Paddock Ride or feed | **Pass** | A licensed rider got both buttons beside two free paddock horses. Feed started the hand-feeding pose, and Ride mounted the same horse. Verified with the PC and both touch profiles. | [PC menu](round-32/pc-r32-paddock-picker-0.jpg), [Touch menu](round-32/ipad-r32-paddock-picker-0.jpg), [Phone mounted](round-32/iphone-r32-paddock-horse-0.jpg) |
| R31 C01 · Simultaneous bar stool claim | **Existing issue** | The fallback still seats both players at the same stool on simultaneous input. The sequential control still shows **Taken by**. | [Observer](round-32/iphone-r32-club-same-stool-2-observer.jpg), [Sequential control](round-32/ipad-r32-club-sequential-taken.jpg) |
| R31 B01 · Host rug edit flicker | **Existing issue** | Putting away an earlier rug and then placing another gave the two overlapping host rugs the same height again. The visitor had separate heights. | [PC host](round-32/pc-r32-baseline-rug-coplanar.jpg), [PC guest](round-32/pc-r32-rugs-after-guest-1.jpg), [iPhone host repeat](round-32/iphone-r32-rugs-after-host-1.jpg) |

## Six-client playthrough

All six clients were online in the same room. Each logged five peers on the tested build. Team A was Camera (PC light), Player (iPhone dark), and Watcher (iPad light). Team B was Fern (iPad light), Pip (iPhone dark), and Ash (iPhone light). Team A remained present while Team B used apartment door 31 and played at the table. Both teams’ presence and shared Mafia IDs were recorded at phase changes.

- **Photographer.** 68 fresh patrol shots recorded different camera angles in daylight and snow after dark. [Fire Station truck bay](round-32/pc-r32-patrol-12-fire-1.jpg), [Fire Station pole at night](round-32/pc-r32-patrol-22-fire-4.jpg), [Toy Store train](round-32/pc-r32-patrol-12-toys-1.jpg), [Toy Store claw at night](round-32/pc-r32-patrol-22-toys-5.jpg), [Pizza oven](round-32/pc-r32-patrol-12-pizza-2.jpg), [Pizza counter at night](round-32/pc-r32-patrol-22-pizza-3.jpg), [Tent from the shore](round-32/pc-r32-patrol-12-beach-4.jpg), [Snowy campfire](round-32/pc-r32-patrol-22-beach-1.jpg).

- **Fire Station.** Used the pole and the bell. The watcher confirmed the player remained standing beside the pole. [Player at the pole](round-32/iphone-r32-town-fire-pole-player.jpg), [Watcher at the pole](round-32/ipad-r32-town-fire-pole-watcher.jpg), [Bell](round-32/ipad-r32-town-fire-bell-watcher.jpg).

- **Toy Store.** Checked the shelves, train table and claw cabinet. Paid for a claw attempt, stopped on each axis, watched the claw drop and returned through the result controls. [Claw moving](round-32/iphone-r32-town-claw-moving-player.jpg), [Watcher view](round-32/ipad-r32-town-claw-moving-watcher.jpg), [Claw result](round-32/iphone-r32-town-claw-result-player.jpg).

- **Pizzeria.** Compared the menu and sales counter, then ran the delivery job from pickup to the address. The watcher had a side view of the carrying pose outside. [Slice purchase](round-32/pc-r32-pizza-slice-receipt.jpg), [Pickup](round-32/iphone-r32-town-pizza-pickup-player.jpg), [Carrying pose from the side](round-32/ipad-r32-town-pizza-pavement-watcher.jpg).

- **Beach camp.** Built the campsite, checked the tent and fire from the other page, roasted a marshmallow and slept in the tent. [Builder](round-32/iphone-r32-town-camp-built-player.jpg), [Guest sees camp](round-32/ipad-r32-town-camp-built-watcher.jpg), [Campfire](round-32/iphone-r32-town-camp-fire-player.jpg), [Watcher sees sleeper](round-32/ipad-r32-town-camp-bed-watcher.jpg).

- **Pet care and phone.** Bought pet food, fed Waffles and opened Quests. [Pet Shop](round-32/iphone-r32-town-pet-shop-player.jpg), [Fed Waffles](round-32/iphone-r32-town-fed-pet.jpg), [Quests](round-32/iphone-r32-town-phone-quests.jpg).

- **Darts.** The player scored 43 across three throws. [Player’s result](round-32/iphone-r32-town-darts-result-player.jpg), [Watcher](round-32/ipad-r32-town-darts-result-watcher.jpg).

- **Dance.** The home-disco practice reached the result, with the other client watching. [iphone-r32-newest-dance-practice-done](round-32/iphone-r32-newest-dance-practice-done.jpg).

- **Delivery.** The job credited a completed handoff. [Player](round-32/iphone-r32-town-pizza-paid-player.jpg), [Observer](round-32/ipad-r32-town-pizza-paid-watcher.jpg).

### Mafia at the table

- **Match 1 · Mafia won.** Fern as Doctor, Pip as Townsfolk, Ash as Townsfolk. 3 verified body taps. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Fern voted out (not Mafia) · 👻 Round 2, night: Nonna Rosa was caught. [ipad-team-b-Fern-r32-newest-g1-result](round-32/ipad-team-b-Fern-r32-newest-g1-result.jpg), [iphone-team-b-Ash-r32-newest-g1-result](round-32/iphone-team-b-Ash-r32-newest-g1-result.jpg), [iphone-team-b-Pip-r32-newest-g1-result](round-32/iphone-team-b-Pip-r32-newest-g1-result.jpg).

- **Match 2 · Mafia won.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. 12 verified body taps. 👻 Round 1, night: Nonna Rosa was caught · 👻 Round 2, night: Paulie Pasta was caught · 👻 Round 3, night: Tony Meatball was caught. [ipad-team-b-Fern-r32-newest-g2-result](round-32/ipad-team-b-Fern-r32-newest-g2-result.jpg), [iphone-team-b-Ash-r32-newest-g2-result](round-32/iphone-team-b-Ash-r32-newest-g2-result.jpg), [iphone-team-b-Pip-r32-newest-g2-result](round-32/iphone-team-b-Pip-r32-newest-g2-result.jpg).

The camera stayed at the seats during active phases. The Doctor and Mafia picker views stayed open when their actions were due, and Mafia teammates saw the hat marker. Ghosts remained in a watcher view after elimination. The Detective was played by a regular in both matches. Body selections were hit-tested against chest and torso meshes with the canvas or touch layer on top. [ipad-team-b-Fern-r32-newest-g1-night-1-Fern-body](round-32/ipad-team-b-Fern-r32-newest-g1-night-1-Fern-body.jpg), [iphone-team-b-Pip-r32-newest-g2-night-1-Pip-body](round-32/iphone-team-b-Pip-r32-newest-g2-night-1-Pip-body.jpg) [ipad-team-b-Fern-r32-newest-g1-vote-1-Fern-body](round-32/ipad-team-b-Fern-r32-newest-g1-vote-1-Fern-body.jpg), [iphone-team-b-Ash-r32-newest-g1-vote-1-Ash-body](round-32/iphone-team-b-Ash-r32-newest-g1-vote-1-Ash-body.jpg) [iphone-team-b-Ash-r32-newest-g1-night-1-Ash-eyes](round-32/iphone-team-b-Ash-r32-newest-g1-night-1-Ash-eyes.jpg), [iphone-team-b-Ash-r32-newest-g1-night-2-Ash-eyes](round-32/iphone-team-b-Ash-r32-newest-g1-night-2-Ash-eyes.jpg).

A separate staged role check verified the Detective’s night body tap and the dawn check marker, plus the Townsfolk’s closed-to-open view. [Detective night](round-32/ipad-r32-role-night-detective.jpg), [Detective dawn](round-32/ipad-r32-role-detective-dawn.jpg), [Townsfolk night](round-32/iphone-r32-role-night-townsfolk.jpg), [Townsfolk dawn](round-32/iphone-r32-role-townsfolk-dawn.jpg).

A ghost was shown the existing vote banner without a vote control. This repeats R26 B04. [iphone-team-b-Pip-r32-newest-g1-vote-1-Pip-ghost-vote](round-32/iphone-team-b-Pip-r32-newest-g1-vote-1-Pip-ghost-vote.jpg).

**Console.** The six profiles reported no uncaught page errors or failed HTTP requests in this playthrough.

## Owner’s stair and side-on walking checks

Player-eye views cover the last steps, the top, and arrival. Apartments by the park uses the shared apartment stairs model. Door 31 enters the Velvet Room level with its hallway. The school hall and classroom doors are on one playable level.

| Stair flight | PC player’s eyes | iPad player’s eyes |
| --- | --- | --- |
| Home 2 | [last steps](round-32/pc-r32-stairs-home-2-last-steps.jpg), [top](round-32/pc-r32-stairs-home-2-top.jpg), [arrival](round-32/pc-r32-stairs-home-2-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-home-2-last-steps.jpg), [top](round-32/ipad-r32-stairs-home-2-top.jpg), [arrival](round-32/ipad-r32-stairs-home-2-arrival.jpg) |
| Home 3 | [last steps](round-32/pc-r32-stairs-home-3-last-steps.jpg), [top](round-32/pc-r32-stairs-home-3-top.jpg), [arrival](round-32/pc-r32-stairs-home-3-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-home-3-last-steps.jpg), [top](round-32/ipad-r32-stairs-home-3-top.jpg), [arrival](round-32/ipad-r32-stairs-home-3-arrival.jpg) |
| Home 4 | [last steps](round-32/pc-r32-stairs-home-4-last-steps.jpg), [top](round-32/pc-r32-stairs-home-4-top.jpg), [arrival](round-32/pc-r32-stairs-home-4-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-home-4-last-steps.jpg), [top](round-32/ipad-r32-stairs-home-4-top.jpg), [arrival](round-32/ipad-r32-stairs-home-4-arrival.jpg) |
| Home 5 | [last steps](round-32/pc-r32-stairs-home-5-last-steps.jpg), [top](round-32/pc-r32-stairs-home-5-top.jpg), [arrival](round-32/pc-r32-stairs-home-5-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-home-5-last-steps.jpg), [top](round-32/ipad-r32-stairs-home-5-top.jpg), [arrival](round-32/ipad-r32-stairs-home-5-arrival.jpg) |
| Home 6 | [last steps](round-32/pc-r32-stairs-home-6-last-steps.jpg), [top](round-32/pc-r32-stairs-home-6-top.jpg), [arrival](round-32/pc-r32-stairs-home-6-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-home-6-last-steps.jpg), [top](round-32/ipad-r32-stairs-home-6-top.jpg), [arrival](round-32/ipad-r32-stairs-home-6-arrival.jpg) |
| Friends Lane home 2 | [last steps](round-32/pc-r32-stairs-guest-home-2-last-steps.jpg), [top](round-32/pc-r32-stairs-guest-home-2-top.jpg), [arrival](round-32/pc-r32-stairs-guest-home-2-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-guest-home-2-last-steps.jpg), [top](round-32/ipad-r32-stairs-guest-home-2-top.jpg), [arrival](round-32/ipad-r32-stairs-guest-home-2-arrival.jpg) |
| Friends Lane home 3 | [last steps](round-32/pc-r32-stairs-guest-home-3-last-steps.jpg), [top](round-32/pc-r32-stairs-guest-home-3-top.jpg), [arrival](round-32/pc-r32-stairs-guest-home-3-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-guest-home-3-last-steps.jpg), [top](round-32/ipad-r32-stairs-guest-home-3-top.jpg), [arrival](round-32/ipad-r32-stairs-guest-home-3-arrival.jpg) |
| Park Apartments 2 | [last steps](round-32/pc-r32-stairs-apartments-2-last-steps.jpg), [top](round-32/pc-r32-stairs-apartments-2-top.jpg), [arrival](round-32/pc-r32-stairs-apartments-2-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-apartments-2-last-steps.jpg), [top](round-32/ipad-r32-stairs-apartments-2-top.jpg), [arrival](round-32/ipad-r32-stairs-apartments-2-arrival.jpg) |
| Park Apartments 3 | [last steps](round-32/pc-r32-stairs-apartments-3-last-steps.jpg), [top](round-32/pc-r32-stairs-apartments-3-top.jpg), [arrival](round-32/pc-r32-stairs-apartments-3-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-apartments-3-last-steps.jpg), [top](round-32/ipad-r32-stairs-apartments-3-top.jpg), [arrival](round-32/ipad-r32-stairs-apartments-3-arrival.jpg) |
| Vet 2 | [last steps](round-32/pc-r32-stairs-vet-2-last-steps.jpg), [top](round-32/pc-r32-stairs-vet-2-top.jpg), [arrival](round-32/pc-r32-stairs-vet-2-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-vet-2-last-steps.jpg), [top](round-32/ipad-r32-stairs-vet-2-top.jpg), [arrival](round-32/ipad-r32-stairs-vet-2-arrival.jpg) |
| Pet Shop 2 | [last steps](round-32/pc-r32-stairs-pet-shop-2-last-steps.jpg), [top](round-32/pc-r32-stairs-pet-shop-2-top.jpg), [arrival](round-32/pc-r32-stairs-pet-shop-2-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-pet-shop-2-last-steps.jpg), [top](round-32/ipad-r32-stairs-pet-shop-2-top.jpg), [arrival](round-32/ipad-r32-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | [last steps](round-32/pc-r32-stairs-pet-shop-3-last-steps.jpg), [top](round-32/pc-r32-stairs-pet-shop-3-top.jpg), [arrival](round-32/pc-r32-stairs-pet-shop-3-arrival.jpg) | [last steps](round-32/ipad-r32-stairs-pet-shop-3-last-steps.jpg), [top](round-32/ipad-r32-stairs-pet-shop-3-top.jpg), [arrival](round-32/ipad-r32-stairs-pet-shop-3-arrival.jpg) |

**Open at the top** on both Pet Shop stair flights, with the next storey visible before arrival. **Window and wall ahead before the fade** on home floors 2–6, the two Park Apartments flights, and the Vet and Friends Lane landings. Each destination is open after the fade. This repeats the owner’s existing R23 stair sightline issue. The old black wedge on home floors 3–6 was absent. The Flower Shop, Market, Toy Store, Library, Clothes Shop, Salon, Café, Pizzeria, Bakery and Ice Cream Shop had no upper-floor action. The Fire Station has a separate pole. [School hall](round-32/pc-r32-stairs-school-hall.jpg), [History classroom](round-32/ipad-r32-stairs-school-history.jpg), [Door 31](round-32/pc-r32-apartment-door-31.jpg), [Velvet Room arrival](round-32/ipad-r32-velvet-door-31-arrival.jpg), [Flower Shop control](round-32/ipad-r32-stairs-control-flowers.jpg), [Fire Station control](round-32/pc-r32-stairs-control-fire.jpg).

**Side-on walking.** The iPad watcher recorded alternating arm and leg swing. Arms swung from -0.44 to 0.44 rad and legs from -0.55 to 0.55 rad, with 3.1 cm of torso bob. The follow camera recorded the remote body turn by 80°. The sidestep used the sideways leg axis and the sprint stepped faster than the walk. [Player walk and turn](round-32/gait-close-W.webm), [Sidestep](round-32/gait-close-D.webm), [Sprint](round-32/gait-close-run.webm).

- **Club regular.** Partial stride samples show alternating arms and feet, with a small torso bob. [Side-on film](round-32/side-club-regular.webm).

- **Town pedestrian.** Partial stride samples show alternating arms and feet, with a small torso bob. [Side-on film](round-32/side-townsfolk.webm).

- **Town friend.** Partial stride samples show alternating arms and feet, with a small torso bob. [Side-on film](round-32/side-town-friend.webm).

## Confirmed findings

| ID | Severity | Where | Reproduction and follow-up | Screenshot |
| --- | ---: | --- | --- | --- |
| A01 | 1 | Toy Store, facing the door from `(0.35, 1.35)` | The two merged prop draws sent **16,108 triangles**, all 16,108 outside the main camera’s frustum. The sideways iPhone repeat excluded 16,100. From the wall displays the same geometry had visible pieces. This sample excludes animated capsules and train pieces from the counted batch. | [PC door view](round-32/pc-r32-toy-offscreen-exit.jpg), [Phone door view](round-32/iphone-r32-toy-offscreen-exit.jpg), [PC facing displays](round-32/pc-r32-toy-offscreen-shelves.jpg) |
| B01 | 1 | Fire Station, engine cab `(-2.60, 0.70)`, front aisle near `(−2.43, 3.25)` | The cab has blue side windows, but the whole forward face is a solid red slab. The glass block ends 5 cm behind the front of the cab. The front views show no windshield. The same geometry appeared from the front and sides in daylight and after dark on PC and iPhone. | [PC front](round-32/pc-r32-fire-cab-front-0.jpg), [PC side](round-32/pc-r32-fire-cab-side-0.jpg), [iPhone front repeat](round-32/iphone-r32-fire-cab-front-1.jpg) |
| C01 | 1 | Fire Station, just in front of the pole `(3.65, −0.70)` | Tapping **Slide down the fire pole** plays the success message, while character position, camera height, and ride state stay unchanged. I sampled 50 game updates per activation. The daytime and after-dark iPad and sideways iPhone passes reproduced it. The bell control did ring. | [iPad before](round-32/ipad-r32-fire-pole-before-0.jpg), [iPad after](round-32/ipad-r32-fire-pole-after-0.jpg), [iPhone repeat](round-32/iphone-r32-fire-pole-after-1.jpg), [Bell control](round-32/ipad-r32-fire-bell-0.jpg) |
| C02 | 2 | Beach campsite, guest berth `(−25.75, 6.47)` | Build the campsite, let a friend go to sleep, then close the builder’s tab. The guest remains in the sleeping pose at the same position, but the tent and its collision disappear on the guest’s own client. Reproduced on the iPad and sideways iPhone. The tent was present before the disconnect in both cases. | [iPad before](round-32/ipad-r32-camp-guest-tent-before-1.jpg), [iPad after](round-32/ipad-r32-camp-guest-tent-builder-gone-1.jpg), [iPhone before](round-32/iphone-r32-camp-guest-tent-before-2.jpg), [iPhone repeat](round-32/iphone-r32-camp-guest-tent-builder-gone-2.jpg) |
| C03 | 2 | Beach campsite, both sleep slots near `(−25.75, 6.00)` | Three players use the tent one at a time. The first takes one berth and the next two lie at the exact same x,z in the other berth. The third player sees **Good night!** and the second player stays in the bed. Swapping the second and third players reproduced it, with presence synchronized between each tap. The Wake up control freed all three players in the follow-up. | [Third player](round-32/ipad-r32-camp-sleep-bed-2.jpg), [Second player](round-32/iphone-r32-camp-sleep-second-sees-third.jpg), [Swapped roles](round-32/iphone-r32-camp-sleep-repeat-guest.jpg), [Wake up control](round-32/pc-r32-camp-sleep-wake-control.jpg) |
| C04 | 2 | Apartments by the park, floor 3 door 31 `(−6.50, −0.40)` | Carry a pizza for another address. Door 31 replaces **Enter the Velvet Room** with **Knock and deliver**. Pressing it stages a wrong-address knock instead of letting the carrier enter the club. The assigned delivery still works. After handing it off, the same door takes the player into the club. Repeated on PC and sideways iPhone with a live delivery. | [PC wrong action](round-32/pc-r32-pizza-club-door-carry.jpg), [PC wrong address cutscene](round-32/pc-r32-pizza-club-wrong-delivery.jpg), [Phone repeat](round-32/iphone-r32-pizza-club-door-carry.jpg), [Phone entry after delivery](round-32/iphone-r32-pizza-club-entered-after.jpg) |

**Confirmed new findings** A 1 · B 1 · C 4.

## Suggested fix order

| Priority | ID | Likely cause and change |
| ---: | --- | --- |
| 1 | C02 | `js/02-world.js` · `campOn`, `busTick`. Keep the camp in the local scene while the guest occupies it, and keep remote occupancy valid until everyone leaves the tent. |
| 2 | C04 | `js/02-world.js` · `mfDoor` and `buildAptFloor`. Give a delivery precedence at door 31 only if the active order is addressed to that building and flat. |
| 3 | C03 | `js/02-world.js` · `tentSleep`. Check both berth positions and show that the tent is full. Resolve near-simultaneous claims consistently as a separate path. |
| 4 | A01 | `js/02-world.js` · `buildToyStore`, `toyShelf`, `buildClaw`. Bake the shelves, train table and cabinet as separately cullable groups. Preserve the exposed faces and silhouettes. |
| 5 | C01 | `js/02-world.js` · `buildFireStation` pole callback. Give the pole a short approach and descent, or label it as a pretend slide at floor level. |
| 6 | B01 | `js/01-models.js` · `fireTruck`. Use a separate blue windshield on the front plane of the red cab, keeping the side panes recessed and separated from the outline hull. |

## Self-review

Every retained finding had a second reproduction or a working control. The view and live state were checked together for the camp, club entrance and fire pole. I kept existing reports on the Toy Store train spacing, the claw’s previous spectator behavior, beach shore batches, bar stool contention and host rugs in the earlier rounds. For the new geometry item, a triangle counts as fully excluded only if all three points are outside the same clip plane. NPC rival names and scores were compared separately from the expected local “you” formatting.

## Lag and geometry

Each window ran for at least 5 seconds and counted only `requestAnimationFrame` callbacks that drew the main camera. The renderer used SwiftShader at device-pixel ratio 1. Six-player and other test sessions shared this machine during PC captures, so the numbers describe the test machine rather than physical PC, iPad or iPhone speed. Triangles and draws below come from the ranked main-camera frame, and textures are loaded resources.

| Scene | Profile | FPS | Seconds | Frames | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Fire Station, truck bay | PC | 0.68 ✓ | 5.92 | 4 | 3,170 | 13 | 28 | [View](round-32/pc-perf-r32-fire-truck.jpg) |
| Fire Station, truck bay · iPad | iPad | 1.22 ✓ | 5.72 | 7 | 3,158 | 12 | 28 | [View](round-32/ipad-perf-r32-fire-truck-ipad.jpg) |
| Fire Station, pole and lockers | PC | 1.12 ✓ | 5.37 | 6 | 3,156 | 11 | 28 | [View](round-32/pc-perf-r32-fire-pole.jpg) |
| Fire Station, entrance wall | PC | 0.98 ✓ | 5.10 | 5 | 3,168 | 12 | 28 | [View](round-32/pc-perf-r32-fire-exit.jpg) |
| Fire Station, entrance wall · sideways iPhone | iPhone | 2.18 ✓ | 5.05 | 11 | 3,180 | 13 | 28 | [View](round-32/iphone-perf-r32-fire-exit-iphone.jpg) |
| Toy Store, claw cabinet | PC | 0.57 ✓ | 7.02 | 4 | 25,362 | 74 | 32 | [View](round-32/pc-perf-r32-toy-claw.jpg) |
| Toy Store, claw cabinet · iPad | iPad | 0.58 ✓ | 5.18 | 3 | 24,822 | 60 | 32 | [View](round-32/ipad-perf-r32-toy-claw-ipad.jpg) |
| Toy Store, model train | PC | 0.91 ✓ | 5.48 | 5 | 17,424 | 37 | 32 | [View](round-32/pc-perf-r32-toy-train.jpg) |
| Toy Store, facing the door | PC | 0.74 ✓ | 5.38 | 4 | 16,864 | 19 | 32 | [View](round-32/pc-perf-r32-toy-exit.jpg) |
| Toy Store, facing the door · sideways iPhone | iPhone | 3.34 ✓ | 5.08 | 17 | 16,576 | 13 | 29 | [View](round-32/iphone-perf-r32-toy-exit-iphone.jpg) |
| Toy Store, wall display | PC | 0.47 ✓ | 6.32 | 3 | 17,070 | 25 | 33 | [View](round-32/pc-perf-r32-toy-shelves.jpg) |
| Toy Store, wall display · sideways iPhone | iPhone | 1.66 ✓ | 5.43 | 9 | 17,622 | 25 | 30 | [View](round-32/iphone-perf-r32-toy-shelves-iphone.jpg) |
| Pizzeria, oven | PC | 1.05 ✓ | 5.72 | 6 | 5,492 | 28 | 36 | [View](round-32/pc-perf-r32-pizza-oven.jpg) |
| Pizzeria, oven · iPad | iPad | 1.45 ✓ | 5.52 | 8 | 5,468 | 26 | 35 | [View](round-32/ipad-perf-r32-pizza-oven-ipad.jpg) |
| Pizzeria, menu and counter | PC | 1.63 ✓ | 5.52 | 9 | 5,662 | 30 | 37 | [View](round-32/pc-perf-r32-pizza-counter.jpg) |
| Pizzeria, menu and counter · sideways iPhone | iPhone | 2.19 ✓ | 5.03 | 11 | 5,662 | 30 | 34 | [View](round-32/iphone-perf-r32-pizza-counter-iphone.jpg) |
| Pizzeria, facing the door | PC | 1.07 ✓ | 5.60 | 6 | 4,292 | 13 | 37 | [View](round-32/pc-perf-r32-pizza-exit.jpg) |
| Pizzeria, facing the door · sideways iPhone | iPhone | 3.45 ✓ | 5.22 | 18 | 4,292 | 13 | 34 | [View](round-32/iphone-perf-r32-pizza-exit-iphone.jpg) |
| Pizzeria, pavement at night | PC | 0.12 ✓ | 17.02 | 2 | 236,888 | 78 | 46 | [View](round-32/pc-perf-r32-pizza-pavement.jpg) |
| Beach camp, tent entrance | PC | 0.30 ✓ | 10.08 | 3 | 35,244 | 30 | 47 | [View](round-32/pc-perf-r32-camp-tent.jpg) |
| Beach camp, tent entrance · sideways iPhone | iPhone | 0.73 ✓ | 5.52 | 4 | 35,244 | 30 | 36 | [View](round-32/iphone-perf-r32-camp-tent-iphone.jpg) |
| Beach camp, fire circle | PC | 0.33 ✓ | 5.98 | 2 | 39,061 | 41 | 49 | [View](round-32/pc-perf-r32-camp-fire.jpg) |
| Beach camp, fire circle · iPad | iPad | 0.60 ✓ | 5.03 | 3 | 40,173 | 44 | 39 | [View](round-32/ipad-perf-r32-camp-fire-ipad.jpg) |
| Beach camp, facing the shore | PC | 0.79 ✓ | 6.37 | 5 | 53,713 | 87 | 51 | [View](round-32/pc-perf-r32-camp-surf.jpg) |
| Velvet Room, Mafia table | PC | 0.49 ✓ | 6.08 | 3 | 49,168 | 397 | 67 | [View](round-32/pc-perf-r32-club-mafia.jpg) |
| Velvet Room, darts lane | PC | 0.68 ✓ | 5.88 | 4 | 20,948 | 15 | 67 | [View](round-32/pc-perf-r32-club-darts.jpg) |
| Library, entrance-side shelves | PC | 0.57 ✓ | 5.30 | 3 | 22,368 | 12 | 68 | [View](round-32/pc-perf-r32-library-shelf.jpg) |
| Farm, horse paddock | PC | 0.10 ✓ | 19.25 | 2 | 137,379 | 295 | 69 | [View](round-32/pc-perf-r32-farm-paddock.jpg) |
| Tree Park, Easy finish | PC | 0.63 ✓ | 6.32 | 4 | 109,327 | 24 | 69 | [View](round-32/pc-perf-r32-treepark-finish.jpg) |
| Pet Shop, food and toys | PC | 0.30 ✓ | 10.15 | 3 | 86,774 | 351 | 70 | [View](round-32/pc-perf-r32-petshop.jpg) |

The slowest measured window was **Farm, horse paddock** at **0.10 rendered FPS** (2 frames over 19.25 seconds).

The highest triangle sample was **Pizzeria, pavement at night** with **236,888 triangles** and **78 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **25,670 triangles**. The camera frustum contained about **89,587 triangles** on shadow casters and **2** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

**Geometry candidates**

- **Fire Station.** Preserve the truck’s cab and wheel silhouette. Cull the truck as a separate unit from the wall fittings. Check the faces hidden behind the lockers and inside bumper joins before removing them.
- **Toy Store.** Separate front furniture, the three shelves and the train table so the door-facing view can cull whole displays. Reduce unused faces under the shelves and inside the cabinet. For tiny capsule parts, compare a lower segment count at the actual cabinet distance and keep their visible outlines.
- **Pizzeria.** Keep the oven dome silhouette and menu graphic. Give the oven, counter and dining furniture separate bounds for culling. Small topping cylinders and hidden faces between stacked pizza boxes are reasonable simplification candidates.
- **Beach camp.** Keep near tent seams, fire silhouette, and the two-triangle sea and foam planes. Partition the pier, kiosk, dunes and court, and simplify distant palms. Batch repeated rocks and firewood for draw efficiency. The off-camera beach batch is already tracked in R24 A01.
- **Club, library and farm.** Keep the nearest characters and exposed furniture silhouettes. Reuse repeated pet parts, simplify distant animal and tree details and split batches with large bounds so they can be culled by room or location.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Fire Station, truck bay · 3,170 triangles in the ranked frame</summary>

View `fire (-0.48, 2.40)` at 12:12. Sources include `js/02-world.js buildFireStation / fireTruck`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,632 triangles on visible shadow casters. Largest estimated groups were fire (3,098 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-fire-truck.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 0.00, 0.00, 0.00 | 1,560 | 1 | 1,560 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 0.00, 0.00, 0.00 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.63, 1.48, 2.40 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.44, 1.45, 2.27 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.62, 1.34, 2.67 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.17, 1.32, 2.38 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.40, 1.54, 2.50 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.40, 1.33, 2.51 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Station, truck bay · iPad · 3,158 triangles in the ranked frame</summary>

View `fire (-0.48, 2.40)` at 12:12. Sources include `js/02-world.js buildFireStation / fireTruck`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,620 triangles on visible shadow casters. Largest estimated groups were fire (3,098 triangles), player body (60 triangles). [Screenshot](round-32/ipad-perf-r32-fire-truck-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 0.00, 0.00, 0.00 | 1,560 | 1 | 1,560 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 0.00, 0.00, 0.00 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.63, 1.48, 2.40 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.44, 1.45, 2.27 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.62, 1.34, 2.67 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.40, 1.54, 2.50 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.40, 1.33, 2.50 | 12 | 1 | 12 | Already low polygon. |
| 10 | fire root · Plane | 12.00 × 9.00 × 0.00 | 0.00, 0.00, 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Fire Station, pole and lockers · 3,156 triangles in the ranked frame</summary>

View `fire (2.40, -0.78)` at 22:11. Sources include `js/02-world.js buildFireStation`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,620 triangles on visible shadow casters. Largest estimated groups were fire (3,096 triangles), player body (60 triangles). [Screenshot](round-32/pc-perf-r32-fire-pole.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 0.00, 0.00, 0.00 | 1,560 | 1 | 1,560 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 0.00, 0.00, 0.00 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 2.51, 1.45, -0.80 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 2.33, 1.47, -0.94 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 2.52, 1.34, -0.50 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 2.31, 1.33, -0.68 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 2.31, 1.54, -0.69 | 12 | 1 | 12 | Already low polygon. |
| 10 | fire root · Plane | 12.00 × 9.00 × 0.00 | 0.00, 0.00, 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Fire Station, entrance wall · 3,168 triangles in the ranked frame</summary>

View `fire (0.00, 1.70)` at 12:12. Sources include `js/02-world.js buildFireStation`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,620 triangles on visible shadow casters. Largest estimated groups were fire (3,108 triangles), player body (60 triangles). [Screenshot](round-32/pc-perf-r32-fire-exit.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 0.00, 0.00, 0.00 | 1,560 | 1 | 1,560 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 0.00, 0.00, 0.00 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.10, 1.45, 1.78 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.13, 1.48, 1.78 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 1.55 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 1.57 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.01, 1.54, 1.57 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildFireStation, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 0.00, 0.00, 0.00 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Station, entrance wall · sideways iPhone · 3,180 triangles in the ranked frame</summary>

View `fire (0.00, 1.70)` at 12:12. Sources include `js/02-world.js buildFireStation`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,632 triangles on visible shadow casters. Largest estimated groups were fire (3,108 triangles), player body (72 triangles). [Screenshot](round-32/iphone-perf-r32-fire-exit-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 0.00, 0.00, 0.00 | 1,560 | 1 | 1,560 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 0.00, 0.00, 0.00 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.10, 1.45, 1.78 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.13, 1.48, 1.78 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.28, 1.32, 1.55 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 1.55 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 1.57 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.02, 1.54, 1.57 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store, claw cabinet · 25,362 triangles in the ranked frame</summary>

View `toys (-3.10, -0.28)` at 12:12. Sources include `js/02-world.js buildToyStore / buildClaw / clawAdd`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,294 triangles on visible shadow casters. Largest estimated groups were toys (22,864 triangles), Group (2,426 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-toy-claw.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | -4.60, 1.10, 0.20 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | -4.60, 1.10, 0.20 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.17, 1.10, -1.50 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.53, 1.10, -1.63 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.83, 1.10, -1.71 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.08, 1.10, -1.67 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.95, 1.10, -1.85 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.96, 1.10, -2.03 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Toy Store, claw cabinet · iPad · 24,822 triangles in the ranked frame</summary>

View `toys (-3.10, -0.28)` at 12:12. Sources include `js/02-world.js buildToyStore / buildClaw / clawAdd`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,982 triangles on visible shadow casters. Largest estimated groups were toys (22,864 triangles), Group (1,898 triangles), player body (60 triangles). [Screenshot](round-32/ipad-perf-r32-toy-claw-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | -4.60, 1.10, 0.20 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | -4.60, 1.10, 0.20 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.11, 1.10, -1.58 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.30, 1.10, -1.52 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.19, 1.10, -1.33 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.89, 1.10, -1.77 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.86, 1.10, -1.96 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.08, 1.10, -1.88 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Toy Store, model train · 17,424 triangles in the ranked frame</summary>

View `toys (4.80, 0.72)` at 12:12. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,466 triangles on visible shadow casters. Largest estimated groups were toys (16,624 triangles), Group (432 triangles), player body (368 triangles). [Screenshot](round-32/pc-perf-r32-toy-train.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 4.74, 1.22, 0.79 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore scene group · baked mesh | 0.60 × 0.51 × 0.54 | 0.05, 1.27, 1.53 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 4.66, 1.33, 0.73 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 4.83, 1.33, 0.87 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 0.05, 1.27, 1.53 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildToyStore scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 0.32, 1.22, 1.73 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Toy Store, facing the door · 16,864 triangles in the ranked frame</summary>

View `toys (0.35, 1.35)` at 12:12. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,098 triangles on visible shadow casters. Largest estimated groups were toys (16,504 triangles), Group (288 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-toy-exit.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore scene group · baked mesh | 0.60 × 0.51 × 0.54 | 0.05, 1.27, 1.53 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 0.05, 1.27, 1.53 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 0.32, 1.22, 1.73 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildToyStore scene group · baked mesh | 0.13 × 0.51 × 0.15 | 0.32, 1.22, 1.73 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.46, 1.49, 1.45 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.24, 1.45, 1.42 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store, facing the door · sideways iPhone · 16,576 triangles in the ranked frame</summary>

View `toys (0.35, 1.35)` at 12:12. Sources include `js/02-world.js buildToyStore`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,906 triangles on visible shadow casters. Largest estimated groups were toys (16,504 triangles), player body (72 triangles). [Screenshot](round-32/iphone-perf-r32-toy-exit-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.49, 1.47, 1.45 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.26, 1.45, 1.43 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.11, 1.34, 1.17 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.64, 1.32, 1.23 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.38, 1.54, 1.22 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.37, 1.33, 1.22 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store, wall display · 17,070 triangles in the ranked frame</summary>

View `toys (0.00, -2.05)` at 12:12. Sources include `js/02-world.js buildToyStore / toyShelf`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,206 triangles on visible shadow casters. Largest estimated groups were toys (16,494 triangles), Group (504 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-toy-shelves.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / toyShelf, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / toyShelf, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / toyShelf, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / toyShelf scene group · baked mesh | 0.64 × 0.81 × 0.55 | -1.12, 1.18, -3.30 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / toyShelf scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | -1.12, 1.18, -3.30 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / toyShelf, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / toyShelf scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -1.12, 1.13, -2.99 | 24 | 2 | 24 | Already low polygon. |
| 8 | buildToyStore / toyShelf scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | -1.12, 0.67, -3.19 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildToyStore / toyShelf scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | -1.12, 0.67, -3.41 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildToyStore / toyShelf scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -1.12, 1.13, -3.61 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Toy Store, wall display · sideways iPhone · 17,622 triangles in the ranked frame</summary>

View `toys (0.00, -2.05)` at 12:12. Sources include `js/02-world.js buildToyStore / toyShelf`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,482 triangles on visible shadow casters. Largest estimated groups were toys (16,494 triangles), Group (1,056 triangles), player body (72 triangles). [Screenshot](round-32/iphone-perf-r32-toy-shelves-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / toyShelf, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / toyShelf, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / toyShelf scene group · baked mesh | 0.62 × 0.56 × 0.71 | -2.01, 1.06, -3.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / toyShelf scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | -2.01, 1.06, -3.30 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / toyShelf, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / toyShelf, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / toyShelf scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | -2.01, 0.02, -3.30 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / toyShelf scene group · baked mesh | 0.72 × 0.72 × 0.72 | -2.01, 0.02, -3.30 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore / toyShelf scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -2.01, 1.01, -3.02 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildToyStore / toyShelf scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | -2.01, 0.61, -3.20 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizzeria, oven · 5,492 triangles in the ranked frame</summary>

View `pizza (4.40, -0.79)` at 12:12. Sources include `js/02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,084 triangles on visible shadow casters. Largest estimated groups were pizza (4,210 triangles), Group (1,210 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-pizza-oven.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 1.75, 1.05, -3.80 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 1.91, 0.62, -3.90 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizzeria, oven · iPad · 5,468 triangles in the ranked frame</summary>

View `pizza (4.40, -0.79)` at 12:12. Sources include `js/02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,060 triangles on visible shadow casters. Largest estimated groups were pizza (4,210 triangles), Group (1,210 triangles), player body (48 triangles). [Screenshot](round-32/ipad-perf-r32-pizza-oven-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 1.75, 1.05, -3.80 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 1.91, 0.62, -3.90 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizzeria, menu and counter · 5,662 triangles in the ranked frame</summary>

View `pizza (0.00, 1.90)` at 12:12. Sources include `js/02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,084 triangles on visible shadow casters. Largest estimated groups were pizza (4,380 triangles), Group (1,210 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-pizza-counter.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.29, 1.05, -3.91 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizzeria, menu and counter · sideways iPhone · 5,662 triangles in the ranked frame</summary>

View `pizza (0.00, 1.90)` at 12:12. Sources include `js/02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,084 triangles on visible shadow casters. Largest estimated groups were pizza (4,380 triangles), Group (1,210 triangles), player body (72 triangles). [Screenshot](round-32/iphone-perf-r32-pizza-counter-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.28, 1.05, -3.87 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizzeria, facing the door · 4,292 triangles in the ranked frame</summary>

View `pizza (0.00, 1.70)` at 12:12. Sources include `js/02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,560 triangles on visible shadow casters. Largest estimated groups were pizza (4,220 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-pizza-exit.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.15, 1.48, 1.78 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.08, 1.45, 1.78 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.26, 1.34, 1.55 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.28, 1.32, 1.55 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.01, 1.54, 1.57 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.01, 1.33, 1.57 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizzeria, facing the door · sideways iPhone · 4,292 triangles in the ranked frame</summary>

View `pizza (0.00, 1.70)` at 12:12. Sources include `js/02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,560 triangles on visible shadow casters. Largest estimated groups were pizza (4,220 triangles), player body (72 triangles). [Screenshot](round-32/iphone-perf-r32-pizza-exit-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,488 | 1 | 2,488 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.12, 1.49, 1.78 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.10, 1.45, 1.78 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 1.55 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.28, 1.32, 1.55 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.02, 1.54, 1.57 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 1.57 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizzeria, pavement at night · 236,888 triangles in the ranked frame</summary>

View `city (54.90, 8.90)` at 22:11. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 89,587 triangles on visible shadow casters. Largest estimated groups were city (158,426 triangles), hills and far trees (53,356 triangles), Tree Park (18,788 triangles). [Screenshot](round-32/pc-perf-r32-pizza-pavement.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 0.00, 0.00, 0.00 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 0.00, 0.00, 0.00 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach camp, tent entrance · 35,244 triangles in the ranked frame</summary>

View `beach (-23.56, 6.03)` at 22:11. Sources include `js/02-world.js busStopBeach / buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 13,086 triangles on visible shadow casters. Largest estimated groups were beach (34,420 triangles), Mesh (624 triangles), player body (200 triangles). [Screenshot](round-32/pc-perf-r32-camp-tent.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / buildBeach, batch 4 · baked mesh outline | 168.75 × 50.78 × 490.91 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / buildBeach, batch 4 · baked mesh | 167.84 × 49.88 × 489.14 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | busStopBeach / buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | -23.56, 1.50, 6.03 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | busStopBeach / buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 0.00, 0.00, 0.00 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach camp, tent entrance · sideways iPhone · 35,244 triangles in the ranked frame</summary>

View `beach (-23.56, 6.03)` at 22:11. Sources include `js/02-world.js busStopBeach / buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 13,086 triangles on visible shadow casters. Largest estimated groups were beach (34,420 triangles), Mesh (624 triangles), player body (200 triangles). [Screenshot](round-32/iphone-perf-r32-camp-tent-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / buildBeach, batch 4 · baked mesh outline | 160.76 × 49.78 × 465.68 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / buildBeach, batch 4 · baked mesh | 159.85 × 48.88 × 463.91 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | busStopBeach / buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | -23.56, 1.50, 6.03 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | busStopBeach / buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 0.00, 0.00, 0.00 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach camp, fire circle · 39,061 triangles in the ranked frame</summary>

View `beach (-20.95, 7.77)` at 22:11. Sources include `js/02-world.js busStopBeach / buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 15,122 triangles on visible shadow casters. Largest estimated groups were beach (38,237 triangles), Mesh (624 triangles), player body (200 triangles). [Screenshot](round-32/pc-perf-r32-camp-fire.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / buildBeach, batch 4 · baked mesh outline | 168.75 × 50.78 × 490.91 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / buildBeach, batch 4 · baked mesh | 167.84 × 49.88 × 489.14 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | busStopBeach / buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach camp, fire circle · iPad · 40,173 triangles in the ranked frame</summary>

View `beach (-20.95, 7.77)` at 22:11. Sources include `js/02-world.js busStopBeach / buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 15,276 triangles on visible shadow casters. Largest estimated groups were beach (39,349 triangles), Mesh (624 triangles), player body (200 triangles). [Screenshot](round-32/ipad-perf-r32-camp-fire-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / buildBeach, batch 4 · baked mesh outline | 170.41 × 49.38 × 478.80 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / buildBeach, batch 4 · baked mesh | 169.49 × 48.48 × 477.03 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | busStopBeach / buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach camp, facing the shore · 53,713 triangles in the ranked frame</summary>

View `beach (-23.45, 7.90)` at 22:11. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 18,980 triangles on visible shadow casters. Largest estimated groups were beach (53,029 triangles), Mesh (624 triangles), player body (60 triangles). [Screenshot](round-32/pc-perf-r32-camp-surf.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 168.75 × 50.78 × 490.91 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 167.84 × 49.88 × 489.14 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet Room, Mafia table · 49,168 triangles in the ranked frame</summary>

View `mafia (0.05, 3.05)` at 22:11. Sources include `js/09-mainloop.js buildMafia / mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 11 glow or transparent meshes and 12,644 triangles on visible shadow casters. Largest estimated groups were mafia (40,418 triangles), mafia items (8,678 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-club-mafia.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 7.40, 1.10, -6.50 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 1.50, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Velvet Room, darts lane · 20,948 triangles in the ranked frame</summary>

View `mafia (8.80, -7.12)` at 22:11. Sources include `js/09-mainloop.js mfBuildRooms / mfMDart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,452 triangles on visible shadow casters. Largest estimated groups were mafia (20,898 triangles), player body (48 triangles), mafia items (2 triangles). [Screenshot](round-32/pc-perf-r32-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfMDart, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfMDart, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfMDart, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfMDart, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfMDart, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfMDart, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.88, 1.45, -7.21 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 8.65, 1.48, -7.21 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 8.79, 1.33, -6.99 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 8.79, 1.54, -6.99 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library, entrance-side shelves · 22,368 triangles in the ranked frame</summary>

View `library (-3.90, 1.20)` at 12:12. Sources include `js/02-world.js buildLibrary / bookcase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,284 triangles on visible shadow casters. Largest estimated groups were library (22,296 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-library-shelf.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 0.00, 0.00, 0.00 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 0.00, 0.00, 0.00 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.98, 1.48, 1.33 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.98, 1.45, 1.10 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.75, 1.34, 1.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.75, 1.32, 0.92 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.77, 1.54, 1.18 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.77, 1.33, 1.19 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Farm, horse paddock · 137,379 triangles in the ranked frame</summary>

View `city (-113.00, -107.00)` at 12:12. Sources include `js/02-world.js buildFarm / farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 25,470 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (50,357 triangles), farm static (23,592 triangles). [Screenshot](round-32/pc-perf-r32-farm-paddock.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 0.00, 0.00, 0.00 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Park, Easy finish · 109,327 triangles in the ranked frame</summary>

View `city (124.25, -37.32)` at 12:12. Sources include `js/09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 11,704 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (39,605 triangles), Tree Park (17,698 triangles). [Screenshot](round-32/pc-perf-r32-treepark-finish.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 0.00, 0.00, 0.00 | 2,886 | 1 | 2,886 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Shop, food and toys · 86,774 triangles in the ranked frame</summary>

View `pets (0.00, 3.38)` at 12:12. Sources include `js/02-world.js buildPetShop / buildActors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 30,440 triangles on visible shadow casters. Largest estimated groups were Group (45,036 triangles), pets (41,666 triangles), player body (72 triangles). [Screenshot](round-32/pc-perf-r32-petshop.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildPetShop / buildActors scene group · baked mesh | 0.66 × 0.63 × 0.60 | -2.62, 0.98, -1.53 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPetShop / buildActors scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | -2.62, 0.98, -1.53 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.39, 3.94, -2.97 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.57, 4.08, -3.00 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.45, 4.09, -3.14 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>
