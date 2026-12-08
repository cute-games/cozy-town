# Cozy Town Bug Hunt · Round 72

Tested **2026120802**, `claude/hunt-fixes` at `9c3a0c64`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, eligible job bookings, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 1 scuff · 0 not working.

## VERIFY

### r70 B01 · Homework Answer key

| Profile | Theme and lesson | Foreground on mint | Contrast | Result | Evidence |
| --- | --- | --- | --- | --- | --- |
| Sideways iPhone | Dark · Math | `#167a45` / `#e3f8ec` | 4.84:1 | Pass | [Sideways iPhone](round-72/iphone-r72-school-answer-key-math-dark.jpg) |
| Sideways iPhone | Light · History | `#167a45` / `#e3f8ec` | 4.84:1 | Pass | [Sideways iPhone](round-72/iphone-r72-school-answer-key-history-light.jpg) |
| iPad | Light · Math | `#167a45` / `#e3f8ec` | 4.84:1 | Pass | [iPad](round-72/ipad-r72-school-answer-key-math-light.jpg) |
| iPad | Dark · Math | `#167a45` / `#e3f8ec` | 4.84:1 | Pass | [iPad](round-72/ipad-r72-school-answer-key-math-dark.jpg) |

The homework replay used **2026120802** at `9c3a0c64`. The iPad and sideways iPhone profiles opened the answer key by touch during lesson grading.

### r71 C01 · Shared Pet Show contestant Leave

The contestant exit replay used **2026120803** at `662a9718`.

