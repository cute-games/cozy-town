# Cozy Town bug hunt · Round 48

Played **2026120633**, commit **`8af6825e`** on `claude/hunt-fixes`. Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays use both themes, day, night and winter snow. Six separate saves used one local relay. Fixtures staged time, starting resources, role coverage and inspection cameras. The playtest used game actions on the pinned source.

**New findings** · 0 lag · 1 scuff · 3 not working.

## VERIFY · Round 47 fixes

The owner and dog start on two supported floors. The floor 1 replay uses the west aisle under the stair footprint. The upper replays face the open centre and test multiple bearings on floors 2 and 3. Diagnosis records the dog’s support at the recovery frame and again after the wait. The dock replays use regular movement input and a second client’s downward ray.

| Round 47 item | Result | Evidence |
| --- | --- | --- |
| C01 · West aisle under the left flight | **Fixed in replay.** 12/12 cases. Latest supported recovery 2.52 s. The dog started on floor 2 or 3 while the owner waited in the ground aisle. Every passing case ended on supported ground. | [PC](round-48/pc-r48-pet-owner-f1-from2-bearing0-light.jpg) · [PC](round-48/pc-r48-pet-owner-f1-from3-bearing0-light.jpg) · [iPad](round-48/ipad-r48-pet-owner-f1-from2-bearing0-dark.jpg) · [iPad](round-48/ipad-r48-pet-owner-f1-from3-bearing0-dark.jpg) |
| B01 · Floors 2 and 3 beside the atrium | **Fixed in replay.** 16/16 cases. Latest supported recovery 2.52 s. The dog started at ground level. In passing cases it reached supported floor at the owner’s height and stayed outside the atrium void. | [PC](round-48/pc-r48-pet-owner-f2-from1-bearing0-light.jpg) · [PC](round-48/pc-r48-pet-owner-f3-from1-bearing0-light.jpg) · [iPad](round-48/ipad-r48-pet-owner-f2-from1-bearing0-dark.jpg) · [iPad](round-48/ipad-r48-pet-owner-f3-from1-bearing0-dark.jpg) |
| B02 · Duck Dock ground-to-wood step | **Fixed in replay.** 12/12 visible samples matched their support. The approach measured 0.000 m and the wood measured 0.130 m. | [iPad](round-48/ipad-r48-duck-dock-footing-old-hover-start-dark.jpg) · [iPad](round-48/ipad-r48-duck-dock-footing-on-first-plank-dark.jpg) · [iPad](round-48/ipad-r48-duck-dock-footing-wood-control-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-old-hover-start-light.jpg) · [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-on-first-plank-light.jpg) · [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-wood-control-light.jpg) |

### Pet recovery samples

| Profile | Owner floor, dog start floor | Bearing trial | Recovered in | Dog final local x, z | Dog height / support | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| PC light | 1, 2 | 1 | 2.52 s | (-2.74, 4.19) | 0.00 / 0.00 m | [PC](round-48/pc-r48-pet-owner-f1-from2-bearing0-light.jpg) |
| PC light | 1, 2 | 2 | 2.52 s | (-2.80, 4.26) | 0.00 / 0.00 m | [PC](round-48/pc-r48-pet-owner-f1-from2-bearing1-light.jpg) |
| PC light | 1, 2 | 3 | 2.52 s | (-4.23, 0.93) | 0.00 / 0.00 m | — |
| PC light | 1, 3 | 1 | 2.52 s | (-2.74, 4.19) | 0.00 / 0.00 m | [PC](round-48/pc-r48-pet-owner-f1-from3-bearing0-light.jpg) |
| PC light | 1, 3 | 2 | 2.52 s | (-2.80, 4.26) | 0.00 / 0.00 m | [PC](round-48/pc-r48-pet-owner-f1-from3-bearing1-light.jpg) |
| PC light | 1, 3 | 3 | 2.52 s | (-4.23, 0.93) | 0.00 / 0.00 m | — |
| PC light | 2, 1 | 1 | 2.52 s | (-4.00, -0.09) | 3.34 / 3.34 m | [PC](round-48/pc-r48-pet-owner-f2-from1-bearing0-light.jpg) |
| PC light | 2, 1 | 2 | 2.52 s | (-4.02, 0.12) | 3.34 / 3.34 m | [PC](round-48/pc-r48-pet-owner-f2-from1-bearing1-light.jpg) |
| PC light | 2, 1 | 3 | 2.52 s | (-4.26, 0.24) | 3.34 / 3.34 m | — |
| PC light | 2, 1 | 4 | 2.52 s | (-4.65, -0.37) | 3.34 / 3.34 m | — |
| PC light | 3, 1 | 1 | 2.52 s | (3.63, 2.98) | 6.54 / 6.54 m | [PC](round-48/pc-r48-pet-owner-f3-from1-bearing0-light.jpg) |
| PC light | 3, 1 | 2 | 2.52 s | (3.27, 2.64) | 6.54 / 6.54 m | [PC](round-48/pc-r48-pet-owner-f3-from1-bearing1-light.jpg) |
| PC light | 3, 1 | 3 | 2.52 s | (4.56, 2.37) | 6.54 / 6.54 m | — |
| PC light | 3, 1 | 4 | 2.52 s | (4.63, 3.15) | 6.54 / 6.54 m | — |
| iPad dark | 1, 2 | 1 | 2.52 s | (-3.27, 4.64) | 0.00 / 0.00 m | [iPad](round-48/ipad-r48-pet-owner-f1-from2-bearing0-dark.jpg) |
| iPad dark | 1, 2 | 2 | 2.52 s | (-3.35, 4.64) | 0.00 / 0.00 m | [iPad](round-48/ipad-r48-pet-owner-f1-from2-bearing1-dark.jpg) |
| iPad dark | 1, 2 | 3 | 2.52 s | (-4.23, 0.93) | 0.00 / 0.00 m | — |
| iPad dark | 1, 3 | 1 | 2.52 s | (-3.27, 4.64) | 0.00 / 0.00 m | [iPad](round-48/ipad-r48-pet-owner-f1-from3-bearing0-dark.jpg) |
| iPad dark | 1, 3 | 2 | 2.52 s | (-3.35, 4.64) | 0.00 / 0.00 m | [iPad](round-48/ipad-r48-pet-owner-f1-from3-bearing1-dark.jpg) |
| iPad dark | 1, 3 | 3 | 2.52 s | (-4.23, 0.93) | 0.00 / 0.00 m | — |
| iPad dark | 2, 1 | 1 | 2.52 s | (-4.00, -0.09) | 3.34 / 3.34 m | [iPad](round-48/ipad-r48-pet-owner-f2-from1-bearing0-dark.jpg) |
| iPad dark | 2, 1 | 2 | 2.52 s | (-4.02, 0.12) | 3.34 / 3.34 m | [iPad](round-48/ipad-r48-pet-owner-f2-from1-bearing1-dark.jpg) |
| iPad dark | 2, 1 | 3 | 2.52 s | (-4.26, 0.24) | 3.34 / 3.34 m | — |
| iPad dark | 2, 1 | 4 | 2.52 s | (-4.65, -0.37) | 3.34 / 3.34 m | — |
| iPad dark | 3, 1 | 1 | 2.52 s | (3.63, 2.98) | 6.54 / 6.54 m | [iPad](round-48/ipad-r48-pet-owner-f3-from1-bearing0-dark.jpg) |
| iPad dark | 3, 1 | 2 | 2.52 s | (3.27, 2.64) | 6.54 / 6.54 m | [iPad](round-48/ipad-r48-pet-owner-f3-from1-bearing1-dark.jpg) |
| iPad dark | 3, 1 | 3 | 2.52 s | (4.56, 2.37) | 6.54 / 6.54 m | — |
| iPad dark | 3, 1 | 4 | 2.52 s | (4.63, 3.15) | 6.54 / 6.54 m | — |

