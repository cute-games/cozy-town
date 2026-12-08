# Cozy Town Bug Hunt · Round 64

Tested **2026120711**, `claude/hunt-fixes` at `3631b8ec`, with main’s magazine round 7. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 1 scuff · 1 not working.

## VERIFY

The local saves had enough items to fill the first My stuff spread and leave one teddy bear on the final spread. The replay used the two-tap Sell control on each profile. The quiz replay submitted all six answers using native touch.

| Round 63 ID | Profile | Result | What was replayed | Evidence |
| --- | --- | --- | --- | --- |
| C01 · Last storage spread | PC · light | Pass | Sold the only piece on the final spread for 25 coins. My stuff stayed open. 8 pieces remained. | [PC](round-64/pc-r64-verify-sale-before-pc-light.jpg) · [PC](round-64/pc-r64-verify-sale-after-pc-light.jpg) |
| C01 · Last storage spread | PC · light | Pass | Sold the only stored piece for 25 coins. My stuff stayed open. 0 pieces remained. | [PC](round-64/pc-r64-verify-sale-before-pc-light-empty.jpg) · [PC](round-64/pc-r64-verify-sale-after-pc-light-empty.jpg) |
| C01 · Last storage spread | iPad · dark | Pass | Sold the only piece on the final spread for 25 coins. My stuff stayed open. 8 pieces remained. | [iPad](round-64/ipad-r64-verify-sale-before-ipad-dark.jpg) · [iPad](round-64/ipad-r64-verify-sale-after-ipad-dark.jpg) |
| C01 · Last storage spread | Sideways iPhone · light | Pass | Sold the only piece on the final spread for 25 coins. My stuff stayed open. 4 pieces remained. | [Sideways iPhone](round-64/iphone-r64-verify-sale-before-iphone-light.jpg) · [Sideways iPhone](round-64/iphone-r64-verify-sale-after-iphone-light.jpg) |
| B01 · Favourite spot label | Sideways iPhone · light | Pass | The row now reads “Favourite place”. The label and Window button had 15.4 px of clearance. Six taps recorded the answers and Find out showed 3 pieces. | [Sideways iPhone](round-64/iphone-r64-verify-quiz-label-light.jpg) · [Sideways iPhone](round-64/iphone-r64-verify-quiz-complete-light.jpg) |
| B01 · Favourite spot label | Sideways iPhone · dark | Pass | The row now reads “Favourite place”. The label and Window button had 15.4 px of clearance. Six taps recorded the answers and Find out showed 3 pieces. | [Sideways iPhone](round-64/iphone-r64-verify-quiz-label-dark.jpg) · [Sideways iPhone](round-64/iphone-r64-verify-quiz-complete-dark.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 3. 10/10 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Ash voted out (not Mafia) · 👻 Round 2, night: Lucky Lucia was caught · 👻 Round 3, night: Nonna Rosa was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-64/iphone-r64-mafia-1-Fern-result.jpg) · [iPad](round-64/ipad-r64-mafia-1-Pip-result.jpg) · [iPad](round-64/ipad-r64-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 10/10 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Gina Gelato voted out (Mafia!) · 👻 Round 2, night: Big Sal was caught · 🗳️ Round 2, vote: Paulie Pasta voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-64/iphone-r64-mafia-2-Fern-result.jpg) · [iPad](round-64/ipad-r64-mafia-2-Pip-result.jpg) · [iPad](round-64/ipad-r64-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Doctor | No | 🩺You are the Doctor!Each night, pick someone to protect (yourself too). |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-64/ipad-r64-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-64/iphone-r64-mafia-2-Fern-eyes.jpg) · [iPad](round-64/ipad-r64-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-64/ipad-r64-mafia-1-Pip-night-body.jpg) · [iPad](round-64/ipad-r64-mafia-1-Pip-vote-body.jpg) · [iPad](round-64/ipad-r64-mafia-2-Ash-night-body.jpg) · [iPad](round-64/ipad-r64-mafia-2-Ash-vote-body.jpg) · [iPad](round-64/ipad-r64-mafia-2-Pip-night-body.jpg) · [iPad](round-64/ipad-r64-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-64/iphone-r64-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-64/iphone-r64-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-64/iphone-r64-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-64/iphone-r64-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Beach bus and pier | Boarded together at the park and on the beach, rode both directions, checked the landing positions and walked the pier. The watcher framed the player from beside the walkway. | [iPad](round-64/ipad-r64-bus-beach-seat.jpg) · [iPad](round-64/ipad-r64-bus-park-seat.jpg) · [Sideways iPhone](round-64/iphone-r64-bus-beach-seat.jpg) · [Sideways iPhone](round-64/iphone-r64-bus-park-seat.jpg) · [iPad](round-64/ipad-bus-beach-arrived.jpg) · [iPad](round-64/ipad-bus-park-arrived.jpg) · [Sideways iPhone](round-64/iphone-bus-beach-arrived.jpg) · [Sideways iPhone](round-64/iphone-bus-park-arrived.jpg) · [iPad](round-64/ipad-r64-beach-pier-tip-watcher.jpg) · [Sideways iPhone](round-64/iphone-r64-beach-pier-tip-player.jpg) · [Sideways iPhone](round-64/iphone-r64-beach-pier-lookout.jpg) · [PC](round-64/pc-r64-walked-pier-1.jpg) · [PC](round-64/pc-r64-walked-pier-2.jpg) |
| Toy Store claw | Played the paid claw in the shop, then checked the watcher’s view of the lift and the result. The photographer inspected the tray, castle and shelves from low angles. | [iPad](round-64/ipad-r64-claw-lift-watcher.jpg) · [iPad](round-64/ipad-r64-claw-watches-done.jpg) · [Sideways iPhone](round-64/iphone-r64-claw-lift.jpg) · [Sideways iPhone](round-64/iphone-r64-claw-price.jpg) · [Sideways iPhone](round-64/iphone-r64-claw-result.jpg) · [PC](round-64/pc-r64-walk-toys-castle-underside-night.jpg) · [PC](round-64/pc-r64-walk-toys-claw-tray-oblique-night.jpg) · [PC](round-64/pc-r64-walk-toys-store-door-shelf-night.jpg) |
| Salon shift | Opened the hair request, handled the styling controls and compared the stylist and watcher views. The photographer checked the mirror and bench area. | [Sideways iPhone](round-64/iphone-r64-salon-pair-0-menu.jpg) · [Sideways iPhone](round-64/iphone-r64-salon-pair-1-menu.jpg) · [Sideways iPhone](round-64/iphone-r64-salon-pair-0-paid.jpg) · [Sideways iPhone](round-64/iphone-r64-salon-pair-1-paid.jpg) · [iPad](round-64/ipad-r64-salon-pair-0-restyled-watcher.jpg) · [iPad](round-64/ipad-r64-salon-pair-1-restyled-watcher.jpg) · [Sideways iPhone](round-64/iphone-r64-salon-pair-0-restyled.jpg) · [Sideways iPhone](round-64/iphone-r64-salon-pair-1-restyled.jpg) · [PC](round-64/pc-r64-walk-salon-back-mirror-low-night.jpg) · [PC](round-64/pc-r64-walk-salon-pink-waiting-low-night.jpg) |
| Fire Station | Checked the fire engine from player height and below the wheel arch. Used Pretend fire-pole slide and Ring the bell, then talked to Chief Sparky. The watcher framed the player at the pole. | [Sideways iPhone](round-64/iphone-r64-fire-engine-cab.jpg) · [iPad](round-64/ipad-r64-fire-pole-native-watcher.jpg) · [Sideways iPhone](round-64/iphone-r64-fire-pole-native-result.jpg) · [Sideways iPhone](round-64/iphone-r64-fire-bell-native-result.jpg) · [Sideways iPhone](round-64/iphone-r64-fire-chief-native-chat.jpg) |
| Pizzeria | Bought a counter pizza. Picked up a delivery, checked the held box on the watcher and completed the handoff. | [Sideways iPhone](round-64/iphone-r64-pizza-picked-up.jpg) · [iPad](round-64/ipad-r64-pizza-held-watcher.jpg) · [Sideways iPhone](round-64/iphone-r64-pizza-wallet-after.jpg) · [Sideways iPhone](round-64/iphone-job-pizza-finished-r36.jpg) |
| Christmas square | Tried Santa’s interaction with a friend nearby and repeated it. Inspected the tree, gifts and entrance with snow at night. | [iPad](round-64/ipad-r64-santa-watches.jpg) · [Sideways iPhone](round-64/iphone-r64-santa-first.jpg) · [Sideways iPhone](round-64/iphone-r64-santa-repeat.jpg) · [Sideways iPhone](round-64/iphone-r64-xmas-winter-garden.jpg) · [PC](round-64/pc-r64-walked-square-1.jpg) · [PC](round-64/pc-r64-walked-square-2.jpg) |
| Club bar and darts | Used the Back Bar menu and played the Coolmath darts round with the watcher outside. | [Sideways iPhone](round-64/iphone-r64-bar-menu47.jpg) · [Sideways iPhone](round-64/iphone-r64-bar-order47.jpg) · [Sideways iPhone](round-64/iphone-r64-darts-coolmath-finish.jpg) · [iPad](round-64/ipad-r64-darts-coolmath-watcher.jpg) |
| Pets, phone and dance | Played a pet-care action, opened the phone apps and reached the home duet result on player and partner screens. | [Sideways iPhone](round-64/iphone-r64-pet-care-action.jpg) · [iPad](round-64/ipad-r64-phone-held-watcher-iphone.jpg) · [iPad](round-64/ipad-r64-dance-duet-active.jpg) · [iPad](round-64/ipad-r64-dance-duet-result.jpg) · [Sideways iPhone](round-64/iphone-r64-dance-duet-active.jpg) · [Sideways iPhone](round-64/iphone-r64-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 19.7 m. The watcher saw alternating arm and leg swing, peaks of 0.44 and 0.55 radians, 3.5 cm of body-height travel, and a 1.60-radian heading change. [View](round-64/r64-side-player-iphone.webm) · [iPad](round-64/ipad-r64-r38-side-player-iphone-00.jpg) · [iPad](round-64/ipad-r64-r38-side-player-iphone-04.jpg) · [iPad](round-64/ipad-r64-r38-side-player-iphone-08.jpg) · [iPad](round-64/ipad-r64-r38-side-player-iphone-12.jpg) · [iPad](round-64/ipad-r64-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 1 | Park bus, seated at (-17.75, 2.78) and Phone → Bank after reloading | Pay 20 coins to board a regular bus and reload before departure. The wallet restores the 20 coins and the player is off the bus. The Bank still lists the boarding debit without a refund. In the control, getting off through the bus action records the refund as well. Reproduced on iPad and sideways iPhone. | [iPad](round-64/ipad-r64-fare-paid-seated-50.jpg) · [iPad](round-64/ipad-r64-fare-bank-after-reload-50.jpg) · [iPad](round-64/ipad-r64-fare-bank-after-get-off-50.jpg) · [Sideways iPhone](round-64/iphone-r64-fare-paid-seated-51.jpg) · [Sideways iPhone](round-64/iphone-r64-fare-bank-after-reload-51.jpg) · [Sideways iPhone](round-64/iphone-r64-fare-bank-after-get-off-51.jpg) |
| B01 | Scuff | 1 | Pizzeria counter (2.00, −1.98) · Phone → Bank after a paid order | The debit amount and minus sign are hard to read against the dark transaction tile. A normal counter purchase reproduced the contrast on iPad 2.20:1, Sideways iPhone 2.20:1. A light-mode control measured 4.90:1. | [iPad](round-64/ipad-r64-bank-debit-contrast-ipad-dark.jpg) · [Sideways iPhone](round-64/iphone-r64-bank-debit-contrast-iphone-dark.jpg) · [iPad](round-64/ipad-r64-bank-debit-contrast-ipad-light.jpg) |

## Suggested fix order

1. **B01.** Give `.uibk .out` a lighter dark-mode text colour. The current debit uses one red value for both themes. [css/style-1.css](https://github.com/cute-games/cozy-town/blob/3631b8ec9d67b95af6c753250d484edf04727050/css/style-1.css#L2639)
2. **C01.** Reconcile the temporary fare debit with the balance written by `saveJSON()`. The save credits the fare back, while `uiphLedger()` keeps its earlier debit row. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/3631b8ec9d67b95af6c753250d484edf04727050/js/03-game.js#L111) [js/08-hud.js](https://github.com/cute-games/cozy-town/blob/3631b8ec9d67b95af6c753250d484edf04727050/js/08-hud.js#L632)

## Self-review

- The bus result distinguishes the wallet and the Bank’s history. The normal boarding and Get off action served as a control for what a refund looks like.
- The local presence relay reproduced peer logic in six isolated profiles. All render timings use software rendering. The budget section retains known heavy static shoreline, town and shop draw groups for comparison.
- Earlier reports already cover pier footing and the sea lookout, the oven’s flat mouth, castle outline spikes, a watcher’s claw tray and high holiday draw counts. They are outside the new-find count.
- The initial scripted route needed a current label or camera position for Fire Station and pole. The photographs above identify the controls exercised on replay.
- The six-client run captured no browser console errors.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Beach Pier Legs Right | PC | 0.63 | 7.88 | 5 | 44,274 | 78 | 36 | [View](round-64/pc-perf-r64-beach-pier-legs-right-day.jpg) |
| Beach Surf Rail Over Sand | PC | 1.36 | 5.90 | 8 | 18,506 | 47 | 36 | [View](round-64/pc-perf-r64-beach-surf-rail-over-sand-day.jpg) |
| Toys Store Door Shelf | PC | 0.85 | 5.87 | 5 | 12,662 | 46 | 38 | [View](round-64/pc-perf-r64-toys-store-door-shelf-day.jpg) |
| Salon Back Mirror Low | PC | 1.77 | 5.65 | 10 | 3,002 | 17 | 41 | [View](round-64/pc-perf-r64-salon-back-mirror-low-day.jpg) |
| Fire Engine Wheel Arch | PC | 0.87 | 6.93 | 6 | 3,856 | 32 | 43 | [View](round-64/pc-perf-r64-fire-engine-wheel-arch-day.jpg) |
| Pizza Case Through Door | PC | 1.31 | 6.10 | 8 | 5,350 | 29 | 47 | [View](round-64/pc-perf-r64-pizza-case-through-door-day.jpg) |
| Xmas Snowbank To Tree | PC | 0.2 | 9.77 | 2 | 343,471 | 277 | 61 | [View](round-64/pc-perf-r64-xmas-snowbank-to-tree-day.jpg) |
| Club Round Table | PC | 0.34 | 5.90 | 2 | 38,916 | 398 | 77 | [View](round-64/pc-perf-r64-club-round-table-day.jpg) |
| Beach Pier Under Deck | iPad | 0.75 | 5.35 | 4 | 13,926 | 27 | 29 | [View](round-64/ipad-perf-r64-beach-pier-under-deck-night.jpg) |
| Beach Return Shelter Bench | iPad | 0.69 | 5.78 | 4 | 18,616 | 29 | 30 | [View](round-64/ipad-perf-r64-beach-return-shelter-bench-night.jpg) |
| Toys Castle Underside | iPad | 1.02 | 5.87 | 6 | 15,968 | 24 | 31 | [View](round-64/ipad-perf-r64-toys-castle-underside-night.jpg) |
| Salon Pink Waiting Low | iPad | 0.76 | 5.28 | 4 | 3,776 | 15 | 33 | [View](round-64/ipad-perf-r64-salon-pink-waiting-low-night.jpg) |
| Fire Pole Side Detail | iPad | 1.82 | 5.50 | 10 | 2,176 | 14 | 33 | [View](round-64/ipad-perf-r64-fire-pole-side-detail-night.jpg) |
| Pizza Low Table Side | iPad | 1.54 | 5.18 | 8 | 3,186 | 15 | 35 | [View](round-64/ipad-perf-r64-pizza-low-table-side-night.jpg) |
| Xmas Tree Gifts Side | iPad | 0.16 | 6.20 | 1 | 413,767 | 236 | 57 | [View](round-64/ipad-perf-r64-xmas-tree-gifts-side-night.jpg) |
| Club Back Bar | iPad | 0.99 | 6.05 | 6 | 30,608 | 107 | 70 | [View](round-64/ipad-perf-r64-club-back-bar-night.jpg) |
| Beach Pier End Front | Sideways iPhone | 3.68 | 5.17 | 19 | 16,030 | 42 | 28 | [View](round-64/iphone-perf-r64-beach-pier-end-front-night.jpg) |
| Bus Window Park Sched | Sideways iPhone | 0.58 | 5.13 | 3 | 311,159 | 262 | 53 | [View](round-64/iphone-perf-r64-bus-window-park-sched.jpg) |
| Toys Claw Tray Oblique | Sideways iPhone | 0.75 | 5.33 | 4 | 19,608 | 54 | 56 | [View](round-64/iphone-perf-r64-toys-claw-tray-oblique-night.jpg) |
| Fire Outside North | Sideways iPhone | 0.19 | 10.48 | 2 | 228,916 | 154 | 65 | [View](round-64/iphone-perf-r64-fire-outside-north-night.jpg) |
| Pizzeria Doorstep Angle | Sideways iPhone | 0.43 | 6.90 | 3 | 130,443 | 76 | 75 | [View](round-64/iphone-perf-r64-pizzeria-doorstep-angle-night.jpg) |
| Pizza West Seats | Sideways iPhone | 3.17 | 5.05 | 16 | 3,352 | 15 | 76 | [View](round-64/iphone-perf-r64-pizza-west-seats-night.jpg) |
| Xmas Santa Queue Side | Sideways iPhone | 0.38 | 5.23 | 2 | 303,463 | 205 | 76 | [View](round-64/iphone-perf-r64-xmas-santa-queue-side-night.jpg) |
| Club Darts Lane | Sideways iPhone | 3.61 | 5.27 | 19 | 2,400 | 22 | 80 | [View](round-64/iphone-perf-r64-club-darts-lane-night.jpg) |

The largest camera sample was **Xmas Tree Gifts Side** on iPad, with **413,767 triangles and 236 draws**. [Heaviest view](round-64/ipad-perf-r64-xmas-tree-gifts-side-night.jpg)

The three slowest software-rendered samples were Xmas Tree Gifts Side (iPad, 0.16 FPS), Fire Outside North (Sideways iPhone, 0.19 FPS), Xmas Snowbank To Tree (PC, 0.2 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 402,186 from city, 44,956 from hills and far trees, 24,094 from holiday decorations and Santa, 18,788 from Tree Park. The main frustum included about 210,614 shadow-caster triangles. Its 5 glow or transparent meshes contributed about 766 triangles.

### Geometry candidates

- **Beach, pier and bus.** Trim faces at the covered ends of pier planks and supports. Compare smaller shoreline zones and the number of segments on tiny seat mounts and wheel parts. Keep the deck surface, window sightlines and overlapping shadows in the comparisons.
- **Toy Store and Salon.** Try lower segments on tiny capsule details and chair hardware. Separate fixtures by aisle if they cannot be seen together. Keep the claw, capsules and dynamic characters separate so their motion stays visible.
- **Fire Station and Pizzeria.** Remove interior joins in the truck body and the hidden backs of flush kitchen trim. Test merging fixed wheel parts or shelves by material. Keep the engine outline and the oven opening readable from the aisle.
- **Christmas square and club.** Cut fully covered faces behind gifts and reduce small distant decorations only after comparing their night silhouettes. Keep bulbs and shadows on the tree in the test. The club table, role cards and darts pieces stay independent of these static objects.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Beach Pier Legs Right · PC · 44,274 triangles</summary>

View `beach` (18.35, -16.30) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 19,756 shadow-caster triangles. 4 transparent or glow meshes with 32 triangles. [Screenshot](round-64/pc-perf-r64-beach-pier-legs-right-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachStatic, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachStatic, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachStatic, batch 4 · baked mesh outline | 174.47 × 24.07 × 478.32 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / beachStatic, batch 4 · baked mesh | 173.56 × 23.70 × 476.55 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / beachStatic, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / beachStatic, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / beachStatic, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 1,924 | 1 | 1,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach / beachStatic, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 1,790 | 1 | 1,790 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach / beachStatic, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / beachStatic, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Surf Rail Over Sand · PC · 18,506 triangles</summary>

View `beach` (2.45, -11.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,508 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-64/pc-perf-r64-beach-surf-rail-over-sand-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachStatic, batch 4 · baked mesh outline | 174.47 × 24.07 × 478.32 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachStatic, batch 4 · baked mesh | 173.56 × 23.70 × 476.55 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachStatic, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,300 | 1 | 1,300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / beachStatic, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / beachStatic, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 868 | 1 | 868 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / beachStatic, batch 10 · baked mesh | 39.15 × 11.23 × 19.31 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / beachStatic, batch 9 · baked mesh | 30.18 × 10.95 × 19.23 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / beachStatic, batch 6 · baked mesh | 33.28 × 11.18 × 20.22 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach / beachStatic, batch 8 · baked mesh | 23.49 × 9.04 × 16.15 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toys Store Door Shelf · PC · 12,662 triangles</summary>

View `toys` (-0.92, 3.02) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,938 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/pc-perf-r64-toys-store-door-shelf-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 6,250 | 1 | 6,250 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 3,782 | 1 | 3,782 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildClaw scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 2 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildClaw scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 2 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildClaw scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 2 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildClaw scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 2 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / buildClaw, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildToyStore / buildClaw scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Salon Back Mirror Low · PC · 3,002 triangles</summary>

View `salon` (0.80, -1.61) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/pc-perf-r64-salon-back-mirror-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 900 | 1 | 900 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 836 | 1 | 836 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Engine Wheel Arch · PC · 3,856 triangles</summary>

View `fire` (-4.25, 1.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,204 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/pc-perf-r64-fire-engine-wheel-arch-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,356 | 1 | 1,356 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 860 | 1 | 860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.54 × 0.75 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chief Sparky / buildActors · baked mesh | 0.63 × 0.51 × 0.72 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Chief Sparky / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFireStation, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pizza Case Through Door · PC · 5,350 triangles</summary>

View `pizza` (0.72, 2.28) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/pc-perf-r64-pizza-case-through-door-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizza counter, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,416 | 1 | 2,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizza counter, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,264 | 1 | 1,264 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizza counter, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria / pizza counter, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Xmas Snowbank To Tree · PC · 343,471 triangles</summary>

View `city` (-15.15, -10.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 197,879 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-64/pc-perf-r64-xmas-snowbank-to-tree-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,396 | 1 | 13,396 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,606 | 1 | 10,606 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 8,078 | 1 | 8,078 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Round Table · PC · 38,916 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,620 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-64/pc-perf-r64-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach Pier Under Deck · iPad · 13,926 triangles</summary>

View `beach` (22.16, -11.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,522 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-64/ipad-perf-r64-beach-pier-under-deck-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachStatic, batch 4 · baked mesh outline | 163.55 × 23.12 × 478.83 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachStatic, batch 4 · baked mesh | 162.64 × 22.74 × 477.05 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachStatic, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildBeach / beachStatic, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / beachStatic, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / beachStatic, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / beachStatic, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 308 | 1 | 308 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / beachStatic, batch 0 · baked mesh outline | 0.51 × 2.28 × 2.42 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Return Shelter Bench · iPad · 18,616 triangles</summary>

View `beach` (-25.75, -1.23) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,840 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-64/ipad-perf-r64-beach-return-shelter-bench-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachStatic, batch 4 · baked mesh outline | 163.55 × 23.12 × 478.83 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachStatic, batch 4 · baked mesh | 162.64 × 22.74 × 477.05 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachStatic, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,844 | 1 | 2,844 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / beachStatic, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,844 | 1 | 2,844 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / beachStatic, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / beachStatic, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / beachStatic, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / beachStatic, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 212 | 1 | 212 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / beachStatic, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 176 | 1 | 176 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toys Castle Underside · iPad · 15,968 triangles</summary>

View `toys` (1.40, -0.36) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,262 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/ipad-perf-r64-toys-castle-underside-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 8,746 | 1 | 8,746 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,050 | 1 | 6,050 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Sphere outline | 0.34 × 0.34 × 0.34 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Sphere outline | 0.34 × 0.34 × 0.34 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Pink Waiting Low · iPad · 3,776 triangles</summary>

View `salon` (-1.60, 2.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,128 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/ipad-perf-r64-salon-pink-waiting-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,880 | 1 | 1,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 952 | 1 | 952 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Pole Side Detail · iPad · 2,176 triangles</summary>

View `fire` (2.45, 0.54) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/ipad-perf-r64-fire-pole-side-detail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 588 | 1 | 588 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizza Low Table Side · iPad · 3,186 triangles</summary>

View `pizza` (-2.40, 1.95) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/ipad-perf-r64-pizza-low-table-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizza counter, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,744 | 1 | 1,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizza counter, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 856 | 1 | 856 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizza counter, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizza counter, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Tree Gifts Side · iPad · 413,767 triangles</summary>

View `city` (-22.66, -13.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 210,614 shadow-caster triangles. 5 transparent or glow meshes with 766 triangles. [Screenshot](round-64/ipad-perf-r64-xmas-tree-gifts-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 9,934 | 1 | 9,934 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Back Bar · iPad · 30,608 triangles</summary>

View `mafia` (8.55, 0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,940 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-64/ipad-perf-r64-club-back-bar-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,404 | 1 | 9,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,418 | 1 | 7,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach Pier End Front · Sideways iPhone · 16,030 triangles</summary>

View `beach` (23.60, -14.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-64/iphone-perf-r64-beach-pier-end-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachStatic, batch 4 · baked mesh outline | 175.32 × 23.55 × 486.12 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachStatic, batch 4 · baked mesh | 174.41 × 23.18 × 484.35 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachStatic, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / beachStatic, batch 7 · baked mesh | 39.39 × 12.39 × 20.05 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / beachStatic, batch 9 · baked mesh | 32.58 × 11.92 × 18.47 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / beachStatic, batch 6 · baked mesh | 32.74 × 11.14 × 18.52 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach / beachStatic, batch 8 · baked mesh | 27.53 × 10.37 × 16.40 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / beachStatic, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / beachStatic, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 316 | 1 | 316 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bus Window Park Sched · Sideways iPhone · 311,159 triangles</summary>

View `city` (-17.75, 2.78) at 08:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 203,610 shadow-caster triangles. 22 transparent or glow meshes with 910 triangles. [Screenshot](round-64/iphone-perf-r64-bus-window-park-sched.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Toys Claw Tray Oblique · Sideways iPhone · 19,608 triangles</summary>

View `toys` (-3.85, -0.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,394 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/iphone-perf-r64-toys-claw-tray-oblique-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Fire Outside North · Sideways iPhone · 228,916 triangles</summary>

View `city` (-56.25, -28.18) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 101,508 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-64/iphone-perf-r64-fire-outside-north-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.65 × 32.70 | 5,376 | 1 | 5,376 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.01 × 5.74 × 32.64 | 5,308 | 1 | 5,308 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pizzeria Doorstep Angle · Sideways iPhone · 130,443 triangles</summary>

View `city` (56.85, 9.95) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 89,283 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-64/iphone-perf-r64-pizzeria-doorstep-angle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 30.03 × 5.34 × 34.18 | 7,638 | 1 | 7,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 7,572 | 1 | 7,572 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 6,718 | 1 | 6,718 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.01 × 5.57 × 30.63 | 6,204 | 1 | 6,204 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.61 × 30.69 | 5,728 | 1 | 5,728 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pizza West Seats · Sideways iPhone · 3,352 triangles</summary>

View `pizza` (-2.55, 1.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,856 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-64/iphone-perf-r64-pizza-west-seats-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizza counter, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,744 | 1 | 1,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizza counter, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 856 | 1 | 856 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizza counter, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPizzeria / pizza counter, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Santa Queue Side · Sideways iPhone · 303,463 triangles</summary>

View `city` (-19.64, -10.08) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 193,943 shadow-caster triangles. 4 transparent or glow meshes with 766 triangles. [Screenshot](round-64/iphone-perf-r64-xmas-santa-queue-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 8,078 | 1 | 8,078 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 7,980 | 1 | 7,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,400 triangles</summary>

View `mafia` (8.80, -7.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-64/iphone-perf-r64-club-darts-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

## Photographer’s patrol

26 day views and 26 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Beach Pier End Front | [Day](round-64/pc-r64-walk-beach-pier-end-front-day.jpg) | [Night](round-64/pc-r64-walk-beach-pier-end-front-night.jpg) |
| Beach Pier Legs Right | [Day](round-64/pc-r64-walk-beach-pier-legs-right-day.jpg) | [Night](round-64/pc-r64-walk-beach-pier-legs-right-night.jpg) |
| Beach Pier Under Deck | [Day](round-64/pc-r64-walk-beach-pier-under-deck-day.jpg) | [Night](round-64/pc-r64-walk-beach-pier-under-deck-night.jpg) |
| Beach Return Plank East | [Day](round-64/pc-r64-walk-beach-return-plank-east-day.jpg) | [Night](round-64/pc-r64-walk-beach-return-plank-east-night.jpg) |
| Beach Return Shelter Bench | [Day](round-64/pc-r64-walk-beach-return-shelter-bench-day.jpg) | [Night](round-64/pc-r64-walk-beach-return-shelter-bench-night.jpg) |
| Beach Surf Rail Over Sand | [Day](round-64/pc-r64-walk-beach-surf-rail-over-sand-day.jpg) | [Night](round-64/pc-r64-walk-beach-surf-rail-over-sand-night.jpg) |
| Club Back Bar | [Day](round-64/pc-r64-walk-club-back-bar-day.jpg) | [Night](round-64/pc-r64-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-64/pc-r64-walk-club-darts-lane-day.jpg) | [Night](round-64/pc-r64-walk-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-64/pc-r64-walk-club-round-table-day.jpg) | [Night](round-64/pc-r64-walk-club-round-table-night.jpg) |
| Fire Engine Wheel Arch | [Day](round-64/pc-r64-walk-fire-engine-wheel-arch-day.jpg) | [Night](round-64/pc-r64-walk-fire-engine-wheel-arch-night.jpg) |
| Fire Outside North | [Day](round-64/pc-r64-walk-fire-outside-north-day.jpg) | [Night](round-64/pc-r64-walk-fire-outside-north-night.jpg) |
| Fire Pole Side Detail | [Day](round-64/pc-r64-walk-fire-pole-side-detail-day.jpg) | [Night](round-64/pc-r64-walk-fire-pole-side-detail-night.jpg) |
| Fire Prone Spare Wheel | [Day](round-64/pc-r64-walk-fire-prone-spare-wheel-day.jpg) | [Night](round-64/pc-r64-walk-fire-prone-spare-wheel-night.jpg) |
| Pizza Case Through Door | [Day](round-64/pc-r64-walk-pizza-case-through-door-day.jpg) | [Night](round-64/pc-r64-walk-pizza-case-through-door-night.jpg) |
| Pizza Low Table Side | [Day](round-64/pc-r64-walk-pizza-low-table-side-day.jpg) | [Night](round-64/pc-r64-walk-pizza-low-table-side-night.jpg) |
| Pizza West Seats | [Day](round-64/pc-r64-walk-pizza-west-seats-day.jpg) | [Night](round-64/pc-r64-walk-pizza-west-seats-night.jpg) |
| Pizzeria Doorstep Angle | [Day](round-64/pc-r64-walk-pizzeria-doorstep-angle-day.jpg) | [Night](round-64/pc-r64-walk-pizzeria-doorstep-angle-night.jpg) |
| Salon Back Mirror Low | [Day](round-64/pc-r64-walk-salon-back-mirror-low-day.jpg) | [Night](round-64/pc-r64-walk-salon-back-mirror-low-night.jpg) |
| Salon Pink Waiting Low | [Day](round-64/pc-r64-walk-salon-pink-waiting-low-day.jpg) | [Night](round-64/pc-r64-walk-salon-pink-waiting-low-night.jpg) |
| Toys Castle Underside | [Day](round-64/pc-r64-walk-toys-castle-underside-day.jpg) | [Night](round-64/pc-r64-walk-toys-castle-underside-night.jpg) |
| Toys Claw Tray Oblique | [Day](round-64/pc-r64-walk-toys-claw-tray-oblique-day.jpg) | [Night](round-64/pc-r64-walk-toys-claw-tray-oblique-night.jpg) |
| Toys Store Door Shelf | [Day](round-64/pc-r64-walk-toys-store-door-shelf-day.jpg) | [Night](round-64/pc-r64-walk-toys-store-door-shelf-night.jpg) |
| Xmas Market View | [Day](round-64/pc-r64-walk-xmas-market-view-day.jpg) | [Night](round-64/pc-r64-walk-xmas-market-view-night.jpg) |
| Xmas Santa Queue Side | [Day](round-64/pc-r64-walk-xmas-santa-queue-side-day.jpg) | [Night](round-64/pc-r64-walk-xmas-santa-queue-side-night.jpg) |
| Xmas Snowbank To Tree | [Day](round-64/pc-r64-walk-xmas-snowbank-to-tree-day.jpg) | [Night](round-64/pc-r64-walk-xmas-snowbank-to-tree-night.jpg) |
| Xmas Tree Gifts Side | [Day](round-64/pc-r64-walk-xmas-tree-gifts-side-day.jpg) | [Night](round-64/pc-r64-walk-xmas-tree-gifts-side-night.jpg) |