| Who left | Profiles, host then guest | Result | Remaining contestant | Evidence |
| --- | --- | --- | --- | --- |
| Host | Sideways iPhone / iPad | Pass. Leave closed the card. No repeat invite. | Finished with 3 town pets and reached the scored result. Earned 40 coins. | [Sideways iPhone](round-72/iphone-r72-show-verify-host-touch-joined.jpg) · [iPad](round-72/ipad-r72-show-verify-host-touch-joined.jpg) · [Sideways iPhone](round-72/iphone-r72-show-verify-host-touch-left.jpg) · [iPad](round-72/ipad-r72-show-verify-host-touch-left.jpg) · [iPad](round-72/ipad-r72-show-verify-host-touch-now-0.jpg) · [iPad](round-72/ipad-r72-show-verify-host-touch-now-1.jpg) · [iPad](round-72/ipad-r72-show-verify-host-touch-now-2.jpg) · [Sideways iPhone](round-72/iphone-r72-show-verify-host-touch-finish.jpg) · [iPad](round-72/ipad-r72-show-verify-host-touch-finish.jpg) |
| Joined | iPad / Sideways iPhone | Pass. Leave closed the card. No repeat invite. | Finished with 3 town pets and reached the scored result. Earned 15 coins. | [iPad](round-72/ipad-r72-show-verify-joined-touch-joined.jpg) · [Sideways iPhone](round-72/iphone-r72-show-verify-joined-touch-joined.jpg) · [iPad](round-72/ipad-r72-show-verify-joined-touch-left.jpg) · [Sideways iPhone](round-72/iphone-r72-show-verify-joined-touch-left.jpg) · [iPad](round-72/ipad-r72-show-verify-joined-touch-now-0.jpg) · [iPad](round-72/ipad-r72-show-verify-joined-touch-now-1.jpg) · [iPad](round-72/ipad-r72-show-verify-joined-touch-now-2.jpg) · [iPad](round-72/ipad-r72-show-verify-joined-touch-finish.jpg) · [Sideways iPhone](round-72/iphone-r72-show-verify-joined-touch-finish.jpg) |
| Host | PC / iPad | Pass. Leave closed the card. No repeat invite. | Finished with 3 town pets and reached the scored result. Earned 15 coins. | [PC](round-72/pc-r72-show-verify-host-pc-joined.jpg) · [iPad](round-72/ipad-r72-show-verify-host-pc-joined.jpg) · [PC](round-72/pc-r72-show-verify-host-pc-left.jpg) · [iPad](round-72/ipad-r72-show-verify-host-pc-left.jpg) · [iPad](round-72/ipad-r72-show-verify-host-pc-now-0.jpg) · [iPad](round-72/ipad-r72-show-verify-host-pc-now-1.jpg) · [iPad](round-72/ipad-r72-show-verify-host-pc-now-2.jpg) · [PC](round-72/pc-r72-show-verify-host-pc-finish.jpg) · [iPad](round-72/ipad-r72-show-verify-host-pc-finish.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (not Mafia) · 👻 Round 2, night: Nonna Rosa was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-72/iphone-r72-mafia-1-Fern-result.jpg) · [iPad](round-72/ipad-r72-mafia-1-Pip-result.jpg) · [iPad](round-72/ipad-r72-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 9/9 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 👻 Round 2, night: Vinny Cannoli was caught · 🗳️ Round 2, vote: Mama Mozzare… voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-72/iphone-r72-mafia-2-Fern-result.jpg) · [iPad](round-72/ipad-r72-mafia-2-Pip-result.jpg) · [iPad](round-72/ipad-r72-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |
| Night | Detective | No | 🔍 Detective · ✅ Done |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-72/ipad-r72-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-72/iphone-r72-mafia-2-Fern-eyes.jpg) · [iPad](round-72/ipad-r72-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-72/ipad-r72-mafia-1-Pip-night-body.jpg) · [iPad](round-72/ipad-r72-mafia-2-Ash-night-body.jpg) · [iPad](round-72/ipad-r72-mafia-2-Ash-vote-body.jpg) · [iPad](round-72/ipad-r72-mafia-2-Pip-night-body.jpg) · [iPad](round-72/ipad-r72-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-72/iphone-r72-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-72/iphone-r72-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-72/iphone-r72-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-72/iphone-r72-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The players used the door 31 action at the Apartments by the park before sitting at the Mafia table. [Sideways iPhone](round-72/iphone-r72-door31-player.jpg)

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Vet clinic | Used the stairs, walked in to Dr. Rūta’s examination, and checked the owner and watcher views through the completed visit. | [Sideways iPhone](round-72/iphone-r72-vet-nurse-waiting.jpg) · [Sideways iPhone](round-72/iphone-r72-vet-stairs-arrival-visit.jpg) · [Sideways iPhone](round-72/iphone-r72-vet-stairs-mid-climb.jpg) · [Sideways iPhone](round-72/iphone-r72-vet-stairs-prompt.jpg) · [iPad](round-72/ipad-r72-vet-paid-exam-watcher.jpg) · [Sideways iPhone](round-72/iphone-r72-vet-paid-exam-player.jpg) · [Sideways iPhone](round-72/iphone-r72-vet-paid-exam-result.jpg) · [Sideways iPhone](round-72/iphone-r72-vet-booked.jpg) · [Sideways iPhone](round-72/iphone-r72-vet-visit-paid.jpg) |
| Pet yard | Ran the Duck ramp and splash tub and the Dog agility course through their Playtime buttons, and compared the watcher’s view. | [Sideways iPhone](round-72/iphone-r72-gear-duck-yard-busy.jpg) · [Sideways iPhone](round-72/iphone-r72-gear-duck-yard-ready.jpg) · [Sideways iPhone](round-72/iphone-r72-gear-dog-yard-busy.jpg) · [Sideways iPhone](round-72/iphone-r72-gear-dog-yard-ready.jpg) · [iPad](round-72/ipad-r72-yard-active-dog-watcher.jpg) · [iPad](round-72/ipad-r72-yard-active-duck-watcher.jpg) |
| Library | Read books from multiple shelves, checked and claimed the Bookworm reward, tried a closed-hours reading and sat with a watcher. | [iPad](round-72/ipad-r72-library-shelf-read-0.jpg) · [iPad](round-72/ipad-r72-library-shelf-read-1.jpg) · [iPad](round-72/ipad-r72-library-shelf-read-2.jpg) · [iPad](round-72/ipad-r72-library-shelf-read-3.jpg) · [iPad](round-72/ipad-r72-library-shelf-read-4.jpg) · [iPad](round-72/ipad-r72-library-shelf-read-5.jpg) · [iPad](round-72/ipad-r72-library-bookworm-ready.jpg) · [iPad](round-72/ipad-r72-library-bookworm-reward.jpg) · [iPad](round-72/ipad-r72-library-night-closed.jpg) · [Sideways iPhone](round-72/iphone-r72-library-friend-seat.jpg) |
| Café, Bakery and Ice Cream | Bought counter items and compared the charged coins with the displayed prices at Café, Bakery, Ice Cream. | [Sideways iPhone](round-72/iphone-r72-bakery-purchase-receipt.jpg) · [Sideways iPhone](round-72/iphone-r72-cafe-purchase-receipt.jpg) · [Sideways iPhone](round-72/iphone-r72-icecream-purchase-receipt.jpg) · [iPad](round-72/ipad-r72-bakery-purchase-watcher.jpg) · [iPad](round-72/ipad-r72-cafe-purchase-watcher.jpg) · [iPad](round-72/ipad-r72-icecream-purchase-watcher.jpg) |
| Cooking | Used the home stove and its recipe book. The café row offered public purchases and ingredients for home recipes. The jobs app lists Salon, delivery, Designer, teacher and Photographer. | [Sideways iPhone](round-72/iphone-r72-cooking-shop-milk.jpg) · [Sideways iPhone](round-72/iphone-r72-cooking-result.jpg) · [iPad](round-72/ipad-r72-available-jobs-light.jpg) · [Sideways iPhone](round-72/iphone-r72-available-jobs-dark.jpg) |
| Clothes Shop | Bought a cap, checked the owned-colour control and wore the cap out of the fitting mirror. | [iPad](round-72/ipad-r72-clothes-cap-watcher.jpg) · [Sideways iPhone](round-72/iphone-r72-clothes-cap-mirror.jpg) · [Sideways iPhone](round-72/iphone-r72-clothes-cap-new.jpg) · [Sideways iPhone](round-72/iphone-r72-clothes-cap-owned.jpg) |
| Salon | Took a customer’s request, completed and submitted the haircut, then checked the watcher’s view of the customer departing. | [Sideways iPhone](round-72/iphone-r72-salon-style-request.jpg) · [iPad](round-72/ipad-r72-salon-watch-customer-leaves.jpg) · [iPad](round-72/ipad-r72-salon-watch-customer.jpg) · [Sideways iPhone](round-72/iphone-r72-salon-finished-hair.jpg) · [Sideways iPhone](round-72/iphone-r72-salon-payment.jpg) |
| Tree Park zip-lines | Took the Easy, Medium and Hard finish routes, checking the rider’s grip from the watcher’s camera and the landing from the player’s eyes. | [iPad](round-72/ipad-r72-zip-replay-easy-1-watcher.jpg) · [iPad](round-72/ipad-r72-zip-replay-hard-0-watcher.jpg) · [iPad](round-72/ipad-r72-zip-replay-hard-3-watcher.jpg) · [iPad](round-72/ipad-r72-zip-replay-medium-2-watcher.jpg) · [Sideways iPhone](round-72/iphone-r72-zip-replay-easy-1-landed.jpg) · [Sideways iPhone](round-72/iphone-r72-zip-replay-hard-0-landed.jpg) · [Sideways iPhone](round-72/iphone-r72-zip-replay-hard-3-landed.jpg) · [Sideways iPhone](round-72/iphone-r72-zip-replay-medium-2-landed.jpg) |
| Duck Dock and pond | Fed ducks with the watcher nearby and followed the boardwalk toward the signs. | [iPad](round-72/ipad-r72-duck-pond-feed-watcher.jpg) · [Sideways iPhone](round-72/iphone-r72-duck-pond-feed-player.jpg) · [PC](round-72/pc-r72-walked-duck-dock-1.jpg) · [PC](round-72/pc-r72-walked-duck-dock-2.jpg) |
| Velvet Room and Back Bar | Opened the bar menu and ordered. The darts replay reached its score view. | [Sideways iPhone](round-72/iphone-r72-bar-menu47.jpg) · [Sideways iPhone](round-72/iphone-r72-bar-order47.jpg) · [iPad](round-72/ipad-r72-bar-serve-watcher47.jpg) · [Sideways iPhone](round-72/iphone-r72-darts-coolmath-finish.jpg) · [iPad](round-72/ipad-r72-darts-coolmath-watcher.jpg) |
| Pets, phone and dance | Opened pet care and used its controls. Opened Map, Contacts, Messages and Vet. The watcher saw the phone-use pose. Played the home duet to the results on both profiles. | [Sideways iPhone](round-72/iphone-r72-pet-care-action.jpg) · [iPad](round-72/ipad-r72-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-72/iphone-r72-phone-map-iphone.jpg) · [iPad](round-72/ipad-r72-dance-duet-active.jpg) · [iPad](round-72/ipad-r72-dance-duet-result.jpg) · [Sideways iPhone](round-72/iphone-r72-dance-duet-active.jpg) · [Sideways iPhone](round-72/iphone-r72-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 4.7 m. The watcher saw alternating arm and leg swing with peaks of 0.44 and 0.55 radians, and 3.0 cm of body-height travel. The avatar turned and kept swinging after the turn. [View](round-72/r72-side-player-iphone.webm) · [iPad](round-72/ipad-r72-r38-side-player-iphone-00.jpg) · [iPad](round-72/ipad-r72-r38-side-player-iphone-04.jpg) · [iPad](round-72/ipad-r72-r38-side-player-iphone-08.jpg) · [iPad](round-72/ipad-r72-r38-side-player-iphone-12.jpg) · [iPad](round-72/ipad-r72-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Clothes Shop, counter at (−3.60, −2.15), Hats and cap-detail cards | Open the Hats tab and choose Cap. The selected tab and the enabled Buy · 60 🪙 button use white on #c0509f at 4.30:1. Both labels are 14–17 px, below the 4.5:1 contrast target for that size. The controls stayed reachable. Reproduced on builds 2026120802 and 2026120803. | [Sideways iPhone](round-72/iphone-r72-focus-clothes.jpg) · [Sideways iPhone](round-72/iphone-r72-focus-clothes-cap.jpg) · [iPad](round-72/ipad-r72-focus-clothes.jpg) · [iPad](round-72/ipad-r72-focus-clothes-cap.jpg) · [Sideways iPhone](round-72/iphone-r72-latest-clothes-cap.jpg) · [iPad](round-72/ipad-r72-latest-clothes-cap.jpg) |

## Suggested fix order

1. **B01.** Set a contrasting foreground or darken the Clothes Shop accent used by the selected tab and enabled buy button, and measure both controls again in both themes. [Shop palette](https://github.com/cute-games/cozy-town/blob/9c3a0c64116095f8be84adecc90fec517917e255/js/04-panels.js#L205) · [Selected tab](https://github.com/cute-games/cozy-town/blob/9c3a0c64116095f8be84adecc90fec517917e255/css/style-1.css#L1403) · [Buy button](https://github.com/cute-games/cozy-town/blob/9c3a0c64116095f8be84adecc90fec517917e255/css/style-1.css#L1415)

## Self-review

- Six isolated profiles used the game’s normal presence receiver with a local relay. Mafia cameras drew on demand so the six clients could share the host. The game timers used elapsed time. The lag pass used a separate continuously rendered client.
- Follow-up local replays checked interactions when the initial scripted route selected the wrong target or missed a control. The evidence records which controls and views completed.
- The six-client run captured no browser console errors.
- Measured the rendered Hats tab and enabled cap Buy button in fresh iPad and sideways-iPhone profiles. The browser reported opaque white against the same opaque accent in both themes, and both controls were within the viewport.
- The homework recheck read the browser’s computed colours on every answer after tapping Answer key during real lesson grading.
- One scripted cabinet pose put the camera inside Ms. Stitch’s collision circle. Normal player movement is the control for this shot. The survey pose alone did not establish a clipping issue.
- Earlier reports cover the rectangular bakery glass band, missing watcher zip grip and the largest outdoor Duck Dock samples. Those findings stayed out of this round’s counts. [Café row](round-38.md) · [Zip-line watcher](round-07.md) · [Duck Dock](round-15.md)
- Walked toward Ms. Stitch from two directions. Her normal collision boundary stopped the first-person camera about 0.8 m from her centre in both runs. [From the aisle](round-72/pc-r72-stitch-collision-stop-0.jpg) · [From the fitting-room side](round-72/pc-r72-stitch-collision-stop-1.jpg)
- The Library route first offered Say hi to a shopper next to the shelf. The repeat found the reading action with a clear approach and paid the Bookworm reward.
- Walk-in and booked Vet replays advanced the stair animation through native input and reached the paid exam. The first scripted route’s stair timeout was excluded.
- The two-team exercise and initial measurements began on build 2026120802. A fresh fetch brought build 2026120803 for the Pet Show exit and Clothes Shop replays. The two builds differ in game behaviour only for the Pet Show countdown exit.
- Removing the whole hill or holiday group changed at least one of the sample views. Removing the baked farm props alone saved 28,730 triangles with identical pixels in both sampled Tree Park views. This is a follow-up to the already tracked cross-town farm submissions. [Round 34](round-34.md) · [Round 37](round-37.md)

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Vet Lobby Bench From Door | PC | 1.99 | 5.53 | 11 | 11,608 | 21 | 32 | [View](round-72/pc-perf-r72-vet-lobby-bench-from-door-day.jpg) |
| Vet Lobby Ceiling From Counter | PC | 1.54 | 5.18 | 8 | 13,728 | 35 | 33 | [View](round-72/pc-perf-r72-vet-lobby-ceiling-from-counter-day.jpg) |
| Vet Upper Checkup From Window | PC | 1.3 | 6.17 | 8 | 9,370 | 35 | 36 | [View](round-72/pc-perf-r72-vet-upper-checkup-from-window-day.jpg) |
| Library Shelf West End | PC | 2.03 | 5.42 | 11 | 6,696 | 12 | 76 | [View](round-72/pc-perf-r72-library-shelf-west-end-day.jpg) |
| Library Desk View Back | PC | 1.7 | 5.28 | 9 | 13,986 | 26 | 77 | [View](round-72/pc-perf-r72-library-desk-view-back-day.jpg) |
| Café Counter Front Left | PC | 2.05 | 5.37 | 11 | 7,540 | 40 | 80 | [View](round-72/pc-perf-r72-cafe-counter-front-left-day.jpg) |
| Bakery Glass Near East | PC | 2.25 | 5.33 | 12 | 7,620 | 43 | 83 | [View](round-72/pc-perf-r72-bakery-glass-near-east-day.jpg) |
| Ice Cream Glass Pink Rim | PC | 2.35 | 5.53 | 13 | 4,712 | 41 | 86 | [View](round-72/pc-perf-r72-icecream-glass-pink-rim-day.jpg) |
| Clothes Green Mannequin Side | PC | 2.19 | 5.02 | 11 | 4,624 | 40 | 87 | [View](round-72/pc-perf-r72-clothes-green-mannequin-side-day.jpg) |
| Salon Chair To Mirror | PC | 3.08 | 5.20 | 16 | 4,010 | 15 | 89 | [View](round-72/pc-perf-r72-salon-chair-to-mirror-day.jpg) |
| Tree Hard Launch Upper | PC | 0.45 | 6.63 | 3 | 880,143 | 627 | 98 | [View](round-72/pc-perf-r72-tree-hard-launch-upper-day.jpg) |
| Dock Deck Tip Toward Ducks | PC | 1.05 | 5.73 | 6 | 41,536 | 27 | 98 | [View](round-72/pc-perf-r72-dock-deck-tip-toward-ducks-day.jpg) |
| Club Velvet Seat Eye | PC | 0.85 | 5.88 | 5 | 38,112 | 363 | 111 | [View](round-72/pc-perf-r72-club-velvet-seat-eye-day.jpg) |
| Vet Lobby Desk Side | iPad | 1.5 | 5.35 | 8 | 3,656 | 15 | 29 | [View](round-72/ipad-perf-r72-vet-lobby-desk-side-night.jpg) |
| Vet Upper Bear Platform Low | iPad | 1.95 | 5.13 | 10 | 3,506 | 18 | 32 | [View](round-72/ipad-perf-r72-vet-upper-bear-platform-low-night.jpg) |
| Pet Yard Hurdle From Gate | iPad | 0.46 | 6.50 | 3 | 151,833 | 70 | 35 | [View](round-72/ipad-perf-r72-pet-yard-hurdle-from-gate-night.jpg) |
| Library Shelf East Side | iPad | 1.3 | 5.40 | 7 | 11,704 | 13 | 36 | [View](round-72/ipad-perf-r72-library-shelf-east-side-night.jpg) |
| Library Reader Table Side | iPad | 1.39 | 5.05 | 7 | 22,498 | 15 | 37 | [View](round-72/ipad-perf-r72-library-reader-table-side-night.jpg) |
| Café Counter From Aisle | iPad | 1.07 | 5.62 | 6 | 6,660 | 30 | 40 | [View](round-72/ipad-perf-r72-cafe-counter-from-aisle-night.jpg) |
| Bakery Pastry Reverse Low | iPad | 1.45 | 5.52 | 8 | 4,632 | 31 | 43 | [View](round-72/ipad-perf-r72-bakery-pastry-reverse-low-night.jpg) |
| Ice Cream Booth From Window | iPad | 1.99 | 5.02 | 10 | 1,292 | 16 | 44 | [View](round-72/ipad-perf-r72-icecream-booth-from-window-night.jpg) |
| Clothes Fitting Room Approach | iPad | 1.5 | 5.98 | 9 | 4,242 | 16 | 47 | [View](round-72/ipad-perf-r72-clothes-fitting-room-approach-night.jpg) |
| Clothes Folded Item Reverse | iPad | 1.11 | 5.38 | 6 | 3,432 | 17 | 47 | [View](round-72/ipad-perf-r72-clothes-folded-item-reverse-night.jpg) |
| Salon Pink Chair Footrest | iPad | 1.23 | 5.68 | 7 | 4,306 | 18 | 49 | [View](round-72/ipad-perf-r72-salon-pink-chair-footrest-night.jpg) |
| Tree Medium Launch Upper | iPad | 0.78 | 6.42 | 5 | 53,712 | 17 | 49 | [View](round-72/ipad-perf-r72-tree-medium-launch-upper-night.jpg) |
| Tree Hard Landing Reverse | iPad | 0.91 | 5.47 | 5 | 34,372 | 17 | 49 | [View](round-72/ipad-perf-r72-tree-hard-landing-reverse-night.jpg) |
| Dock Deck Return To Sign | iPad | 0.14 | 7.22 | 1 | 750,952 | 583 | 87 | [View](round-72/ipad-perf-r72-dock-deck-return-to-sign-night.jpg) |
| Club Back Bar To Door | iPad | 0.49 | 6.10 | 3 | 61,445 | 545 | 105 | [View](round-72/ipad-perf-r72-club-back-bar-to-door-night.jpg) |
| Vet Lobby Stair Entry | Sideways iPhone | 2.16 | 5.10 | 11 | 5,492 | 19 | 35 | [View](round-72/iphone-perf-r72-vet-lobby-stair-entry-night.jpg) |
| Vet Upper Downstairs From Rail | Sideways iPhone | 2.19 | 5.48 | 12 | 9,534 | 35 | 38 | [View](round-72/iphone-perf-r72-vet-upper-downstairs-from-rail-night.jpg) |
| Vet Upper Chair Reverse | Sideways iPhone | 2.38 | 5.05 | 12 | 15,368 | 49 | 43 | [View](round-72/iphone-perf-r72-vet-upper-chair-reverse-night.jpg) |
| Pet Yard Food To Doghouse | Sideways iPhone | 0.17 | 5.82 | 1 | 598,049 | 375 | 77 | [View](round-72/iphone-perf-r72-pet-yard-food-to-doghouse-night.jpg) |
| Library Window To Beanbags | Sideways iPhone | 2.73 | 5.13 | 14 | 22,664 | 15 | 78 | [View](round-72/iphone-perf-r72-library-window-to-beanbags-night.jpg) |
| Café Bench From Entry | Sideways iPhone | 2.13 | 5.17 | 11 | 11,514 | 18 | 80 | [View](round-72/iphone-perf-r72-cafe-bench-from-entry-night.jpg) |
| Bakery Door To Counter | Sideways iPhone | 3.39 | 5.02 | 17 | 7,360 | 30 | 83 | [View](round-72/iphone-perf-r72-bakery-door-to-counter-night.jpg) |
| Ice Cream Counter Wide | Sideways iPhone | 3.55 | 5.07 | 18 | 4,980 | 28 | 86 | [View](round-72/iphone-perf-r72-icecream-counter-wide-night.jpg) |
| Clothes Window Shelf Back | Sideways iPhone | 2.35 | 5.12 | 12 | 12,856 | 27 | 87 | [View](round-72/iphone-perf-r72-clothes-window-shelf-back-night.jpg) |
| Salon Blue Basin Side | Sideways iPhone | 4.9 | 5.10 | 25 | 3,738 | 17 | 89 | [View](round-72/iphone-perf-r72-salon-blue-basin-side-night.jpg) |
| Salon Bench Angle From Door | Sideways iPhone | 4.65 | 5.17 | 24 | 1,044 | 17 | 91 | [View](round-72/iphone-perf-r72-salon-bench-angle-from-door-night.jpg) |
| Tree Easy Launch Upper | Sideways iPhone | 1.78 | 5.07 | 9 | 59,358 | 18 | 91 | [View](round-72/iphone-perf-r72-tree-easy-launch-upper-night.jpg) |
| Tree Easy Landing Reverse | Sideways iPhone | 0.38 | 7.87 | 3 | 882,270 | 610 | 105 | [View](round-72/iphone-perf-r72-tree-easy-landing-reverse-night.jpg) |
| Tree Medium Landing Reverse | Sideways iPhone | 0.25 | 12.00 | 3 | 883,778 | 611 | 105 | [View](round-72/iphone-perf-r72-tree-medium-landing-reverse-night.jpg) |
| Dock Boardwalk Side From Shore | Sideways iPhone | 1.58 | 5.70 | 9 | 64,024 | 38 | 105 | [View](round-72/iphone-perf-r72-dock-boardwalk-side-from-shore-night.jpg) |
| Dock Waterline From East | Sideways iPhone | 1.48 | 5.40 | 8 | 54,362 | 34 | 105 | [View](round-72/iphone-perf-r72-dock-waterline-from-east-night.jpg) |
| Club Darts Side Lane | Sideways iPhone | 3.3 | 5.15 | 17 | 2,426 | 25 | 109 | [View](round-72/iphone-perf-r72-club-darts-side-lane-night.jpg) |
| Pet Yard Splash | PC | 0.39 | 7.62 | 3 | 507,458 | 274 | 47 | [View](round-72/pc-perf-r72-pet-yard-splash-day.jpg) |
| Pet Yard Splash | PC | 0.17 | 11.47 | 2 | 510,028 | 277 | 49 | [View](round-72/pc-perf-r72-pet-yard-splash-night.jpg) |

The largest camera sample was **Tree Medium Landing Reverse** on Sideways iPhone, with **883,778 triangles and 611 draws**. [Heaviest view](round-72/iphone-perf-r72-tree-medium-landing-reverse-night.jpg)

The three slowest software-rendered samples were Dock Deck Return To Sign (iPad, 0.14 FPS), Pet Yard Food To Doghouse (Sideways iPhone, 0.17 FPS), Pet Yard Splash (PC, 0.17 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 758,575 from city, 51,676 from hills and far trees, 28,730 from farm static, 25,413 from holiday decorations and Santa. The main frustum included about 404,725 shadow-caster triangles. Its 27 glow or transparent meshes contributed about 1,718 triangles.

The largest draw-call sample was Tree Hard Launch Upper on PC at 627 calls. Its active lights were 1 HemisphereLight, 1 DirectionalLight shadow, with about 400,655 main-frustum shadow-caster triangles. [Most draws](round-72/pc-perf-r72-tree-hard-launch-upper-day.jpg)

### Geometry candidates

- **Vet clinic and pet yard.** Compare lower segment counts on distant vet and yard fittings, including the tub and its smallest details. Keep the stairs, landing edges, and each pet silhouette.
- **Library and café row.** Separate shelf, countertop, and case groups so rear faces and hidden fittings can be culled. Compare smaller rounded items at counter height and keep the readable signs, glass and food silhouettes.
- **Clothes Shop and Salon.** Test fewer segments on the smallest mannequin and basin details. Merge compatible hidden trim, keeping mirrors, chair silhouettes, and folded clothes in close views.
- **Tree Park and Duck Dock.** Retain each cable, landing and visible plank. Compare lower subdivisions on distant canopies and small rail caps. Split repeat geometry by route when it can keep visible shadow casters.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh only. Matching rows can refer to the same set of copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Vet Lobby Bench From Door · PC · 11,608 triangles</summary>

View `vet` (-0.55, 3.54) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,734 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-vet-lobby-bench-from-door-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 5,646 | 1 | 5,646 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,056 | 1 | 4,056 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Lobby Ceiling From Counter · PC · 13,728 triangles</summary>

View `vet` (3.65, 1.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,106 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-vet-lobby-ceiling-from-counter-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 5,314 | 1 | 5,314 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 3,724 | 1 | 3,724 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildVet / vetStaff, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Checkup From Window · PC · 9,370 triangles</summary>

View `vet` (-1.92, 38.14) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,228 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-vet-upper-checkup-from-window-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,204 | 1 | 2,204 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,236 | 1 | 1,236 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.24 × 0.52 × 0.51 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.26 × 0.28 × 0.41 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Dr. Rūta / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library Shelf West End · PC · 6,696 triangles</summary>

View `library` (-3.85, -0.83) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,284 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-library-shelf-west-end-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 3,192 | 1 | 3,192 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 3,048 | 1 | 3,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Desk View Back · PC · 13,986 triangles</summary>

View `library` (1.88, -1.33) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,876 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-library-desk-view-back-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 6,396 | 1 | 6,396 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 6,108 | 1 | 6,108 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildLibrary scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildLibrary scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Café Counter Front Left · PC · 7,540 triangles</summary>

View `cafe` (-1.30, -0.89) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,598 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-cafe-counter-front-left-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,914 | 1 | 2,914 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,250 | 1 | 2,250 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Bakery Glass Near East · PC · 7,620 triangles</summary>

View `bakery` (2.64, -1.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,532 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-bakery-glass-near-east-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,120 | 1 | 3,120 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,992 | 1 | 1,992 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Glass Pink Rim · PC · 4,712 triangles</summary>

View `icecream` (-3.36, -1.19) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,622 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-icecream-glass-pink-rim-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 966 | 1 | 966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildIceCream scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildIceCream scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Green Mannequin Side · PC · 4,624 triangles</summary>

View `clothes` (1.60, 1.17) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,220 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-clothes-green-mannequin-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop scene group · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Chair To Mirror · PC · 4,010 triangles</summary>

View `salon` (0.82, -1.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,640 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-salon-chair-to-mirror-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,472 | 1 | 1,472 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,400 | 1 | 1,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Hard Launch Upper · PC · 880,143 triangles</summary>

View `city` (130.22, -54.32) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 400,655 shadow-caster triangles. 22 transparent or glow meshes with 912 triangles. [Screenshot](round-72/pc-perf-r72-tree-hard-launch-upper-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 21,134 | 1 | 21,134 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 21,134 | 1 | 21,134 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Dock Deck Tip Toward Ducks · PC · 41,536 triangles</summary>

View `city` (67.28, 67.18) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,268 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-dock-deck-tip-toward-ducks-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,151 | 1 | 8,151 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,151 | 1 | 8,151 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 43 · baked mesh | 92.30 × 8.33 × 84.33 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 3,392 | 1 | 3,392 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 2,796 | 1 | 2,796 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 2,164 | 1 | 2,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 2,104 | 1 | 2,104 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 43 · baked mesh | 96.64 × 9.61 × 32.26 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Velvet Seat Eye · PC · 38,112 triangles</summary>

View `mafia` (0.65, 2.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,396 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-72/pc-perf-r72-club-velvet-seat-eye-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 6,376 | 1 | 6,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 5,476 | 1 | 5,476 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Vet Lobby Desk Side · iPad · 3,656 triangles</summary>

View `vet` (4.01, 1.52) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,734 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-vet-lobby-desk-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Bear Platform Low · iPad · 3,506 triangles</summary>

View `vet` (3.54, 39.18) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,672 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-vet-upper-bear-platform-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Yard Hurdle From Gate · iPad · 151,833 triangles</summary>

View `city` (-107.25, -21.57) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 81,070 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-72/ipad-perf-r72-pet-yard-hurdle-from-gate-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 7,776 | 1 | 7,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 7,670 | 1 | 7,670 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,824 | 1 | 5,824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Library Shelf East Side · iPad · 11,704 triangles</summary>

View `library` (3.64, -2.24) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,348 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-library-shelf-east-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 5,728 | 1 | 5,728 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 5,456 | 1 | 5,456 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Reader Table Side · iPad · 22,498 triangles</summary>

View `library` (2.45, 1.49) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,412 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-library-reader-table-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Café Counter From Aisle · iPad · 6,660 triangles</summary>

View `cafe` (3.55, -0.64) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,198 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-cafe-counter-from-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,954 | 1 | 2,954 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,290 | 1 | 2,290 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Bakery Pastry Reverse Low · iPad · 4,632 triangles</summary>

View `bakery` (-3.04, -0.83) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-bakery-pastry-reverse-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,848 | 1 | 1,848 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Booth From Window · iPad · 1,292 triangles</summary>

View `icecream` (-4.03, 1.52) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-icecream-booth-from-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 264 | 1 | 264 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 264 | 1 | 264 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes Fitting Room Approach · iPad · 4,242 triangles</summary>

View `clothes` (3.64, 1.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,320 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-clothes-fitting-room-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes Folded Item Reverse · iPad · 3,432 triangles</summary>

View `clothes` (4.13, -2.01) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 824 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-clothes-folded-item-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Salon Pink Chair Footrest · iPad · 4,306 triangles</summary>

View `salon` (-1.43, -0.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,936 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-salon-pink-chair-footrest-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,472 | 1 | 1,472 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,400 | 1 | 1,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Medium Launch Upper · iPad · 53,712 triangles</summary>

View `city` (130.07, -43.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-tree-medium-launch-upper-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,390 | 1 | 9,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 4,416 | 1 | 4,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Hard Landing Reverse · iPad · 34,372 triangles</summary>

View `city` (123.39, -48.91) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,692 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/ipad-perf-r72-tree-hard-landing-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,158 | 1 | 10,158 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,158 | 1 | 10,158 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 4,492 | 1 | 4,492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 1,924 | 1 | 1,924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 372 | 1 | 372 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Dock Deck Return To Sign · iPad · 750,952 triangles</summary>

View `city` (65.16, 65.22) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 384,235 shadow-caster triangles. 31 transparent or glow meshes with 1,810 triangles. [Screenshot](round-72/ipad-perf-r72-dock-deck-return-to-sign-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Back Bar To Door · iPad · 61,445 triangles</summary>

View `mafia` (11.18, -0.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 17,364 shadow-caster triangles. 13 transparent or glow meshes with 97 triangles. [Screenshot](round-72/ipad-perf-r72-club-back-bar-to-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,476 | 1 | 9,476 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,442 | 1 | 7,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Lobby Stair Entry · Sideways iPhone · 5,492 triangles</summary>

View `vet` (-1.82, 0.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-vet-lobby-stair-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 2,164 | 1 | 2,164 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 1,560 | 1 | 1,560 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Downstairs From Rail · Sideways iPhone · 9,534 triangles</summary>

View `vet` (-3.10, 40.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,228 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-vet-upper-downstairs-from-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,292 | 1 | 2,292 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,312 | 1 | 1,312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.24 × 0.52 × 0.51 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.26 × 0.28 × 0.41 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Dr. Rūta / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Chair Reverse · Sideways iPhone · 15,368 triangles</summary>

View `vet` (-0.65, 42.22) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-vet-upper-chair-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,904 | 1 | 2,904 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Yard Food To Doghouse · Sideways iPhone · 598,049 triangles</summary>

View `city` (-109.15, -23.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 321,833 shadow-caster triangles. 6 transparent or glow meshes with 862 triangles. [Screenshot](round-72/iphone-perf-r72-pet-yard-food-to-doghouse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 18,038 | 1 | 18,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,164 | 1 | 15,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,620 | 1 | 13,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Library Window To Beanbags · Sideways iPhone · 22,664 triangles</summary>

View `library` (-2.85, 3.16) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,580 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-library-window-to-beanbags-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Café Bench From Entry · Sideways iPhone · 11,514 triangles</summary>

View `cafe` (-2.66, 2.59) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,090 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-cafe-bench-from-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 5,646 | 1 | 5,646 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 4,742 | 1 | 4,742 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe, batch 0 · baked mesh | 12.06 × 1.30 × 3.00 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery Door To Counter · Sideways iPhone · 7,360 triangles</summary>

View `bakery` (0.88, 2.44) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,128 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-bakery-door-to-counter-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,192 | 1 | 3,192 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,064 | 1 | 2,064 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Crumb / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Counter Wide · Sideways iPhone · 4,980 triangles</summary>

View `icecream` (2.60, 0.24) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,170 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-icecream-counter-wide-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,534 | 1 | 2,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,350 | 1 | 1,350 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Clothes Window Shelf Back · Sideways iPhone · 12,856 triangles</summary>

View `clothes` (-3.67, 1.58) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 840 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-clothes-window-shelf-back-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop scene group · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Blue Basin Side · Sideways iPhone · 3,738 triangles</summary>

View `salon` (3.28, -0.85) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-salon-blue-basin-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,256 | 1 | 1,256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 896 | 1 | 896 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Salon Bench Angle From Door · Sideways iPhone · 1,044 triangles</summary>

View `salon` (1.86, 2.33) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,128 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-salon-bench-angle-from-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Easy Launch Upper · Sideways iPhone · 59,358 triangles</summary>

View `city` (124.67, -36.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/iphone-perf-r72-tree-easy-launch-upper-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,782 | 1 | 9,782 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 4,416 | 1 | 4,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 218 | 1 | 218 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Tree Easy Landing Reverse · Sideways iPhone · 882,270 triangles</summary>

View `city` (139.66, -35.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 404,725 shadow-caster triangles. 28 transparent or glow meshes with 1,774 triangles. [Screenshot](round-72/iphone-perf-r72-tree-easy-landing-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,972 | 1 | 20,972 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,972 | 1 | 20,972 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Tree Medium Landing Reverse · Sideways iPhone · 883,778 triangles</summary>

View `city` (139.66, -43.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 404,725 shadow-caster triangles. 27 transparent or glow meshes with 1,718 triangles. [Screenshot](round-72/iphone-perf-r72-tree-medium-landing-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,972 | 1 | 20,972 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,972 | 1 | 20,972 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Dock Boardwalk Side From Shore · Sideways iPhone · 64,024 triangles</summary>

View `city` (62.31, 62.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,856 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-72/iphone-perf-r72-dock-boardwalk-side-from-shore-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,548 | 1 | 5,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,326 | 1 | 5,326 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 43 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 2,686 | 1 | 2,686 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 2,518 | 1 | 2,518 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Waterline From East · Sideways iPhone · 54,362 triangles</summary>

View `city` (65.62, 64.03) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,856 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-72/iphone-perf-r72-dock-waterline-from-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,151 | 1 | 8,151 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,151 | 1 | 8,151 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 4,876 | 1 | 4,876 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 4,626 | 1 | 4,626 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 43 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 43 · baked mesh | 96.64 × 9.61 × 32.26 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Side Lane · Sideways iPhone · 2,426 triangles</summary>

View `mafia` (8.80, -6.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-72/iphone-perf-r72-club-darts-side-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Yard Splash · PC · 507,458 triangles</summary>

View `city` (-108.60, -19.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 274,680 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-72/pc-perf-r72-pet-yard-splash-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildYard interior · baked mesh | 8.90 × 11.24 × 9.53 | 32,600 | 1 | 32,600 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildYard interior · baked mesh outline | 8.95 × 11.27 × 9.58 | 30,168 | 1 | 30,168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,586 | 1 | 19,586 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Yard Splash · PC · 510,028 triangles</summary>

View `city` (-108.60, -19.40) at 21:32. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 274,372 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-72/pc-perf-r72-pet-yard-splash-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildYard interior · baked mesh | 8.90 × 11.24 × 9.53 | 32,600 | 1 | 32,600 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildYard interior · baked mesh outline | 8.95 × 11.27 × 9.58 | 30,168 | 1 | 30,168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,586 | 1 | 19,586 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

### Fixed-camera visibility check

Compared the regular frame with each whole scene group temporarily hidden in the test page. The camera, weather and lights stayed paired at 432 × 242 pixels. This locates triangle costs and checks which groups still affect the image.

| View | Temporarily hidden group | Triangles removed | Draws removed | Pixels changed | Evidence |
| --- | --- | --- | --- | --- | --- |
| Tree Hard Launch Upper · day | distant hills and trees | 49,660 | 12 | 1,463 | [PC](round-72/pc-r72-bounds-tree-hard-launch-upper-full.png) · [PC](round-72/pc-r72-bounds-tree-hard-launch-upper-distant-hills-and-trees.png) |
| Tree Hard Launch Upper · day | farm static | 28,730 | 10 | 0 | [PC](round-72/pc-r72-bounds-tree-hard-launch-upper-full.png) · [PC](round-72/pc-r72-bounds-tree-hard-launch-upper-farm-static.png) |
| Tree Hard Launch Upper · day | holiday decorations | 25,219 | 27 | 2 | [PC](round-72/pc-r72-bounds-tree-hard-launch-upper-full.png) · [PC](round-72/pc-r72-bounds-tree-hard-launch-upper-holiday-decorations.png) |
| Tree Medium Landing Reverse · night | distant hills and trees | 51,352 | 15 | 2,023 | [Sideways iPhone](round-72/iphone-r72-bounds-tree-medium-landing-reverse-full.png) · [Sideways iPhone](round-72/iphone-r72-bounds-tree-medium-landing-reverse-distant-hills-and-trees.png) |
| Tree Medium Landing Reverse · night | farm static | 28,730 | 10 | 0 | [Sideways iPhone](round-72/iphone-r72-bounds-tree-medium-landing-reverse-full.png) · [Sideways iPhone](round-72/iphone-r72-bounds-tree-medium-landing-reverse-farm-static.png) |
| Tree Medium Landing Reverse · night | holiday decorations | 25,413 | 28 | 0 | [Sideways iPhone](round-72/iphone-r72-bounds-tree-medium-landing-reverse-full.png) · [Sideways iPhone](round-72/iphone-r72-bounds-tree-medium-landing-reverse-holiday-decorations.png) |

## Photographer’s patrol

46 day views and 46 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Door To Counter | [Day](round-72/pc-r72-walk-bakery-door-to-counter-day.jpg) | [Night](round-72/pc-r72-walk-bakery-door-to-counter-night.jpg) |
| Bakery Glass Near East | [Day](round-72/pc-r72-walk-bakery-glass-near-east-day.jpg) | [Night](round-72/pc-r72-walk-bakery-glass-near-east-night.jpg) |
| Bakery Pastry Reverse Low | [Day](round-72/pc-r72-walk-bakery-pastry-reverse-low-day.jpg) | [Night](round-72/pc-r72-walk-bakery-pastry-reverse-low-night.jpg) |
| Café Bench From Entry | [Day](round-72/pc-r72-walk-cafe-bench-from-entry-day.jpg) | [Night](round-72/pc-r72-walk-cafe-bench-from-entry-night.jpg) |
| Café Counter From Aisle | [Day](round-72/pc-r72-walk-cafe-counter-from-aisle-day.jpg) | [Night](round-72/pc-r72-walk-cafe-counter-from-aisle-night.jpg) |
| Café Counter Front Left | [Day](round-72/pc-r72-walk-cafe-counter-front-left-day.jpg) | [Night](round-72/pc-r72-walk-cafe-counter-front-left-night.jpg) |
| Clothes Fitting Room Approach | [Day](round-72/pc-r72-walk-clothes-fitting-room-approach-day.jpg) | [Night](round-72/pc-r72-walk-clothes-fitting-room-approach-night.jpg) |
| Clothes Folded Item Reverse | [Day](round-72/pc-r72-walk-clothes-folded-item-reverse-day.jpg) | [Night](round-72/pc-r72-walk-clothes-folded-item-reverse-night.jpg) |
| Clothes Green Mannequin Side | [Day](round-72/pc-r72-walk-clothes-green-mannequin-side-day.jpg) | [Night](round-72/pc-r72-walk-clothes-green-mannequin-side-night.jpg) |
| Clothes Window Shelf Back | [Day](round-72/pc-r72-walk-clothes-window-shelf-back-day.jpg) | [Night](round-72/pc-r72-walk-clothes-window-shelf-back-night.jpg) |
| Club Back Bar To Door | [Day](round-72/pc-r72-walk-club-back-bar-to-door-day.jpg) | [Night](round-72/pc-r72-walk-club-back-bar-to-door-night.jpg) |
| Club Darts Side Lane | [Day](round-72/pc-r72-walk-club-darts-side-lane-day.jpg) | [Night](round-72/pc-r72-walk-club-darts-side-lane-night.jpg) |
| Club Velvet Seat Eye | [Day](round-72/pc-r72-walk-club-velvet-seat-eye-day.jpg) | [Night](round-72/pc-r72-walk-club-velvet-seat-eye-night.jpg) |
| Dock Boardwalk Side From Shore | [Day](round-72/pc-r72-walk-dock-boardwalk-side-from-shore-day.jpg) | [Night](round-72/pc-r72-walk-dock-boardwalk-side-from-shore-night.jpg) |
| Dock Deck Return To Sign | [Day](round-72/pc-r72-walk-dock-deck-return-to-sign-day.jpg) | [Night](round-72/pc-r72-walk-dock-deck-return-to-sign-night.jpg) |
| Dock Deck Tip Toward Ducks | [Day](round-72/pc-r72-walk-dock-deck-tip-toward-ducks-day.jpg) | [Night](round-72/pc-r72-walk-dock-deck-tip-toward-ducks-night.jpg) |
| Dock Waterline From East | [Day](round-72/pc-r72-walk-dock-waterline-from-east-day.jpg) | [Night](round-72/pc-r72-walk-dock-waterline-from-east-night.jpg) |
| Ice Cream Booth From Window | [Day](round-72/pc-r72-walk-icecream-booth-from-window-day.jpg) | [Night](round-72/pc-r72-walk-icecream-booth-from-window-night.jpg) |
| Ice Cream Counter Wide | [Day](round-72/pc-r72-walk-icecream-counter-wide-day.jpg) | [Night](round-72/pc-r72-walk-icecream-counter-wide-night.jpg) |
| Ice Cream Glass Pink Rim | [Day](round-72/pc-r72-walk-icecream-glass-pink-rim-day.jpg) | [Night](round-72/pc-r72-walk-icecream-glass-pink-rim-night.jpg) |
| Library Desk View Back | [Day](round-72/pc-r72-walk-library-desk-view-back-day.jpg) | [Night](round-72/pc-r72-walk-library-desk-view-back-night.jpg) |
| Library Reader Table Side | [Day](round-72/pc-r72-walk-library-reader-table-side-day.jpg) | [Night](round-72/pc-r72-walk-library-reader-table-side-night.jpg) |
| Library Shelf East Side | [Day](round-72/pc-r72-walk-library-shelf-east-side-day.jpg) | [Night](round-72/pc-r72-walk-library-shelf-east-side-night.jpg) |
| Library Shelf West End | [Day](round-72/pc-r72-walk-library-shelf-west-end-day.jpg) | [Night](round-72/pc-r72-walk-library-shelf-west-end-night.jpg) |
| Library Window To Beanbags | [Day](round-72/pc-r72-walk-library-window-to-beanbags-day.jpg) | [Night](round-72/pc-r72-walk-library-window-to-beanbags-night.jpg) |
| Pet Yard Food To Doghouse | [Day](round-72/pc-r72-walk-pet-yard-food-to-doghouse-day.jpg) | [Night](round-72/pc-r72-walk-pet-yard-food-to-doghouse-night.jpg) |
| Pet Yard Hurdle From Gate | [Day](round-72/pc-r72-walk-pet-yard-hurdle-from-gate-day.jpg) | [Night](round-72/pc-r72-walk-pet-yard-hurdle-from-gate-night.jpg) |
| Pet Yard Splash | [Day](round-72/pc-r72-walk-pet-yard-splash-day.jpg) | [Night](round-72/pc-r72-walk-pet-yard-splash-night.jpg) |
| Salon Bench Angle From Door | [Day](round-72/pc-r72-walk-salon-bench-angle-from-door-day.jpg) | [Night](round-72/pc-r72-walk-salon-bench-angle-from-door-night.jpg) |
| Salon Blue Basin Side | [Day](round-72/pc-r72-walk-salon-blue-basin-side-day.jpg) | [Night](round-72/pc-r72-walk-salon-blue-basin-side-night.jpg) |
| Salon Chair To Mirror | [Day](round-72/pc-r72-walk-salon-chair-to-mirror-day.jpg) | [Night](round-72/pc-r72-walk-salon-chair-to-mirror-night.jpg) |
| Salon Pink Chair Footrest | [Day](round-72/pc-r72-walk-salon-pink-chair-footrest-day.jpg) | [Night](round-72/pc-r72-walk-salon-pink-chair-footrest-night.jpg) |
| Tree Easy Landing Reverse | [Day](round-72/pc-r72-walk-tree-easy-landing-reverse-day.jpg) | [Night](round-72/pc-r72-walk-tree-easy-landing-reverse-night.jpg) |
| Tree Easy Launch Upper | [Day](round-72/pc-r72-walk-tree-easy-launch-upper-day.jpg) | [Night](round-72/pc-r72-walk-tree-easy-launch-upper-night.jpg) |
| Tree Hard Landing Reverse | [Day](round-72/pc-r72-walk-tree-hard-landing-reverse-day.jpg) | [Night](round-72/pc-r72-walk-tree-hard-landing-reverse-night.jpg) |
| Tree Hard Launch Upper | [Day](round-72/pc-r72-walk-tree-hard-launch-upper-day.jpg) | [Night](round-72/pc-r72-walk-tree-hard-launch-upper-night.jpg) |
| Tree Medium Landing Reverse | [Day](round-72/pc-r72-walk-tree-medium-landing-reverse-day.jpg) | [Night](round-72/pc-r72-walk-tree-medium-landing-reverse-night.jpg) |
| Tree Medium Launch Upper | [Day](round-72/pc-r72-walk-tree-medium-launch-upper-day.jpg) | [Night](round-72/pc-r72-walk-tree-medium-launch-upper-night.jpg) |
| Vet Lobby Bench From Door | [Day](round-72/pc-r72-walk-vet-lobby-bench-from-door-day.jpg) | [Night](round-72/pc-r72-walk-vet-lobby-bench-from-door-night.jpg) |
| Vet Lobby Ceiling From Counter | [Day](round-72/pc-r72-walk-vet-lobby-ceiling-from-counter-day.jpg) | [Night](round-72/pc-r72-walk-vet-lobby-ceiling-from-counter-night.jpg) |
| Vet Lobby Desk Side | [Day](round-72/pc-r72-walk-vet-lobby-desk-side-day.jpg) | [Night](round-72/pc-r72-walk-vet-lobby-desk-side-night.jpg) |
| Vet Lobby Stair Entry | [Day](round-72/pc-r72-walk-vet-lobby-stair-entry-day.jpg) | [Night](round-72/pc-r72-walk-vet-lobby-stair-entry-night.jpg) |
| Vet Upper Bear Platform Low | [Day](round-72/pc-r72-walk-vet-upper-bear-platform-low-day.jpg) | [Night](round-72/pc-r72-walk-vet-upper-bear-platform-low-night.jpg) |
| Vet Upper Chair Reverse | [Day](round-72/pc-r72-walk-vet-upper-chair-reverse-day.jpg) | [Night](round-72/pc-r72-walk-vet-upper-chair-reverse-night.jpg) |
| Vet Upper Checkup From Window | [Day](round-72/pc-r72-walk-vet-upper-checkup-from-window-day.jpg) | [Night](round-72/pc-r72-walk-vet-upper-checkup-from-window-night.jpg) |
| Vet Upper Downstairs From Rail | [Day](round-72/pc-r72-walk-vet-upper-downstairs-from-rail-day.jpg) | [Night](round-72/pc-r72-walk-vet-upper-downstairs-from-rail-night.jpg) |