### Duck Dock native movement

| Watcher | Checkpoint | Observed town x, z | Feet / surface height | Evidence |
| --- | --- | --- | --- | --- |
| iPad dark | shore control | (62.29, 62.29) | 0.000 / 0.000 m | [iPad](round-48/ipad-r48-duck-dock-footing-shore-control-dark.jpg) |
| iPad dark | old hover start | (62.67, 62.67) | 0.000 / 0.000 m | [iPad](round-48/ipad-r48-duck-dock-footing-old-hover-start-dark.jpg) |
| iPad dark | before first plank | (63.06, 63.06) | 0.000 / 0.000 m | [iPad](round-48/ipad-r48-duck-dock-footing-before-first-plank-dark.jpg) |
| iPad dark | on first plank | (63.31, 63.31) | 0.130 / 0.130 m | [iPad](round-48/ipad-r48-duck-dock-footing-on-first-plank-dark.jpg) |
| iPad dark | wood control | (63.71, 63.71) | 0.130 / 0.130 m | [iPad](round-48/ipad-r48-duck-dock-footing-wood-control-dark.jpg) |
| iPad dark | dock end | (67.18, 67.18) | 0.130 / 0.130 m | [iPad](round-48/ipad-r48-duck-dock-footing-dock-end-dark.jpg) |
| Sideways iPhone light | shore control | (62.25, 62.25) | 0.000 / 0.000 m | [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-shore-control-light.jpg) |
| Sideways iPhone light | old hover start | (62.51, 62.51) | 0.000 / 0.000 m | [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-old-hover-start-light.jpg) |
| Sideways iPhone light | before first plank | (62.94, 62.94) | 0.000 / 0.000 m | [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-before-first-plank-light.jpg) |
| Sideways iPhone light | first-plank approach, on ground | (63.16, 63.16) | 0.000 / 0.000 m | [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-on-first-plank-light.jpg) |
| Sideways iPhone light | wood control | (63.42, 63.42) | 0.130 / 0.130 m | [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-wood-control-light.jpg) |
| Sideways iPhone light | dock end | (66.97, 66.97) | 0.130 / 0.130 m | [Sideways iPhone](round-48/iphone-r48-duck-dock-footing-dock-end-light.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 2. 6/6 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Vinny Cannoli voted out (not Mafia) · 👻 Round 2, night: Lucky Lucia was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-48/iphone-r48-mafia-1-Fern-result.jpg) · [iPad](round-48/ipad-r48-mafia-1-Pip-result.jpg) · [iPad](round-48/ipad-r48-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Detective, Pip as Townsfolk, Ash as Doctor. Mafia won in round 3. 10/10 logged body taps selected their targets. 👻 Round 1, night: Vinny Cannoli was caught · 👻 Round 2, night: Ash was caught · 👻 Round 3, night: Fern was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-48/iphone-r48-mafia-2-Fern-result.jpg) · [iPad](round-48/ipad-r48-mafia-2-Pip-result.jpg) · [iPad](round-48/ipad-r48-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Detective | No | 🔍 Detective · 👆 Tap who to check |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Vote | Detective | No | 🔍 Detective · 👆 Tap who to vote out |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Waiting… |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-48/ipad-r48-mafia-1-Pip-eyes.jpg) · [iPad](round-48/ipad-r48-mafia-2-Pip-eyes.jpg) · [iPad](round-48/ipad-r48-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-48/ipad-r48-mafia-2-Ash-ghost-vote.jpg) · [iPad](round-48/ipad-r48-mafia-1-Ash-night-body.jpg) · [iPad](round-48/ipad-r48-mafia-1-Ash-vote-body.jpg) · [iPad](round-48/ipad-r48-mafia-2-Ash-night-body.jpg) · [iPad](round-48/ipad-r48-mafia-2-Ash-vote-body.jpg) · [iPad](round-48/ipad-r48-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-48/iphone-r48-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-48/iphone-r48-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-48/iphone-r48-mafia-2-Fern-night-body.jpg) · [Sideways iPhone](round-48/iphone-r48-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-48/iphone-r48-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town routes and outside views

| Area or activity | Player or watcher evidence |
| --- | --- |
| Vet · lobby, stairs and walk-in check-up | [Sideways iPhone](round-48/iphone-r48-vet-reception-arrival.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-stairs-arrival.jpg) · [iPad](round-48/ipad-r48-vet-walkin-watcher.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-walkin-exam.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-walkin-result.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-tomas-advice.jpg) · [iPad](round-48/ipad-r48-vet-bear-room-watcher.jpg) · [PC](round-48/pc-r48-vet-bear-room-finished.jpg) · [PC](round-48/pc-r48-vet-bear-room-player.jpg) |
| School · teaching, pupils, papers and result | [iPad](round-48/ipad-r48-school-english-outside-0.jpg) · [iPad](round-48/ipad-r48-school-english-outside-15.jpg) · [iPad](round-48/ipad-r48-school-english-outside-32.jpg) · [Sideways iPhone](round-48/iphone-r48-school-english-graded-0.jpg) · [Sideways iPhone](round-48/iphone-r48-school-english-graded-2.jpg) · [Sideways iPhone](round-48/iphone-r48-school-english-lesson-0.jpg) · [Sideways iPhone](round-48/iphone-r48-school-english-lesson-15.jpg) · [Sideways iPhone](round-48/iphone-r48-school-english-lesson-32.jpg) · [Sideways iPhone](round-48/iphone-r48-school-english-paid.jpg) · [Sideways iPhone](round-48/iphone-r48-school-english-paper-in.jpg) |
| Library · reading quest, closed hours and seats | [iPad](round-48/ipad-perf-r48-library-top-shelf.jpg) · [iPad](round-48/ipad-r48-library-friend-seat.jpg) · [Sideways iPhone](round-48/iphone-perf-r48-library-table-underside.jpg) · [Sideways iPhone](round-48/iphone-r48-library-book-0.jpg) · [Sideways iPhone](round-48/iphone-r48-library-book-1.jpg) · [Sideways iPhone](round-48/iphone-r48-library-book-2.jpg) · [Sideways iPhone](round-48/iphone-r48-library-book-3.jpg) · [Sideways iPhone](round-48/iphone-r48-library-bookworm-ready.jpg) · [Sideways iPhone](round-48/iphone-r48-library-bookworm-reward.jpg) · [Sideways iPhone](round-48/iphone-r48-library-night-closed.jpg) · [PC](round-48/pc-perf-r48-library-entry.jpg) · [PC](round-48/pc-perf-r48-library-west-table.jpg) |
| Animal exhibits · Pet Shop and farm enclosures | [iPad](round-48/ipad-r48-zoo-observer-pets-floor2-capys.jpg) · [iPad](round-48/ipad-r48-zoo-observer-pets-floor3-bear.jpg) · [Sideways iPhone](round-48/iphone-r48-zoo-pets-floor2-capys.jpg) · [Sideways iPhone](round-48/iphone-r48-zoo-pets-floor2-ducks.jpg) · [Sideways iPhone](round-48/iphone-r48-zoo-pets-floor3-bear.jpg) · [Sideways iPhone](round-48/iphone-r48-zoo-pets-floor3-monkey.jpg) · [Sideways iPhone](round-48/iphone-r48-zoo-pets-floor3-seal.jpg) · [Sideways iPhone](round-48/iphone-r48-zoo-pets-west-hill.jpg) · [PC](round-48/pc-r48-walk-zoo-farm-hen-day.jpg) · [PC](round-48/pc-r48-walk-zoo-farm-hen-night.jpg) · [PC](round-48/pc-r48-walk-more-animals-day.jpg) · [PC](round-48/pc-r48-walk-more-animals-night.jpg) |
| Tree Park Easy course and checkpoints | [Sideways iPhone](round-48/iphone-easy-retry-start.jpg) · [Sideways iPhone](round-48/iphone-easy-retry-platform-01.jpg) · [iPad](round-48/ipad-r48-obby-easy-finish-watcher.jpg) · [Sideways iPhone](round-48/iphone-r48-obby-easy-end.jpg) · [PC](round-48/pc-r48-obby-after-zip.jpg) · [PC](round-48/pc-r48-obby-easy-finish-result.jpg) · [PC](round-48/pc-r48-obby-easy-move-0.jpg) · [PC](round-48/pc-r48-obby-easy-move-10.jpg) · [PC](round-48/pc-r48-obby-easy-move-2.jpg) · [PC](round-48/pc-r48-obby-easy-move-3.jpg) · [PC](round-48/pc-r48-obby-easy-move-4.jpg) · [PC](round-48/pc-r48-obby-easy-move-5.jpg) · [PC](round-48/pc-r48-obby-easy-move-6.jpg) · [PC](round-48/pc-r48-obby-easy-move-7.jpg) · [PC](round-48/pc-r48-obby-easy-move-8.jpg) · [PC](round-48/pc-r48-obby-easy-move-9.jpg) · [PC](round-48/pc-r48-obby-easy-start.jpg) · [PC](round-48/pc-r48-obby-easy-zip-landing.jpg) · [PC](round-48/pc-r48-obby-easy-zip-riding.jpg) |
| Tree Park Easy, Medium and Hard zip lines | [Sideways iPhone](round-48/iphone-r48-zip-watch-easy-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-easy-landed-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-easy-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-easy-mid-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-easy-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-easy-landed-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-easy-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-easy-mid-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-hard-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-hard-landed-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-hard-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-hard-mid-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-medium-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-medium-landed-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-medium-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-medium-mid-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-hard-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-hard-landed-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-hard-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-hard-mid-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-medium-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-medium-landed-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-medium-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-medium-mid-dark.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-easy-landed-light.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-easy-mid-light.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-hard-landed-light.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-hard-mid-light.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-medium-landed-light.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-medium-mid-light.jpg) · [PC](round-48/pc-r48-zip-player-easy-landed-light.jpg) · [PC](round-48/pc-r48-zip-player-easy-mid-light.jpg) · [PC](round-48/pc-r48-zip-player-hard-landed-light.jpg) · [PC](round-48/pc-r48-zip-player-hard-mid-light.jpg) · [PC](round-48/pc-r48-zip-player-medium-landed-light.jpg) · [PC](round-48/pc-r48-zip-player-medium-mid-light.jpg) |
| Playground slide and swings | [Sideways iPhone](round-48/iphone-r48-slide-landed-1.jpg) · [Sideways iPhone](round-48/iphone-r48-slide-landed-2.jpg) · [Sideways iPhone](round-48/iphone-r48-slide-rider-1.jpg) · [Sideways iPhone](round-48/iphone-r48-slide-rider-2.jpg) · [Sideways iPhone](round-48/iphone-r48-swing-rider-1.jpg) · [Sideways iPhone](round-48/iphone-r48-swing-rider-2.jpg) · [iPad](round-48/ipad-team-a-Watcher-r21-slide-watcher-1.jpg) · [iPad](round-48/ipad-team-a-Watcher-r21-slide-watcher-2.jpg) · [iPad](round-48/ipad-team-a-Watcher-r21-swing-watcher-1.jpg) · [iPad](round-48/ipad-team-a-Watcher-r21-swing-watcher-2.jpg) |
| Shops, Back Bar order and darts | [iPad](round-48/ipad-r48-market-buyer-watcher.jpg) · [PC](round-48/pc-r48-market-bread-receipt.jpg) · [iPad](round-48/ipad-r48-bar-serve-watcher47.jpg) · [Sideways iPhone](round-48/iphone-r48-bar-menu47.jpg) · [Sideways iPhone](round-48/iphone-r48-bar-order47.jpg) · [iPad](round-48/ipad-r48-darts-coolmath-watcher.jpg) · [Sideways iPhone](round-48/iphone-r48-darts-coolmath-finish.jpg) |
| Phone, pet care, and duet | [Sideways iPhone](round-48/iphone-r48-phone-cal.jpg) · [Sideways iPhone](round-48/iphone-r48-phone-job.jpg) · [Sideways iPhone](round-48/iphone-r48-phone-map.jpg) · [Sideways iPhone](round-48/iphone-r48-phone-msg.jpg) · [Sideways iPhone](round-48/iphone-r48-phone-pets.jpg) · [Sideways iPhone](round-48/iphone-r48-phone-quest.jpg) · [Sideways iPhone](round-48/iphone-r48-phone-skills.jpg) · [Sideways iPhone](round-48/iphone-r48-pet-care-action.jpg) · [iPad](round-48/ipad-r48-dance-duet-active.jpg) · [iPad](round-48/ipad-r48-dance-duet-result.jpg) · [iPad](round-48/ipad-r48-dance-invite.jpg) · [Sideways iPhone](round-48/iphone-r48-dance-duet-active.jpg) · [Sideways iPhone](round-48/iphone-r48-dance-duet-result.jpg) |
| Observer view during walking | [iPad](round-48/ipad-r48-side-school-walking-final.jpg) |

**Zoo coverage.** The room, door and map catalogues have no standalone Zoo destination. The animal route used the three Pet Shop floors and farm enclosures.

**Vet.** A solo walk-in used 50 coins. The result card was captured after the player took the upstairs route and stayed with their pet. [Sideways iPhone](round-48/iphone-r48-vet-walkin-exam.jpg) · [iPad](round-48/ipad-r48-vet-walkin-watcher.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-walkin-result.jpg)

**School.** English reached the homework result. The player stopped 10 pupil distractions through the lesson inputs. [Class result](round-48/iphone-r48-school-english-paid.jpg)

**Easy course.** Native PC walking and jumps reached both checkpoints and the finish in 10.0 s of game movement. The result awarded 20 coins. The player then rode the zip line to the landing. [PC](round-48/pc-r48-obby-after-zip.jpg) [PC](round-48/pc-r48-obby-easy-finish-result.jpg) · [PC](round-48/pc-r48-obby-easy-zip-riding.jpg) · [PC](round-48/pc-r48-obby-easy-zip-landing.jpg)

### Zip-line player and watcher checkpoints

| Route | Rider / watcher | Ride samples with visible body and grip | End | Evidence |
| --- | --- | --- | --- | --- |
| Easy | iPad / Sideways iPhone | 3/3 | Feet 0.60 m, rider released | [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-easy-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-easy-mid-dark.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-easy-mid-light.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-easy-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-easy-landed-dark.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-easy-landed-light.jpg) |
| Medium | iPad / Sideways iPhone | 3/3 | Feet 0.60 m, rider released | [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-medium-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-medium-mid-dark.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-medium-mid-light.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-medium-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-medium-landed-dark.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-medium-landed-light.jpg) |
| Hard | iPad / Sideways iPhone | 3/3 | Feet 0.60 m, rider released | [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-hard-early-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-hard-mid-dark.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-hard-mid-light.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-hard-late-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-zip-watch-exact-hard-landed-dark.jpg) · [iPad](round-48/ipad-r48-zip-player-exact-hard-landed-light.jpg) |

**Library.** The player read four shelves, claimed Bookworm and compared a seated friend from the other screen. The closed-hours attempt returned the library’s closed message. [Sideways iPhone](round-48/iphone-r48-library-bookworm-reward.jpg) · [Sideways iPhone](round-48/iphone-r48-library-night-closed.jpg) · [iPad](round-48/ipad-r48-library-friend-seat.jpg)

**Market.** Buying bread added one to the bag and used 8 coins. [PC](round-48/pc-r48-market-bread-receipt.jpg) · [iPad](round-48/ipad-r48-market-buyer-watcher.jpg)

**Back Bar.** The lemonade order used 5 coins. The other player watched from the side of the counter. [Sideways iPhone](round-48/iphone-r48-bar-menu47.jpg) · [Sideways iPhone](round-48/iphone-r48-bar-order47.jpg) · [iPad](round-48/ipad-r48-bar-serve-watcher47.jpg)

**Side-on movement.** The player walked 19.19 m through the turn. The watcher recorded 16 visible frames, with 0.87 rad arm swing range, 1.08 rad leg swing range and 2.9 cm of torso bob. The visible turn covered 122°. [Watcher clip](round-48/r48-side-school-walk.webm)

**Darts.** 73 points across 3 rounds. [Sideways iPhone](round-48/iphone-r48-darts-coolmath-finish.jpg) · [iPad](round-48/ipad-r48-darts-coolmath-watcher.jpg)

**Dance.** The first lobby did not start a song within the test window. A fresh two-player lobby completed the full 85 s duet. Both clients agreed on the 25–20 result. [Sideways iPhone](round-48/iphone-r48-dance-duet-result.jpg) · [iPad](round-48/ipad-r48-dance-duet-result.jpg)

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Vet floor 2 · Dr. Rūta at (−3.45, −0.42), table (−2.20, −2.60) | One player starts a walk-in just before 13:00. Another can start at 13:00 while the first exam is still active. Both dogs are drawn at the same spot on the same table. Both visits cure the dog and deduct 50 coins. | [PC](round-48/pc-r48-vet-overlap-Wren-light.jpg) · [iPad](round-48/ipad-r48-vet-overlap-Pip-dark.jpg) · [PC](round-48/pc-r48-vet-overlap-paid-Wren-light.jpg) · [iPad](round-48/ipad-r48-vet-overlap-paid-Pip-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-overlap-Wren-dark.jpg) · [iPad](round-48/ipad-r48-vet-overlap-Pip-light.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-overlap-paid-Wren-dark.jpg) · [iPad](round-48/ipad-r48-vet-overlap-paid-Pip-light.jpg) |
| C02 | Not working | 1 | Vet floor 2 · (−3.45, −0.42), Phone → Pets → Vet | Leave the Vet card open during an exam. The exam ends, the pet becomes healthy, and 50 coins are deducted. The open phone still shows “Dr. Rūta is seeing your pets now” and the old balance. Reopening the Vet card shows the completed state and new balance. | [PC](round-48/pc-r48-vet-phone-during-light.jpg) · [PC](round-48/pc-r48-vet-phone-after-light.jpg) · [PC](round-48/pc-r48-vet-phone-reopen-light.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-phone-during-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-phone-after-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-phone-reopen-dark.jpg) |
| C03 | Not working | 1 | School · English and Math classroom doors, entry (0.00, 3.40) and teacher desk near (0.00, −3.75) | A teacher holding an assignment enters after 21:00. Six pupils are seated, and the arrival prompt tells the player to start the lesson. The desk still offers “Sit down and start the lesson!” The action immediately says school is closed until 8:00. | [PC](round-48/pc-r48-school-closed-entry-english-light.jpg) · [PC](round-48/pc-r48-school-closed-desk-english-light.jpg) · [Sideways iPhone](round-48/iphone-r48-school-closed-entry-math-dark.jpg) · [Sideways iPhone](round-48/iphone-r48-school-closed-desk-math-dark.jpg) |
| B01 | Scuff | 1 | Vet floor 2 · Room 1 (−2.20, −2.60) and Room 2 (3.20, −2.60) | A watcher sees the friend’s pet on the exam surface while the doctor remains in her idle pose. On the owner’s screen the doctor faces the pet and plays the examination animation. In the bear-room replay, the watcher also sees Dr. Rūta at her small-pet station, 5.20 m from the owner’s observed doctor position. | [iPad](round-48/ipad-r48-vet-staff-watcher-dark.jpg) · [PC](round-48/pc-r48-vet-phone-during-light.jpg) · [iPad](round-48/ipad-r48-vet-staff-watcher-light.jpg) · [Sideways iPhone](round-48/iphone-r48-vet-phone-during-dark.jpg) · [PC](round-48/pc-r48-vet-bear-room-player.jpg) · [iPad](round-48/ipad-r48-vet-bear-room-watcher.jpg) |

## Suggested fix order

1. **C01.** In js/03-game.js, let vetStart and vetStep share a clinic-wide active-exam claim alongside the booking window. Keep the earlier exam active through completion and ask the next visitor to wait until the table is free.
2. **C02.** In js/03-game.js, refresh the open Vet app after vetEnd changes the exam, health and wallet state. Preserve its scroll position if possible.
3. **C03.** In js/07-designer.js, use the same daytime availability check in enterClass and tcDesk. Show the next opening time when holding an assignment after hours. Use matching wording in the school hallway and Job badge.
4. **B01.** In js/03-game.js, give the remote vet scene enough phase information to animate Dr. Rūta and Leo alongside the pet already positioned by mpPetsTick. Drive the Room 2 change from that same exam state.

## Self-review

- **C01.** Replayed the two native Talk actions on PC and sideways iPhone with separate iPad peers. The transmitted slot IDs differed. The visible pet positions matched to within 2 cm on both clients. Both wallets changed from 8,000 to 7,950.
- **C02.** Repeated on PC and sideways iPhone. The phone clock advanced while the old status and balance stayed visible. The same saved state showed the correct health and balance after reopening.
- **C03.** Entered English on PC and Math on sideways iPhone with current assignments. Both showed the immediate start instruction and then denied the actual desk action. The daytime English class completed through grading.
- **B01.** Compared the local clinician’s active pose with the watcher’s pose in two Room 1 visits. The same dog was visible and supported on the table on both screens. The bear replay also measured both staff positions during the second phase of a two-pet exam.

- The Pet Shop support checks cover the sampled bearings at both atrium levels and the west aisle. The independent watcher samples at Duck Dock compare the avatar against the visible surface at its actual position.
- The fast zip-line observation sampled some already-landed frames. The controlled replay advances the same ride in smaller increments and measures the watcher’s body and handle at each phase.
- FPS reflects the shared software-rendered test host. The triangle and draw counts identify the costly views. The prior classroom-tap and classroom-watcher symptoms remain separate from the new school closing instructions.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Vet Lobby Front | PC | 0.98 | 5.12 | 5 | 11,554 | 21 | 32 | [View](round-48/pc-perf-r48-vet-lobby-front.jpg) |
| Vet floor 2 landing | PC | 2.53 | 5.13 | 13 | 15,260 | 48 | 38 | [View](round-48/pc-perf-r48-vet-upper-arrival.jpg) |
| School Lockers | PC | 2.03 | 5.42 | 11 | 4,432 | 13 | 42 | [View](round-48/pc-perf-r48-school-lockers.jpg) |
| Math Low Aisle | PC | 3.19 | 5.02 | 16 | 2,736 | 18 | 47 | [View](round-48/pc-perf-r48-math-low-aisle.jpg) |
| English Side Wall | PC | 3.01 | 5.32 | 16 | 4,922 | 13 | 51 | [View](round-48/pc-perf-r48-english-side-wall.jpg) |
| English Side Wall | Sideways iPhone | 5.03 | 5.17 | 26 | 4,948 | 16 | 52 | [View](round-48/iphone-perf-r48-english-side-wall.jpg) |
| Library Entry | PC | 1.7 | 5.28 | 9 | 19,826 | 26 | 53 | [View](round-48/pc-perf-r48-library-entry.jpg) |
| Library West Table | PC | 1.54 | 5.20 | 8 | 23,016 | 41 | 54 | [View](round-48/pc-perf-r48-library-west-table.jpg) |
| Pets West Hill | PC | 1.19 | 5.05 | 6 | 46,910 | 164 | 56 | [View](round-48/pc-perf-r48-pets-west-hill.jpg) |
| Pet Shop floor 3 · bear | PC | 1.1 | 5.45 | 6 | 51,776 | 76 | 57 | [View](round-48/pc-perf-r48-pets-floor3-bear.jpg) |
| Tree Gate | PC | 1.59 | 5.02 | 8 | 63,725 | 35 | 61 | [View](round-48/pc-perf-r48-tree-gate.jpg) |
| Tree Park · beneath the high tower | PC | 0.89 | 5.65 | 5 | 282,897 | 146 | 64 | [View](round-48/pc-perf-r48-tree-tower-ground.jpg) |
| Tree Park · zip-line landing | PC | 1.5 | 6.00 | 9 | 37,754 | 12 | 64 | [View](round-48/pc-perf-r48-tree-landing.jpg) |
| Playground Slide | PC | 0.17 | 11.60 | 2 | 603,512 | 526 | 92 | [View](round-48/pc-perf-r48-playground-slide.jpg) |
| Vet Nurse Counter | iPad | 1.19 | 5.05 | 6 | 8,262 | 32 | 31 | [View](round-48/ipad-perf-r48-vet-nurse-counter.jpg) |
| Vet Upper Bear | iPad | 2.21 | 5.43 | 12 | 3,658 | 17 | 32 | [View](round-48/ipad-perf-r48-vet-upper-bear.jpg) |
| School Trophies | iPad | 2.55 | 5.10 | 13 | 4,498 | 15 | 34 | [View](round-48/ipad-perf-r48-school-trophies.jpg) |
| History Map Wall | iPad | 1.13 | 5.30 | 6 | 3,200 | 14 | 37 | [View](round-48/ipad-perf-r48-history-map-wall.jpg) |
| Library Top Shelf | iPad | 1.11 | 5.40 | 6 | 10,262 | 13 | 39 | [View](round-48/ipad-perf-r48-library-top-shelf.jpg) |
| Pet Shop floor 2 · capybara tub | iPad | 0.54 | 5.57 | 3 | 54,676 | 100 | 39 | [View](round-48/ipad-perf-r48-pets-floor2-capys.jpg) |
| Pets Floor3 Monkey | iPad | 1.38 | 5.08 | 7 | 40,482 | 63 | 39 | [View](round-48/ipad-perf-r48-pets-floor3-monkey.jpg) |
| Tree Easy First | iPad | 0.55 | 5.45 | 3 | 60,150 | 31 | 42 | [View](round-48/ipad-perf-r48-tree-easy-first.jpg) |
| Tree Cables | iPad | 1.5 | 5.35 | 8 | 55,965 | 19 | 42 | [View](round-48/ipad-perf-r48-tree-cables.jpg) |
| Playground Swing | iPad | 1.04 | 5.77 | 6 | 111,570 | 64 | 45 | [View](round-48/ipad-perf-r48-playground-swing.jpg) |
| Vet Shelf Low | Sideways iPhone | 0.78 | 5.10 | 4 | 3,564 | 19 | 33 | [View](round-48/iphone-perf-r48-vet-shelf-low.jpg) |
| Vet Upper Table Low | Sideways iPhone | 4.08 | 5.15 | 21 | 15,108 | 52 | 39 | [View](round-48/iphone-perf-r48-vet-upper-table-low.jpg) |
| School Corridor Doors | Sideways iPhone | 5.56 | 5.03 | 28 | 4,382 | 19 | 47 | [View](round-48/iphone-perf-r48-school-corridor-doors.jpg) |
| Library Table Underside | Sideways iPhone | 2.08 | 5.28 | 11 | 19,480 | 23 | 53 | [View](round-48/iphone-perf-r48-library-table-underside.jpg) |
| Pets Floor2 Ducks | Sideways iPhone | 2.14 | 5.13 | 11 | 32,892 | 109 | 53 | [View](round-48/iphone-perf-r48-pets-floor2-ducks.jpg) |
| Pets Floor3 Seal | Sideways iPhone | 1.1 | 5.47 | 6 | 53,220 | 190 | 56 | [View](round-48/iphone-perf-r48-pets-floor3-seal.jpg) |
| Tree Medium First | Sideways iPhone | 1.02 | 5.90 | 6 | 66,473 | 35 | 59 | [View](round-48/iphone-perf-r48-tree-medium-first.jpg) |
| Tree Hard First | Sideways iPhone | 1.16 | 5.17 | 6 | 67,330 | 35 | 59 | [View](round-48/iphone-perf-r48-tree-hard-first.jpg) |
| Tree Logs Under | Sideways iPhone | 0.18 | 5.70 | 1 | 616,528 | 508 | 93 | [View](round-48/iphone-perf-r48-tree-logs-under.jpg) |
| Tree East Exit | Sideways iPhone | 3.54 | 5.08 | 18 | 52,670 | 15 | 93 | [View](round-48/iphone-perf-r48-tree-east-exit.jpg) |
| Duck Dock First Plank | Sideways iPhone | 2.32 | 5.17 | 12 | 16,764 | 48 | 93 | [View](round-48/iphone-perf-r48-duck-dock-first-plank.jpg) |
| Velvet Room Mafia table | Sideways iPhone | 1.34 | 5.23 | 7 | 39,614 | 399 | 109 | [View](round-48/iphone-perf-r48-club-mafia-table.jpg) |
| English Homework Active | Sideways iPhone | 0.74 | 6.75 | 5 | 5,252 | 26 | 46 | [View](round-48/iphone-perf-r39-english-homework-active.jpg) |
| Home Dance Active | Sideways iPhone | 3.53 | 5.10 | 18 | 8,376 | 97 | 40 | [View](round-48/iphone-perf-r39-home-dance-active.jpg) |
| School Exterior Approach | PC | 0.52 | 5.80 | 3 | 101,835 | 61 | 32 | [View](round-48/pc-perf-r48-school-exterior-approach.jpg) |

39 camera views were measured. The largest camera sample was **Tree Logs Under** on Sideways iPhone, with **616,528 triangles and 508 draws**. [Heaviest view](round-48/iphone-perf-r48-tree-logs-under.jpg)

The three slowest software-rendered samples were Playground Slide (PC, 0.17 FPS), Tree Logs Under (Sideways iPhone, 0.18 FPS), School Exterior Approach (PC, 0.52 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

The largest individual submission in that camera was **buildCity, batch 0 · baked mesh**, at **19,700 triangles**. The shadow-caster estimate is 324,270 triangles. 25 transparent or glow draws account for 1,694 triangles in the frustum. These estimates overlap the main-camera figures. [Heaviest view](round-48/iphone-perf-r48-tree-logs-under.jpg)

### Geometry candidates

- **Vet.** Keep faces, the silhouette of the lift onto the big-pet platform and clinic signs. Remove hidden mating faces under benches and exam tables. Group static trim by room so doorway views can skip furnishings behind the spectator.
- **School and Library.** Group repeated desk and shelf details by aisle and material. Use lower segments on small desk decorations and visible case hardware. Preserve the edge of every homework sheet and the reading face of signs.
- **Animal exhibits.** Keep the near animals and visible bath edges. Partition the shop canopy, shelf props and lower-floor fixture blocks by floor. Small fixture undersides and back faces buried in walls are good removal candidates.
- **Tree Park and playground.** Tighten spatial bounds for small branches and distant scenery. Use fewer segments on small stake caps, far ropes and hidden supports. Keep the log tops, lookout silhouettes, moving platforms and cable line in view.
- **Velvet Room and Duck Dock.** Keep body-tap silhouettes and the plank boundary. Cull static portions of the club by room. Group dock planks and post caps in spans while preserving the bridge edge at ground level.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Vet Lobby Front · PC · 11,554 triangles</summary>

View `vet` (0.06, 2.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-vet-lobby-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 5,646 | 1 | 5,646 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,056 | 1 | 4,056 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetStaff, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet floor 2 landing · PC · 15,260 triangles</summary>

View `vet` (-3.10, 39.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,692 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-vet-upper-arrival.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,904 | 1 | 2,904 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Lockers · PC · 4,432 triangles</summary>

View `school` (-4.12, -0.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,852 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-school-lockers.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Math Low Aisle · PC · 2,736 triangles</summary>

View `cl_math` (-1.60, 1.80) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,436 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-math-low-aisle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 1,020 | 1 | 1,020 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 788 | 1 | 788 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>English Side Wall · PC · 4,922 triangles</summary>

View `cl_english` (-1.73, 1.96) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,208 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-english-side-wall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,160 | 1 | 2,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,988 | 1 | 1,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / tcSpawn, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | cl_english root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | cl_english root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>English Side Wall · Sideways iPhone · 4,948 triangles</summary>

View `cl_english` (-1.73, 1.96) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,232 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-english-side-wall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,160 | 1 | 2,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,988 | 1 | 1,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / tcSpawn, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Entry · PC · 19,826 triangles</summary>

View `library` (0.03, 3.52) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,544 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-library-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 8,544 | 1 | 8,544 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,208 | 1 | 8,208 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildLibrary / bookcase scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildLibrary / bookcase scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Library West Table · PC · 23,016 triangles</summary>

View `library` (-2.30, 0.57) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 13,860 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-library-west-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 9,376 | 1 | 9,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,912 | 1 | 8,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets West Hill · PC · 46,910 triangles</summary>

View `pets` (-3.10, 0.33) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,434 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-pets-west-hill.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,900 | 1 | 21,900 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,040 | 1 | 9,040 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,286 | 1 | 4,286 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,610 | 1 | 2,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bunny / buildActors · Sphere outline | 0.18 × 0.18 × 0.18 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | bunny / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop floor 3 · bear · PC · 51,776 triangles</summary>

View `pets` (-3.86, -1.16) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-pets-floor3-bear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | bear / buildActors · Sphere outline | 0.79 × 0.79 × 0.78 | 660 | 1 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 2 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Gate · PC · 63,725 triangles</summary>

View `city` (91.72, -38.20) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,950 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-tree-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,246 | 1 | 10,246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Park · beneath the high tower · PC · 282,897 triangles</summary>

View `city` (134.14, -49.70) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 196,841 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-tree-tower-ground.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,275 | 1 | 9,275 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,275 | 1 | 9,275 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 7,482 | 1 | 7,482 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Park · zip-line landing · PC · 37,754 triangles</summary>

View `city` (130.50, -35.92) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,692 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-tree-landing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,896 | 1 | 14,896 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,896 | 1 | 14,896 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 3,876 | 1 | 3,876 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 100 | 1 | 100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Playground Slide · PC · 603,512 triangles</summary>

View `city` (-40.90, 34.42) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 303,467 shadow-caster triangles. 16 transparent or glow meshes with 898 triangles. [Screenshot](round-48/pc-perf-r48-playground-slide.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,584 | 1 | 17,584 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,488 | 1 | 13,488 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,910 | 1 | 10,910 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Nurse Counter · iPad · 8,262 triangles</summary>

View `vet` (1.31, -0.34) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,258 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-vet-nurse-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 2,220 | 1 | 2,220 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 1,480 | 1 | 1,480 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Bear · iPad · 3,658 triangles</summary>

View `vet` (2.30, 40.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,924 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-vet-upper-bear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetStaff, batch 0 · baked mesh | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>School Trophies · iPad · 4,498 triangles</summary>

View `school` (-2.48, 2.38) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,916 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-school-trophies.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>History Map Wall · iPad · 3,200 triangles</summary>

View `cl_history` (0.45, 2.10) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,638 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-history-map-wall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 1,340 | 1 | 1,340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 896 | 1 | 896 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Top Shelf · iPad · 10,262 triangles</summary>

View `library` (4.38, 0.95) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,064 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-library-top-shelf.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 4,468 | 1 | 4,468 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 4,244 | 1 | 4,244 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop floor 2 · capybara tub · iPad · 54,676 triangles</summary>

View `pets` (-4.90, -1.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,062 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-pets-floor2-capys.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,122 | 1 | 17,122 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,980 | 1 | 7,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pets Floor3 Monkey · iPad · 40,482 triangles</summary>

View `pets` (-4.42, 3.13) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,730 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-pets-floor3-monkey.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 11,756 | 1 | 11,756 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 5,412 | 1 | 5,412 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | monkey / buildActors · Sphere outline | 0.14 × 0.14 × 0.14 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | monkey / buildActors · Sphere outline | 0.29 × 0.29 × 0.29 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Easy First · iPad · 60,150 triangles</summary>

View `city` (94.02, -38.20) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,926 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-tree-easy-first.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,158 | 1 | 10,158 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildTreePark · baked mesh | 19.56 × 5.40 × 11.04 | 436 | 1 | 436 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Tree Cables · iPad · 55,965 triangles</summary>

View `city` (121.40, -39.62) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,128 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/ipad-perf-r48-tree-cables.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,390 | 1 | 9,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 5,120 | 1 | 5,120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,026 | 1 | 1,026 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 444 | 1 | 444 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildTreePark · baked mesh | 19.56 × 5.40 × 11.04 | 218 | 1 | 218 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Playground Swing · iPad · 111,570 triangles</summary>

View `city` (-29.80, 34.03) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 118,815 shadow-caster triangles. 10 transparent or glow meshes with 850 triangles. [Screenshot](round-48/ipad-perf-r48-playground-swing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,650 | 1 | 7,650 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,650 | 1 | 7,650 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 7,068 | 1 | 7,068 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 6,544 | 1 | 6,544 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 26.12 × 4.79 × 30.04 | 6,464 | 1 | 6,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.07 × 4.74 × 30.01 | 6,314 | 1 | 6,314 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh | 33.29 × 5.38 × 30.01 | 3,906 | 1 | 3,906 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Shelf Low · Sideways iPhone · 3,564 triangles</summary>

View `vet` (-1.50, -1.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,734 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-vet-shelf-low.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Table Low · Sideways iPhone · 15,108 triangles</summary>

View `vet` (0.94, 40.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,512 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-vet-upper-table-low.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,316 | 1 | 2,316 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Corridor Doors · Sideways iPhone · 4,382 triangles</summary>

View `school` (0.00, -0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,788 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-school-corridor-doors.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Table Underside · Sideways iPhone · 19,480 triangles</summary>

View `library` (1.68, 1.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,640 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-library-table-underside.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,076 | 1 | 10,076 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 8,544 | 1 | 8,544 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Page / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pets Floor2 Ducks · Sideways iPhone · 32,892 triangles</summary>

View `pets` (4.67, -1.56) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,050 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-pets-floor2-ducks.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 18,358 | 1 | 18,358 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,596 | 1 | 8,596 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,584 | 1 | 1,584 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 876 | 1 | 876 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere | 0.34 × 0.34 × 0.33 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Seal · Sideways iPhone · 53,220 triangles</summary>

View `pets` (-2.67, -2.85) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-pets-floor3-seal.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,032 | 1 | 23,032 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,672 | 1 | 9,672 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,586 | 1 | 4,586 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,838 | 1 | 2,838 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Tree Medium First · Sideways iPhone · 66,473 triangles</summary>

View `city` (93.92, -45.42) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,950 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-tree-medium-first.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,314 | 1 | 10,314 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 2,034 | 1 | 2,034 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Hard First · Sideways iPhone · 67,330 triangles</summary>

View `city` (94.02, -53.60) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,950 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-tree-hard-first.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,402 | 1 | 10,402 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 2,330 | 1 | 2,330 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Logs Under · Sideways iPhone · 616,528 triangles</summary>

View `city` (112.90, -42.31) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 324,270 shadow-caster triangles. 25 transparent or glow meshes with 1,694 triangles. [Screenshot](round-48/iphone-perf-r48-tree-logs-under.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,262 | 1 | 11,262 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,262 | 1 | 11,262 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree East Exit · Sideways iPhone · 52,670 triangles</summary>

View `city` (131.42, -35.80) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,716 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r48-tree-east-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 5,578 | 1 | 5,578 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 2,278 | 1 | 2,278 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Duck Dock First Plank · Sideways iPhone · 16,764 triangles</summary>

View `city` (62.80, 63.90) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 91,923 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-48/iphone-perf-r48-duck-dock-first-plank.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 2,538 | 1 | 2,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 2,372 | 1 | 2,372 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 1,648 | 1 | 1,648 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 222.49 × 12.39 × 135.91 | 808 | 1 | 808 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildCity, world mesh · baked mesh | 250.40 × 3.11 × 148.40 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | holiday decoration · baked mesh | 61.99 × 4.28 × 115.76 | 194 | 1 | 194 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet Room Mafia table · Sideways iPhone · 39,614 triangles</summary>

View `mafia` (0.01, 2.27) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,192 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-48/iphone-perf-r48-club-mafia-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>English Homework Active · Sideways iPhone · 5,252 triangles</summary>

View `cl_english` (0.00, -3.66) at 13:21. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,540 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/iphone-perf-r39-english-homework-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms / tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,088 | 1 | 2,088 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms / tcSpawn, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,952 | 1 | 1,952 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms / tcSpawn, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClassrooms / tcSpawn, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:07. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-48/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / dance floor, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / dance floor, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Exterior Approach · PC · 101,835 triangles</summary>

View `city` (-27.40, -53.60) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 94,776 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-48/pc-perf-r48-school-exterior-approach.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 7,496 | 1 | 7,496 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 7,390 | 1 | 7,390 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 5,690 | 1 | 5,690 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 36.53 × 9.84 × 30.04 | 5,242 | 1 | 5,242 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 4,993 | 1 | 4,993 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 4,993 | 1 | 4,993 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

## Photographer’s patrol

57 day views and 57 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Velvet Room Mafia table | [Day](round-48/pc-r48-walk-club-mafia-table-day.jpg) | [Night](round-48/pc-r48-walk-club-mafia-table-night.jpg) |
| Duck Dock First Plank | [Day](round-48/pc-r48-walk-duck-dock-first-plank-day.jpg) | [Night](round-48/pc-r48-walk-duck-dock-first-plank-night.jpg) |
| English Side Wall | [Day](round-48/pc-r48-walk-english-side-wall-day.jpg) | [Night](round-48/pc-r48-walk-english-side-wall-night.jpg) |
| History Map Wall | [Day](round-48/pc-r48-walk-history-map-wall-day.jpg) | [Night](round-48/pc-r48-walk-history-map-wall-night.jpg) |
| History Side Wall | [Day](round-48/pc-r48-walk-history-side-wall-day.jpg) | [Night](round-48/pc-r48-walk-history-side-wall-night.jpg) |
| Library Back East | [Day](round-48/pc-r48-walk-library-back-east-day.jpg) | [Night](round-48/pc-r48-walk-library-back-east-night.jpg) |
| Library Beanbags | [Day](round-48/pc-r48-walk-library-beanbags-day.jpg) | [Night](round-48/pc-r48-walk-library-beanbags-night.jpg) |
| Library East Shelves | [Day](round-48/pc-r48-walk-library-east-shelves-day.jpg) | [Night](round-48/pc-r48-walk-library-east-shelves-night.jpg) |
| Library Entry | [Day](round-48/pc-r48-walk-library-entry-day.jpg) | [Night](round-48/pc-r48-walk-library-entry-night.jpg) |
| Library Exit | [Day](round-48/pc-r48-walk-library-exit-day.jpg) | [Night](round-48/pc-r48-walk-library-exit-night.jpg) |
| Library Reading Corner | [Day](round-48/pc-r48-walk-library-reading-corner-day.jpg) | [Night](round-48/pc-r48-walk-library-reading-corner-night.jpg) |
| Library Table Underside | [Day](round-48/pc-r48-walk-library-table-underside-day.jpg) | [Night](round-48/pc-r48-walk-library-table-underside-night.jpg) |
| Library Top Shelf | [Day](round-48/pc-r48-walk-library-top-shelf-day.jpg) | [Night](round-48/pc-r48-walk-library-top-shelf-night.jpg) |
| Library West | [Day](round-48/pc-r48-walk-library-west-day.jpg) | [Night](round-48/pc-r48-walk-library-west-night.jpg) |
| Library West Table | [Day](round-48/pc-r48-walk-library-west-table-day.jpg) | [Night](round-48/pc-r48-walk-library-west-table-night.jpg) |
| Math Low Aisle | [Day](round-48/pc-r48-walk-math-low-aisle-day.jpg) | [Night](round-48/pc-r48-walk-math-low-aisle-night.jpg) |
| More Animals | [Day](round-48/pc-r48-walk-more-animals-day.jpg) | [Night](round-48/pc-r48-walk-more-animals-night.jpg) |
| Pets East Register | [Day](round-48/pc-r48-walk-pets-east-register-day.jpg) | [Night](round-48/pc-r48-walk-pets-east-register-night.jpg) |
| Pet Shop floor 2 · capybara tub | [Day](round-48/pc-r48-walk-pets-floor2-capys-day.jpg) | [Night](round-48/pc-r48-walk-pets-floor2-capys-night.jpg) |
| Pets Floor2 Ducks | [Day](round-48/pc-r48-walk-pets-floor2-ducks-day.jpg) | [Night](round-48/pc-r48-walk-pets-floor2-ducks-night.jpg) |
| Pet Shop floor 3 · bear | [Day](round-48/pc-r48-walk-pets-floor3-bear-day.jpg) | [Night](round-48/pc-r48-walk-pets-floor3-bear-night.jpg) |
| Pets Floor3 Monkey | [Day](round-48/pc-r48-walk-pets-floor3-monkey-day.jpg) | [Night](round-48/pc-r48-walk-pets-floor3-monkey-night.jpg) |
| Pets Floor3 Seal | [Day](round-48/pc-r48-walk-pets-floor3-seal-day.jpg) | [Night](round-48/pc-r48-walk-pets-floor3-seal-night.jpg) |
| Pets West Hill | [Day](round-48/pc-r48-walk-pets-west-hill-day.jpg) | [Night](round-48/pc-r48-walk-pets-west-hill-night.jpg) |
| Playground Fountain | [Day](round-48/pc-r48-walk-playground-fountain-day.jpg) | [Night](round-48/pc-r48-walk-playground-fountain-night.jpg) |
| Playground Slide | [Day](round-48/pc-r48-walk-playground-slide-day.jpg) | [Night](round-48/pc-r48-walk-playground-slide-night.jpg) |
| Playground Slide Under | [Day](round-48/pc-r48-walk-playground-slide-under-day.jpg) | [Night](round-48/pc-r48-walk-playground-slide-under-night.jpg) |
| Playground Swing | [Day](round-48/pc-r48-walk-playground-swing-day.jpg) | [Night](round-48/pc-r48-walk-playground-swing-night.jpg) |
| School Ceiling | [Day](round-48/pc-r48-walk-school-ceiling-day.jpg) | [Night](round-48/pc-r48-walk-school-ceiling-night.jpg) |
| School Corridor Doors | [Day](round-48/pc-r48-walk-school-corridor-doors-day.jpg) | [Night](round-48/pc-r48-walk-school-corridor-doors-night.jpg) |
| School Exterior Approach | [Day](round-48/pc-r48-walk-school-exterior-approach-day.jpg) | [Night](round-48/pc-r48-walk-school-exterior-approach-night.jpg) |
| School Lockers | [Day](round-48/pc-r48-walk-school-lockers-day.jpg) | [Night](round-48/pc-r48-walk-school-lockers-night.jpg) |
| School Sidewalk | [Day](round-48/pc-r48-walk-school-sidewalk-day.jpg) | [Night](round-48/pc-r48-walk-school-sidewalk-night.jpg) |
| School Trophies | [Day](round-48/pc-r48-walk-school-trophies-day.jpg) | [Night](round-48/pc-r48-walk-school-trophies-night.jpg) |
| Tree Cables | [Day](round-48/pc-r48-walk-tree-cables-day.jpg) | [Night](round-48/pc-r48-walk-tree-cables-night.jpg) |
| Tree East Exit | [Day](round-48/pc-r48-walk-tree-east-exit-day.jpg) | [Night](round-48/pc-r48-walk-tree-east-exit-night.jpg) |
| Tree Easy First | [Day](round-48/pc-r48-walk-tree-easy-first-day.jpg) | [Night](round-48/pc-r48-walk-tree-easy-first-night.jpg) |
| Tree Gate | [Day](round-48/pc-r48-walk-tree-gate-day.jpg) | [Night](round-48/pc-r48-walk-tree-gate-night.jpg) |
| Tree Hard First | [Day](round-48/pc-r48-walk-tree-hard-first-day.jpg) | [Night](round-48/pc-r48-walk-tree-hard-first-night.jpg) |
| Tree Park · zip-line landing | [Day](round-48/pc-r48-walk-tree-landing-day.jpg) | [Night](round-48/pc-r48-walk-tree-landing-night.jpg) |
| Tree Lateral Logs | [Day](round-48/pc-r48-walk-tree-lateral-logs-day.jpg) | [Night](round-48/pc-r48-walk-tree-lateral-logs-night.jpg) |
| Tree Logs Under | [Day](round-48/pc-r48-walk-tree-logs-under-day.jpg) | [Night](round-48/pc-r48-walk-tree-logs-under-night.jpg) |
| Tree Medium First | [Day](round-48/pc-r48-walk-tree-medium-first-day.jpg) | [Night](round-48/pc-r48-walk-tree-medium-first-night.jpg) |
| Tree Park · beneath the high tower | [Day](round-48/pc-r48-walk-tree-tower-ground-day.jpg) | [Night](round-48/pc-r48-walk-tree-tower-ground-night.jpg) |
| Vet Lobby Ceiling | [Day](round-48/pc-r48-walk-vet-lobby-ceiling-day.jpg) | [Night](round-48/pc-r48-walk-vet-lobby-ceiling-night.jpg) |
| Vet Lobby Front | [Day](round-48/pc-r48-walk-vet-lobby-front-day.jpg) | [Night](round-48/pc-r48-walk-vet-lobby-front-night.jpg) |
| Vet Nurse Counter | [Day](round-48/pc-r48-walk-vet-nurse-counter-day.jpg) | [Night](round-48/pc-r48-walk-vet-nurse-counter-night.jpg) |
| Vet Shelf Low | [Day](round-48/pc-r48-walk-vet-shelf-low-day.jpg) | [Night](round-48/pc-r48-walk-vet-shelf-low-night.jpg) |
| Vet Stair Door | [Day](round-48/pc-r48-walk-vet-stair-door-day.jpg) | [Night](round-48/pc-r48-walk-vet-stair-door-night.jpg) |
| Vet floor 2 landing | [Day](round-48/pc-r48-walk-vet-upper-arrival-day.jpg) | [Night](round-48/pc-r48-walk-vet-upper-arrival-night.jpg) |
| Vet Upper Bear | [Day](round-48/pc-r48-walk-vet-upper-bear-day.jpg) | [Night](round-48/pc-r48-walk-vet-upper-bear-night.jpg) |
| Vet Upper Corner | [Day](round-48/pc-r48-walk-vet-upper-corner-day.jpg) | [Night](round-48/pc-r48-walk-vet-upper-corner-night.jpg) |
| Vet Upper East | [Day](round-48/pc-r48-walk-vet-upper-east-day.jpg) | [Night](round-48/pc-r48-walk-vet-upper-east-night.jpg) |
| Vet Upper Small | [Day](round-48/pc-r48-walk-vet-upper-small-day.jpg) | [Night](round-48/pc-r48-walk-vet-upper-small-night.jpg) |
| Vet Upper Table Low | [Day](round-48/pc-r48-walk-vet-upper-table-low-day.jpg) | [Night](round-48/pc-r48-walk-vet-upper-table-low-night.jpg) |
| Zoo Farm Hen | [Day](round-48/pc-r48-walk-zoo-farm-hen-day.jpg) | [Night](round-48/pc-r48-walk-zoo-farm-hen-night.jpg) |
