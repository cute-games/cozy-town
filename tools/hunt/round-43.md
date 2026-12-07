# Cozy Town bug hunt · Round 43

Played **2026120628**, commit **ebdc9d53**. The later hunt-branch tip eff9965b changed the handoff and hunt log metadata. Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays use both themes, daylight, night and winter snow. Test saves prepared dates, cash and eligibility. Camera poses were staged for repeated measurements. Player actions used the game controls.

**New findings** · 1 lag · 2 scuff · 1 not working.

## VERIFY

| Check | Result | Evidence |
| --- | --- | --- |
| R42 B01 · Snow on the town hills | Verified against build 2026120626 at the same four cameras. 5/8 isolated views were pixel-identical. The largest remaining shift was 1 level in an RGB channel. The snowy crown and slope shading match again. | [PC](round-43/pc-r43-hills-farm-snow-day-new-isolated.png) · [PC](round-43/pc-r43-hills-farm-snow-day-old-town-isolated.png) · [PC](round-43/pc-r43-hills-high-tree-park-snow-night-new-isolated.png) · [PC](round-43/pc-r43-hills-high-tree-park-snow-night-old-town-isolated.png) |
| R42 C01 · Saved two-room Designer order | Each run loaded a saved apartment order with Room 2 empty. Opened both directions from the decoration bar, furnished both rooms, submitted the job and checked the wallet against the displayed pay. See the table below. | [iPad](round-43/ipad-r43-two-room-help-light.jpg) · [Sideways iPhone](round-43/iphone-r43-two-room-help-dark.jpg) · [PC](round-43/pc-r43-two-room-help-light.jpg) · [iPad](round-43/ipad-r43-two-room-2-opening-light.jpg) · [Sideways iPhone](round-43/iphone-r43-two-room-2-opening-dark.jpg) · [PC](round-43/pc-r43-two-room-2-opening-light.jpg) · [iPad](round-43/ipad-r43-two-room-paid-light.jpg) · [Sideways iPhone](round-43/iphone-r43-two-room-paid-dark.jpg) · [PC](round-43/pc-r43-two-room-paid-light.jpg) |
| Beach far hills · triangle cut | All 16 of 16 isolated camera pairs matched pixel-for-pixel. The hills-and-palms group costs 12,168 → 9,576 triangles, saving 2,592. Tested clear and winter-snow views in the daytime and at night, with light and dark browser profiles. | [PC](round-43/pc-r43-hills-beach-west-snow-day-new-isolated.png) · [PC](round-43/pc-r43-hills-beach-west-snow-day-old-beach-isolated.png) · [PC](round-43/pc-r43-hills-beach-pier-snow-night-new-isolated.png) · [PC](round-43/pc-r43-hills-beach-pier-snow-night-old-beach-isolated.png) |

The decorating bar was usable in both directions. Returning to either room kept its own furniture, and Finished visited both before adding the displayed pay.

### Designer replay

