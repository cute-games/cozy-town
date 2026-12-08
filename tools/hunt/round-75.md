# Cozy Town Bug Hunt · Round 75

Tested **2026120805**, `claude/hunt-fixes` at `e64725e26407fd981175ff8dde33a2538be06b25`. The second fetch ran immediately before the Playwright launch. Main was `f2fb157f` at build `2026120714`.

PC used 1366 × 768 with keyboard and mouse, iPad 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light, dark, daylight and winter night. Six separate player saves shared a local presence relay. Calendar dates, eligible bookings, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 0 scuff · 2 not working.

## VERIFY

| Prior finding | Status | What happened | Evidence |
| --- | --- | --- | --- |
| r73 B01 · Wardrobe placed at a standing guest | Fixed | The host confirmed native Place at the guest’s position. 2/2 guests moved clear without any movement input (iPad 0.55 m, Sideways iPhone 0.56 m). The stop point left their camera outside the wardrobe. | [iPad](round-75/ipad-r75-guest-wardrobe-before-76.jpg) · [PC](round-75/pc-r75-guest-wardrobe-host-preview-76.jpg) · [iPad](round-75/ipad-r75-guest-wardrobe-after-placement-76.jpg) · [PC](round-75/pc-r75-guest-wardrobe-host-after-76.jpg) · [iPad](round-75/ipad-r75-guest-wardrobe-after-walking-76.jpg) · [Sideways iPhone](round-75/iphone-r75-guest-wardrobe-before-77.jpg) · [iPad](round-75/ipad-r75-guest-wardrobe-host-preview-77.jpg) · [Sideways iPhone](round-75/iphone-r75-guest-wardrobe-after-placement-77.jpg) · [iPad](round-75/ipad-r75-guest-wardrobe-host-after-77.jpg) · [Sideways iPhone](round-75/iphone-r75-guest-wardrobe-after-walking-77.jpg) |
| r73 A01 · Lit floor lamp Move and Cancel | Fixed | 15/15 cycles freed the removed shade and floor-pool materials and restored a lit lamp. Total shader references from first Move to final Cancel were PC 102→102, iPad 89→89, Sideways iPhone 88→88. | [PC](round-75/pc-r75-lamp-native-before-0.jpg) · [PC](round-75/pc-r75-lamp-native-restored-0.jpg) · [PC](round-75/pc-r75-lamp-native-before-4.jpg) · [PC](round-75/pc-r75-lamp-native-restored-4.jpg) · [iPad](round-75/ipad-r75-lamp-native-before-0.jpg) · [iPad](round-75/ipad-r75-lamp-native-restored-0.jpg) · [iPad](round-75/ipad-r75-lamp-native-before-4.jpg) · [iPad](round-75/ipad-r75-lamp-native-restored-4.jpg) · [Sideways iPhone](round-75/iphone-r75-lamp-native-before-0.jpg) · [Sideways iPhone](round-75/iphone-r75-lamp-native-restored-0.jpg) · [Sideways iPhone](round-75/iphone-r75-lamp-native-before-4.jpg) · [Sideways iPhone](round-75/iphone-r75-lamp-native-restored-4.jpg) |
| r74 C01 · Escape from paid photo result | Still reproduced | End-of-run fetch still returned 2026120805. Escape reopened the same paid booking after reload, and the second shoot paid again. | [PC](round-75/pc-r75-verify-paid-result-before-escape.jpg) · [PC](round-75/pc-r75-verify-paid-result-after-escape.jpg) · [PC](round-75/pc-r75-verify-paid-result-reloaded.jpg) · [PC](round-75/pc-r75-verify-same-booking-paid-again.jpg) |
| r74 C02 · Sideways Photos and Rosie threads | Still reproduced | End-of-run fetch still returned 2026120805. On sideways iPhone, the right pane stayed on Town chat after tapping Photos and Rosie. | [Sideways iPhone](round-75/iphone-r75-verify-messages-before-photos.jpg) · [Sideways iPhone](round-75/iphone-r75-verify-messages-photos-thread.jpg) · [Sideways iPhone](round-75/iphone-r75-verify-messages-rosie-thread.jpg) |

