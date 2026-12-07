# Cozy Town bug hunt · Round 56

Played **2026120701**, commit **b086c1f4** on **origin/main**, the newer build stamp at the start of the hunt. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Captures include light and dark UI, daylight and snowy winter night. Both teams shared a local presence relay. Selected test saves, clocks and viewpoints made results repeatable.

**New findings** · 1 lag · 1 scuff · 1 not working.

## Verify · r42 B03 watcher tray

The live inspection used `origin/main` **b086c1f4**, build **2026120701**. The fix is commit `859a6133` on `claude/hunt-fixes`, where the fetched tip **49e5de83** serves build **2026120642**. The two branches diverge. The fix commit is absent from the live revision. Each paid Play, Stop, Drop and Done used the UI. Exact aim and the random draw were staged to reach both outcomes reproducibly.

| Build | Player → watcher | Outcome | Watcher tray and result | Evidence |
| --- | --- | --- | --- | --- |
| 2026120642 | PC → iPad | Slip | **Pass.** 14 → 13 → 14. The same hidden capsule returned. | [iPad](round-56/ipad-r56-claw-verify-fix-0-slip-before.jpg) · [iPad](round-56/ipad-r56-claw-verify-fix-0-slip-lift.jpg) · [PC](round-56/pc-r56-claw-verify-fix-0-slip-player-lift.jpg) · [iPad](round-56/ipad-r56-claw-verify-fix-0-slip-settled.jpg) · [PC](round-56/pc-r56-claw-verify-fix-0-slip-result.jpg) · [iPad](round-56/ipad-r56-claw-verify-fix-0-slip-after-done.jpg) |
| 2026120642 | PC → iPad | Win | **Pass.** 14 → 13 → 14. The lifted capsule left and a new one took its place. | [iPad](round-56/ipad-r56-claw-verify-fix-0-win-before.jpg) · [iPad](round-56/ipad-r56-claw-verify-fix-0-win-lift.jpg) · [PC](round-56/pc-r56-claw-verify-fix-0-win-player-lift.jpg) · [iPad](round-56/ipad-r56-claw-verify-fix-0-win-settled.jpg) · [PC](round-56/pc-r56-claw-verify-fix-0-win-result.jpg) · [iPad](round-56/ipad-r56-claw-verify-fix-0-win-after-done.jpg) |
| 2026120642 | Sideways iPhone → PC | Slip | **Pass.** 14 → 13 → 14. The same hidden capsule returned. | [PC](round-56/pc-r56-claw-verify-fix-1-slip-before.jpg) · [PC](round-56/pc-r56-claw-verify-fix-1-slip-lift.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-verify-fix-1-slip-player-lift.jpg) · [PC](round-56/pc-r56-claw-verify-fix-1-slip-settled.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-verify-fix-1-slip-result.jpg) · [PC](round-56/pc-r56-claw-verify-fix-1-slip-after-done.jpg) |
| 2026120642 | Sideways iPhone → PC | Win | **Pass.** 14 → 13 → 14. The lifted capsule left and a new one took its place. | [PC](round-56/pc-r56-claw-verify-fix-1-win-before.jpg) · [PC](round-56/pc-r56-claw-verify-fix-1-win-lift.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-verify-fix-1-win-player-lift.jpg) · [PC](round-56/pc-r56-claw-verify-fix-1-win-settled.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-verify-fix-1-win-result.jpg) · [PC](round-56/pc-r56-claw-verify-fix-1-win-after-done.jpg) |
| 2026120701 | Sideways iPhone → iPad | Slip | **Absent on live.** Player hit a capsule. The watcher’s tray stayed 14 → 14 → 14, with no held replica. | [iPad](round-56/ipad-r56-claw-verify-live-0-slip-before.jpg) · [iPad](round-56/ipad-r56-claw-verify-live-0-slip-lift.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-verify-live-0-slip-player-lift.jpg) · [iPad](round-56/ipad-r56-claw-verify-live-0-slip-settled.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-verify-live-0-slip-result.jpg) · [iPad](round-56/ipad-r56-claw-verify-live-0-slip-after-done.jpg) |
| 2026120701 | Sideways iPhone → iPad | Win | **Absent on live.** Player hit a capsule. The watcher’s tray stayed 14 → 14 → 14, with no held replica. | [iPad](round-56/ipad-r56-claw-verify-live-0-win-before.jpg) · [iPad](round-56/ipad-r56-claw-verify-live-0-win-lift.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-verify-live-0-win-player-lift.jpg) · [iPad](round-56/ipad-r56-claw-verify-live-0-win-settled.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-verify-live-0-win-result.jpg) · [iPad](round-56/ipad-r56-claw-verify-live-0-win-after-done.jpg) |

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 1 | Velvet Room darts room, local score board at (11.24, −6.75) | Finish a scored match and check Your best. Reload the same save and return to the board. The local best resets to zero. | [iPad](round-56/ipad-r56-darts-2-results.jpg) · [iPad](round-56/ipad-r56-darts-2-board-before.jpg) · [iPad](round-56/ipad-r56-darts-2-board-after-reload.jpg) · [Sideways iPhone](round-56/iphone-r56-darts-3-results.jpg) · [Sideways iPhone](round-56/iphone-r56-darts-3-board-before.jpg) · [Sideways iPhone](round-56/iphone-r56-darts-3-board-after-reload.jpg) |
| A01 | Lag | 1 | Clothes Shop, hat shelf and Cap detail near (−3.60, −2.15) | First opening the shared shop and visiting the Cap swatches left 293 temporary thumbnail geometries registered with the renderer on each profile. The thumbnails are reused as images. Their source meshes have already served their purpose. | [PC](round-56/pc-r56-clothes-0-hat-shelf.jpg) · [PC](round-56/pc-r56-clothes-0-cap-measured.jpg) · [PC](round-56/pc-r56-clothes-0-swatches.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-hat-shelf.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-cap-measured.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-swatches.jpg) |
| B01 | Scuff | 1 | Clothes Shop, Glasses tab and item cards at (−3.60, −2.15) | Glasses, Heart glasses, Sunglasses are clipped at a vertical edge of their 288 px thumbnails. Sunglasses lose the outer edge on both sides, so the frame shape is cut before the image reaches the store card. | [iPad](round-56/ipad-r56-clothes-0-glasses-natural.jpg) · [iPad](round-56/ipad-r56-clothes-0-glasses-wider-control.jpg) · [iPad](round-56/ipad-r56-clothes-0-sunglasses-natural.jpg) · [iPad](round-56/ipad-r56-clothes-0-sunglasses-wider-control.jpg) · [iPad](round-56/ipad-r56-clothes-0-hearts-natural.jpg) · [iPad](round-56/ipad-r56-clothes-0-hearts-wider-control.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-glasses-natural.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-glasses-wider-control.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-sunglasses-natural.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-sunglasses-wider-control.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-hearts-natural.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-hearts-wider-control.jpg) |