| Profile | Furnished Room 1 / 2 | Room 1 / 2 stars | Pay and wallet | Evidence |
| --- | ---: | ---: | --- | --- |
| PC light | 5 / 3 | 3 / 0 | +180 coins · 8004 → 8184 · returned to floor 2 | [PC](round-43/pc-r43-two-room-1-opening-light.jpg) · [PC](round-43/pc-r43-two-room-help-light.jpg) · [PC](round-43/pc-r43-two-room-1-furnished-light.jpg) · [PC](round-43/pc-r43-two-room-2-opening-light.jpg) · [PC](round-43/pc-r43-two-room-2-furnished-light.jpg) · [PC](round-43/pc-r43-two-room-paid-light.jpg) |
| iPad light | 5 / 3 | 3 / 0 | +180 coins · 8004 → 8184 · returned to floor 2 | [iPad](round-43/ipad-r43-two-room-1-opening-light.jpg) · [iPad](round-43/ipad-r43-two-room-help-light.jpg) · [iPad](round-43/ipad-r43-two-room-1-furnished-light.jpg) · [iPad](round-43/ipad-r43-two-room-2-opening-light.jpg) · [iPad](round-43/ipad-r43-two-room-2-furnished-light.jpg) · [iPad](round-43/ipad-r43-two-room-paid-light.jpg) |
| Sideways iPhone dark | 2 / 1 | 0 / 0 | +80 coins · 8000 → 8080 · returned to floor 2 | [Sideways iPhone](round-43/iphone-r43-two-room-1-opening-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-two-room-help-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-two-room-1-furnished-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-two-room-2-opening-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-two-room-2-furnished-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-two-room-paid-dark.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 2. 7/7 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 👻 Round 2, night: Nonna Rosa was caught · 🗳️ Round 2, vote: Lucky Lucia voted out (not Mafia). The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-43/ipad-r43-mafia-1-Fern-result.jpg) · [Sideways iPhone](round-43/iphone-r43-mafia-1-Pip-result.jpg) · [iPad](round-43/ipad-r43-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Doctor, Pip as Townsfolk, Ash as Detective. Mafia won in round 3. 10/10 logged body taps selected their targets. 👻 Round 1, night: Nonna Rosa was caught · 👻 Round 2, night: Fern was caught · 👻 Round 3, night: Pip was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-43/ipad-r43-mafia-2-Fern-result.jpg) · [Sideways iPhone](round-43/iphone-r43-mafia-2-Pip-result.jpg) · [iPad](round-43/ipad-r43-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Doctor | No | 🩺 Doctor · 👆 Tap who to vote out |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Voted |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-43/iphone-r43-mafia-2-Pip-eyes.jpg) · [iPad](round-43/ipad-r43-mafia-2-Fern-ghost-vote.jpg) · [Sideways iPhone](round-43/iphone-r43-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-43/ipad-r43-mafia-1-Ash-night-body.jpg) · [iPad](round-43/ipad-r43-mafia-1-Ash-vote-body.jpg) · [iPad](round-43/ipad-r43-mafia-1-Fern-night-body.jpg) · [iPad](round-43/ipad-r43-mafia-1-Fern-vote-body.jpg) · [iPad](round-43/ipad-r43-mafia-2-Ash-night-body.jpg) · [iPad](round-43/ipad-r43-mafia-2-Ash-vote-body.jpg) · [iPad](round-43/ipad-r43-mafia-2-Fern-night-body.jpg) · [iPad](round-43/ipad-r43-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-43/iphone-r43-mafia-2-Pip-vote-body.jpg) · [iPad](round-43/ipad-r43-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

**Eliminated human players.** Pip and Fern reached the voting phase as ghosts. The card said “The others vote” and “You watch from the shadows.” The observer HUD offered Leave without a vote control. [Sideways iPhone](round-43/iphone-r43-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-43/ipad-r43-mafia-2-Fern-ghost-vote.jpg)

## Town routes and watcher

**Animal exhibits and farm enclosures.** The runtime map and destination list showed no separate Zoo. The pass used all three Pet Shop storeys and the farm enclosures, including the capybara, duck, bear and seal views. [Sideways iPhone](round-43/iphone-r43-exhibit-pets-floor2-capys.jpg) · [Sideways iPhone](round-43/iphone-r43-exhibit-pets-floor2-ducks.jpg) · [Sideways iPhone](round-43/iphone-r43-exhibit-pets-floor3-bear.jpg) · [Sideways iPhone](round-43/iphone-r43-exhibit-pets-floor3-seal.jpg) · [Sideways iPhone](round-43/iphone-r43-exhibit-pets-west-hill.jpg) · [iPad](round-43/ipad-r43-pet-shop-player-watcher.jpg) · [PC](round-43/pc-r43-walk-zoo-farm-hens-day.jpg) · [PC](round-43/pc-r43-walk-zoo-farm-sheep-day.jpg)

**Toy train and castle.** The map showed no separate Castle Hill or rideable toy train. The pass covered the working model train in the Toy Store, the toy castle display and the playable beach sandcastle. [Sideways iPhone](round-43/iphone-r43-play-train-counter-view.jpg) · [Sideways iPhone](round-43/iphone-r43-play-train-end-on.jpg) · [Sideways iPhone](round-43/iphone-r43-play-train-window-side.jpg) · [Sideways iPhone](round-43/iphone-r43-play-castle-shop-side.jpg) · [Sideways iPhone](round-43/iphone-r43-town-sandcastle-stage-5.jpg) · [Sideways iPhone](round-43/iphone-r43-town-sandcastle-reset.jpg) · [Sideways iPhone](round-43/iphone-r43-train-wall-0-dark.jpg) · [PC](round-43/pc-r43-train-wall-0-light.jpg)

**Tree Park.** Started rides at the finish-deck prompts and checked the watcher’s grip and landing. The first-person release replays use a separate fixed time step. The watcher recorded the rider and grip in 3/3 mid-ride samples. [iPad](round-43/ipad-r43-zip-grip-easy-iphone.jpg) · [iPad](round-43/ipad-r43-zip-grip-hard-iphone.jpg) · [iPad](round-43/ipad-r43-zip-grip-medium-iphone.jpg) · [Sideways iPhone](round-43/iphone-r43-zip-landed-easy-ipad.jpg) · [Sideways iPhone](round-43/iphone-r43-zip-landed-hard-ipad.jpg) · [Sideways iPhone](round-43/iphone-r43-zip-landed-medium-ipad.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-landed-exact-easy-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-landed-exact-hard-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-landed-exact-medium-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-zip-landed-exact-easy-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-zip-landed-exact-hard-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-zip-landed-exact-medium-dark.jpg) · [PC](round-43/pc-r43-frozen-zip-landed-exact-easy-light.jpg) · [PC](round-43/pc-r43-frozen-zip-landed-exact-hard-light.jpg) · [PC](round-43/pc-r43-frozen-zip-landed-exact-medium-light.jpg) · [PC](round-43/pc-r43-zip-landed-exact-easy-light.jpg) · [PC](round-43/pc-r43-zip-landed-exact-hard-light.jpg) · [PC](round-43/pc-r43-zip-landed-exact-medium-light.jpg) · [PC](round-43/pc-r43-walk-tree-east-exit-day.jpg) · [PC](round-43/pc-r43-walk-tree-easy-day.jpg) · [PC](round-43/pc-r43-walk-tree-easy-first-day.jpg) · [PC](round-43/pc-r43-walk-tree-gate-day.jpg) · [PC](round-43/pc-r43-walk-tree-hard-first-day.jpg) · [PC](round-43/pc-r43-walk-tree-lateral-logs-day.jpg) · [PC](round-43/pc-r43-walk-tree-medium-first-day.jpg) · [PC](round-43/pc-r43-walk-tree-tower-ground-day.jpg)

**Duck Dock.** Walked along the deck and tested feeding by the tip across day and night. The second player observed the ducks and player from beside the dock. [iPad](round-43/ipad-r43-Watcher-dock-tip-1-watch-feeding.jpg) · [iPad](round-43/ipad-r43-Watcher-dock-tip-2-watch-feeding.jpg) · [Sideways iPhone](round-43/iphone-r43-Biscuit-dock-tip-1-feeding.jpg) · [Sideways iPhone](round-43/iphone-r43-Biscuit-dock-tip-2-feeding.jpg) · [Sideways iPhone](round-43/iphone-r43-Biscuit-dock-tip-1-water-block.jpg) · [Sideways iPhone](round-43/iphone-r43-Biscuit-dock-tip-2-water-block.jpg)

**Winter garden.** Used the seed box, planted winter crops, watered them, advanced the growing clock and harvested ripe beds. Snowdrops went to My stuff. Food crops went into the bag. [Sideways iPhone](round-43/iphone-r43-garden-winter-seed-box.jpg) · [PC](round-43/pc-r43-garden-winter-seed-box.jpg) · [Sideways iPhone](round-43/iphone-r43-garden-plant-0.jpg) · [Sideways iPhone](round-43/iphone-r43-garden-plant-1.jpg) · [Sideways iPhone](round-43/iphone-r43-garden-plant-2.jpg) · [PC](round-43/pc-r43-garden-plant-0.jpg) · [PC](round-43/pc-r43-garden-plant-1.jpg) · [PC](round-43/pc-r43-garden-plant-2.jpg) · [Sideways iPhone](round-43/iphone-r43-garden-ripe-three.jpg) · [PC](round-43/pc-r43-garden-ripe-three.jpg) · [Sideways iPhone](round-43/iphone-r43-garden-harvested.jpg) · [PC](round-43/pc-r43-garden-harvested.jpg)

**Home decorating.** Used the Home Shop to place a piece, move it and return it to My stuff. The upper-floor visibility check compares a chair from the test save across two storeys. [Sideways iPhone](round-43/iphone-r43-home-shop-chair-placed.jpg) · [PC](round-43/pc-r43-home-shop-chair-placed.jpg) · [Sideways iPhone](round-43/iphone-r43-home-shop-chair-moved.jpg) · [PC](round-43/pc-r43-home-shop-chair-moved.jpg) · [Sideways iPhone](round-43/iphone-r43-home-shop-chair-away.jpg) · [PC](round-43/pc-r43-home-shop-chair-away.jpg) · [iPad](round-43/ipad-r43-upstairs-chair-placed.jpg) · [PC](round-43/pc-r43-upstairs-chair-placed.jpg)

**Back Bar and darts.** Ordered from Tony and used the darts controls while another client watched. [Sideways iPhone](round-43/iphone-r43-bar-serve-1-player.jpg) · [iPad](round-43/ipad-r43-bar-serve-1-watcher.jpg) · [Sideways iPhone](round-43/iphone-r43-darts-throw-6.jpg) · [Sideways iPhone](round-43/iphone-r43-darts-coolmath-finish.jpg)

**Phone and pet care.** Opened the Messages, Job, Quest, Skills, Pets, Calendar and Map screens and used the pet care card. [Sideways iPhone](round-43/iphone-r43-phone-cal.jpg) · [Sideways iPhone](round-43/iphone-r43-phone-job.jpg) · [Sideways iPhone](round-43/iphone-r43-phone-map.jpg) · [Sideways iPhone](round-43/iphone-r43-phone-msg.jpg) · [Sideways iPhone](round-43/iphone-r43-phone-pets.jpg) · [Sideways iPhone](round-43/iphone-r43-phone-quest.jpg) · [Sideways iPhone](round-43/iphone-r43-phone-skills.jpg) · [Sideways iPhone](round-43/iphone-r43-pet-care.jpg)

**Dance-off.** Joined through the front door and reached the two-player result. [Sideways iPhone](round-43/iphone-r43-dance-duet-result.jpg) · [iPad](round-43/ipad-r43-dance-duet-result.jpg)

**Side-on movement.** The watcher saw 0.44 rad alternating arm swing, 0.55 rad alternating leg swing, 3.4 cm of torso bob and up to 1.63 rad heading change. [View](round-43/r43-side-player-iphone.webm)

**Townsfolk side-on.** Across 17 captured views, arm swing reached 0.43 rad and leg swing 0.53 rad. Torso bob covered 2.7 cm. [View](round-43/r43-side-townsfolk.webm)

**Town friend side-on.** Across 17 captured views, arm swing reached 0.44 rad and leg swing 0.55 rad. Torso bob covered 3.4 cm. [View](round-43/r43-side-town-friend.webm)

## Confirmed new findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| A01 | Lag | 1 | Pet Shop exit (0.00, 3.54), food counter (4.24, 2.10), and capybara side (−4.90, −1.70) | The shop-fixture bake submits decorative triangles from other floors even in doorway and pen views where the extra pieces contribute no visible pixels. Scoped rendering probes removed between 1,708 and 5,748 triangles in the confirmed views. | [PC](round-43/pc-r43-petshop-floor-batches-entry-main.png) · [PC](round-43/pc-r43-petshop-floor-batches-entry-filtered.png) · [PC](round-43/pc-r43-petshop-floor-batches-counter-main.png) · [PC](round-43/pc-r43-petshop-floor-batches-counter-filtered.png) · [PC](round-43/pc-r43-petshop-floor-batches-capys-main.png) · [PC](round-43/pc-r43-petshop-floor-batches-capys-filtered.png) · [iPad](round-43/ipad-r43-petshop-floor-batches-entry-main.png) · [iPad](round-43/ipad-r43-petshop-floor-batches-entry-filtered.png) · [iPad](round-43/ipad-r43-petshop-floor-batches-counter-main.png) · [iPad](round-43/ipad-r43-petshop-floor-batches-counter-filtered.png) · [iPad](round-43/ipad-r43-petshop-floor-batches-capys-main.png) · [iPad](round-43/ipad-r43-petshop-floor-batches-capys-filtered.png) |
| B01 | Scuff | 1 | Tree Park · Easy (139.50, -36.60), Medium (139.50, -44.60), Hard (121.60, -49.30) | The first-person camera lurches forward at release. The final 25 ms step jumps 0.96–1.03 m horizontally across 3 routes. Earlier samples moved only a small fraction of that distance per step. | [PC](round-43/pc-r43-frozen-zip-last-frame-easy-light.jpg) · [PC](round-43/pc-r43-frozen-zip-landed-exact-easy-light.jpg) · [PC](round-43/pc-r43-frozen-zip-last-frame-medium-light.jpg) · [PC](round-43/pc-r43-frozen-zip-landed-exact-medium-light.jpg) · [PC](round-43/pc-r43-frozen-zip-last-frame-hard-light.jpg) · [PC](round-43/pc-r43-frozen-zip-landed-exact-hard-light.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-last-frame-easy-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-landed-exact-easy-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-last-frame-medium-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-landed-exact-medium-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-last-frame-hard-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-frozen-zip-landed-exact-hard-dark.jpg) |
| C01 | Not working | 1 | Duck Dock inner deck around (66.60, 66.60) and (66.91, 66.91) | A feed from the close end of the pier can consume bread and show the success toast while two or more ducks keep their previous swim targets. Their feeding clocks start, but their old destinations remain up to 9.8 m from the player. | [PC](round-43/pc-r43-dock-feeding-0-light.jpg) · [PC](round-43/pc-r43-dock-feeding-5-light.jpg) · [Sideways iPhone](round-43/iphone-r43-dock-feeding-5-dark.jpg) |
| B02 | Scuff | 1 | Own home · back wall around (0.00, −4.58) | The Home Shop lets the player put the toy train against the back wall. Up to 6 cm of the track enters the wall, so part of the loop disappears behind the skirting board. | [PC](round-43/pc-r43-train-wall-0-light.jpg) · [PC](round-43/pc-r43-train-wall-1-light.jpg) · [Sideways iPhone](round-43/iphone-r43-train-wall-0-dark.jpg) · [Sideways iPhone](round-43/iphone-r43-train-wall-1-dark.jpg) |

### Pet Shop fixture replay

The two renders use the same camera and shadow map. The scene keeps all other fixtures and all animals.

| Profile | Camera | Normal triangles | Filtered triangles | Changed pixels | Evidence |
| --- | --- | --- | --- | --- | --- |
| PC | Entry | 20,630 | 18,922 | 0 | [Normal](round-43/pc-r43-petshop-floor-batches-entry-main.png) · [Filtered](round-43/pc-r43-petshop-floor-batches-entry-filtered.png) |
| PC | Counter | 22,832 | 21,124 | 0 | [Normal](round-43/pc-r43-petshop-floor-batches-counter-main.png) · [Filtered](round-43/pc-r43-petshop-floor-batches-counter-filtered.png) |
| PC | Capys | 58,832 | 53,084 | 0 | [Normal](round-43/pc-r43-petshop-floor-batches-capys-main.png) · [Filtered](round-43/pc-r43-petshop-floor-batches-capys-filtered.png) |
| iPad | Entry | 20,618 | 18,910 | 0 | [Normal](round-43/ipad-r43-petshop-floor-batches-entry-main.png) · [Filtered](round-43/ipad-r43-petshop-floor-batches-entry-filtered.png) |
| iPad | Counter | 22,820 | 21,112 | 0 | [Normal](round-43/ipad-r43-petshop-floor-batches-counter-main.png) · [Filtered](round-43/ipad-r43-petshop-floor-batches-counter-filtered.png) |
| iPad | Capys | 59,432 | 53,684 | 0 | [Normal](round-43/ipad-r43-petshop-floor-batches-capys-main.png) · [Filtered](round-43/ipad-r43-petshop-floor-batches-capys-filtered.png) |

### Duck Dock replay samples

| Profile | Feeding position | Bread | Unchanged targets | Targets after feeding | Evidence |
| --- | --- | --- | --- | --- | --- |
| PC | (66.91, 66.91) | 8 → 7 | 2 of 3 | (68.71, 68.70) · (66.28, 74.42) · (71.09, 73.71) | [Feed toast](round-43/pc-r43-dock-feeding-0-light.jpg) |
| PC | (66.60, 66.60) | 3 → 2 | 3 of 3 | (63.13, 70.91) · (63.18, 71.53) · (66.18, 74.69) | [Feed toast](round-43/pc-r43-dock-feeding-5-light.jpg) |
| Sideways iPhone | (66.60, 66.60) | 3 → 2 | 3 of 3 | (72.67, 74.24) · (73.39, 72.84) · (72.63, 66.08) | [Feed toast](round-43/iphone-r43-dock-feeding-5-dark.jpg) |

## Suggested fix order

1. **C01.** Make duckFeedAt in js/03-game.js require a reachable destination on close feeds too. It already calls duckGo during candidate selection for distant inland feeds. Keep the bread charge tied to successful delivery.
2. **A01.** Add spatial spans to the shop’s fixture bake in buildPetShop in js/02-world.js. Keep the exposed fixtures across the atrium and preserve shadow casting. Focus on the props group containing the downstairs shelf, pet clothes rack, windows and lamps.
3. **B01.** In tpZip in js/09-mainloop.js, the last cable point is about 0.9 m short of the landing pad centre. Carry the final camera and player movement through a short release animation between those two points.
4. **B02.** Grow the placement depth for toytrain in js/01-models.js to fit the visible rail mesh. Check both orientations through fpRect and decoPlace in js/03-game.js.

## Self-review

- **A01.** Repeated two device profiles with a frozen camera and the same shadow map. The chosen aisle and pen views had exact pixel matches. A blanket floor mask changed images near the seal and atrium, so the evidence supports location-specific culling. Prior pet-shop findings covered the room shell and animals.
- **B01.** Used the in-game Ride the zip line action on PC and sideways iPhone. The measurement freezes ordinary animation frames outside each fixed 25 ms step, so screenshot delays cannot stretch the last step. Earlier zip findings covered the watcher’s grip and finish-view posts.
- **C01.** Rechecked at close dock positions on PC and sideways iPhone. Only feeds with a confirmed bread deduction, actual feeding timers and unchanged targets on at least two ducks were retained. This is separate from the earlier inland-range failure.
- **B02.** Bought and placed the train on two profiles through Home Shop. Bounds show that the accepted 0.80 m rectangle ends before the wall while the rendered 0.96 m circular track crosses it. Both approach angles show the missing arc. The earlier train report was about animated car spacing in the Toy Store.

Previous reports track the wall at the top of home stairs, off-floor shop animals, and the original zip-line watcher grip. Those issues were excluded from this round’s counts.

The team’s first staircase helper called an obsolete QA setup function. The report uses the independent home staircase runs, which took the normal stair actions on both PC and iPad.

The first fixture-mask attempt did not upload the diagnostic index buffer correctly. The report uses the rerun that swapped the actual geometry and held the shadow map fixed.

## Home staircase check

The final steps and arrival are shown separately. The wall with the Upstairs sign remains visible at the top before the fade. This was previously tracked. [Earlier staircase review](round-42.md#staircase-views)

| Landing | Profile | View before the fade and after arrival |
| --- | --- | --- |
| Own home · floor 2 | iPad | [Last Steps](round-43/ipad-r43-stairs-home-2-last-steps.jpg) · [Top](round-43/ipad-r43-stairs-home-2-top.jpg) · [Arrival](round-43/ipad-r43-stairs-home-2-arrival.jpg) |
| Own home · floor 2 | PC | [Last Steps](round-43/pc-r43-stairs-home-2-last-steps.jpg) · [Top](round-43/pc-r43-stairs-home-2-top.jpg) · [Arrival](round-43/pc-r43-stairs-home-2-arrival.jpg) |
| Own home · floor 3 | iPad | [Last Steps](round-43/ipad-r43-stairs-home-3-last-steps.jpg) · [Top](round-43/ipad-r43-stairs-home-3-top.jpg) · [Arrival](round-43/ipad-r43-stairs-home-3-arrival.jpg) |
| Own home · floor 3 | PC | [Last Steps](round-43/pc-r43-stairs-home-3-last-steps.jpg) · [Top](round-43/pc-r43-stairs-home-3-top.jpg) · [Arrival](round-43/pc-r43-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | iPad | [Last Steps](round-43/ipad-r43-stairs-home-4-last-steps.jpg) · [Top](round-43/ipad-r43-stairs-home-4-top.jpg) · [Arrival](round-43/ipad-r43-stairs-home-4-arrival.jpg) |
| Own home · floor 4 | PC | [Last Steps](round-43/pc-r43-stairs-home-4-last-steps.jpg) · [Top](round-43/pc-r43-stairs-home-4-top.jpg) · [Arrival](round-43/pc-r43-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | iPad | [Last Steps](round-43/ipad-r43-stairs-home-5-last-steps.jpg) · [Top](round-43/ipad-r43-stairs-home-5-top.jpg) · [Arrival](round-43/ipad-r43-stairs-home-5-arrival.jpg) |
| Own home · floor 5 | PC | [Last Steps](round-43/pc-r43-stairs-home-5-last-steps.jpg) · [Top](round-43/pc-r43-stairs-home-5-top.jpg) · [Arrival](round-43/pc-r43-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | iPad | [Last Steps](round-43/ipad-r43-stairs-home-6-last-steps.jpg) · [Top](round-43/ipad-r43-stairs-home-6-top.jpg) · [Arrival](round-43/ipad-r43-stairs-home-6-arrival.jpg) |
| Own home · floor 6 | PC | [Last Steps](round-43/pc-r43-stairs-home-6-last-steps.jpg) · [Top](round-43/pc-r43-stairs-home-6-top.jpg) · [Arrival](round-43/pc-r43-stairs-home-6-arrival.jpg) |

## Matched hill views

Town compares the full-sphere build 2026120626 at 00bfc932 with 2026120628 at ebdc9d53. Beach compares 2026120627 at 9da93935 with the current build. Each pair uses a fixed camera and seeded scene generation. The isolated 540 × 304 render retains the hill scenery, lights and a flat floor at y = 0. The regular scene also includes moving water, weather, local props and shadows.

| Camera x, y, z | Weather | Old → current triangles drawn for scenery group | Isolated pixels differing · max RGB shift | Before / after |
| --- | --- | --- | --- | --- |
| Cozy Park (−22, 1.52, 13.80) | Snow Day | 24,280 → 19,744 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-park-snow-day-old-town-full.png) · [Current scene](round-43/pc-r43-hills-park-snow-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-park-snow-day-old-town-isolated.png) · [Current hill pass](round-43/pc-r43-hills-park-snow-day-new-isolated.png) |
| Cozy Park (−22, 1.52, 13.80) | Snow Night | 24,280 → 19,744 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-park-snow-night-old-town-full.png) · [Current scene](round-43/pc-r43-hills-park-snow-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-park-snow-night-old-town-isolated.png) · [Current hill pass](round-43/pc-r43-hills-park-snow-night-new-isolated.png) |
| Crossroads (0, 1.52, −50) | Snow Day | 12,402 → 8,838 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-crossroads-snow-day-old-town-full.png) · [Current scene](round-43/pc-r43-hills-crossroads-snow-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-crossroads-snow-day-old-town-isolated.png) · [Current hill pass](round-43/pc-r43-hills-crossroads-snow-day-new-isolated.png) |
| Crossroads (0, 1.52, −50) | Snow Night | 12,402 → 8,838 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-crossroads-snow-night-old-town-full.png) · [Current scene](round-43/pc-r43-hills-crossroads-snow-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-crossroads-snow-night-old-town-isolated.png) · [Current hill pass](round-43/pc-r43-hills-crossroads-snow-night-new-isolated.png) |
| Farm (−113, 1.52, −107) | Snow Day | 15,716 → 11,504 | 1,918 · 1 | [Prior scene](round-43/pc-r43-hills-farm-snow-day-old-town-full.png) · [Current scene](round-43/pc-r43-hills-farm-snow-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-farm-snow-day-old-town-isolated.png) · [Current hill pass](round-43/pc-r43-hills-farm-snow-day-new-isolated.png) |
| Farm (−113, 1.52, −107) | Snow Night | 15,716 → 11,504 | 1,406 · 1 | [Prior scene](round-43/pc-r43-hills-farm-snow-night-old-town-full.png) · [Current scene](round-43/pc-r43-hills-farm-snow-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-farm-snow-night-old-town-isolated.png) · [Current hill pass](round-43/pc-r43-hills-farm-snow-night-new-isolated.png) |
| High Tree Park (129.90, 12.25, −54.40) | Snow Day | 24,280 → 19,744 | 1,675 · 1 | [Prior scene](round-43/pc-r43-hills-high-tree-park-snow-day-old-town-full.png) · [Current scene](round-43/pc-r43-hills-high-tree-park-snow-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-high-tree-park-snow-day-old-town-isolated.png) · [Current hill pass](round-43/pc-r43-hills-high-tree-park-snow-day-new-isolated.png) |
| High Tree Park (129.90, 12.25, −54.40) | Snow Night | 24,280 → 19,744 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-high-tree-park-snow-night-old-town-full.png) · [Current scene](round-43/pc-r43-hills-high-tree-park-snow-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-high-tree-park-snow-night-old-town-isolated.png) · [Current hill pass](round-43/pc-r43-hills-high-tree-park-snow-night-new-isolated.png) |
| Beach facing dunes (−0.80, 1.52, 1.20) | Summer Day · light | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-west-summer-day-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-west-summer-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-west-summer-day-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-west-summer-day-new-isolated.png) |
| Beach facing dunes (−0.80, 1.52, 1.20) | Summer Night · dark | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-west-summer-night-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-west-summer-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-west-summer-night-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-west-summer-night-new-isolated.png) |
| Beach facing dunes (−0.80, 1.52, 1.20) | Snow Day · light | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-west-snow-day-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-west-snow-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-west-snow-day-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-west-snow-day-new-isolated.png) |
| Beach facing dunes (−0.80, 1.52, 1.20) | Snow Night · dark | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-west-snow-night-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-west-snow-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-west-snow-night-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-west-snow-night-new-isolated.png) |
| Beach north dune (−25.50, 1.52, −18.00) | Summer Day · light | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-north-dune-summer-day-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-north-dune-summer-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-north-dune-summer-day-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-north-dune-summer-day-new-isolated.png) |
| Beach north dune (−25.50, 1.52, −18.00) | Summer Night · dark | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-north-dune-summer-night-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-north-dune-summer-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-north-dune-summer-night-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-north-dune-summer-night-new-isolated.png) |
| Beach north dune (−25.50, 1.52, −18.00) | Snow Day · light | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-north-dune-snow-day-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-north-dune-snow-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-north-dune-snow-day-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-north-dune-snow-day-new-isolated.png) |
| Beach north dune (−25.50, 1.52, −18.00) | Snow Night · dark | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-north-dune-snow-night-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-north-dune-snow-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-north-dune-snow-night-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-north-dune-snow-night-new-isolated.png) |
| Beach pier (21.30, 1.66, −14.00) | Summer Day · light | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-pier-summer-day-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-pier-summer-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-pier-summer-day-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-pier-summer-day-new-isolated.png) |
| Beach pier (21.30, 1.66, −14.00) | Summer Night · dark | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-pier-summer-night-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-pier-summer-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-pier-summer-night-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-pier-summer-night-new-isolated.png) |
| Beach pier (21.30, 1.66, −14.00) | Snow Day · light | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-pier-snow-day-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-pier-snow-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-pier-snow-day-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-pier-snow-day-new-isolated.png) |
| Beach pier (21.30, 1.66, −14.00) | Snow Night · dark | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-pier-snow-night-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-pier-snow-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-pier-snow-night-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-pier-snow-night-new-isolated.png) |
| Beach camp (−23.00, 1.52, 7.00) | Summer Day · light | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-camp-summer-day-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-camp-summer-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-camp-summer-day-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-camp-summer-day-new-isolated.png) |
| Beach camp (−23.00, 1.52, 7.00) | Summer Night · dark | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-camp-summer-night-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-camp-summer-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-camp-summer-night-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-camp-summer-night-new-isolated.png) |
| Beach camp (−23.00, 1.52, 7.00) | Snow Day · light | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-camp-snow-day-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-camp-snow-day-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-camp-snow-day-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-camp-snow-day-new-isolated.png) |
| Beach camp (−23.00, 1.52, 7.00) | Snow Night · dark | 12,168 → 9,576 | 0 · 0 | [Prior scene](round-43/pc-r43-hills-beach-camp-snow-night-old-beach-full.png) · [Current scene](round-43/pc-r43-hills-beach-camp-snow-night-new-full.png) · [Prior hill pass](round-43/pc-r43-hills-beach-camp-snow-night-old-beach-isolated.png) · [Current hill pass](round-43/pc-r43-hills-beach-camp-snow-night-new-isolated.png) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The measurements are software-rendered at the requested viewport sizes. They include host contention while other clients run. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Pet Shop Dogs | PC | 0.99 | 5.03 | 5 | 24,394 | 27 | 32 | [View](round-43/pc-perf-r43-pet-shop-dogs.jpg) |
| Pets Floor2 Capys | PC | 0.35 | 5.72 | 2 | 62,358 | 120 | 32 | [View](round-43/pc-perf-r43-pets-floor2-capys.jpg) |
| Pets Floor3 Bear | PC | 0.62 | 6.48 | 4 | 57,164 | 70 | 33 | [View](round-43/pc-perf-r43-pets-floor3-bear.jpg) |
| Train Window Side | PC | 1.3 | 5.40 | 7 | 8,900 | 23 | 34 | [View](round-43/pc-perf-r43-train-window-side.jpg) |
| Castle Shop Side | PC | 0.71 | 5.63 | 4 | 27,340 | 106 | 38 | [View](round-43/pc-perf-r43-castle-shop-side.jpg) |
| Castle Sand Front | PC | 1.15 | 5.22 | 6 | 21,524 | 40 | 41 | [View](round-43/pc-perf-r43-castle-sand-front.jpg) |
| Tree Easy | PC | 0.65 | 6.15 | 4 | 62,797 | 34 | 45 | [View](round-43/pc-perf-r43-tree-easy.jpg) |
| Tree Hard Approach | PC | 0.87 | 5.77 | 5 | 64,882 | 32 | 45 | [View](round-43/pc-perf-r43-tree-hard-approach.jpg) |
| Dock Deck Tip | PC | 0.55 | 5.43 | 3 | 91,274 | 46 | 45 | [View](round-43/pc-perf-r43-dock-deck-tip.jpg) |
| Garden Front Beds | PC | 0.49 | 6.13 | 3 | 125,200 | 75 | 46 | [View](round-43/pc-perf-r43-garden-front-beds.jpg) |
| Home Entry | PC | 2.17 | 5.07 | 11 | 3,302 | 15 | 48 | [View](round-43/pc-perf-r43-home-entry.jpg) |
| Own home · floor floor2 | PC | 1.37 | 5.10 | 7 | 3,568 | 22 | 48 | [View](round-43/pc-perf-r43-home-floor2.jpg) |
| Own home · floor floor6 | PC | 1.38 | 5.07 | 7 | 2,920 | 22 | 48 | [View](round-43/pc-perf-r43-home-floor6.jpg) |
| Beach West | PC | 1.22 | 5.72 | 7 | 28,100 | 32 | 50 | [View](round-43/pc-perf-r43-beach-west.jpg) |
| Horizon Farm | PC | 0.22 | 13.77 | 3 | 90,470 | 386 | 51 | [View](round-43/pc-perf-r43-horizon-farm.jpg) |
| Pets Floor2 Ducks | iPad | 0.51 | 5.88 | 3 | 37,232 | 109 | 30 | [View](round-43/ipad-perf-r43-pets-floor2-ducks.jpg) |
| Pets Floor3 Seal | iPad | 0.33 | 6.08 | 2 | 53,224 | 189 | 33 | [View](round-43/ipad-perf-r43-pets-floor3-seal.jpg) |
| Train End On | iPad | 1.57 | 5.08 | 8 | 1,316 | 25 | 34 | [View](round-43/ipad-perf-r43-train-end-on.jpg) |
| Dock Deck Side | iPad | 0.52 | 5.72 | 3 | 50,914 | 32 | 34 | [View](round-43/ipad-perf-r43-dock-deck-side.jpg) |
| Own home · floor floor3 | iPad | 1.16 | 5.18 | 6 | 3,556 | 21 | 35 | [View](round-43/ipad-perf-r43-home-floor3.jpg) |
| Tree Medium Approach | iPad | 0.44 | 6.87 | 3 | 61,889 | 36 | 39 | [View](round-43/ipad-perf-r43-tree-medium-approach.jpg) |
| Beach Pier | iPad | 0.21 | 9.43 | 2 | 27,020 | 37 | 42 | [View](round-43/ipad-perf-r43-beach-pier.jpg) |
| Club Darts | iPad | 0.16 | 6.27 | 1 | 2,376 | 20 | 46 | [View](round-43/ipad-perf-r43-club-darts.jpg) |
| Pets East Register | Sideways iPhone | 1.32 | 5.28 | 7 | 22,960 | 27 | 31 | [View](round-43/iphone-perf-r43-pets-east-register.jpg) |
| Pets Floor3 Monkey | Sideways iPhone | 0.88 | 5.68 | 5 | 48,098 | 65 | 31 | [View](round-43/iphone-perf-r43-pets-floor3-monkey.jpg) |
| Castle Shop Front | Sideways iPhone | 0.79 | 5.05 | 4 | 16,384 | 17 | 34 | [View](round-43/iphone-perf-r43-castle-shop-front.jpg) |
| Train Counter View | Sideways iPhone | 1.3 | 5.40 | 7 | 25,384 | 80 | 36 | [View](round-43/iphone-perf-r43-train-counter-view.jpg) |
| Tree High Zips | Sideways iPhone | 1.19 | 5.05 | 6 | 53,881 | 19 | 36 | [View](round-43/iphone-perf-r43-tree-high-zips.jpg) |
| Dock Path Water | Sideways iPhone | 1.24 | 5.63 | 7 | 64,788 | 35 | 38 | [View](round-43/iphone-perf-r43-dock-path-water.jpg) |
| Home Wardrobe | Sideways iPhone | 0.16 | 6.38 | 1 | 3,420 | 14 | 39 | [View](round-43/iphone-perf-r43-home-wardrobe.jpg) |
| Own home · floor floor5 | Sideways iPhone | 0.06 | 17.40 | 1 | 3,568 | 22 | 39 | [View](round-43/iphone-perf-r43-home-floor5.jpg) |
| Beach North Dune | Sideways iPhone | 1.97 | 5.08 | 10 | 13,414 | 21 | 39 | [View](round-43/iphone-perf-r43-beach-north-dune.jpg) |
| Club Back Bar | Sideways iPhone | 2.26 | 5.30 | 12 | 36,290 | 133 | 55 | [View](round-43/iphone-perf-r43-club-back-bar.jpg) |
| Club Table | PC | 0.71 | 5.63 | 4 | 39,012 | 394 | 44 | [View](round-43/pc-perf-r43-club-table.jpg) |
| Garden Rear Beds | PC | 0.7 | 5.70 | 4 | 136,342 | 87 | 46 | [View](round-43/pc-perf-r43-garden-rear-beds.jpg) |
| Dock Tip Town | PC | 0.09 | 10.85 | 1 | 770,362 | 579 | 83 | [View](round-43/pc-perf-r43-dock-tip-town.jpg) |
| Tree East Exit | PC | 1.21 | 5.77 | 7 | 47,674 | 14 | 83 | [View](round-43/pc-perf-r43-tree-east-exit.jpg) |
| Home Dance Active | Sideways iPhone | 2.91 | 5.15 | 15 | 8,376 | 97 | 156 | [View](round-43/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Dock Tip Town** on PC, with **770,362 triangles and 579 draws**. [Heaviest view](round-43/pc-perf-r43-dock-tip-town.jpg)

The three slowest software-rendered samples were Own home · floor floor5 (Sideways iPhone, 0.06 FPS), Dock Tip Town (PC, 0.09 FPS), Club Darts (iPad, 0.16 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

The town-facing dock view included 770,362 triangles and 579 draws, with about 391,043 main-frustum shadow-caster triangles. Its largest single submissions were a 19,700-triangle city batch and a 19,682-triangle farm batch. The same dock’s lake-facing angle used 91,274 triangles. Round 15 tracks this dock cost. The first garden-bed view was led by a 15,750-triangle farm batch and 14,194 distant-scenery triangles. At the Mafia table, the two largest static batches contributed 5,372 and 4,520 triangles. The frame used 394 draws and had about 12,884 shadow-caster triangles and 66 transparent or glow triangles.

### Geometry candidates

- **Pet Shop.** The two fixture draws can reuse the spatial span approach deployed for the shell. Remove fully hidden lower-floor trim and small duplicate roof or window faces. Keep the atrium control and shadows.
- **Toy Store and castle.** Preserve the nearby capsule, track and tower silhouettes. Try fewer round segments for small distant shelf toys and remove mating faces beneath the train table. Evaluate the two outline and solid batches together.
- **Tree Park and Duck Dock.** Rank the static park batches before changing posts or rails. Smaller subdivisions on cut log ends and pegs should be invisible from the walk. Break long scenery batches into visible sections, with closer inspections at finish decks and landings.
- **Home and garden.** Preview silhouettes should survive reductions to hidden faces where cabinets and trim meet. Keep the original curve on plant types that children identify by shape. Measure large outdoor batches separately from garden crop meshes.
- **Beach and club.** Keep the tested beach hill geometry and the horizon shape. Check distant palms, shaded surfaces and nightclub fixtures separately. Shadows and transparent meshes appear alongside the top ten for every view.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Pet Shop Dogs · PC · 24,394 triangles</summary>

View `pets` (2.00, 0.95) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-pet-shop-dogs.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model meshes, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 10,862 | 1 | 10,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model meshes, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 4,716 | 1 | 4,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model meshes, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pet model meshes, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop / pet model meshes, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pets Floor2 Capys · PC · 62,358 triangles</summary>

View `pets` (-4.90, -1.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,062 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-pets-floor2-capys.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model meshes, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,122 | 1 | 17,122 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model meshes, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,980 | 1 | 7,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model meshes, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pet model meshes, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pets Floor3 Bear · PC · 57,164 triangles</summary>

View `pets` (-3.86, -1.16) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-pets-floor3-bear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model meshes, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model meshes, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model meshes, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pet model meshes, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Train Window Side · PC · 8,900 triangles</summary>

View `toys` (1.80, 3.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,034 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-train-window-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / model train, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 5,170 | 1 | 5,170 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / model train, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 3,026 | 1 | 3,026 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / model train, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / model train, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Shop Side · PC · 27,340 triangles</summary>

View `toys` (2.45, -1.15) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,754 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-castle-shop-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn castle, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,438 | 1 | 9,438 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn castle, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,262 | 1 | 6,262 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildFurn castle scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildFurn castle scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Castle Sand Front · PC · 21,524 triangles</summary>

View `beach` (-0.75, 5.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,118 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-43/pc-perf-r43-castle-sand-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / sandcastle, batch 4 · baked mesh outline | 175.08 × 23.35 × 463.39 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / sandcastle, batch 4 · baked mesh | 174.16 × 22.98 × 461.61 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / sandcastle, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / sandcastle, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / sandcastle, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / sandcastle, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 524 | 1 | 524 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / sandcastle, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / sandcastle, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 424 | 1 | 424 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / sandcastle, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Tree Easy · PC · 62,797 triangles</summary>

View `city` (92.20, -38.22) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,950 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-tree-easy.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,158 | 1 | 10,158 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildTreePark · baked mesh | 19.56 × 5.40 × 11.04 | 436 | 1 | 436 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Tree Hard Approach · PC · 64,882 triangles</summary>

View `city` (94.00, -53.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,926 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-tree-hard-approach.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,402 | 1 | 10,402 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 2,330 | 1 | 2,330 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Dock Deck Tip · PC · 91,274 triangles</summary>

View `city` (67.64, 67.64) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 57,327 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-dock-deck-tip.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,158 | 1 | 10,158 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 5,764 | 1 | 5,764 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 5,552 | 1 | 5,552 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 5,402 | 1 | 5,402 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 42 · baked mesh | 24.41 × 9.27 × 81.93 | 3,034 | 1 | 3,034 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 2,692 | 1 | 2,692 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 2,096 | 1 | 2,096 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Garden Front Beds · PC · 125,200 triangles</summary>

View `city` (-112.30, -19.58) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,888 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-garden-front-beds.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 25 · baked mesh | 10.20 × 22.66 × 8.80 | 5,588 | 1 | 5,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,052 | 1 | 5,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 25 · baked mesh outline | 10.31 × 22.74 × 8.85 | 4,220 | 1 | 4,220 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Entry · PC · 3,302 triangles</summary>

View `home` (0.00, 2.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-home-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / buildFurn, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Own home · floor floor2 · PC · 3,568 triangles</summary>

View `home` (-2.00, 41.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 132 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-home-floor2.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / buildFurn, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Own home · floor floor6 · PC · 2,920 triangles</summary>

View `home` (-2.00, 201.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 132 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-home-floor6.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors / buildFurn, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach West · PC · 28,100 triangles</summary>

View `beach` (-0.80, 1.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,830 shadow-caster triangles. 2 transparent or glow meshes with 12 triangles. [Screenshot](round-43/pc-perf-r43-beach-west.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 4,924 | 1 | 4,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 4,908 | 1 | 4,908 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 4 · baked mesh outline | 175.08 × 23.35 × 463.39 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 4 · baked mesh | 174.16 × 22.98 × 461.61 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,680 | 1 | 2,680 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,546 | 1 | 2,546 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Horizon Farm · PC · 90,470 triangles</summary>

View `city` (-112.10, -107.38) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,412 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-horizon-farm.jpg)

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
<summary>Pets Floor2 Ducks · iPad · 37,232 triangles</summary>

View `pets` (4.67, -1.56) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,050 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/ipad-perf-r43-pets-floor2-ducks.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model meshes, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,850 | 1 | 17,850 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model meshes, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,336 | 1 | 8,336 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model meshes, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pet model meshes, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere | 0.34 × 0.34 × 0.33 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Seal · iPad · 53,224 triangles</summary>

View `pets` (-2.67, -2.85) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/ipad-perf-r43-pets-floor3-seal.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model meshes, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,032 | 1 | 23,032 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model meshes, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,672 | 1 | 9,672 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model meshes, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pet model meshes, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Train End On · iPad · 1,316 triangles</summary>

View `toys` (4.72, 0.89) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/ipad-perf-r43-train-end-on.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / model train, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / model train, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / model train, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / model train, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Dock Deck Side · iPad · 50,914 triangles</summary>

View `city` (65.55, 67.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,408 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-43/ipad-perf-r43-dock-deck-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,260 | 1 | 11,260 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,260 | 1 | 11,260 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 42 · baked mesh | 24.41 × 9.27 × 81.93 | 1,628 | 1 | 1,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 42 · baked mesh | 96.64 × 9.61 × 32.26 | 1,332 | 1 | 1,332 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 23.95 × 9.00 × 28.19 | 962 | 1 | 962 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Own home · floor floor3 · iPad · 3,556 triangles</summary>

View `home` (-2.00, 81.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 120 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/ipad-perf-r43-home-floor3.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / buildFurn, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | armchair / buildFurn · Box outline | 0.26 × 0.40 × 0.96 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Medium Approach · iPad · 61,889 triangles</summary>

View `city` (92.70, -45.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,926 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/ipad-perf-r43-tree-medium-approach.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,246 | 1 | 10,246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach Pier · iPad · 27,020 triangles</summary>

View `beach` (21.30, -14.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,032 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-43/ipad-perf-r43-beach-pier.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 170.29 × 21.28 × 471.59 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 169.38 × 20.90 × 469.81 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,204 | 1 | 2,204 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 2,104 | 1 | 2,104 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts · iPad · 2,376 triangles</summary>

View `mafia` (8.80, -7.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-43/ipad-perf-r43-club-darts.jpg)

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
<summary>Pets East Register · Sideways iPhone · 22,960 triangles</summary>

View `pets` (4.40, 0.85) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/iphone-perf-r43-pets-east-register.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model meshes, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 9,776 | 1 | 9,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model meshes, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model meshes, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 4,368 | 1 | 4,368 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pet model meshes, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop / pet model meshes, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pets Floor3 Monkey · Sideways iPhone · 48,098 triangles</summary>

View `pets` (-4.42, 3.13) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,730 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/iphone-perf-r43-pets-floor3-monkey.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model meshes, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 11,756 | 1 | 11,756 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model meshes, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 5,412 | 1 | 5,412 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model meshes, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pet model meshes, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | monkey / buildActors · Sphere outline | 0.14 × 0.14 × 0.14 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | monkey / buildActors · Sphere outline | 0.29 × 0.29 × 0.29 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Castle Shop Front · Sideways iPhone · 16,384 triangles</summary>

View `toys` (1.30, -0.17) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/iphone-perf-r43-castle-shop-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn castle, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,402 | 1 | 9,402 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn castle, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,226 | 1 | 6,226 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildFurn castle, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildFurn castle, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Train Counter View · Sideways iPhone · 25,384 triangles</summary>

View `toys` (4.52, 3.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,362 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/iphone-perf-r43-train-counter-view.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / model train, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / model train, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Tree High Zips · Sideways iPhone · 53,881 triangles</summary>

View `city` (129.90, -54.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/iphone-perf-r43-tree-high-zips.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,782 | 1 | 9,782 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 3,812 | 1 | 3,812 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 372 | 1 | 372 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Dock Path Water · Sideways iPhone · 64,788 triangles</summary>

View `city` (61.45, 61.35) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,728 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-43/iphone-perf-r43-dock-path-water.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,736 | 1 | 5,736 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,514 | 1 | 5,514 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 3,036 | 1 | 3,036 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 2,686 | 1 | 2,686 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Wardrobe · Sideways iPhone · 3,420 triangles</summary>

View `home` (1.65, -0.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/iphone-perf-r43-home-wardrobe.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / buildFurn, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Own home · floor floor5 · Sideways iPhone · 3,568 triangles</summary>

View `home` (-2.00, 161.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 132 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/iphone-perf-r43-home-floor5.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / buildFurn, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach North Dune · Sideways iPhone · 13,414 triangles</summary>

View `beach` (-25.50, -18.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 7,436 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-43/iphone-perf-r43-beach-north-dune.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 171.09 × 23.64 × 472.42 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 170.18 × 23.26 × 470.65 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 768 | 1 | 768 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 768 | 1 | 768 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar · Sideways iPhone · 36,290 triangles</summary>

View `mafia` (8.55, 0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,692 shadow-caster triangles. 4 transparent or glow meshes with 8 triangles. [Screenshot](round-43/iphone-perf-r43-club-back-bar.jpg)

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
<summary>Club Table · PC · 39,012 triangles</summary>

View `mafia` (0.01, 2.27) at 21:32. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,884 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-43/pc-perf-r43-club-table.jpg)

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
<summary>Garden Rear Beds · PC · 136,342 triangles</summary>

View `city` (-108.55, -26.00) at 21:32. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 21,614 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-43/pc-perf-r43-garden-rear-beds.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 25 · baked mesh | 10.20 × 22.66 × 8.80 | 5,588 | 1 | 5,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 25 · baked mesh outline | 10.31 × 22.74 × 8.85 | 4,220 | 1 | 4,220 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Dock Tip Town · PC · 770,362 triangles</summary>

View `city` (67.40, 67.42) at 21:32. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 391,043 shadow-caster triangles. 22 transparent or glow meshes with 1,762 triangles. [Screenshot](round-43/pc-perf-r43-dock-tip-town.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree East Exit · PC · 47,674 triangles</summary>

View `city` (131.42, -35.80) at 21:32. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-43/pc-perf-r43-tree-east-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,787 | 1 | 17,787 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,787 | 1 | 17,787 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 5,578 | 1 | 5,578 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 100 | 1 | 100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-43/iphone-perf-r39-home-dance-active.jpg)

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

74 daylight views and 74 winter-night views. The photographer used PC. The action and watcher sections include touch views.

| View | Day | Night |
| --- | --- | --- |
| Beach Pier Horizon | [Day](round-43/pc-r43-walk-beach-pier-horizon-day.jpg) | [Night](round-43/pc-r43-walk-beach-pier-horizon-night.jpg) |
| Beach West Dunes | [Day](round-43/pc-r43-walk-beach-west-dunes-day.jpg) | [Night](round-43/pc-r43-walk-beach-west-dunes-night.jpg) |
| Castle High History | [Day](round-43/pc-r43-walk-castle-high-history-day.jpg) | [Night](round-43/pc-r43-walk-castle-high-history-night.jpg) |
| Castle Sand Approach | [Day](round-43/pc-r43-walk-castle-sand-approach-day.jpg) | [Night](round-43/pc-r43-walk-castle-sand-approach-night.jpg) |
| Castle Sand Front | [Day](round-43/pc-r43-walk-castle-sand-front-day.jpg) | [Night](round-43/pc-r43-walk-castle-sand-front-night.jpg) |
| Castle Shop Front | [Day](round-43/pc-r43-walk-castle-shop-front-day.jpg) | [Night](round-43/pc-r43-walk-castle-shop-front-night.jpg) |
| Castle Shop Side | [Day](round-43/pc-r43-walk-castle-shop-side-day.jpg) | [Night](round-43/pc-r43-walk-castle-shop-side-night.jpg) |
| Club Back Bar | [Day](round-43/pc-r43-walk-club-back-bar-day.jpg) | [Night](round-43/pc-r43-walk-club-back-bar-night.jpg) |
| Club Bar Stools | [Day](round-43/pc-r43-walk-club-bar-stools-day.jpg) | [Night](round-43/pc-r43-walk-club-bar-stools-night.jpg) |
| Club Ceiling | [Day](round-43/pc-r43-walk-club-ceiling-day.jpg) | [Night](round-43/pc-r43-walk-club-ceiling-night.jpg) |
| Club Dance Space | [Day](round-43/pc-r43-walk-club-dance-space-day.jpg) | [Night](round-43/pc-r43-walk-club-dance-space-night.jpg) |
| Club Darts | [Day](round-43/pc-r43-walk-club-darts-day.jpg) | [Night](round-43/pc-r43-walk-club-darts-night.jpg) |
| Club Entry | [Day](round-43/pc-r43-walk-club-entry-day.jpg) | [Night](round-43/pc-r43-walk-club-entry-night.jpg) |
| Club Floor North | [Day](round-43/pc-r43-walk-club-floor-north-day.jpg) | [Night](round-43/pc-r43-walk-club-floor-north-night.jpg) |
| Club Floor South | [Day](round-43/pc-r43-walk-club-floor-south-day.jpg) | [Night](round-43/pc-r43-walk-club-floor-south-night.jpg) |
| Club Jukebox | [Day](round-43/pc-r43-walk-club-jukebox-day.jpg) | [Night](round-43/pc-r43-walk-club-jukebox-night.jpg) |
| Club Table | [Day](round-43/pc-r43-walk-club-table-day.jpg) | [Night](round-43/pc-r43-walk-club-table-night.jpg) |
| Dock Approach | [Day](round-43/pc-r43-walk-dock-approach-day.jpg) | [Night](round-43/pc-r43-walk-dock-approach-night.jpg) |
| Dock Bank Side | [Day](round-43/pc-r43-walk-dock-bank-side-day.jpg) | [Night](round-43/pc-r43-walk-dock-bank-side-night.jpg) |
| Dock Deck Side | [Day](round-43/pc-r43-walk-dock-deck-side-day.jpg) | [Night](round-43/pc-r43-walk-dock-deck-side-night.jpg) |
| Dock Deck Tip | [Day](round-43/pc-r43-walk-dock-deck-tip-day.jpg) | [Night](round-43/pc-r43-walk-dock-deck-tip-night.jpg) |
| Dock First Boards | [Day](round-43/pc-r43-walk-dock-first-boards-day.jpg) | [Night](round-43/pc-r43-walk-dock-first-boards-night.jpg) |
| Dock Lake Side | [Day](round-43/pc-r43-walk-dock-lake-side-day.jpg) | [Night](round-43/pc-r43-walk-dock-lake-side-night.jpg) |
| Dock Tip Ducks | [Day](round-43/pc-r43-walk-dock-tip-ducks-day.jpg) | [Night](round-43/pc-r43-walk-dock-tip-ducks-night.jpg) |
| Dock Tip Town | [Day](round-43/pc-r43-walk-dock-tip-town-day.jpg) | [Night](round-43/pc-r43-walk-dock-tip-town-night.jpg) |
| Farm Piglet | [Day](round-43/pc-r43-walk-farm-piglet-day.jpg) | [Night](round-43/pc-r43-walk-farm-piglet-night.jpg) |
| Garden Back Fence | [Day](round-43/pc-r43-walk-garden-back-fence-day.jpg) | [Night](round-43/pc-r43-walk-garden-back-fence-night.jpg) |
| Garden Front | [Day](round-43/pc-r43-walk-garden-front-day.jpg) | [Night](round-43/pc-r43-walk-garden-front-night.jpg) |
| Garden Front Beds | [Day](round-43/pc-r43-walk-garden-front-beds-day.jpg) | [Night](round-43/pc-r43-walk-garden-front-beds-night.jpg) |
| Garden Gate | [Day](round-43/pc-r43-walk-garden-gate-day.jpg) | [Night](round-43/pc-r43-walk-garden-gate-night.jpg) |
| Garden Pots | [Day](round-43/pc-r43-walk-garden-pots-day.jpg) | [Night](round-43/pc-r43-walk-garden-pots-night.jpg) |
| Garden Rear Beds | [Day](round-43/pc-r43-walk-garden-rear-beds-day.jpg) | [Night](round-43/pc-r43-walk-garden-rear-beds-night.jpg) |
| Home Disco | [Day](round-43/pc-r43-walk-home-disco-day.jpg) | [Night](round-43/pc-r43-walk-home-disco-night.jpg) |
| Home Disco Low | [Day](round-43/pc-r43-walk-home-disco-low-day.jpg) | [Night](round-43/pc-r43-walk-home-disco-low-night.jpg) |
| Home Entry | [Day](round-43/pc-r43-walk-home-entry-day.jpg) | [Night](round-43/pc-r43-walk-home-entry-night.jpg) |
| Own home · floor floor2 | [Day](round-43/pc-r43-walk-home-floor2-day.jpg) | [Night](round-43/pc-r43-walk-home-floor2-night.jpg) |
| Home Wardrobe | [Day](round-43/pc-r43-walk-home-wardrobe-day.jpg) | [Night](round-43/pc-r43-walk-home-wardrobe-night.jpg) |
| More Animals | [Day](round-43/pc-r43-walk-more-animals-day.jpg) | [Night](round-43/pc-r43-walk-more-animals-night.jpg) |
| Pet Shop Birds | [Day](round-43/pc-r43-walk-pet-shop-birds-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-birds-night.jpg) |
| Pet Shop Dogs | [Day](round-43/pc-r43-walk-pet-shop-dogs-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-dogs-night.jpg) |
| Pet Shop Entrance | [Day](round-43/pc-r43-walk-pet-shop-entrance-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-entrance-night.jpg) |
| Pet Shop Floor2 | [Day](round-43/pc-r43-walk-pet-shop-floor2-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-floor2-night.jpg) |
| Pet Shop Floor2 Left | [Day](round-43/pc-r43-walk-pet-shop-floor2-left-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-floor2-left-night.jpg) |
| Pet Shop Floor3 | [Day](round-43/pc-r43-walk-pet-shop-floor3-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-floor3-night.jpg) |
| Pet Shop Floor3 Left | [Day](round-43/pc-r43-walk-pet-shop-floor3-left-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-floor3-left-night.jpg) |
| Pet Shop Food | [Day](round-43/pc-r43-walk-pet-shop-food-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-food-night.jpg) |
| Pet Shop Mice | [Day](round-43/pc-r43-walk-pet-shop-mice-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-mice-night.jpg) |
| Pet Shop Stair | [Day](round-43/pc-r43-walk-pet-shop-stair-day.jpg) | [Night](round-43/pc-r43-walk-pet-shop-stair-night.jpg) |
| Pets East Register | [Day](round-43/pc-r43-walk-pets-east-register-day.jpg) | [Night](round-43/pc-r43-walk-pets-east-register-night.jpg) |
| Pets Floor2 Capys | [Day](round-43/pc-r43-walk-pets-floor2-capys-day.jpg) | [Night](round-43/pc-r43-walk-pets-floor2-capys-night.jpg) |
| Pets Floor2 Ducks | [Day](round-43/pc-r43-walk-pets-floor2-ducks-day.jpg) | [Night](round-43/pc-r43-walk-pets-floor2-ducks-night.jpg) |
| Pets Floor2 Owl | [Day](round-43/pc-r43-walk-pets-floor2-owl-day.jpg) | [Night](round-43/pc-r43-walk-pets-floor2-owl-night.jpg) |
| Pets Floor2 Railing | [Day](round-43/pc-r43-walk-pets-floor2-railing-day.jpg) | [Night](round-43/pc-r43-walk-pets-floor2-railing-night.jpg) |
| Pets Floor3 Bear | [Day](round-43/pc-r43-walk-pets-floor3-bear-day.jpg) | [Night](round-43/pc-r43-walk-pets-floor3-bear-night.jpg) |
| Pets Floor3 Ceiling | [Day](round-43/pc-r43-walk-pets-floor3-ceiling-day.jpg) | [Night](round-43/pc-r43-walk-pets-floor3-ceiling-night.jpg) |
| Pets Floor3 Monkey | [Day](round-43/pc-r43-walk-pets-floor3-monkey-day.jpg) | [Night](round-43/pc-r43-walk-pets-floor3-monkey-night.jpg) |
| Pets Floor3 Seal | [Day](round-43/pc-r43-walk-pets-floor3-seal-day.jpg) | [Night](round-43/pc-r43-walk-pets-floor3-seal-night.jpg) |
| Pets West Hill | [Day](round-43/pc-r43-walk-pets-west-hill-day.jpg) | [Night](round-43/pc-r43-walk-pets-west-hill-night.jpg) |
| Playground Fountain | [Day](round-43/pc-r43-walk-playground-fountain-day.jpg) | [Night](round-43/pc-r43-walk-playground-fountain-night.jpg) |
| Playground Slide | [Day](round-43/pc-r43-walk-playground-slide-day.jpg) | [Night](round-43/pc-r43-walk-playground-slide-night.jpg) |
| Playground Swing | [Day](round-43/pc-r43-walk-playground-swing-day.jpg) | [Night](round-43/pc-r43-walk-playground-swing-night.jpg) |
| Train Counter View | [Day](round-43/pc-r43-walk-train-counter-view-day.jpg) | [Night](round-43/pc-r43-walk-train-counter-view-night.jpg) |
| Train End On | [Day](round-43/pc-r43-walk-train-end-on-day.jpg) | [Night](round-43/pc-r43-walk-train-end-on-night.jpg) |
| Train Window Side | [Day](round-43/pc-r43-walk-train-window-side-day.jpg) | [Night](round-43/pc-r43-walk-train-window-side-night.jpg) |
| Tree East Exit | [Day](round-43/pc-r43-walk-tree-east-exit-day.jpg) | [Night](round-43/pc-r43-walk-tree-east-exit-night.jpg) |
| Tree Easy | [Day](round-43/pc-r43-walk-tree-easy-day.jpg) | [Night](round-43/pc-r43-walk-tree-easy-night.jpg) |
| Tree Easy First | [Day](round-43/pc-r43-walk-tree-easy-first-day.jpg) | [Night](round-43/pc-r43-walk-tree-easy-first-night.jpg) |
| Tree Gate | [Day](round-43/pc-r43-walk-tree-gate-day.jpg) | [Night](round-43/pc-r43-walk-tree-gate-night.jpg) |
| Tree Hard First | [Day](round-43/pc-r43-walk-tree-hard-first-day.jpg) | [Night](round-43/pc-r43-walk-tree-hard-first-night.jpg) |
| Tree Lateral Logs | [Day](round-43/pc-r43-walk-tree-lateral-logs-day.jpg) | [Night](round-43/pc-r43-walk-tree-lateral-logs-night.jpg) |
| Tree Medium First | [Day](round-43/pc-r43-walk-tree-medium-first-day.jpg) | [Night](round-43/pc-r43-walk-tree-medium-first-night.jpg) |
| Tree Tower Ground | [Day](round-43/pc-r43-walk-tree-tower-ground-day.jpg) | [Night](round-43/pc-r43-walk-tree-tower-ground-night.jpg) |
| Zoo Farm Hens | [Day](round-43/pc-r43-walk-zoo-farm-hens-day.jpg) | [Night](round-43/pc-r43-walk-zoo-farm-hens-night.jpg) |
| Zoo Farm Sheep | [Day](round-43/pc-r43-walk-zoo-farm-sheep-day.jpg) | [Night](round-43/pc-r43-walk-zoo-farm-sheep-night.jpg) |