Latest fetch after the playtest · `claude/hunt-fixes` `e64725e26407fd981175ff8dde33a2538be06b25` · build `2026120805`.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash entered through door 31 of the Apartments by the park and played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 2. 4/4 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (not Mafia) · 👻 Round 2, night: Vinny Cannoli was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-75/iphone-r75-mafia-1-Fern-result.jpg) · [iPad](round-75/ipad-r75-mafia-1-Pip-result.jpg) · [iPad](round-75/ipad-r75-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Detective, Ash as Doctor. Town won in round 2. 8/8 logged body taps selected their targets. 👻 Round 1, night: Lucky Lucia was caught · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Vinny Cannoli voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-75/iphone-r75-mafia-2-Fern-result.jpg) · [iPad](round-75/ipad-r75-mafia-2-Pip-result.jpg) · [iPad](round-75/ipad-r75-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · ⚖️ The verdict |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-75/iphone-r75-mafia-2-Fern-eyes.jpg) · [iPad](round-75/ipad-r75-mafia-1-Pip-ghost-vote.jpg) · [Sideways iPhone](round-75/iphone-r75-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-75/ipad-r75-mafia-1-Ash-night-body.jpg) · [iPad](round-75/ipad-r75-mafia-2-Ash-night-body.jpg) · [iPad](round-75/ipad-r75-mafia-2-Ash-vote-body.jpg) · [iPad](round-75/ipad-r75-mafia-2-Pip-night-body.jpg) · [iPad](round-75/ipad-r75-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-75/iphone-r75-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-75/iphone-r75-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-75/iphone-r75-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-75/iphone-r75-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Animal exhibits and farm enclosures | Visited Pet Shop exhibit floors 1 through 3, including the capybara, ducks, seal and bear. Walked the shop and visited the north-side farm pens with the watcher. | [Sideways iPhone](round-75/iphone-r75-exhibit-pets-floor2-capys.jpg) · [Sideways iPhone](round-75/iphone-r75-exhibit-pets-floor2-ducks.jpg) · [Sideways iPhone](round-75/iphone-r75-exhibit-pets-floor3-bear.jpg) · [Sideways iPhone](round-75/iphone-r75-exhibit-pets-floor3-seal.jpg) · [Sideways iPhone](round-75/iphone-r75-exhibit-pets-west-hill.jpg) · [iPad](round-75/ipad-r75-pet-shop-player-watcher.jpg) · [iPad](round-75/ipad-r75-zoo-farm-hens-rear-watcher.jpg) · [iPad](round-75/ipad-r75-zoo-farm-piglet-corner-watcher.jpg) · [PC](round-75/pc-r75-walked-zoo-door-1.jpg) · [PC](round-75/pc-r75-walked-zoo-door-2.jpg) |
| Toy Store train and castle | Watched the model through both track bends and looked at the castle from two sides. | [Sideways iPhone](round-75/iphone-r75-train-moving-0.jpg) · [Sideways iPhone](round-75/iphone-r75-train-moving-14.jpg) · [Sideways iPhone](round-75/iphone-r75-train-moving-7.jpg) · [iPad](round-75/ipad-r75-train-table-watcher.jpg) · [Sideways iPhone](round-75/iphone-r75-toy-castle-plinth-reverse.jpg) · [Sideways iPhone](round-75/iphone-r75-toy-castle-plinth-toyshop-door.jpg) |
| Beach sandcastle | Built all five stages from the flat patch. The watcher’s model followed the builder through the finished stage. | [Sideways iPhone](round-75/iphone-r75-castle-sand-build-aligned-step-1.jpg) · [Sideways iPhone](round-75/iphone-r75-castle-sand-build-aligned-step-5.jpg) · [PC](round-75/pc-r75-castle-sand-build-aligned-step-1.jpg) · [PC](round-75/pc-r75-castle-sand-build-aligned-step-5.jpg) |
| Delivery job | Picked up a boxed pizza, delivered it at the customer’s door and saw the payment. The watcher checked the carry pose. | [Sideways iPhone](round-75/iphone-r75-pizza-held-watcher.jpg) · [iPad](round-75/ipad-r75-pizza-picked-up.jpg) · [iPad](round-75/ipad-r75-pizza-wallet-after.jpg) · [iPad](round-75/ipad-job-pizza-finished-r75.jpg) |
| Toy Store arcade | Paid for a claw attempt, used Stop and Drop, then checked the result and left. The watcher saw the player at the cabinet and the machine in motion. | [Sideways iPhone](round-75/iphone-r75-claw-price.jpg) · [iPad](round-75/ipad-r75-claw-lift-watcher.jpg) · [Sideways iPhone](round-75/iphone-r75-claw-lift.jpg) · [Sideways iPhone](round-75/iphone-r75-claw-result.jpg) · [iPad](round-75/ipad-r75-claw-watches-done.jpg) |
| Toy purchase | Bought the toy castle for 160 coins with native controls and confirmed it reached My stuff. | [Sideways iPhone](round-75/iphone-r75-toy-castle-purchase.jpg) |
| The Velvet Room | The club visit checked the table, floors, seating, Back Bar service and all nine darts throws. | [Sideways iPhone](round-75/iphone-r75-velvet-dance-availability.jpg) · [Sideways iPhone](round-75/iphone-r75-bar-menu47.jpg) · [iPad](round-75/ipad-r75-bar-serve-watcher47.jpg) · [Sideways iPhone](round-75/iphone-r75-darts-coolmath-finish.jpg) · [iPad](round-75/ipad-r75-darts-coolmath-watcher.jpg) |
| Home disco and dance-off | Played the home duet to the results on both profiles. The two result screens agreed on 55–20. Also completed solo and pet practice and checked the guest’s view. | [iPad](round-75/ipad-r75-dance-duet-active.jpg) · [iPad](round-75/ipad-r75-dance-duet-result.jpg) · [Sideways iPhone](round-75/iphone-r75-dance-duet-active.jpg) · [Sideways iPhone](round-75/iphone-r75-dance-duet-result.jpg) · [Sideways iPhone](round-75/iphone-r75-practise-pet-result.jpg) · [PC](round-75/pc-r75-practise-solo-result.jpg) · [iPad](round-75/ipad-r75-practise-pet-watcher.jpg) · [iPad](round-75/ipad-r75-practise-solo-watcher.jpg) |
| Pets and phone | Used pet care and opened phone apps. The watcher checked the held-phone pose. | [Sideways iPhone](round-75/iphone-r75-pet-care-action.jpg) · [iPad](round-75/ipad-r75-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-75/iphone-r75-phone-map-iphone.jpg) |

The map and room list have no separate Zoo, Mall arcade or Castle Hill destination on this build. I inspected the Pet Shop and farm enclosures, the Toy Store claw, model railway and castle display, and the beach sandcastle. The Velvet Room’s actions offered Mafia, seats, bar and darts. The playable Dance! prompt was on the home disco floor.

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 30.9 m and turned about 90°. The watcher saw alternating arm and leg swing with peaks of 0.44 and 0.55 radians, and 3.3 cm of body bob. [View](round-75/r75-side-player-iphone.webm) · [iPad](round-75/ipad-r75-r38-side-player-iphone-00.jpg) · [iPad](round-75/ipad-r75-r38-side-player-iphone-04.jpg) · [iPad](round-75/ipad-r75-r38-side-player-iphone-08.jpg) · [iPad](round-75/ipad-r75-r38-side-player-iphone-12.jpg) · [iPad](round-75/ipad-r75-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow and 3 blocks play or loses progress. Only repeated findings are counted.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 1 | Home disco · practice stage, player around (0.00, 1.50–1.76). | After starting practice, there is no Pause or Leave control. Escape on PC leaves the song running. The sideways iPhone offers the note controls and no way to leave until Done appears on the result. The tested song lasts 61 seconds. | [PC](round-75/pc-r75-practise-solo-before-exit.jpg) · [PC](round-75/pc-r75-practise-solo-after-exit-input.jpg) · [PC](round-75/pc-r75-practise-solo-result.jpg) · [Sideways iPhone](round-75/iphone-r75-practise-pet-before-exit.jpg) · [Sideways iPhone](round-75/iphone-r75-practise-pet-after-exit-input.jpg) · [Sideways iPhone](round-75/iphone-r75-practise-pet-result.jpg) · [PC](round-75/pc-r75-dance-active-no-exit-dark.jpg) · [PC](round-75/pc-r75-dance-active-no-exit-light.jpg) |
| C02 | Not working | 1 | PC · home disco, open the town Map during practice near (0.00, 1.76). | Press M during practice to open the Map. The right-arrow key still goes to the dance, so the open map does not pan right. W still pans the map. Outside the song the right arrow moved the centre 10.38 m at the same zoom. | [PC](round-75/pc-r75-map-keys-control-light.jpg) · [PC](round-75/pc-r75-map-keys-while-dancing-light.jpg) · [PC](round-75/pc-r75-map-keys-control-dark.jpg) · [PC](round-75/pc-r75-map-keys-while-dancing-dark.jpg) |

## Suggested fix order

1. **C01.** Put a visible Leave practice button in the live dance HUD and route Escape through the same cleanup. Stop music, release the camera and return the player to the floor without recording a paid round. [js/09-mainloop.js](https://github.com/cute-games/cozy-town/blob/e64725e26407fd981175ff8dde33a2538be06b25/js/09-mainloop.js#L1580) · [js/09-mainloop.js](https://github.com/cute-games/cozy-town/blob/e64725e26407fd981175ff8dde33a2538be06b25/js/09-mainloop.js#L1598) · [js/03-game.js](https://github.com/cute-games/cozy-town/blob/e64725e26407fd981175ff8dde33a2538be06b25/js/03-game.js#L2641)
2. **C02.** Give the open Map its keyboard input before routing keys to the dance. Decide whether to hide the Map shortcut during a round or pause practice while the Map is open. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/e64725e26407fd981175ff8dde33a2538be06b25/js/03-game.js#L2639) · [js/05-map.js](https://github.com/cute-games/cozy-town/blob/e64725e26407fd981175ff8dde33a2538be06b25/js/05-map.js#L415)

## Self-review

- Six isolated profiles used the game’s presence receiver with a local relay. Mafia used normal elapsed-time phase timers and touch on projected character bodies. Lag was sampled through separate continuously rendered views.
- **C01.** Repeated the normal start in Just me and practice with a pet, in separate PC and sideways iPhone saves. Checked the visible controls and the active stage after the input. The rounds still reached Done.
- **C02.** Reproduced with separate light and dark PC profiles, once in solo practice and once with a pet. Recorded the map centre before and after each key, plus the same inputs just before practice.
- Browser logging captured no JavaScript page errors, request failures or game console errors from the six-client session.
- Discarded three cameras staged inside an exterior solid. The visible cutaways came from placing the inspection camera there, so they were excluded from the walk and the renderer comparisons.
- Checked the Toy Store and Pet Shop window props against the shared storefront builder. They are flower boxes. Kept them out of the findings. In two separate kitten-shelf visits the suspected overlap also failed to recur.
- The first wardrobe attempt stopped at guest entry in the six-client run. The independent replays used the normal knock, accept and Place controls. The verified wardrobe observation comes from the successful native visit.
- Discarded the first sandcastle discrepancy. The test had advanced the builder’s clock without advancing the watcher’s. With the fixture clocks aligned, both cameras received all five stages. The receiver’s age check explains the first result.
- Compared the two practice rows with the earlier dance reports. The earlier cases concern music, shared pets, scores and result cards. These replays concern leaving an active practice and routing keyboard input while the Map is open.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. Initial samples shared CPU with recording and playtest clients. Single-client repeats are labeled in the view name. Use draw counts and ranked meshes for scene comparison. Timings describe the SwiftShader test host. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Zoo Shop Front | PC | 0.76 | 6.55 | 5 | 188,708 | 151 | 37 | [View](round-75/pc-perf-r75-zoo-shop-front-day.jpg) |
| Zoo Wash Closer | PC | 1.16 | 5.18 | 6 | 51,352 | 262 | 38 | [View](round-75/pc-perf-r75-zoo-wash-closer-day.jpg) |
| Zoo Farm Piglet Corner | PC | 1.88 | 5.33 | 10 | 41,200 | 23 | 38 | [View](round-75/pc-perf-r75-zoo-farm-piglet-corner-day.jpg) |
| Train Track Around Table | PC | 1.96 | 5.10 | 10 | 20,550 | 49 | 40 | [View](round-75/pc-perf-r75-train-track-around-table-day.jpg) |
| Castle Plinth Toyshop Door | PC | 1.31 | 5.33 | 7 | 20,122 | 47 | 42 | [View](round-75/pc-perf-r75-castle-plinth-toyshop-door-day.jpg) |
| Arcade Window Street | PC | 0.45 | 6.62 | 3 | 165,869 | 101 | 52 | [View](round-75/pc-perf-r75-arcade-window-street-day.jpg) |
| Arcade Shelf To Exit | PC | 1.46 | 5.47 | 8 | 7,742 | 54 | 53 | [View](round-75/pc-perf-r75-arcade-shelf-to-exit-day.jpg) |
| Zoo Window From Crossing | PC | 0.54 | 5.60 | 3 | 296,696 | 278 | 58 | [View](round-75/pc-perf-r75-zoo-window-from-crossing-day.jpg) |
| Pet Shop floor 3 east rail | PC | 0.99 | 6.05 | 6 | 30,188 | 10 | 58 | [View](round-75/pc-perf-r75-zoo-floor3-seal-basin-day.jpg) |
| Train Far Turn Overhead | PC | 1.21 | 5.80 | 7 | 1,292 | 25 | 58 | [View](round-75/pc-perf-r75-train-far-turn-overhead-day.jpg) |
| Castle Plinth Against Window | PC | 0.75 | 5.30 | 4 | 20,894 | 29 | 58 | [View](round-75/pc-perf-r75-castle-plinth-against-window-day.jpg) |
| Arcade Claw Window Level | PC | 0.63 | 6.32 | 4 | 19,560 | 52 | 58 | [View](round-75/pc-perf-r75-arcade-claw-window-level-day.jpg) |
| Velvet Room from the entry | PC | 0.51 | 5.93 | 3 | 41,886 | 421 | 74 | [View](round-75/pc-perf-r75-club-lobby-velvet-door-day.jpg) |
| Club Floor East Lamps | PC | 0.64 | 6.28 | 4 | 38,758 | 405 | 74 | [View](round-75/pc-perf-r75-club-floor-east-lamps-day.jpg) |
| Club Bar Side Wall | PC | 0.48 | 6.20 | 3 | 44,094 | 180 | 89 | [View](round-75/pc-perf-r75-club-bar-side-wall-day.jpg) |
| Dance Home Floor Duet Entry | PC | 1.32 | 5.28 | 7 | 5,624 | 71 | 91 | [View](round-75/pc-perf-r75-dance-home-floor-duet-entry-day.jpg) |
| Zoo Atrium Middle Rail | iPad | 0.54 | 5.57 | 3 | 106,624 | 434 | 46 | [View](round-75/ipad-perf-r75-zoo-atrium-middle-rail-night.jpg) |
| Zoo Farm Hens Rear | iPad | 0.5 | 5.97 | 3 | 145,672 | 124 | 47 | [View](round-75/ipad-perf-r75-zoo-farm-hens-rear-night.jpg) |
| Train Track Tangent | iPad | 1.68 | 5.35 | 9 | 2,016 | 23 | 48 | [View](round-75/ipad-perf-r75-train-track-tangent-night.jpg) |
| Train And Castle Wide | iPad | 2.12 | 5.20 | 11 | 1,112 | 23 | 48 | [View](round-75/ipad-perf-r75-train-and-castle-wide-night.jpg) |
| Castle Sand Build South | iPad | 1.57 | 5.10 | 8 | 21,240 | 40 | 51 | [View](round-75/ipad-perf-r75-castle-sand-build-south-night.jpg) |
| Arcade Claw Rail Hand | iPad | 1.2 | 6.67 | 8 | 12,582 | 61 | 54 | [View](round-75/ipad-perf-r75-arcade-claw-rail-hand-night.jpg) |
| Arcade Capsules Corner | iPad | 0.94 | 5.32 | 5 | 12,710 | 68 | 54 | [View](round-75/ipad-perf-r75-arcade-capsules-corner-night.jpg) |
| Zoo Front Till Reverse | iPad | 0.95 | 5.27 | 5 | 36,164 | 24 | 56 | [View](round-75/ipad-perf-r75-zoo-front-till-reverse-night.jpg) |
| Zoo Floor3 Bear Rail | iPad | 0.93 | 5.38 | 5 | 49,950 | 76 | 56 | [View](round-75/ipad-perf-r75-zoo-floor3-bear-rail-night.jpg) |
| Train Room From Cashier | iPad | 1.78 | 5.07 | 9 | 2,632 | 20 | 56 | [View](round-75/ipad-perf-r75-train-room-from-cashier-night.jpg) |
| Castle Sand Reverse Shore | iPad | 0.64 | 7.85 | 5 | 29,830 | 56 | 61 | [View](round-75/ipad-perf-r75-castle-sand-reverse-shore-night.jpg) |
| Arcade Toyshop Shelf End | iPad | 1.47 | 5.43 | 8 | 12,962 | 24 | 62 | [View](round-75/ipad-perf-r75-arcade-toyshop-shelf-end-night.jpg) |
| Club Table Over Felt | iPad | 0.7 | 5.73 | 4 | 27,358 | 180 | 67 | [View](round-75/ipad-perf-r75-club-table-over-felt-night.jpg) |
| Club Floor West Edge | iPad | 0.22 | 9.05 | 2 | 77,763 | 582 | 103 | [View](round-75/ipad-perf-r75-club-floor-west-edge-night.jpg) |
| Club Darts Lane From Side | iPad | 0.36 | 5.53 | 2 | 3,448 | 31 | 103 | [View](round-75/ipad-perf-r75-club-darts-lane-from-side-night.jpg) |
| Dance Home Practice Active | iPad | 0.98 | 5.12 | 5 | 7,320 | 86 | 106 | [View](round-75/ipad-perf-r75-dance-home-practice-active-night.jpg) |
| Pet Shop ground-floor rabbit hill | Sideways iPhone | 1.56 | 5.12 | 8 | 51,346 | 240 | 31 | [View](round-75/iphone-perf-r75-zoo-front-puppy-case-night.jpg) |
| Zoo Aviary High Side | Sideways iPhone | 0.96 | 5.22 | 5 | 42,122 | 104 | 32 | [View](round-75/iphone-perf-r75-zoo-aviary-high-side-night.jpg) |
| Zoo Farm Sheep Snow | Sideways iPhone | 0.67 | 5.98 | 4 | 65,130 | 150 | 34 | [View](round-75/iphone-perf-r75-zoo-farm-sheep-snow-night.jpg) |
| Train Track Bend East | Sideways iPhone | 1.32 | 5.28 | 7 | 24,590 | 58 | 38 | [View](round-75/iphone-perf-r75-train-track-bend-east-night.jpg) |
| Castle Plinth Reverse | Sideways iPhone | 1.66 | 5.43 | 9 | 25,286 | 72 | 39 | [View](round-75/iphone-perf-r75-castle-plinth-reverse-night.jpg) |
| Castle Sand Dune Line | Sideways iPhone | 2.37 | 5.48 | 13 | 19,616 | 63 | 39 | [View](round-75/iphone-perf-r75-castle-sand-dune-line-night.jpg) |
| Arcade Claw Chute Low | Sideways iPhone | 1.5 | 5.35 | 8 | 19,362 | 37 | 39 | [View](round-75/iphone-perf-r75-arcade-claw-chute-low-night.jpg) |
| Zoo Large Floor2 From Stair | Sideways iPhone | 0.95 | 5.25 | 5 | 53,800 | 188 | 48 | [View](round-75/iphone-perf-r75-zoo-large-floor2-from-stair-night.jpg) |
| Train Side Track At Floor | Sideways iPhone | 2.68 | 5.22 | 14 | 10,904 | 24 | 48 | [View](round-75/iphone-perf-r75-train-side-track-at-floor-night.jpg) |
| Castle Chess Turrets Low | Sideways iPhone | 2.06 | 5.33 | 11 | 15,090 | 17 | 48 | [View](round-75/iphone-perf-r75-castle-chess-turrets-low-night.jpg) |
| Arcade Claw Roof Reverse | Sideways iPhone | 3.74 | 5.08 | 19 | 12,580 | 60 | 48 | [View](round-75/iphone-perf-r75-arcade-claw-roof-reverse-night.jpg) |
| Arcade Street Doormat | Sideways iPhone | 0.91 | 5.50 | 5 | 137,679 | 70 | 57 | [View](round-75/iphone-perf-r75-arcade-street-doormat-night.jpg) |
| Club Table Wall Clock | Sideways iPhone | 1.2 | 5.02 | 6 | 72,646 | 534 | 92 | [View](round-75/iphone-perf-r75-club-table-wall-clock-night.jpg) |
| Club Bar Stool At Floor | Sideways iPhone | 2.29 | 5.68 | 13 | 18,710 | 78 | 92 | [View](round-75/iphone-perf-r75-club-bar-stool-at-floor-night.jpg) |
| Dance Home Floor Solo Side | Sideways iPhone | 1.88 | 5.33 | 10 | 5,452 | 67 | 96 | [View](round-75/iphone-perf-r75-dance-home-floor-solo-side-night.jpg) |
| Arcade Claw Active Tray | Sideways iPhone | 2.51 | 5.18 | 13 | 24,290 | 65 | 96 | [View](round-75/iphone-perf-r75-arcade-claw-active-tray-day.jpg) |
| Zoo Window From Crossing Single Client | PC | 0.73 | 5.45 | 4 | 295,870 | 264 | 42 | [View](round-75/pc-perf-r75-zoo-window-from-crossing-single-client-day.jpg) |
| Club Lobby Velvet Door Single Client | PC | 0.99 | 6.05 | 6 | 38,510 | 380 | 59 | [View](round-75/pc-perf-r75-club-lobby-velvet-door-single-client-day.jpg) |
| Zoo Front Puppy Case Single Client | Sideways iPhone | 2.95 | 5.08 | 15 | 51,262 | 233 | 32 | [View](round-75/iphone-perf-r75-zoo-front-puppy-case-single-client-night.jpg) |
| Arcade Claw Roof Reverse Single Client | Sideways iPhone | 8.09 | 5.07 | 41 | 12,580 | 60 | 35 | [View](round-75/iphone-perf-r75-arcade-claw-roof-reverse-single-client-night.jpg) |

The largest camera sample was **Zoo Window From Crossing** on PC, with **296,696 triangles and 278 draws**. [Heaviest view](round-75/pc-perf-r75-zoo-window-from-crossing-day.jpg)

The three slowest software-rendered samples were Club Floor West Edge (iPad, 0.22 FPS), Club Darts Lane From Side (iPad, 0.36 FPS), Arcade Window Street (PC, 0.45 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 374,361 from city, 45,124 from hills and far trees, 6,831 from holiday decorations and Santa, 6,174 from unnamed model groups. The main frustum included about 175,917 shadow-caster triangles. Its 21 glow or transparent meshes contributed about 888 triangles.

The largest draw-call sample was Club Floor West Edge on iPad at 582 calls. Its active lights were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight, with about 21,476 main-frustum shadow-caster triangles. [Most draws](round-75/ipad-perf-r75-club-floor-west-edge-night.jpg)

### Geometry candidates

- Pet Shop and animal exhibits. Preserve near eyes, ears and silhouettes. Compare fewer radial segments on small enclosure caps and on faces away from the visitor. Keep floor gates and visible window outlines.
- Train and castle. Keep the track loops and tall turret shape. Reduce segments on small train hardware and hidden undersides. Keep the dark rail outline and the top edge of the white base.
- Arcade. Keep the transparent cabinet panels, the capsule grip and the price sign. Compare instancing common capsule meshes, and reduce the tiny rings and lights before reducing large outlines.
- Club and home disco. Partition static strips by room and preserve the doorway and cast shadows. Use fewer segments on small brackets or cap details. Preserve lighting and outlines at arm’s length.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh. Multiple rows can refer to the same set of matching copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Zoo Shop Front · PC · 188,708 triangles</summary>

View `city` (14.82, 9.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 130,969 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-75/pc-perf-r75-zoo-shop-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 6,636 | 1 | 6,636 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Zoo Wash Closer · PC · 51,352 triangles</summary>

View `pets` (-2.67, 1.62) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-zoo-wash-closer-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,370 | 1 | 21,370 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,028 | 1 | 9,028 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / updatePen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / updatePen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 984 | 1 | 984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 4 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 4 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 4 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 4 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere | 2.00 × 2.00 × 1.98 | 660 | 4 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere | 2.00 × 2.00 × 1.98 | 660 | 4 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Zoo Farm Piglet Corner · PC · 41,200 triangles</summary>

View `city` (-146.40, -128.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,334 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-zoo-farm-piglet-corner-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 43 · baked mesh | 87.61 × 21.26 × 32.51 | 1,554 | 1 | 1,554 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 38.19 × 11.67 × 28.64 | 1,332 | 1 | 1,332 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Train Track Around Table · PC · 20,550 triangles</summary>

View `toys` (3.24, 3.86) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,746 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-train-track-around-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,050 | 1 | 9,050 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,730 | 1 | 5,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / frame scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / frame scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / frame scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / frame scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Castle Plinth Toyshop Door · PC · 20,122 triangles</summary>

View `toys` (1.24, 2.25) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,918 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-castle-plinth-toyshop-door-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,414 | 1 | 9,414 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,238 | 1 | 6,238 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildFurn scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildFurn scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 2 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 2 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / buildFurn scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore / buildFurn, batch 1 · baked mesh | 0.06 × 0.06 × 1.05 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildToyStore / buildFurn, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Window Street · PC · 165,869 triangles</summary>

View `city` (54.78, -33.72) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 125,347 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-arcade-window-street-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,982 | 1 | 9,982 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 7,828 | 1 | 7,828 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 7,730 | 1 | 7,730 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 30.03 × 5.34 × 34.18 | 7,638 | 1 | 7,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Shelf To Exit · PC · 7,742 triangles</summary>

View `toys` (-0.92, -2.82) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,502 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-arcade-shelf-to-exit-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,118 | 1 | 2,118 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / buildClaw scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,050 | 1 | 1,050 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Toby / buildActors · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / buildClaw scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore / buildClaw, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Zoo Window From Crossing · PC · 296,696 triangles</summary>

View `city` (20.85, 7.49) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 175,917 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-75/pc-perf-r75-zoo-window-from-crossing-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 16,716 | 1 | 16,716 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,160 | 1 | 15,160 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,780 | 1 | 12,780 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 12,040 | 1 | 12,040 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Pet Shop floor 3 east rail · PC · 30,188 triangles</summary>

View `pets` (2.85, 2.81) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,730 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-zoo-floor3-seal-basin-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 20,814 | 1 | 20,814 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,136 | 1 | 8,136 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / updatePen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,020 | 1 | 1,020 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / updatePen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 144 | 1 | 144 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPetShop / updatePen, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | pets root · Plane | 14.40 × 10.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Train Far Turn Overhead · PC · 1,292 triangles</summary>

View `toys` (4.68, 0.64) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-train-far-turn-overhead-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Plinth Against Window · PC · 20,894 triangles</summary>

View `toys` (1.21, -0.19) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,470 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-castle-plinth-against-window-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,402 | 1 | 9,402 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,226 | 1 | 6,226 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildFurn scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildFurn scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildFurn scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildFurn scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / buildFurn, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Claw Window Level · PC · 19,560 triangles</summary>

View `toys` (-3.78, -1.16) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,370 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/pc-perf-r75-arcade-claw-window-level-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Velvet Room from the entry · PC · 41,886 triangles</summary>

View `mafia` (0.24, 3.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,348 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-75/pc-perf-r75-club-lobby-velvet-door-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Floor East Lamps · PC · 38,758 triangles</summary>

View `mafia` (4.80, 1.82) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,476 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-75/pc-perf-r75-club-floor-east-lamps-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,012 | 1 | 5,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,280 | 1 | 4,280 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Bar Side Wall · PC · 44,094 triangles</summary>

View `mafia` (8.63, 2.82) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 16,328 shadow-caster triangles. 4 transparent or glow meshes with 8 triangles. [Screenshot](round-75/pc-perf-r75-club-bar-side-wall-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Dance Home Floor Duet Entry · PC · 5,624 triangles</summary>

View `home` (0.25, 2.06) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,490 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-75/pc-perf-r75-dance-home-floor-duet-entry-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | dnSpots / dnCam, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | dnSpots / dnCam, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dnSpots / dnCam, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | dnSpots / dnCam, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Zoo Atrium Middle Rail · iPad · 106,624 triangles</summary>

View `pets` (2.40, 3.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,884 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-zoo-atrium-middle-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,872 | 1 | 9,872 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / updatePen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / updatePen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,666 | 1 | 1,666 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Zoo Farm Hens Rear · iPad · 145,672 triangles</summary>

View `city` (-135.05, -106.14) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 33,942 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-75/ipad-perf-r75-zoo-farm-hens-rear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,704 | 1 | 18,704 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,704 | 1 | 18,704 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Train Track Tangent · iPad · 2,016 triangles</summary>

View `toys` (1.45, 2.05) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,034 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-train-track-tangent-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 224 | 1 | 224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Train And Castle Wide · iPad · 1,112 triangles</summary>

View `toys` (2.39, 0.79) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,034 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-train-and-castle-wide-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Sand Build South · iPad · 21,240 triangles</summary>

View `beach` (-0.63, 5.62) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,118 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-75/ipad-perf-r75-castle-sand-build-south-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / castleShow, batch 4 · baked mesh outline | 170.35 × 21.63 × 479.20 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / castleShow, batch 4 · baked mesh | 169.44 × 21.26 × 477.43 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / castleShow, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / castleShow, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / castleShow, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / castleShow, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 524 | 1 | 524 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / castleShow, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / castleShow, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 424 | 1 | 424 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / castleShow, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Claw Rail Hand · iPad · 12,582 triangles</summary>

View `toys` (-3.50, -2.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,994 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-arcade-claw-rail-hand-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Arcade Capsules Corner · iPad · 12,710 triangles</summary>

View `toys` (-3.38, -2.53) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-arcade-capsules-corner-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Zoo Front Till Reverse · iPad · 36,164 triangles</summary>

View `pets` (2.24, 2.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,282 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-zoo-front-till-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,900 | 1 | 21,900 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,100 | 1 | 7,100 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / updatePen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 3,830 | 1 | 3,830 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / updatePen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,274 | 1 | 2,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Ms. Paws / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Paws / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Zoo Floor3 Bear Rail · iPad · 49,950 triangles</summary>

View `pets` (-2.85, 2.05) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,732 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-zoo-floor3-bear-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | bear / buildActors · Sphere outline | 0.79 × 0.79 × 0.78 | 660 | 1 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | bear / buildActors · Sphere | 0.76 × 0.76 × 0.75 | 660 | 1 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Train Room From Cashier · iPad · 2,632 triangles</summary>

View `toys` (0.09, -2.14) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-train-room-from-cashier-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 1,472 | 1 | 1,472 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 596 | 1 | 596 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | Toy Store display train / buildToyStore · Box outline | 0.18 × 0.14 × 0.26 | 12 | 3 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Sand Reverse Shore · iPad · 29,830 triangles</summary>

View `beach` (-0.42, 1.58) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 18,042 shadow-caster triangles. 4 transparent or glow meshes with 32 triangles. [Screenshot](round-75/ipad-perf-r75-castle-sand-reverse-shore-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / castleShow, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / castleShow, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / castleShow, batch 4 · baked mesh outline | 170.35 × 21.63 × 479.20 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / castleShow, batch 4 · baked mesh | 169.44 × 21.26 × 477.43 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / castleShow, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 1,604 | 1 | 1,604 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / castleShow, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / castleShow, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / castleShow, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / castleShow, batch 19 · baked mesh | 0.62 × 0.56 × 0.71 | 702 | 1 | 702 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Arcade Toyshop Shelf End · iPad · 12,962 triangles</summary>

View `toys` (-1.11, 2.93) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,970 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/ipad-perf-r75-arcade-toyshop-shelf-end-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,502 | 1 | 7,502 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 4,650 | 1 | 4,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildClaw, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Table Over Felt · iPad · 27,358 triangles</summary>

View `mafia` (2.56, 1.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,000 shadow-caster triangles. 4 transparent or glow meshes with 54 triangles. [Screenshot](round-75/ipad-perf-r75-club-table-over-felt-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,132 | 1 | 5,132 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,328 | 1 | 4,328 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Floor West Edge · iPad · 77,763 triangles</summary>

View `mafia` (-4.10, 2.64) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 21,476 shadow-caster triangles. 16 transparent or glow meshes with 103 triangles. [Screenshot](round-75/ipad-perf-r75-club-floor-west-edge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts Lane From Side · iPad · 3,448 triangles</summary>

View `mafia` (10.01, -6.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-75/ipad-perf-r75-club-darts-lane-from-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | mfBuildRooms / mfNpcs, batch 1 · Sphere | 0.84 × 0.42 × 0.84 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Cylinder outline | 1.00 × 0.15 × 1.00 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Cylinder | 0.94 × 0.09 × 0.94 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Dance Home Practice Active · iPad · 7,320 triangles</summary>

View `home` (0.00, 1.69) at 21:33. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 2,278 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-75/ipad-perf-r75-dance-home-practice-active-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | dnSpots / dnCam, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | dnSpots / dnCam, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | dnSpots / dnCam, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop ground-floor rabbit hill · Sideways iPhone · 51,346 triangles</summary>

View `pets` (-1.60, 2.75) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-zoo-front-puppy-case-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,420 | 1 | 23,420 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,584 | 1 | 9,584 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / updatePen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,584 | 1 | 1,584 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / updatePen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 960 | 1 | 960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | pug / buildActors · Sphere outline | 0.41 × 0.41 × 0.41 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | pug / buildActors · Sphere | 0.38 × 0.38 × 0.38 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | pug / buildActors · Sphere outline | 2.00 × 2.00 × 1.97 | 396 | 1 | 396 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | pug / buildActors · Sphere | 2.00 × 2.00 × 1.97 | 396 | 1 | 396 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | pug / buildActors · Sphere | 0.28 × 0.28 × 0.28 | 396 | 1 | 396 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Zoo Aviary High Side · Sideways iPhone · 42,122 triangles</summary>

View `pets` (-3.73, -0.71) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,754 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-zoo-aviary-high-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,370 | 1 | 21,370 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,052 | 1 | 9,052 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / updatePen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,584 | 1 | 1,584 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / updatePen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 876 | 1 | 876 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Zoo Farm Sheep Snow · Sideways iPhone · 65,130 triangles</summary>

View `city` (-148.20, -102.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 10,154 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-75/iphone-perf-r75-zoo-farm-sheep-snow-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,966 | 1 | 3,966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,776 | 1 | 3,776 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 2,998 | 1 | 2,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Train Track Bend East · Sideways iPhone · 24,590 triangles</summary>

View `toys` (4.98, 2.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,038 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-train-track-bend-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Castle Plinth Reverse · Sideways iPhone · 25,286 triangles</summary>

View `toys` (2.09, -2.42) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,362 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-castle-plinth-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Castle Sand Dune Line · Sideways iPhone · 19,616 triangles</summary>

View `beach` (-5.30, 5.51) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,662 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-75/iphone-perf-r75-castle-sand-dune-line-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / castleShow, batch 4 · baked mesh outline | 172.80 × 23.91 × 487.28 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / castleShow, batch 4 · baked mesh | 171.89 × 23.54 × 485.51 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / castleShow, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / castleShow, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / castleShow, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / castleShow, batch 7 · baked mesh | 39.45 × 11.98 × 17.98 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / castleShow, batch 9 · baked mesh | 31.13 × 11.02 × 16.33 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / castleShow, batch 8 · baked mesh | 27.50 × 10.67 × 15.93 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / castleShow, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Claw Chute Low · Sideways iPhone · 19,362 triangles</summary>

View `toys` (-4.10, -0.66) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,238 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-arcade-claw-chute-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Zoo Large Floor2 From Stair · Sideways iPhone · 53,800 triangles</summary>

View `pets` (-3.85, 0.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,294 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-zoo-large-floor2-from-stair-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,540 | 1 | 23,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,920 | 1 | 9,920 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / updatePen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,586 | 1 | 4,586 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / updatePen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,838 | 1 | 2,838 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Train Side Track At Floor · Sideways iPhone · 10,904 triangles</summary>

View `toys` (2.13, 3.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-train-side-track-at-floor-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 6,250 | 1 | 6,250 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 3,782 | 1 | 3,782 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Chess Turrets Low · Sideways iPhone · 15,090 triangles</summary>

View `toys` (0.66, -0.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,214 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-castle-chess-turrets-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 8,630 | 1 | 8,630 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,694 | 1 | 5,694 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildFurn, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Arcade Claw Roof Reverse · Sideways iPhone · 12,580 triangles</summary>

View `toys` (-3.85, -3.22) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,994 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-arcade-claw-roof-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Arcade Street Doormat · Sideways iPhone · 137,679 triangles</summary>

View `city` (54.15, -29.68) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 94,501 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-75/iphone-perf-r75-arcade-street-doormat-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 30.03 × 5.34 × 34.18 | 7,638 | 1 | 7,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.61 × 30.69 | 7,016 | 1 | 7,016 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.57 × 30.63 | 6,988 | 1 | 6,988 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 5,710 | 1 | 5,710 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 5,412 | 1 | 5,412 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Table Wall Clock · Sideways iPhone · 72,646 triangles</summary>

View `mafia` (-3.63, -1.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 20,836 shadow-caster triangles. 13 transparent or glow meshes with 72 triangles. [Screenshot](round-75/iphone-perf-r75-club-table-wall-clock-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Bar Stool At Floor · Sideways iPhone · 18,710 triangles</summary>

View `mafia` (10.22, -0.91) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,260 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-75/iphone-perf-r75-club-bar-stool-at-floor-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,180 | 1 | 5,180 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,352 | 1 | 4,352 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 3 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 2 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 2 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 2 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 3 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 2 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 2 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 2 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Dance Home Floor Solo Side · Sideways iPhone · 5,452 triangles</summary>

View `home` (2.23, 0.77) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,308 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-75/iphone-perf-r75-dance-home-floor-solo-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | dnSpots / dnCam, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | dnSpots / dnCam, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dnSpots / dnCam, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | dnSpots / dnCam, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Claw Active Tray · Sideways iPhone · 24,290 triangles</summary>

View `toys` (-3.45, -1.74) at 12:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,170 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-arcade-claw-active-tray-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Zoo Window From Crossing Single Client · PC · 295,870 triangles</summary>

View `city` (20.85, 7.49) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 175,561 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-75/pc-perf-r75-zoo-window-from-crossing-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 16,716 | 1 | 16,716 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,160 | 1 | 15,160 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,780 | 1 | 12,780 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 12,040 | 1 | 12,040 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Club Lobby Velvet Door Single Client · PC · 38,510 triangles</summary>

View `mafia` (0.24, 3.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,656 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-75/pc-perf-r75-club-lobby-velvet-door-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Zoo Front Puppy Case Single Client · Sideways iPhone · 51,262 triangles</summary>

View `pets` (-1.60, 2.75) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-zoo-front-puppy-case-single-client-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / updatePen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,420 | 1 | 23,420 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / updatePen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,584 | 1 | 9,584 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / updatePen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,584 | 1 | 1,584 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / updatePen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 960 | 1 | 960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | pug / buildActors · Sphere outline | 0.41 × 0.41 × 0.41 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | pug / buildActors · Sphere | 0.38 × 0.38 × 0.38 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | pug / buildActors · Sphere outline | 2.00 × 2.00 × 1.97 | 396 | 1 | 396 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | pug / buildActors · Sphere | 2.00 × 2.00 × 1.97 | 396 | 1 | 396 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | pug / buildActors · Sphere | 0.28 × 0.28 × 0.28 | 396 | 1 | 396 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Arcade Claw Roof Reverse Single Client · Sideways iPhone · 12,580 triangles</summary>

View `toys` (-3.85, -3.22) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,994 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-75/iphone-perf-r75-arcade-claw-roof-reverse-single-client-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

### Single-client timing repeats

| View | Profile | Overlapping playtest FPS | Single-client FPS | Ranked triangles in single-client repeat |
| --- | --- | --- | --- | --- |
| Arcade Claw Roof Reverse | Sideways iPhone | 3.74 | 8.09 | 12,580 |
| Velvet Room from the entry | PC | 0.51 | 0.99 | 38,510 |
| Pet Shop ground-floor rabbit hill | Sideways iPhone | 1.56 | 2.95 | 51,262 |
| Zoo Window From Crossing | PC | 0.54 | 0.73 | 295,870 |

## Photographer’s patrol

49 day views and 49 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Arcade Capsules Corner | [Day](round-75/pc-r75-walk-arcade-capsules-corner-day.jpg) | [Night](round-75/pc-r75-walk-arcade-capsules-corner-night.jpg) |
| Arcade Claw Chute Low | [Day](round-75/pc-r75-walk-arcade-claw-chute-low-day.jpg) | [Night](round-75/pc-r75-walk-arcade-claw-chute-low-night.jpg) |
| Arcade Claw Rail Hand | [Day](round-75/pc-r75-walk-arcade-claw-rail-hand-day.jpg) | [Night](round-75/pc-r75-walk-arcade-claw-rail-hand-night.jpg) |
| Arcade Claw Roof Reverse | [Day](round-75/pc-r75-walk-arcade-claw-roof-reverse-day.jpg) | [Night](round-75/pc-r75-walk-arcade-claw-roof-reverse-night.jpg) |
| Arcade Claw Window Level | [Day](round-75/pc-r75-walk-arcade-claw-window-level-day.jpg) | [Night](round-75/pc-r75-walk-arcade-claw-window-level-night.jpg) |
| Arcade Shelf To Exit | [Day](round-75/pc-r75-walk-arcade-shelf-to-exit-day.jpg) | [Night](round-75/pc-r75-walk-arcade-shelf-to-exit-night.jpg) |
| Arcade Street Doormat | [Day](round-75/pc-r75-walk-arcade-street-doormat-day.jpg) | [Night](round-75/pc-r75-walk-arcade-street-doormat-night.jpg) |
| Arcade Toyshop Shelf End | [Day](round-75/pc-r75-walk-arcade-toyshop-shelf-end-day.jpg) | [Night](round-75/pc-r75-walk-arcade-toyshop-shelf-end-night.jpg) |
| Arcade Window Street | [Day](round-75/pc-r75-walk-arcade-window-street-day.jpg) | [Night](round-75/pc-r75-walk-arcade-window-street-night.jpg) |
| Castle Chess Turrets Low | [Day](round-75/pc-r75-walk-castle-chess-turrets-low-day.jpg) | [Night](round-75/pc-r75-walk-castle-chess-turrets-low-night.jpg) |
| Castle Plinth Against Window | [Day](round-75/pc-r75-walk-castle-plinth-against-window-day.jpg) | [Night](round-75/pc-r75-walk-castle-plinth-against-window-night.jpg) |
| Castle Plinth Reverse | [Day](round-75/pc-r75-walk-castle-plinth-reverse-day.jpg) | [Night](round-75/pc-r75-walk-castle-plinth-reverse-night.jpg) |
| Castle Plinth Toyshop Door | [Day](round-75/pc-r75-walk-castle-plinth-toyshop-door-day.jpg) | [Night](round-75/pc-r75-walk-castle-plinth-toyshop-door-night.jpg) |
| Castle Sand Build South | [Day](round-75/pc-r75-walk-castle-sand-build-south-day.jpg) | [Night](round-75/pc-r75-walk-castle-sand-build-south-night.jpg) |
| Castle Sand Dune Line | [Day](round-75/pc-r75-walk-castle-sand-dune-line-day.jpg) | [Night](round-75/pc-r75-walk-castle-sand-dune-line-night.jpg) |
| Castle Sand Reverse Shore | [Day](round-75/pc-r75-walk-castle-sand-reverse-shore-day.jpg) | [Night](round-75/pc-r75-walk-castle-sand-reverse-shore-night.jpg) |
| Club Bar Side Wall | [Day](round-75/pc-r75-walk-club-bar-side-wall-day.jpg) | [Night](round-75/pc-r75-walk-club-bar-side-wall-night.jpg) |
| Club Bar Stool At Floor | [Day](round-75/pc-r75-walk-club-bar-stool-at-floor-day.jpg) | [Night](round-75/pc-r75-walk-club-bar-stool-at-floor-night.jpg) |
| Club Darts Lane From Side | [Day](round-75/pc-r75-walk-club-darts-lane-from-side-day.jpg) | [Night](round-75/pc-r75-walk-club-darts-lane-from-side-night.jpg) |
| Club Floor East Lamps | [Day](round-75/pc-r75-walk-club-floor-east-lamps-day.jpg) | [Night](round-75/pc-r75-walk-club-floor-east-lamps-night.jpg) |
| Club Floor West Edge | [Day](round-75/pc-r75-walk-club-floor-west-edge-day.jpg) | [Night](round-75/pc-r75-walk-club-floor-west-edge-night.jpg) |
| Velvet Room from the entry | [Day](round-75/pc-r75-walk-club-lobby-velvet-door-day.jpg) | [Night](round-75/pc-r75-walk-club-lobby-velvet-door-night.jpg) |
| Club Table Over Felt | [Day](round-75/pc-r75-walk-club-table-over-felt-day.jpg) | [Night](round-75/pc-r75-walk-club-table-over-felt-night.jpg) |
| Club Table Wall Clock | [Day](round-75/pc-r75-walk-club-table-wall-clock-day.jpg) | [Night](round-75/pc-r75-walk-club-table-wall-clock-night.jpg) |
| Dance Home Floor Duet Entry | [Day](round-75/pc-r75-walk-dance-home-floor-duet-entry-day.jpg) | [Night](round-75/pc-r75-walk-dance-home-floor-duet-entry-night.jpg) |
| Dance Home Floor Solo Side | [Day](round-75/pc-r75-walk-dance-home-floor-solo-side-day.jpg) | [Night](round-75/pc-r75-walk-dance-home-floor-solo-side-night.jpg) |
| Train And Castle Wide | [Day](round-75/pc-r75-walk-train-and-castle-wide-day.jpg) | [Night](round-75/pc-r75-walk-train-and-castle-wide-night.jpg) |
| Train Far Turn Overhead | [Day](round-75/pc-r75-walk-train-far-turn-overhead-day.jpg) | [Night](round-75/pc-r75-walk-train-far-turn-overhead-night.jpg) |
| Train Room From Cashier | [Day](round-75/pc-r75-walk-train-room-from-cashier-day.jpg) | [Night](round-75/pc-r75-walk-train-room-from-cashier-night.jpg) |
| Train Side Track At Floor | [Day](round-75/pc-r75-walk-train-side-track-at-floor-day.jpg) | [Night](round-75/pc-r75-walk-train-side-track-at-floor-night.jpg) |
| Train Track Around Table | [Day](round-75/pc-r75-walk-train-track-around-table-day.jpg) | [Night](round-75/pc-r75-walk-train-track-around-table-night.jpg) |
| Train Track Bend East | [Day](round-75/pc-r75-walk-train-track-bend-east-day.jpg) | [Night](round-75/pc-r75-walk-train-track-bend-east-night.jpg) |
| Train Track Tangent | [Day](round-75/pc-r75-walk-train-track-tangent-day.jpg) | [Night](round-75/pc-r75-walk-train-track-tangent-night.jpg) |
| Zoo Atrium Middle Rail | [Day](round-75/pc-r75-walk-zoo-atrium-middle-rail-day.jpg) | [Night](round-75/pc-r75-walk-zoo-atrium-middle-rail-night.jpg) |
| Zoo Aviary High Side | [Day](round-75/pc-r75-walk-zoo-aviary-high-side-day.jpg) | [Night](round-75/pc-r75-walk-zoo-aviary-high-side-night.jpg) |
| Zoo Farm Cows North Fence | [Day](round-75/pc-r75-walk-zoo-farm-cows-north-fence-day.jpg) | [Night](round-75/pc-r75-walk-zoo-farm-cows-north-fence-night.jpg) |
| Zoo Farm Hens Rear | [Day](round-75/pc-r75-walk-zoo-farm-hens-rear-day.jpg) | [Night](round-75/pc-r75-walk-zoo-farm-hens-rear-night.jpg) |
| Zoo Farm Piglet Corner | [Day](round-75/pc-r75-walk-zoo-farm-piglet-corner-day.jpg) | [Night](round-75/pc-r75-walk-zoo-farm-piglet-corner-night.jpg) |
| Zoo Farm Sheep Snow | [Day](round-75/pc-r75-walk-zoo-farm-sheep-snow-day.jpg) | [Night](round-75/pc-r75-walk-zoo-farm-sheep-snow-night.jpg) |
| Zoo Floor3 Bear Rail | [Day](round-75/pc-r75-walk-zoo-floor3-bear-rail-day.jpg) | [Night](round-75/pc-r75-walk-zoo-floor3-bear-rail-night.jpg) |
| Pet Shop floor 3 east rail | [Day](round-75/pc-r75-walk-zoo-floor3-seal-basin-day.jpg) | [Night](round-75/pc-r75-walk-zoo-floor3-seal-basin-night.jpg) |
| Pet Shop ground-floor rabbit hill | [Day](round-75/pc-r75-walk-zoo-front-puppy-case-day.jpg) | [Night](round-75/pc-r75-walk-zoo-front-puppy-case-night.jpg) |
| Zoo Front Till Reverse | [Day](round-75/pc-r75-walk-zoo-front-till-reverse-day.jpg) | [Night](round-75/pc-r75-walk-zoo-front-till-reverse-night.jpg) |
| Zoo Large Floor2 From Stair | [Day](round-75/pc-r75-walk-zoo-large-floor2-from-stair-day.jpg) | [Night](round-75/pc-r75-walk-zoo-large-floor2-from-stair-night.jpg) |
| Zoo Petshop Door Pavement | [Day](round-75/pc-r75-walk-zoo-petshop-door-pavement-day.jpg) | [Night](round-75/pc-r75-walk-zoo-petshop-door-pavement-night.jpg) |
| Zoo Petshop East Pavement | [Day](round-75/pc-r75-walk-zoo-petshop-east-pavement-day.jpg) | [Night](round-75/pc-r75-walk-zoo-petshop-east-pavement-night.jpg) |
| Zoo Shop Front | [Day](round-75/pc-r75-walk-zoo-shop-front-day.jpg) | [Night](round-75/pc-r75-walk-zoo-shop-front-night.jpg) |
| Zoo Wash Closer | [Day](round-75/pc-r75-walk-zoo-wash-closer-day.jpg) | [Night](round-75/pc-r75-walk-zoo-wash-closer-night.jpg) |
| Zoo Window From Crossing | [Day](round-75/pc-r75-walk-zoo-window-from-crossing-day.jpg) | [Night](round-75/pc-r75-walk-zoo-window-from-crossing-night.jpg) |