## Suggested fix order

1. **C01.** Persist the personal score through the normal save path. Update it when `dtThrow` settles the last round, then initialize the fallback in `dtTopDraw` in `js/09-mainloop.js`.
2. **A01.** In `js/04-panels.js` `shopModelThumb`, dispose the temporary group’s unique geometries after `offShot` finishes. Keep shared materials and the cached image. Open the shelf cold and compare the geometry count after selecting new swatches.
3. **B01.** In `js/04-panels.js` `shopModelThumb`, fit the visible projected bounds of glasses with a small margin. Keep the existing size of the shop buttons.

## Self-review

- **C01.** The same saves had nonzero pre-reload bests of iPad 93 and Sideways iPhone 92. Each reopened on zero. This confirms the local/offline board behavior. The shared leaderboard requires its live service.
- **A01.** In both fresh saves, 23 thumbnail renders registered 293 geometries with zero disposal events. Explicit test-page cleanup returned the counts to baseline while retaining the same thumbnails. PC 558 → 851 → 558 and Sideways iPhone 571 → 864 → 571. This is the new shared Clothes Shop thumbnail path. The earlier r6 A01 finding covered Home Shop furniture thumbnails.
- **B01.** The iPad and sideways iPhone generated the same clipped silhouettes. Opaque frame pixels reached the first or last image column. Rendering the same keyed models at a wider framing in each test page showed the complete ends.

**Earlier r12 B01 timing issue.** 2 replays found the new OPEN sign and Buy button still on at 23:00, with the wallet protected. A shop card opened after closing kept the CLOSED shutter on at 07:00 until reopened. [iPad](round-56/ipad-r56-clothes-replay-0-cap.jpg) · [iPad](round-56/ipad-r56-clothes-replay-0-closed-stale.jpg) · [iPad](round-56/ipad-r56-clothes-replay-0-closed-reopen.jpg) · [iPad](round-56/ipad-r56-clothes-replay-0-opening-stale.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-replay-1-cap.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-replay-1-closed-stale.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-replay-1-closed-reopen.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-replay-1-opening-stale.jpg)

**Earlier r3 B01 Dress up framing.** The pet’s head centre is again behind the Dress up card on PC, Sideways iPhone on the live build. [PC](round-56/pc-r56-dress-0-pet-hat.jpg) · [Sideways iPhone](round-56/iphone-r56-dress-1-pet-hat.jpg)

The photo review discarded staged cameras intersecting nearby characters and props. The new totals cover separately reproduced issues. Earlier train spacing and duck-feeding watcher findings are already tracked as r19 B01 and r22 B04.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Town won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Pip voted out (Mafia!) · 👻 Round 2, night: Paulie Pasta was caught · 🗳️ Round 2, vote: Fern voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-56/iphone-r56-mafia-1-Fern-result.jpg) · [iPad](round-56/ipad-r56-mafia-1-Pip-result.jpg) · [iPad](round-56/ipad-r56-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 3. 11/11 logged body taps selected their targets. 👻 Round 1, night: Mama Mozzare… was caught · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Pip voted out (not Mafia) · 👻 Round 3, night: Fern was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-56/iphone-r56-mafia-2-Fern-result.jpg) · [iPad](round-56/ipad-r56-mafia-2-Pip-result.jpg) · [iPad](round-56/ipad-r56-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Night | Doctor | No | 🩺 Doctor · ⚖️ The verdict |
| Night | Detective | No | 🔍 Detective · ⚖️ The verdict |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-56/ipad-r56-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-56/iphone-r56-mafia-2-Fern-eyes.jpg) · [iPad](round-56/ipad-r56-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-56/ipad-r56-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-56/ipad-r56-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-56/ipad-r56-mafia-1-Pip-night-body.jpg) · [iPad](round-56/ipad-r56-mafia-2-Ash-night-body.jpg) · [iPad](round-56/ipad-r56-mafia-2-Ash-vote-body.jpg) · [iPad](round-56/ipad-r56-mafia-2-Pip-night-body.jpg) · [iPad](round-56/ipad-r56-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-56/iphone-r56-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-56/iphone-r56-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-56/iphone-r56-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-56/iphone-r56-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

Across the two touch profiles, 16/16 attempted body taps resolved to the aimed character. The role deals were seeded for coverage. Phase deadlines and outcomes ran through the game.
The sideways iPhone night evidence also shows the earlier r50 B03 sleep instructions overlapping. The iPad ghost capture shows the Verdict stamp and the prior vote banner together during the transition. [Sideways iPhone](round-56/iphone-r56-mafia-2-Fern-eyes.jpg) · [iPad](round-56/ipad-r56-mafia-1-Ash-ghost-vote.jpg)

## Team A · player and watcher

Keyboard inputs covered town approaches where practicable. Staged viewpoints supplied matched day and winter-night captures. The player and watcher used independent saves with native Playwright touch, keyboard and mouse controls.

| Area or activity | Evidence |
| --- | --- |
| Duck Pond photographer job | [iPad](round-56/ipad-r56-pond-photo-watcher.jpg) · [PC](round-56/pc-r56-pond-photo-result.jpg) · [PC](round-56/pc-r56-pond-photo-viewfinder.jpg) |
| Duck Pond and Duck Dock · feeding, movement and watcher | [iPad](round-56/ipad-r56-pond-feed-watcher.jpg) · [iPad](round-56/ipad-r56-pond-feed.jpg) · [iPad](round-56/ipad-r56-pond-photo-watcher.jpg) · [Sideways iPhone](round-56/iphone-r56-pond-feed-watcher.jpg) · [PC](round-56/pc-r56-pond-feed.jpg) · [PC](round-56/pc-r56-pond-photo-result.jpg) · [PC](round-56/pc-r56-pond-photo-viewfinder.jpg) · [PC](round-56/pc-r56-walked-duck-pond-1.jpg) · [PC](round-56/pc-r56-walked-duck-pond-2.jpg) · [PC](round-56/pc-r56-walked-duck-pond-3.jpg) |
| Cozy Park · slide, swing and paths | [iPad](round-56/ipad-r56-park-slide-watcher.jpg) · [Sideways iPhone](round-56/iphone-r56-park-slide-rider.jpg) · [iPad](round-56/ipad-r56-club-park-swing-watcher.jpg) · [Sideways iPhone](round-56/iphone-r56-club-park-swing-local.jpg) · [PC](round-56/pc-r56-walked-cozy-park-1.jpg) · [PC](round-56/pc-r56-walked-cozy-park-2.jpg) · [PC](round-56/pc-r56-walked-cozy-park-3.jpg) |
| Clothes Shop · swatches, purchase, mirror and watcher | [iPad](round-56/ipad-r56-clothes-replay-0-owned-colour.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-replay-1-owned-colour.jpg) · [iPad](round-56/ipad-r56-clothes-replay-0-mirror.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-replay-0-mirror-watcher.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-replay-1-mirror.jpg) · [PC](round-56/pc-r56-clothes-replay-1-mirror-watcher.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-swatches.jpg) · [PC](round-56/pc-r56-clothes-0-swatches.jpg) · [iPad](round-56/ipad-r56-clothes-0-glasses-shelf.jpg) · [Sideways iPhone](round-56/iphone-r56-clothes-1-glasses-shelf.jpg) |
| Dress up · pet hat and outside view | [Sideways iPhone](round-56/iphone-perf-r56-dress-up-pet-hat.jpg) · [Sideways iPhone](round-56/iphone-r56-dress-1-pet-hat.jpg) · [PC](round-56/pc-r56-dress-0-pet-hat.jpg) |
| Toy Store · display train, castle, shopping and paid claw | [Sideways iPhone](round-56/iphone-r56-exhibit-castle-shop-front.jpg) · [Sideways iPhone](round-56/iphone-r56-exhibit-castle-shop-side.jpg) · [Sideways iPhone](round-56/iphone-r56-exhibit-train-curve-low.jpg) · [Sideways iPhone](round-56/iphone-r56-exhibit-train-end-on.jpg) · [Sideways iPhone](round-56/iphone-r56-toys-shop-display.jpg) · [iPad](round-56/ipad-r56-toys-castle-0-clear-front.jpg) · [iPad](round-56/ipad-r56-toys-castle-0-clear-side.jpg) · [iPad](round-56/ipad-r56-toys-castle-0-purchase.jpg) · [Sideways iPhone](round-56/iphone-r56-toys-castle-1-clear-front.jpg) · [Sideways iPhone](round-56/iphone-r56-toys-castle-1-clear-side.jpg) · [Sideways iPhone](round-56/iphone-r56-toys-castle-1-purchase.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-price.jpg) · [iPad](round-56/ipad-r56-claw-lift-watcher.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-lift.jpg) · [Sideways iPhone](round-56/iphone-r56-claw-result.jpg) |
| Velvet Room and Back Bar · arcade search, menu and darts | [Sideways iPhone](round-56/iphone-r56-club-floor-actions.jpg) · [iPad](round-56/ipad-r56-bar-serve-watcher47.jpg) · [Sideways iPhone](round-56/iphone-r56-bar-menu47.jpg) · [Sideways iPhone](round-56/iphone-r56-bar-order47.jpg) · [iPad](round-56/ipad-r56-darts-0-results.jpg) · [iPad](round-56/ipad-r56-darts-2-results.jpg) · [Sideways iPhone](round-56/iphone-r56-darts-3-results.jpg) · [iPad](round-56/ipad-r56-darts-3-watch-end.jpg) · [Sideways iPhone](round-56/iphone-r56-darts-0-watch-end.jpg) · [Sideways iPhone](round-56/iphone-r56-darts-2-watch-end.jpg) |
| Pets, phone and home dance-off | [Sideways iPhone](round-56/iphone-r56-pet-care-action.jpg) · [Sideways iPhone](round-56/iphone-r56-phone-cal.jpg) · [Sideways iPhone](round-56/iphone-r56-phone-job.jpg) · [Sideways iPhone](round-56/iphone-r56-phone-map.jpg) · [Sideways iPhone](round-56/iphone-r56-phone-msg.jpg) · [Sideways iPhone](round-56/iphone-r56-phone-pets.jpg) · [Sideways iPhone](round-56/iphone-r56-phone-quest.jpg) · [iPad](round-56/ipad-r56-dance-duet-active.jpg) · [iPad](round-56/ipad-r56-dance-duet-result.jpg) · [Sideways iPhone](round-56/iphone-r56-dance-duet-active.jpg) · [Sideways iPhone](round-56/iphone-r56-dance-duet-result.jpg) |

**Location checks.** The Velvet Room had the Mafia table, seating and the route into the Back Bar and darts room. The playable claw machine and model train and castle were in the Toy Store. The dance-off control was available on the home disco floor. The club itself offered no dance-off or arcade action in this build. [Sideways iPhone](round-56/iphone-r56-club-floor-actions.jpg) · [Sideways iPhone](round-56/iphone-r56-velvet-dance-availability.jpg)

**Side-on friend walk.** Over 18 watcher frames the player moved 26.81 m. Arms swung through 0.88 rad and legs 1.10 rad, with 3.3 cm of torso bob. Body yaw changed by up to 90° after the input turned. [Watcher clip](round-56/r56-side-player-iphone.webm)

**Dance.** The home duet reached the results after 85 s. [Sideways iPhone](round-56/iphone-r56-dance-duet-result.jpg) · [iPad](round-56/ipad-r56-dance-duet-result.jpg)

**Photographer.** The Duck Pond client shoot paid 120 coins. [PC](round-56/pc-r56-pond-photo-viewfinder.jpg) · [PC](round-56/pc-r56-pond-photo-result.jpg)

**Castle purchase on iPad.** The Toy Store charged 160 coins and the castle entered My stuff. [Receipt](round-56/ipad-r56-toys-castle-0-purchase.jpg)

**Castle purchase on Sideways iPhone.** The Toy Store charged 160 coins and the castle entered My stuff. [Receipt](round-56/iphone-r56-toys-castle-1-purchase.jpg)

**Darts.** The player finished three rounds totalling 93 points. The watcher’s scorecard showed the same result. [iPad](round-56/ipad-r56-darts-0-results.jpg) · [Sideways iPhone](round-56/iphone-r56-darts-0-watch-end.jpg)

**Walking routes.** Reached 6/6 keyboard waypoints. [PC](round-56/pc-r56-walked-cozy-park-1.jpg) · [PC](round-56/pc-r56-walked-cozy-park-2.jpg) · [PC](round-56/pc-r56-walked-cozy-park-3.jpg) · [PC](round-56/pc-r56-walked-duck-pond-1.jpg) · [PC](round-56/pc-r56-walked-duck-pond-2.jpg) · [PC](round-56/pc-r56-walked-duck-pond-3.jpg)

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. These emulated viewports shared a four-core software-rendering host with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Duck Pond South Path | PC | 0.28 | 7.20 | 2 | 411,901 | 181 | 42 | [View](round-56/pc-perf-r56-duck-pond-south-path-day.jpg) |
| Duck Pond Return View | PC | 0.19 | 15.82 | 3 | 897,580 | 645 | 70 | [View](round-56/pc-perf-r56-duck-pond-return-view-day.jpg) |
| Cozy Park Central Path | PC | 0.37 | 8.13 | 3 | 411,384 | 243 | 70 | [View](round-56/pc-perf-r56-cozy-park-central-path-day.jpg) |
| Cozy Park Fountain North | PC | 0.24 | 12.67 | 3 | 529,860 | 316 | 71 | [View](round-56/pc-perf-r56-cozy-park-fountain-north-day.jpg) |
| Clothes Counter | PC | 1.31 | 5.35 | 7 | 5,498 | 41 | 74 | [View](round-56/pc-perf-r56-clothes-counter-day.jpg) |
| Clothes Dressing Mirror | PC | 1.26 | 5.55 | 7 | 3,136 | 14 | 74 | [View](round-56/pc-perf-r56-clothes-dressing-mirror-day.jpg) |
| Train Window Side | PC | 1.37 | 5.10 | 7 | 16,812 | 23 | 75 | [View](round-56/pc-perf-r56-train-window-side-day.jpg) |
| Castle Shop Front | PC | 0.53 | 7.52 | 4 | 20,590 | 40 | 76 | [View](round-56/pc-perf-r56-castle-shop-front-day.jpg) |
| Toy Store Claw | PC | 0.81 | 6.20 | 5 | 23,782 | 59 | 79 | [View](round-56/pc-perf-r56-toys-claw-day.jpg) |
| Club Round Table | PC | 0.31 | 6.53 | 2 | 49,572 | 396 | 96 | [View](round-56/pc-perf-r56-club-round-table-day.jpg) |
| Club Back Bar | PC | 0.57 | 5.23 | 3 | 35,926 | 109 | 109 | [View](round-56/pc-perf-r56-club-back-bar-day.jpg) |
| Home Dance Floor | PC | 0.12 | 8.03 | 1 | 5,736 | 74 | 111 | [View](round-56/pc-perf-r56-home-dance-floor-day.jpg) |
| Duck Pond Bank East | iPad | 0.19 | 5.40 | 1 | 614,446 | 320 | 40 | [View](round-56/ipad-perf-r56-duck-pond-bank-east-night.jpg) |
| Duck Pond Dock | iPad | 0.31 | 9.75 | 3 | 200,297 | 44 | 40 | [View](round-56/ipad-perf-r56-duck-pond-dock-night.jpg) |
| Cozy Park Stage Sidelong | iPad | 0.23 | 8.62 | 2 | 498,976 | 261 | 58 | [View](round-56/ipad-perf-r56-cozy-park-stage-sidelong-night.jpg) |
| Cozy Park Slide Entry | iPad | 0.49 | 6.13 | 3 | 343,166 | 80 | 59 | [View](round-56/ipad-perf-r56-cozy-park-slide-entry-night.jpg) |
| Clothes From Mirror | iPad | 0.81 | 6.18 | 5 | 15,110 | 43 | 62 | [View](round-56/ipad-perf-r56-clothes-from-mirror-night.jpg) |
| Train Curve East | iPad | 0.98 | 5.12 | 5 | 24,598 | 58 | 66 | [View](round-56/ipad-perf-r56-train-curve-east-night.jpg) |
| Castle Shop Side | iPad | 0.85 | 5.87 | 5 | 25,252 | 70 | 67 | [View](round-56/ipad-perf-r56-castle-shop-side-night.jpg) |
| Toy Store Claw Side | iPad | 1.04 | 5.77 | 6 | 25,082 | 68 | 67 | [View](round-56/ipad-perf-r56-toys-claw-side-night.jpg) |
| Club Floor North | iPad | 0.34 | 5.93 | 2 | 44,931 | 205 | 80 | [View](round-56/ipad-perf-r56-club-floor-north-night.jpg) |
| Club Ceiling | iPad | 0.29 | 7.00 | 2 | 33,139 | 112 | 83 | [View](round-56/ipad-perf-r56-club-ceiling-night.jpg) |
| Club Darts Outward | iPad | 0.23 | 8.88 | 2 | 68,065 | 421 | 101 | [View](round-56/ipad-perf-r56-club-darts-outward-night.jpg) |
| Duck Pond Island Reeds | Sideways iPhone | 0.29 | 10.25 | 3 | 493,010 | 189 | 45 | [View](round-56/iphone-perf-r56-duck-pond-island-reeds-night.jpg) |
| Duck Pond Dock Tip | Sideways iPhone | 0.53 | 5.65 | 3 | 185,185 | 43 | 45 | [View](round-56/iphone-perf-r56-duck-pond-dock-tip-night.jpg) |
| Cozy Park Swing Front | Sideways iPhone | 0.37 | 8.12 | 3 | 345,976 | 88 | 45 | [View](round-56/iphone-perf-r56-cozy-park-swing-front-night.jpg) |
| Cozy Park Fountain West | Sideways iPhone | 0.22 | 13.73 | 3 | 585,011 | 287 | 57 | [View](round-56/iphone-perf-r56-cozy-park-fountain-west-night.jpg) |
| Clothes Dresses | Sideways iPhone | 2.19 | 5.02 | 11 | 12,856 | 27 | 59 | [View](round-56/iphone-perf-r56-clothes-dresses-night.jpg) |
| Clothes Folded South | Sideways iPhone | 2.87 | 5.23 | 15 | 12,936 | 27 | 59 | [View](round-56/iphone-perf-r56-clothes-folded-south-night.jpg) |
| Train Curve Low | Sideways iPhone | 3.64 | 5.22 | 19 | 17,040 | 29 | 60 | [View](round-56/iphone-perf-r56-train-curve-low-night.jpg) |
| Castle Shop Low | Sideways iPhone | 2.57 | 5.07 | 13 | 16,876 | 18 | 62 | [View](round-56/iphone-perf-r56-castle-shop-low-night.jpg) |
| Toys Entrance | Sideways iPhone | 2.51 | 5.18 | 13 | 24,872 | 70 | 64 | [View](round-56/iphone-perf-r56-toys-entrance-night.jpg) |
| Club Wall Disco Check | Sideways iPhone | 1.36 | 5.13 | 7 | 75,841 | 573 | 101 | [View](round-56/iphone-perf-r56-club-wall-disco-check-night.jpg) |
| Club Jukebox | Sideways iPhone | 1.99 | 5.02 | 10 | 30,793 | 100 | 101 | [View](round-56/iphone-perf-r56-club-jukebox-night.jpg) |
| Club Darts Lane | Sideways iPhone | 2.18 | 5.50 | 12 | 21,252 | 22 | 101 | [View](round-56/iphone-perf-r56-club-darts-lane-night.jpg) |
| Dress Up Pet Hat | Sideways iPhone | 2.48 | 5.23 | 13 | 4,922 | 62 | 34 | [View](round-56/iphone-perf-r56-dress-up-pet-hat.jpg) |
| Home Dance Active | Sideways iPhone | 0.96 | 5.18 | 5 | 8,670 | 97 | 106 | [View](round-56/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Duck Pond Return View** on PC, with **897,580 triangles and 645 draws**. [Heaviest view](round-56/pc-perf-r56-duck-pond-return-view-day.jpg)

The three slowest software-rendered samples were Home Dance Floor (PC, 0.12 FPS), Duck Pond Return View (PC, 0.19 FPS), Duck Pond Bank East (iPad, 0.19 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Largest camera · Duck Pond Return View.** Frustum attribution put the leading groups at city about 751,751, hills and far trees about 80,628, farm static about 29,066. The glow and transparent meshes accounted for an estimated 912 triangles. [Ranked camera](round-56/pc-perf-r56-duck-pond-return-view-day.jpg)

| Area | Heaviest ranked frame | Largest submitted mesh family | Lights and effects |
| --- | --- | --- | --- |
| Duck Pond and Dock | Duck Pond Return View · 897,580 triangles / 645 draws. [View](round-56/pc-perf-r56-duck-pond-return-view-day.jpg) | buildSky, distant hills and trees · baked mesh outline, 36,618 triangles | 2 lights, 390,253 estimated shadow-caster triangles and 912 transparent or glow triangles |
| Cozy Park and playground | Cozy Park Fountain West · 585,011 triangles / 287 draws. [View](round-56/iphone-perf-r56-cozy-park-fountain-west-night.jpg) | buildSky, distant hills and trees · baked mesh outline, 36,618 triangles | 2 lights, 244,445 estimated shadow-caster triangles and 962 transparent or glow triangles |
| Clothes Shop and Dress up | Clothes From Mirror · 15,110 triangles / 43 draws. [View](round-56/ipad-perf-r56-clothes-from-mirror-night.jpg) | buildClothes / buildActors scene group · baked mesh, 4,984 triangles | 3 lights, 1,944 estimated shadow-caster triangles and 0 transparent or glow triangles |
| Toy Store train, castle and claw | Castle Shop Side · 25,252 triangles / 70 draws. [View](round-56/ipad-perf-r56-castle-shop-side-night.jpg) | buildToyStore / buildFurn, batch 1 · baked mesh, 9,834 triangles | 3 lights, 11,362 estimated shadow-caster triangles and 0 transparent or glow triangles |
| Velvet Room | Club Wall Disco Check · 75,841 triangles / 573 draws. [View](round-56/iphone-perf-r56-club-wall-disco-check-night.jpg) | buildMafia / mfBuildRooms, batch 0 · baked mesh, 11,416 triangles | 7 lights, 21,440 estimated shadow-caster triangles and 105 transparent or glow triangles |
| Home dance floor | Home Dance Floor · 5,736 triangles / 74 draws. [View](round-56/pc-perf-r56-home-dance-floor-day.jpg) | buildHome / buildFurn, batch 2 · baked mesh, 1,806 triangles | 4 lights, 1,602 estimated shadow-caster triangles and 4 transparent or glow triangles |

### Geometry candidates

- **Duck Pond and Cozy Park.** Split long baked terrain and tree batches by side of the water and park gates so unseen stretches cull independently. Keep the visible rail silhouettes and shadows. Try lower segments on distant pond stones, berry clusters, post caps and foliage.
- **Clothes Shop and Dress up.** Trim concealed shelf joints and backs on wall-facing displays. Small hat buttons, folds and backing pieces can use fewer segments. Keep the player and pet costume outlines at mirror and dress-camera distance.
- **Toy Store train, castle and claw.** Test lower segment counts on distant props and small knobs or capsule detail. Keep capsule count, the train silhouette, and near-facing glass and castle edges. Bake static mating faces together after checking the low counter views.
- **Velvet Room and Back Bar.** Group opaque trim and small lamps by room for culling. Keep the point lights that change the near view, moving darts, readable controls and seated regulars.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Duck Pond South Path · PC · 411,901 triangles</summary>

View `city` (33.90, -38.30) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 153,425 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/pc-perf-r56-duck-pond-south-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Pond Return View · PC · 897,580 triangles</summary>

View `city` (68.10, 68.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 390,253 shadow-caster triangles. 22 transparent or glow meshes with 912 triangles. [Screenshot](round-56/pc-perf-r56-duck-pond-return-view-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Cozy Park Central Path · PC · 411,384 triangles</summary>

View `city` (-21.70, 10.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 148,977 shadow-caster triangles. 19 transparent or glow meshes with 776 triangles. [Screenshot](round-56/pc-perf-r56-cozy-park-central-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Fountain North · PC · 529,860 triangles</summary>

View `city` (-21.00, 16.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 229,368 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/pc-perf-r56-cozy-park-fountain-north-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Clothes Counter · PC · 5,498 triangles</summary>

View `clothes` (1.06, 2.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,788 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/pc-perf-r56-clothes-counter-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothes / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothes / buildActors, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothes / buildActors, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothes / buildActors, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothes / buildActors scene group · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothes / buildActors scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothes / buildActors scene group · baked mesh | 0.60 × 0.51 × 0.54 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothes / buildActors scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Dressing Mirror · PC · 3,136 triangles</summary>

View `clothes` (4.85, 1.20) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 528 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/pc-perf-r56-clothes-dressing-mirror-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothes / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothes / buildActors, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothes / buildActors, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothes / buildActors, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Train Window Side · PC · 16,812 triangles</summary>

View `toys` (1.80, 3.55) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,034 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/pc-perf-r56-train-window-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Shop Front · PC · 20,590 triangles</summary>

View `toys` (1.30, -0.17) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,162 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/pc-perf-r56-castle-shop-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildFurn scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildFurn scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildFurn scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildFurn scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore / buildFurn, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Store Claw · PC · 23,782 triangles</summary>

View `toys` (-3.63, -1.69) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,418 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/pc-perf-r56-toys-claw-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Round Table · PC · 49,572 triangles</summary>

View `mafia` (0.01, 2.27) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,908 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-56/pc-perf-r56-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Back Bar · PC · 35,926 triangles</summary>

View `mafia` (8.55, 0.80) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,528 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-56/pc-perf-r56-club-back-bar-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Home Dance Floor · PC · 5,736 triangles</summary>

View `home` (0.00, 2.00) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,602 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-56/pc-perf-r56-home-dance-floor-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Duck Pond Bank East · iPad · 614,446 triangles</summary>

View `city` (38.90, -35.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 256,571 shadow-caster triangles. 5 transparent or glow meshes with 862 triangles. [Screenshot](round-56/ipad-perf-r56-duck-pond-bank-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Pond Dock · iPad · 200,297 triangles</summary>

View `city` (63.90, 63.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,716 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-56/ipad-perf-r56-duck-pond-dock-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Stage Sidelong · iPad · 498,976 triangles</summary>

View `city` (-38.00, 20.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 198,846 shadow-caster triangles. 23 transparent or glow meshes with 1,732 triangles. [Screenshot](round-56/ipad-perf-r56-cozy-park-stage-sidelong-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Slide Entry · iPad · 343,166 triangles</summary>

View `city` (-39.00, 29.30) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 120,503 shadow-caster triangles. 9 transparent or glow meshes with 838 triangles. [Screenshot](round-56/ipad-perf-r56-cozy-park-slide-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Clothes From Mirror · iPad · 15,110 triangles</summary>

View `clothes` (4.24, 0.72) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,944 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/ipad-perf-r56-clothes-from-mirror-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothes / buildActors scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothes / buildActors scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothes / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothes / buildActors, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothes / buildActors, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothes / buildActors, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothes / buildActors scene group · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothes / buildActors scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Train Curve East · iPad · 24,598 triangles</summary>

View `toys` (4.55, 3.33) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,038 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/ipad-perf-r56-train-curve-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Castle Shop Side · iPad · 25,252 triangles</summary>

View `toys` (2.45, -1.15) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,362 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/ipad-perf-r56-castle-shop-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Toy Store Claw Side · iPad · 25,082 triangles</summary>

View `toys` (-3.22, 0.13) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/ipad-perf-r56-toys-claw-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Floor North · iPad · 44,931 triangles</summary>

View `mafia` (-2.42, -0.75) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 19,012 shadow-caster triangles. 6 transparent or glow meshes with 83 triangles. [Screenshot](round-56/ipad-perf-r56-club-floor-north-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Ceiling · iPad · 33,139 triangles</summary>

View `mafia` (1.54, 1.55) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,380 shadow-caster triangles. 5 transparent or glow meshes with 56 triangles. [Screenshot](round-56/ipad-perf-r56-club-ceiling-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts Outward · iPad · 68,065 triangles</summary>

View `mafia` (8.40, -8.70) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 21,208 shadow-caster triangles. 13 transparent or glow meshes with 97 triangles. [Screenshot](round-56/ipad-perf-r56-club-darts-outward-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Duck Pond Island Reeds · Sideways iPhone · 493,010 triangles</summary>

View `city` (36.20, -37.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 191,494 shadow-caster triangles. 11 transparent or glow meshes with 862 triangles. [Screenshot](round-56/iphone-perf-r56-duck-pond-island-reeds-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Pond Dock Tip · Sideways iPhone · 185,185 triangles</summary>

View `city` (67.20, 67.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,280 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-56/iphone-perf-r56-duck-pond-dock-tip-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,690 | 1 | 5,690 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 5,402 | 1 | 5,402 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Swing Front · Sideways iPhone · 345,976 triangles</summary>

View `city` (-29.10, 33.85) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 109,905 shadow-caster triangles. 9 transparent or glow meshes with 838 triangles. [Screenshot](round-56/iphone-perf-r56-cozy-park-swing-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Fountain West · Sideways iPhone · 585,011 triangles</summary>

View `city` (-24.65, 14.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 244,445 shadow-caster triangles. 6 transparent or glow meshes with 962 triangles. [Screenshot](round-56/iphone-perf-r56-cozy-park-fountain-west-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Clothes Dresses · Sideways iPhone · 12,856 triangles</summary>

View `clothes` (-2.95, 1.49) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 840 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/iphone-perf-r56-clothes-dresses-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothes / buildActors scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothes / buildActors scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothes / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothes / buildActors, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothes / buildActors, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothes / buildActors, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothes / buildActors scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothes / buildActors scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothes / buildActors scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothes / buildActors scene group · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Folded South · Sideways iPhone · 12,936 triangles</summary>

View `clothes` (-3.68, -1.14) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 944 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/iphone-perf-r56-clothes-folded-south-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothes / buildActors scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothes / buildActors scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothes / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothes / buildActors, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothes / buildActors, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothes / buildActors, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothes / buildActors scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothes / buildActors scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Train Curve Low · Sideways iPhone · 17,040 triangles</summary>

View `toys` (2.30, 2.10) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,238 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/iphone-perf-r56-train-curve-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Shop Low · Sideways iPhone · 16,876 triangles</summary>

View `toys` (1.40, -0.17) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,214 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/iphone-perf-r56-castle-shop-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Toys Entrance · Sideways iPhone · 24,872 triangles</summary>

View `toys` (0.12, 3.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/iphone-perf-r56-toys-entrance-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Wall Disco Check · Sideways iPhone · 75,841 triangles</summary>

View `mafia` (-2.95, 2.11) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 21,440 shadow-caster triangles. 17 transparent or glow meshes with 105 triangles. [Screenshot](round-56/iphone-perf-r56-club-wall-disco-check-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Jukebox · Sideways iPhone · 30,793 triangles</summary>

View `mafia` (6.30, 2.00) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,740 shadow-caster triangles. 2 transparent or glow meshes with 29 triangles. [Screenshot](round-56/iphone-perf-r56-club-jukebox-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 480 | 1 | 480 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 21,252 triangles</summary>

View `mafia` (8.80, -7.02) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-56/iphone-perf-r56-club-darts-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Dress Up Pet Hat · Sideways iPhone · 4,922 triangles</summary>

View `home` (1.41, 1.76) at 12:17. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,080 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-56/iphone-perf-r56-dress-up-pet-hat.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | makePet / addOutfit, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 1,194 | 1 | 1,194 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | makePet / addOutfit, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Waffles / makePet(dog) · baked mesh | 0.18 × 0.28 × 0.18 | 652 | 1 | 652 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Waffles / makePet(dog) · baked mesh outline | 0.21 × 0.31 × 0.22 | 182 | 1 | 182 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Sphere outline | 0.34 × 0.34 × 0.34 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Sphere outline | 0.34 × 0.34 × 0.34 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Sphere | 0.28 × 0.28 × 0.28 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Sphere | 0.28 × 0.28 × 0.28 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | rug / buildFurn · Cylinder outline | 2.24 × 0.06 × 2.24 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,670 triangles</summary>

View `home` (0.00, 1.48) at 23:32. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-56/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildHome / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

47 day views and 48 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Castle Shop Low | [Day](round-56/pc-r56-walk-castle-shop-low-day.jpg) | [Night](round-56/pc-r56-walk-castle-shop-low-night.jpg) |
| Castle Shop Side | [Day](round-56/pc-r56-walk-castle-shop-side-day.jpg) | [Night](round-56/pc-r56-walk-castle-shop-side-night.jpg) |
| Clothes Ceiling | [Day](round-56/pc-r56-walk-clothes-ceiling-day.jpg) | [Night](round-56/pc-r56-walk-clothes-ceiling-night.jpg) |
| Clothes Counter | [Day](round-56/pc-r56-walk-clothes-counter-day.jpg) | [Night](round-56/pc-r56-walk-clothes-counter-night.jpg) |
| Clothes Dresses | [Day](round-56/pc-r56-walk-clothes-dresses-day.jpg) | [Night](round-56/pc-r56-walk-clothes-dresses-night.jpg) |
| Clothes Dressing Mirror | [Day](round-56/pc-r56-walk-clothes-dressing-mirror-day.jpg) | [Night](round-56/pc-r56-walk-clothes-dressing-mirror-night.jpg) |
| Clothes Folded South | [Day](round-56/pc-r56-walk-clothes-folded-south-day.jpg) | [Night](round-56/pc-r56-walk-clothes-folded-south-night.jpg) |
| Clothes From Mirror | [Day](round-56/pc-r56-walk-clothes-from-mirror-day.jpg) | [Night](round-56/pc-r56-walk-clothes-from-mirror-night.jpg) |
| Clothes Mannequin East | [Day](round-56/pc-r56-walk-clothes-mannequin-east-day.jpg) | [Night](round-56/pc-r56-walk-clothes-mannequin-east-night.jpg) |
| Club Back Bar | [Day](round-56/pc-r56-walk-club-back-bar-day.jpg) | [Night](round-56/pc-r56-walk-club-back-bar-night.jpg) |
| Club Bar Stool Low | [Day](round-56/pc-r56-walk-club-bar-stool-low-day.jpg) | [Night](round-56/pc-r56-walk-club-bar-stool-low-night.jpg) |
| Club Bar Stools | [Day](round-56/pc-r56-walk-club-bar-stools-day.jpg) | [Night](round-56/pc-r56-walk-club-bar-stools-night.jpg) |
| Club Ceiling | [Day](round-56/pc-r56-walk-club-ceiling-day.jpg) | [Night](round-56/pc-r56-walk-club-ceiling-night.jpg) |
| Club Darts Lane | [Day](round-56/pc-r56-walk-club-darts-lane-day.jpg) | [Night](round-56/pc-r56-walk-club-darts-lane-night.jpg) |
| Club Darts Outward | [Day](round-56/pc-r56-walk-club-darts-outward-day.jpg) | [Night](round-56/pc-r56-walk-club-darts-outward-night.jpg) |
| Club Entry | [Day](round-56/pc-r56-walk-club-entry-day.jpg) | [Night](round-56/pc-r56-walk-club-entry-night.jpg) |
| Club Floor North | [Day](round-56/pc-r56-walk-club-floor-north-day.jpg) | [Night](round-56/pc-r56-walk-club-floor-north-night.jpg) |
| Club Floor South | [Day](round-56/pc-r56-walk-club-floor-south-day.jpg) | [Night](round-56/pc-r56-walk-club-floor-south-night.jpg) |
| Club Jukebox | [Day](round-56/pc-r56-walk-club-jukebox-day.jpg) | [Night](round-56/pc-r56-walk-club-jukebox-night.jpg) |
| Club Round Table | [Day](round-56/pc-r56-walk-club-round-table-day.jpg) | [Night](round-56/pc-r56-walk-club-round-table-night.jpg) |
| Club Wall Disco Check | [Day](round-56/pc-r56-walk-club-wall-disco-check-day.jpg) | [Night](round-56/pc-r56-walk-club-wall-disco-check-night.jpg) |
| Cozy Park Central Path | [Day](round-56/pc-r56-walk-cozy-park-central-path-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-central-path-night.jpg) |
| Cozy Park Entry | [Day](round-56/pc-r56-walk-cozy-park-entry-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-entry-night.jpg) |
| Cozy Park Fountain North | [Day](round-56/pc-r56-walk-cozy-park-fountain-north-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-fountain-north-night.jpg) |
| Cozy Park Fountain West | [Day](round-56/pc-r56-walk-cozy-park-fountain-west-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-fountain-west-night.jpg) |
| Cozy Park Path West | [Day](round-56/pc-r56-walk-cozy-park-path-west-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-path-west-night.jpg) |
| Cozy Park Slide Entry | [Day](round-56/pc-r56-walk-cozy-park-slide-entry-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-slide-entry-night.jpg) |
| Cozy Park Slide Foot | [Day](round-56/pc-r56-walk-cozy-park-slide-foot-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-slide-foot-night.jpg) |
| Cozy Park Stage Sidelong | — | [Night](round-56/pc-r56-walk-cozy-park-stage-sidelong-night.jpg) |
| Cozy Park Swing Front | [Day](round-56/pc-r56-walk-cozy-park-swing-front-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-swing-front-night.jpg) |
| Cozy Park Swing Side | [Day](round-56/pc-r56-walk-cozy-park-swing-side-day.jpg) | [Night](round-56/pc-r56-walk-cozy-park-swing-side-night.jpg) |
| Duck Pond Bank East | [Day](round-56/pc-r56-walk-duck-pond-bank-east-day.jpg) | [Night](round-56/pc-r56-walk-duck-pond-bank-east-night.jpg) |
| Duck Pond Bench Front | [Day](round-56/pc-r56-walk-duck-pond-bench-front-day.jpg) | [Night](round-56/pc-r56-walk-duck-pond-bench-front-night.jpg) |
| Duck Pond Deck Under | [Day](round-56/pc-r56-walk-duck-pond-deck-under-day.jpg) | [Night](round-56/pc-r56-walk-duck-pond-deck-under-night.jpg) |
| Duck Pond Dock | [Day](round-56/pc-r56-walk-duck-pond-dock-day.jpg) | [Night](round-56/pc-r56-walk-duck-pond-dock-night.jpg) |
| Duck Pond Dock Tip | [Day](round-56/pc-r56-walk-duck-pond-dock-tip-day.jpg) | [Night](round-56/pc-r56-walk-duck-pond-dock-tip-night.jpg) |
| Duck Pond Island Reeds | [Day](round-56/pc-r56-walk-duck-pond-island-reeds-day.jpg) | [Night](round-56/pc-r56-walk-duck-pond-island-reeds-night.jpg) |
| Duck Pond Return View | [Day](round-56/pc-r56-walk-duck-pond-return-view-day.jpg) | [Night](round-56/pc-r56-walk-duck-pond-return-view-night.jpg) |
| Duck Pond South Path | [Day](round-56/pc-r56-walk-duck-pond-south-path-day.jpg) | [Night](round-56/pc-r56-walk-duck-pond-south-path-night.jpg) |
| Home Dance Floor | [Day](round-56/pc-r56-walk-home-dance-floor-day.jpg) | [Night](round-56/pc-r56-walk-home-dance-floor-night.jpg) |
| Toy Store Claw | [Day](round-56/pc-r56-walk-toys-claw-day.jpg) | [Night](round-56/pc-r56-walk-toys-claw-night.jpg) |
| Toy Store Claw Side | [Day](round-56/pc-r56-walk-toys-claw-side-day.jpg) | [Night](round-56/pc-r56-walk-toys-claw-side-night.jpg) |
| Toys Entrance | [Day](round-56/pc-r56-walk-toys-entrance-day.jpg) | [Night](round-56/pc-r56-walk-toys-entrance-night.jpg) |
| Toys Street | [Day](round-56/pc-r56-walk-toys-street-day.jpg) | [Night](round-56/pc-r56-walk-toys-street-night.jpg) |
| Train Curve East | [Day](round-56/pc-r56-walk-train-curve-east-day.jpg) | [Night](round-56/pc-r56-walk-train-curve-east-night.jpg) |
| Train Curve Low | [Day](round-56/pc-r56-walk-train-curve-low-day.jpg) | [Night](round-56/pc-r56-walk-train-curve-low-night.jpg) |
| Train End On | [Day](round-56/pc-r56-walk-train-end-on-day.jpg) | [Night](round-56/pc-r56-walk-train-end-on-night.jpg) |
| Train Window Side | [Day](round-56/pc-r56-walk-train-window-side-day.jpg) | [Night](round-56/pc-r56-walk-train-window-side-night.jpg) |
