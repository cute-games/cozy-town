# Cozy Town Bug Hunt · Round 77

Tested **2026120807**, `claude/hunt-fixes` at `39ce261b5f60b50e8b37963999653861aca0376f`. The second fetch ran immediately before the Playwright launch. Main was `f2fb157f` at build `2026120714`.

PC used 1366 × 768 with keyboard and mouse, iPad 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light, dark, daylight and winter night. Six separate player saves shared a local presence relay. Calendar dates, eligible bookings, role deals and repeatable camera poses were staged for coverage.

**New findings** · 1 lag · 1 scuff · 0 not working.

## VERIFY

| Prior finding | Status | What happened | Evidence |
| --- | --- | --- | --- |
| r75 C01 · Escape from solo and pet practice | Fixed | 2/2 Escape replays on 2026120807 opened Practice done with the wallet unchanged. The runs used Just me and practice with Pebble. | [PC](round-77/pc-r77-verify-practice-solo-before-escape.jpg) · [PC](round-77/pc-r77-verify-practice-solo-after-escape.jpg) · [PC](round-77/pc-r77-verify-practice-pet-before-escape.jpg) · [PC](round-77/pc-r77-verify-practice-pet-after-escape.jpg) |
| r75 C02 · Arrow keys while the Map is open in practice | Fixed | 2/2 replays on 2026120807 panned in all four directions while practice remained active. Each key moved the centre 10.38 m at the tested zoom. | [PC](round-77/pc-r77-verify-practice-open-map-light.jpg) · [PC](round-77/pc-r77-verify-practice-map-arrowright-light.jpg) · [PC](round-77/pc-r77-verify-practice-map-arrowdown-light.jpg) · [PC](round-77/pc-r77-verify-practice-open-map-dark.jpg) · [PC](round-77/pc-r77-verify-practice-map-arrowright-dark.jpg) · [PC](round-77/pc-r77-verify-practice-map-arrowdown-dark.jpg) |
| r76 C01 · Flower Shop card across opening and closing | Fixed | 3/3 replays on 2026120808 refreshed the card at closing and opening. Checked a card carried through both transitions and a card opened while already closed. A native purchase after opening deducted 30 coins. | [PC](round-77/pc-r77-verify-flowers-at-2255-light.jpg) · [PC](round-77/pc-r77-verify-flowers-at-2303-light.jpg) · [PC](round-77/pc-r77-verify-flowers-same-card-at-0703-light.jpg) · [PC](round-77/pc-r77-verify-flowers-opened-while-closed-light.jpg) · [PC](round-77/pc-r77-verify-flowers-closed-card-at-opening-light.jpg) · [PC](round-77/pc-r77-verify-flowers-after-buy-light.jpg) · [iPad](round-77/ipad-r77-verify-flowers-at-2255-dark.jpg) · [iPad](round-77/ipad-r77-verify-flowers-at-2303-dark.jpg) · [iPad](round-77/ipad-r77-verify-flowers-same-card-at-0703-dark.jpg) · [iPad](round-77/ipad-r77-verify-flowers-opened-while-closed-dark.jpg) · [iPad](round-77/ipad-r77-verify-flowers-closed-card-at-opening-dark.jpg) · [iPad](round-77/ipad-r77-verify-flowers-after-buy-dark.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-flowers-at-2255-dark.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-flowers-at-2303-dark.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-flowers-same-card-at-0703-dark.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-flowers-opened-while-closed-dark.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-flowers-closed-card-at-opening-dark.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-flowers-after-buy-dark.jpg) |
| r76 B01 · Salon visitor crossing the styling view | Fixed | 2/2 active styling views on 2026120808 kept the customer clear when the friend crossed the aisle. The watcher’s camera and the view after closing the card were checked separately. | [PC](round-77/pc-r77-verify-salon-clear-light.jpg) · [PC](round-77/pc-r77-verify-salon-visitor-crosses-aisle-light.jpg) · [iPad](round-77/ipad-r77-verify-salon-watcher-sees-stylist-pc-dark.jpg) · [PC](round-77/pc-r77-verify-salon-visitor-after-card-closes-light.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-salon-clear-dark.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-salon-visitor-crosses-aisle-dark.jpg) · [iPad](round-77/ipad-r77-verify-salon-watcher-sees-stylist-iphone-light.jpg) · [Sideways iPhone](round-77/iphone-r77-verify-salon-visitor-after-card-closes-dark.jpg) |

End-of-run game ref for Flower Shop and Salon · `claude/hunt-fixes` `c165514c4a9486599262c8b1f2cf52306b532871` · build `2026120808`.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash entered through door 31 of the Apartments by the park and played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 8/8 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 👻 Round 2, night: Nonna Rosa was caught · 🗳️ Round 2, vote: Lucky Lucia voted out (not Mafia). The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-77/iphone-r77-mafia-1-Fern-result.jpg) · [iPad](round-77/ipad-r77-mafia-1-Pip-result.jpg) · [iPad](round-77/ipad-r77-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 3. 8/8 logged body taps selected their targets. 👻 Round 1, night: Vinny Cannoli was caught · 👻 Round 2, night: Pip was caught · 👻 Round 3, night: Ash was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-77/iphone-r77-mafia-2-Fern-result.jpg) · [iPad](round-77/ipad-r77-mafia-2-Pip-result.jpg) · [iPad](round-77/ipad-r77-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Night | Detective | No | 🔍 Detective · ✅ Done |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-77/ipad-r77-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-77/iphone-r77-mafia-2-Fern-eyes.jpg) · [iPad](round-77/ipad-r77-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-77/ipad-r77-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-77/ipad-r77-mafia-1-Pip-night-body.jpg) · [iPad](round-77/ipad-r77-mafia-1-Pip-vote-body.jpg) · [iPad](round-77/ipad-r77-mafia-2-Ash-night-body.jpg) · [iPad](round-77/ipad-r77-mafia-2-Ash-vote-body.jpg) · [iPad](round-77/ipad-r77-mafia-2-Pip-night-body.jpg) · [Sideways iPhone](round-77/iphone-r77-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-77/iphone-r77-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-77/iphone-r77-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-77/iphone-r77-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Vet clinic | Took the stairs and completed a walk-in examination with a sick dog. A second page watched the dog and its owner during the visit. The follow-up looked at the lobby reception and stairs. | [Sideways iPhone](round-77/iphone-r77-vet-stairs-arrival.jpg) · [Sideways iPhone](round-77/iphone-r77-vet-stairs-prompt.jpg) · [iPad](round-77/ipad-r77-vet-nurse-reception.jpg) · [PC](round-77/pc-r77-vet-nurse-reception.jpg) · [Sideways iPhone](round-77/iphone-r77-vet-walkin-exam.jpg) · [iPad](round-77/ipad-r77-vet-walkin-watcher.jpg) · [Sideways iPhone](round-77/iphone-r77-vet-walkin-complete.jpg) · [PC](round-77/pc-r77-walked-vet-lobby-1.jpg) · [PC](round-77/pc-r77-walked-vet-lobby-2.jpg) · [PC](round-77/pc-r77-walk-vet-exterior-door-from-west-day.jpg) · [PC](round-77/pc-r77-walk-vet-exterior-door-from-west-night.jpg) |
| Pet yard | Visited the yard with another player and used training gear. Compared the owner and watcher views and checked whether the reward and practice credit arrived. | [Sideways iPhone](round-77/iphone-r77-yard-door-owner.jpg) · [Sideways iPhone](round-77/iphone-r77-yard-splash-live.jpg) · [PC](round-77/pc-r77-yard-dog-local-0.jpg) · [iPad](round-77/ipad-r77-yard-dog-watcher-0.jpg) · [iPad](round-77/ipad-r77-yard-duck-local-0.jpg) · [iPad](round-77/ipad-r77-yard-duck-local-1.jpg) · [Sideways iPhone](round-77/iphone-r77-yard-duck-watcher-0.jpg) · [Sideways iPhone](round-77/iphone-r77-yard-duck-watcher-1.jpg) |
| School and homework | Taught English, intervened in 11 pupil distractions, graded the six papers and reached the paid result. The watcher checked the classroom handoff. The patrol also includes the hall, lockers and Math room. | [iPad](round-77/ipad-r77-school-english-outside-0.jpg) · [Sideways iPhone](round-77/iphone-r77-school-english-graded-0.jpg) · [Sideways iPhone](round-77/iphone-r77-school-english-paid.jpg) · [PC](round-77/pc-r77-walked-school-hall-1.jpg) · [PC](round-77/pc-r77-walked-school-hall-2.jpg) |
| Library | Used the reading action, checked Bookworm progress and sat in the library. Walked the west aisle and looked at the reading tables from both ends. | [iPad](round-77/ipad-perf-r77-library-reading-desk-facing-entry-night.jpg) · [iPad](round-77/ipad-r77-library-friend-seat.jpg) · [Sideways iPhone](round-77/iphone-perf-r77-library-low-book-spines-west-night.jpg) · [Sideways iPhone](round-77/iphone-r77-library-book-0.jpg) · [Sideways iPhone](round-77/iphone-r77-library-book-1.jpg) · [Sideways iPhone](round-77/iphone-r77-library-book-2.jpg) · [Sideways iPhone](round-77/iphone-r77-library-book-3.jpg) · [Sideways iPhone](round-77/iphone-r77-library-bookworm-ready.jpg) · [Sideways iPhone](round-77/iphone-r77-library-bookworm-reward.jpg) · [Sideways iPhone](round-77/iphone-r77-library-night-closed.jpg) · [PC](round-77/pc-perf-r77-library-back-wall-window-day.jpg) · [PC](round-77/pc-perf-r77-library-beanbag-by-window-day.jpg) · [PC](round-77/pc-r77-walked-library-aisle-1.jpg) · [PC](round-77/pc-r77-walked-library-aisle-2.jpg) |
| Pet Shop | Bought food and a ball, adopted a kitten and visited the upper exhibits. The watcher checked the pet and the player’s avatar near the upper rail. | [Sideways iPhone](round-77/iphone-r77-pet-shop-paid.jpg) · [Sideways iPhone](round-77/iphone-r77-pet-shop-adopt-paid.jpg) · [iPad](round-77/ipad-r77-pet-shop-adopt-watch.jpg) · [iPad](round-77/ipad-r77-pet-shop-friend-upstairs.jpg) · [Sideways iPhone](round-77/iphone-r77-pet-shop-bear-license.jpg) |
| Cozy Park Pet Show | Two contestants joined the same Saturday countdown and played the trick timing prompts. Across the two pages, 6 taps reached the live NOW button. Both reached a paid result. | [iPad](round-77/ipad-r77-shared-pet-show-aim.jpg) · [iPad](round-77/ipad-r77-shared-pet-show-countdown.jpg) · [iPad](round-77/ipad-r77-shared-pet-show-finished.jpg) · [Sideways iPhone](round-77/iphone-r77-shared-pet-show-aim.jpg) · [Sideways iPhone](round-77/iphone-r77-shared-pet-show-countdown.jpg) · [Sideways iPhone](round-77/iphone-r77-shared-pet-show-finished.jpg) · [PC](round-77/pc-r77-walked-pet-show-path-1.jpg) · [PC](round-77/pc-r77-walked-pet-show-path-2.jpg) |
| Tree Park zip-lines | Used the Easy, Medium and Hard zip-lines and took a second Hard ride. Watched the grip and checked the landing from both pages. | [iPad](round-77/ipad-r77-zip-replay-easy-1-watcher.jpg) · [Sideways iPhone](round-77/iphone-r77-zip-replay-easy-1-landed.jpg) · [iPad](round-77/ipad-r77-zip-replay-medium-2-watcher.jpg) · [Sideways iPhone](round-77/iphone-r77-zip-replay-medium-2-landed.jpg) · [iPad](round-77/ipad-r77-zip-replay-hard-0-watcher.jpg) · [Sideways iPhone](round-77/iphone-r77-zip-replay-hard-0-landed.jpg) |
| Stables and riding trail | Rode through Stan’s lesson and the practice jumps. A fresh player–watcher pair covered the paddock mount, five marked trail legs and the dismount. | [iPad](round-77/ipad-r77-lesson-watcher-end.jpg) · [iPad](round-77/ipad-r77-actual-trail-observer-1.jpg) · [iPad](round-77/ipad-r77-actual-trail-observer-3.jpg) · [iPad](round-77/ipad-r77-actual-trail-observer-5.jpg) · [PC](round-77/pc-r77-actual-trail-dismount.jpg) · [PC](round-77/pc-r77-r77-farm-mounted.jpg) · [Sideways iPhone](round-77/iphone-r77-lesson-finish.jpg) |
| The Velvet Room | Ordered at the Back Bar and played the three-round darts match. The watcher looked on during the order and throws. | [Sideways iPhone](round-77/iphone-r77-bar-menu47.jpg) · [iPad](round-77/ipad-r77-bar-serve-watcher47.jpg) · [Sideways iPhone](round-77/iphone-r77-darts-coolmath-finish.jpg) · [iPad](round-77/ipad-r77-darts-watch-0.jpg) |
| Pets, phone and dance-off | Used pet care and opened phone apps. The watcher checked the held-phone pose. Both pages reached the end of the home duet. | [Sideways iPhone](round-77/iphone-r77-pet-care-action.jpg) · [iPad](round-77/ipad-r77-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-77/iphone-r77-phone-map-iphone.jpg) · [iPad](round-77/ipad-r77-dance-duet-active.jpg) · [iPad](round-77/ipad-r77-dance-duet-result.jpg) · [Sideways iPhone](round-77/iphone-r77-dance-duet-active.jpg) · [Sideways iPhone](round-77/iphone-r77-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 27.9 m and turned about 90°. The watcher saw alternating arm and leg swing with peaks of 0.44 and 0.55 radians, and 3.4 cm of body bob. [View](round-77/r77-side-player-iphone.webm) · [iPad](round-77/ipad-r77-r38-side-player-iphone-00.jpg) · [iPad](round-77/ipad-r77-r38-side-player-iphone-04.jpg) · [iPad](round-77/ipad-r77-r38-side-player-iphone-08.jpg) · [iPad](round-77/ipad-r77-r38-side-player-iphone-12.jpg) · [iPad](round-77/ipad-r77-r38-side-player-iphone-16.jpg)

## Stair approaches

| Flight | Profile | Last steps, top, turn and arrival |
| --- | --- | --- |
| Pet Shop → floor 2 | iPad | [Last steps](round-77/ipad-r77-stairs-pet-shop-2-last-steps.jpg) · [Facing up the flight](round-77/ipad-r77-stairs-pet-shop-2-top.jpg) · [Arrival](round-77/ipad-r77-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop → floor 2 | PC | [Last steps](round-77/pc-r77-stairs-pet-shop-2-last-steps.jpg) · [Facing up the flight](round-77/pc-r77-stairs-pet-shop-2-top.jpg) · [Arrival](round-77/pc-r77-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop → floor 3 | iPad | [Last steps](round-77/ipad-r77-stairs-pet-shop-3-last-steps.jpg) · [Facing up the flight](round-77/ipad-r77-stairs-pet-shop-3-top.jpg) · [Arrival](round-77/ipad-r77-stairs-pet-shop-3-arrival.jpg) |
| Pet Shop → floor 3 | PC | [Last steps](round-77/pc-r77-stairs-pet-shop-3-last-steps.jpg) · [Facing up the flight](round-77/pc-r77-stairs-pet-shop-3-top.jpg) · [Arrival](round-77/pc-r77-stairs-pet-shop-3-arrival.jpg) |
| Vet clinic → floor 2 | iPad | [Last steps](round-77/ipad-r77-stairs-vet-2-last-steps.jpg) · [Facing up the flight](round-77/ipad-r77-stairs-vet-2-top.jpg) · [Turn before fade](round-77/ipad-r77-stairs-vet-2-top-after-turn.jpg) · [Arrival](round-77/ipad-r77-stairs-vet-2-arrival.jpg) |
| Vet clinic → floor 2 | PC | [Last steps](round-77/pc-r77-stairs-vet-2-last-steps.jpg) · [Facing up the flight](round-77/pc-r77-stairs-vet-2-top.jpg) · [Turn before fade](round-77/pc-r77-stairs-vet-2-top-after-turn.jpg) · [Arrival](round-77/pc-r77-stairs-vet-2-arrival.jpg) |

The Vet still shows an end wall before the transition. The Pet Shop ramps open directly onto the next aisle. The Vet approach matches the stair issue tracked in earlier rounds.

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow and 3 blocks play or loses progress. Only repeated findings are counted.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Friends Lane pet yard, dog course (−12.60, −26.00) and duck tub (−12.85, −21.20) in the yard frame. Tested at (−101.40, 26.00) and (−92.85, −21.20) in town. | Use Playtime on either the dog agility course or the duck ramp and splash tub. The owner sees the pet use the gear. The watcher sees the pet stay near the owner on the ground. During the paired samples, the two views put the same pet up to 2.57 m apart, with a height difference of up to 0.31 m. | [PC · Yard dog local 0](round-77/pc-r77-yard-dog-local-0.jpg) · [iPad · Yard dog watcher 0](round-77/ipad-r77-yard-dog-watcher-0.jpg) · [iPad · Yard duck local 0](round-77/ipad-r77-yard-duck-local-0.jpg) · [Sideways iPhone · Yard duck watcher 0](round-77/iphone-r77-yard-duck-watcher-0.jpg) · [iPad · Yard duck local 1](round-77/ipad-r77-yard-duck-local-1.jpg) · [Sideways iPhone · Yard duck watcher 1](round-77/iphone-r77-yard-duck-watcher-1.jpg) |
| A01 | Lag | 1 | School entrance hall at (0.08, 3.19) and (−0.18, 3.37) | Facing the exit still submits 2,184 triangles in 2 draws from the hall’s locker and trophy fixtures. Hiding only that prop group changed zero rendered pixels in the exit views with shadows on. | [View · R77 school hall pc door normal.png](round-77/r77-school-hall-pc-door-normal.png) · [View · R77 school hall pc door fixtures suppressed.png](round-77/r77-school-hall-pc-door-fixtures-suppressed.png) · [View · R77 school hall iphone door normal.png](round-77/r77-school-hall-iphone-door-normal.png) · [View · R77 school hall iphone door fixtures suppressed.png](round-77/r77-school-hall-iphone-door-fixtures-suppressed.png) · [View · R77 school hall pc locker control normal.png](round-77/r77-school-hall-pc-locker-control-normal.png) · [View · R77 school hall pc locker control fixtures suppressed.png](round-77/r77-school-hall-pc-locker-control-fixtures-suppressed.png) · [View · R77 school hall iphone locker control normal.png](round-77/r77-school-hall-iphone-locker-control-normal.png) · [View · R77 school hall iphone locker control fixtures suppressed.png](round-77/r77-school-hall-iphone-locker-control-fixtures-suppressed.png) |

## Suggested fix order

1. **B01.** Send the pet’s yard gear, phase and start time through `mpStamp`, then use the same path and pose on the watcher in `mpPetsTick`. `gearStep` already determines the owner’s animation and position. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/39ce261b5f60b50e8b37963999653861aca0376f/js/03-game.js#L883) · [js/03-game.js](https://github.com/cute-games/cozy-town/blob/39ce261b5f60b50e8b37963999653861aca0376f/js/03-game.js#L1990) · [js/03-game.js](https://github.com/cute-games/cozy-town/blob/39ce261b5f60b50e8b37963999653861aca0376f/js/03-game.js#L2055)
2. **A01.** In `buildSchool`, bake the locker banks and the trophy cabinet into separately bounded groups. Preserve opaque shadows and test the exit and side views. [js/02-world.js](https://github.com/cute-games/cozy-town/blob/39ce261b5f60b50e8b37963999653861aca0376f/js/02-world.js#L1884)

## Self-review

- Six isolated profiles used the game’s presence receiver with a local relay. Mafia used normal elapsed-time phase timers and touch on projected character bodies. Lag was sampled through separate continuously rendered views.
- **B01.** Repeated on separate player–watcher pairs. The watcher’s gear and both avatars were visible. The native action completed and awarded practice credit to the owner. The watcher’s later happy-dance update arrived, even though the gear action itself stayed local.
- **A01.** Compared the identical camera and frame with the normal fixtures and with only the hall prop group suppressed. Both device profiles had a locker-facing positive control where the same diagnostic changed visible pixels. The finding concerns the entry hall. The offset iPhone view showed some cabinet pixels when the whole group was suppressed. Keep the fix bounds specific to each fixture. The earlier classroom bake finding covered separate groups.
- The first Pet Shop checkout replay expected the ball on the Food tab. The action replay used the current Toys tab. The first Pet Show replay used the old invitation label. The shared show replay used the current controls.
- Tried marking three wrong answers and then correcting them before paging forward in English and History. The next papers opened at the top on the sideways iPhone. The failed-scroll hypothesis was dropped.
- The largest outdoor timings use SwiftShader. The performance findings distinguish scene work measured by draw and geometry counts from frame rates on the shared runner.
- Excluded the Vet’s bright ceiling and the existing Tree Park skyline draw cost from new counts. The paired School hall test concerns interior lockers and trophy fixtures, separate from the classroom and distant scenery findings.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. Initial samples shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe the SwiftShader test host. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Park road near the crossing | PC | 0.92 | 6.55 | 6 | 349,599 | 352 | 46 | [View](round-77/pc-perf-r77-vet-lobby-outside-window-day.jpg) |
| Vet Lobby Looking Up Stairs | PC | 1.49 | 6.03 | 9 | 1,744 | 15 | 51 | [View](round-77/pc-perf-r77-vet-lobby-looking-up-stairs-day.jpg) |
| Vet Upper Stair Door Side | PC | 2.06 | 5.35 | 11 | 8,990 | 32 | 49 | [View](round-77/pc-perf-r77-vet-upper-stair-door-side-day.jpg) |
| Pet Yard Gate And Clear Path | PC | 0.56 | 5.32 | 3 | 319,617 | 168 | 55 | [View](round-77/pc-perf-r77-pet-yard-gate-and-clear-path-day.jpg) |
| School English Teacher Desk | PC | 2.35 | 5.10 | 12 | 1,548 | 18 | 60 | [View](round-77/pc-perf-r77-school-english-teacher-desk-day.jpg) |
| Library Beanbag By Window | PC | 1.29 | 5.43 | 7 | 23,432 | 26 | 61 | [View](round-77/pc-perf-r77-library-beanbag-by-window-day.jpg) |
| Library east reading tables | PC | 1.4 | 5.72 | 8 | 19,648 | 38 | 63 | [View](round-77/pc-perf-r77-library-back-wall-window-day.jpg) |
| Pets Floor2 Capys From Rail | PC | 1.1 | 5.47 | 6 | 53,472 | 60 | 63 | [View](round-77/pc-perf-r77-pets-floor2-capys-from-rail-day.jpg) |
| Pet Shop floor 3 across the atrium | PC | 1.5 | 5.32 | 8 | 50,332 | 145 | 66 | [View](round-77/pc-perf-r77-pets-floor3-atrium-across-day.jpg) |
| Pet Show Stage Approach From Fountain | PC | 0.34 | 8.73 | 3 | 357,255 | 256 | 66 | [View](round-77/pc-perf-r77-pet-show-stage-approach-from-fountain-day.jpg) |
| Tree Hard Launch Upper | PC | 0.19 | 5.25 | 1 | 880,255 | 633 | 92 | [View](round-77/pc-perf-r77-tree-hard-launch-upper-day.jpg) |
| Stables Hurdles From South | PC | 0.23 | 12.78 | 3 | 910,768 | 705 | 93 | [View](round-77/pc-perf-r77-stables-hurdles-from-south-day.jpg) |
| Club Bar Stool Low Reverse | PC | 1.2 | 5.83 | 7 | 36,386 | 132 | 109 | [View](round-77/pc-perf-r77-club-bar-stool-low-reverse-day.jpg) |
| Vet Bench End At Seat | iPad | 1.14 | 5.27 | 6 | 3,798 | 17 | 29 | [View](round-77/ipad-perf-r77-vet-bench-end-at-seat-night.jpg) |
| Vet Upper Checkup From Aisle | iPad | 0.9 | 5.55 | 5 | 15,104 | 48 | 33 | [View](round-77/ipad-perf-r77-vet-upper-checkup-from-aisle-night.jpg) |
| Pet Yard Tub Reverse | iPad | 0.19 | 15.77 | 3 | 656,851 | 487 | 71 | [View](round-77/ipad-perf-r77-pet-yard-tub-reverse-night.jpg) |
| School Lockers From North | iPad | 1.59 | 5.03 | 8 | 5,192 | 27 | 76 | [View](round-77/ipad-perf-r77-school-lockers-from-north-night.jpg) |
| School English Seat Eye | iPad | 1.02 | 5.87 | 6 | 4,348 | 15 | 81 | [View](round-77/ipad-perf-r77-school-english-seat-eye-night.jpg) |
| Library Reading Desk Facing Entry | iPad | 0.99 | 6.07 | 6 | 9,984 | 13 | 82 | [View](round-77/ipad-perf-r77-library-reading-desk-facing-entry-night.jpg) |
| Pets Floor1 Water Case South | iPad | 0.45 | 6.68 | 3 | 29,914 | 27 | 84 | [View](round-77/ipad-perf-r77-pets-floor1-water-case-south-night.jpg) |
| Pets Floor2 Ducks From Aisle | iPad | 0.85 | 5.90 | 5 | 34,856 | 112 | 84 | [View](round-77/ipad-perf-r77-pets-floor2-ducks-from-aisle-night.jpg) |
| Pet Show Stage Jump Reverse | iPad | 0.2 | 5.10 | 1 | 485,319 | 340 | 85 | [View](round-77/ipad-perf-r77-pet-show-stage-jump-reverse-night.jpg) |
| Tree Easy Launch Upper | iPad | 0.93 | 5.38 | 5 | 52,408 | 18 | 85 | [View](round-77/ipad-perf-r77-tree-easy-launch-upper-night.jpg) |
| Tree Hard Landing Reverse | iPad | 0.96 | 7.28 | 7 | 34,384 | 18 | 85 | [View](round-77/ipad-perf-r77-tree-hard-landing-reverse-night.jpg) |
| Stables Gate Rider Side | iPad | 0.63 | 6.38 | 4 | 102,844 | 53 | 86 | [View](round-77/ipad-perf-r77-stables-gate-rider-side-night.jpg) |
| Club Darts Left Lane | iPad | 0.97 | 6.22 | 6 | 2,376 | 20 | 90 | [View](round-77/ipad-perf-r77-club-darts-left-lane-night.jpg) |
| Vet lobby corner and windows | Sideways iPhone | 2.18 | 5.05 | 11 | 3,592 | 14 | 29 | [View](round-77/iphone-perf-r77-vet-counter-from-window-night.jpg) |
| Vet Upper Bear Ramp Reverse | Sideways iPhone | 1.56 | 5.13 | 8 | 15,946 | 54 | 36 | [View](round-77/iphone-perf-r77-vet-upper-bear-ramp-reverse-night.jpg) |
| Pet Yard Food To Hurdle | Sideways iPhone | 0.17 | 5.80 | 1 | 482,998 | 307 | 60 | [View](round-77/iphone-perf-r77-pet-yard-food-to-hurdle-night.jpg) |
| School hall lockers near History | Sideways iPhone | 1.66 | 5.43 | 9 | 5,800 | 26 | 63 | [View](round-77/iphone-perf-r77-school-hall-trophy-side-night.jpg) |
| Math classroom from aisle | Sideways iPhone | 2.5 | 5.20 | 13 | 2,988 | 16 | 66 | [View](round-77/iphone-perf-r77-school-math-map-aisle-night.jpg) |
| Library Low Book Spines West | Sideways iPhone | 2.51 | 5.18 | 13 | 16,088 | 15 | 67 | [View](round-77/iphone-perf-r77-library-low-book-spines-west-night.jpg) |
| Pets Floor1 Adopt Prompt Aisle | Sideways iPhone | 1.14 | 5.25 | 6 | 51,506 | 149 | 67 | [View](round-77/iphone-perf-r77-pets-floor1-adopt-prompt-aisle-night.jpg) |
| Pet Shop floor 3 window corner | Sideways iPhone | 1.97 | 5.07 | 10 | 26,304 | 14 | 67 | [View](round-77/iphone-perf-r77-pets-floor3-bear-ramp-night.jpg) |
| Pet Show Stage Front To Mark | Sideways iPhone | 0.4 | 7.45 | 3 | 327,192 | 205 | 75 | [View](round-77/iphone-perf-r77-pet-show-stage-front-to-mark-night.jpg) |
| Tree Medium Landing Reverse | Sideways iPhone | 0.19 | 5.20 | 1 | 872,744 | 604 | 89 | [View](round-77/iphone-perf-r77-tree-medium-landing-reverse-night.jpg) |
| Stables Trail Bend From West | Sideways iPhone | 0.38 | 7.87 | 3 | 451,394 | 378 | 91 | [View](round-77/iphone-perf-r77-stables-trail-bend-from-west-night.jpg) |
| Club Round Table Eastern Seat | Sideways iPhone | 1.51 | 5.30 | 8 | 26,926 | 198 | 97 | [View](round-77/iphone-perf-r77-club-round-table-eastern-seat-night.jpg) |
| Tree Hard Launch Upper Single Client | PC | 0.21 | 9.50 | 2 | 880,527 | 637 | 74 | [View](round-77/pc-perf-r77-tree-hard-launch-upper-single-client-day.jpg) |
| Pets Floor2 Capys From Rail Single Client | PC | 2.19 | 5.03 | 11 | 53,472 | 60 | 75 | [View](round-77/pc-perf-r77-pets-floor2-capys-from-rail-single-client-day.jpg) |
| Pet Yard Food To Hurdle Single Client | Sideways iPhone | 1.44 | 5.55 | 8 | 483,506 | 314 | 55 | [View](round-77/iphone-perf-r77-pet-yard-food-to-hurdle-single-client-night.jpg) |
| Vet Upper Bear Ramp Reverse Single Client | Sideways iPhone | 5.45 | 5.13 | 28 | 15,946 | 54 | 63 | [View](round-77/iphone-perf-r77-vet-upper-bear-ramp-reverse-single-client-night.jpg) |

The largest camera sample was **Stables Hurdles From South** on PC, with **910,768 triangles and 705 draws**. [Heaviest view](round-77/pc-perf-r77-stables-hurdles-from-south-day.jpg)

The three slowest software-rendered samples were Pet Yard Food To Hurdle (Sideways iPhone, 0.17 FPS), Tree Hard Launch Upper (PC, 0.19 FPS), Pet Yard Tub Reverse (iPad, 0.19 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 751,510 from city, 50,240 from farm animals and riders, 49,996 from hills and far trees, 28,730 from farm static. The main frustum included about 427,727 shadow-caster triangles. Its 22 glow or transparent meshes contributed about 912 triangles.

### Geometry candidates

- Vet and Pet Shop. Keep animal silhouettes and recognizable exam tools. Simplify undersides and unseen round part caps on the larger pens, trays and ramp fixtures. Keep separate bounds on the Pet Shop floors and preserve the atrium sightlines.
- Library and school. Group cabinets by side of the hall, with visible signs separate. Keep readable spines and lettering at close range. Test removing faces hidden behind shelf boards and the repeated handle caps next.
- Pet yard and show. Keep pets and their trick silhouettes. Use fewer segments on small ball, pole and bowl undersides. Keep the current actor order and the seats and name tags required for the show.
- Riding trail and Tree Park. Cull wholly hidden scenery by path or landing. Preserve the course silhouettes, rails, hoof positions and cable. Compare pixels and shadows before reducing small posts or distant leaves.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh. Multiple rows can refer to the same set of matching copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Park road near the crossing · PC · 349,599 triangles</summary>

View `city` (-9.15, -3.30) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 179,039 shadow-caster triangles. 20 transparent or glow meshes with 908 triangles. [Screenshot](round-77/pc-perf-r77-vet-lobby-outside-window-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,333 | 1 | 17,333 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,333 | 1 | 17,333 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,246 | 1 | 16,246 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,524 | 1 | 14,524 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,206 | 1 | 11,206 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,922 | 1 | 10,922 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Lobby Looking Up Stairs · PC · 1,744 triangles</summary>

View `vet` (-2.95, -0.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,582 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-vet-lobby-looking-up-stairs-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildVet / vetStaff, batch 0 · Box outline | 4.20 × 3.20 × 1.70 | 6 | 1 | 6 | Already low polygon. |
| 9 | buildVet / vetStaff, batch 0 · Plane | 11.00 × 8.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | buildVet / vetStaff, batch 0 · Plane | 11.40 × 8.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Stair Door Side · PC · 8,990 triangles</summary>

View `vet` (-2.11, 41.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,848 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-vet-upper-stair-door-side-day.jpg)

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
<summary>Pet Yard Gate And Clear Path · PC · 319,617 triangles</summary>

View `city` (-109.67, -19.86) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 207,289 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-pet-yard-gate-and-clear-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School English Teacher Desk · PC · 1,548 triangles</summary>

View `cl_english` (-0.78, -2.36) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,360 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-school-english-teacher-desk-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 284 | 1 | 284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Beanbag By Window · PC · 23,432 triangles</summary>

View `library` (-2.13, 3.54) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,928 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-library-beanbag-by-window-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / bookcase scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildLibrary / bookcase scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Library east reading tables · PC · 19,648 triangles</summary>

View `library` (1.96, 2.15) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,760 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-library-back-wall-window-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 8,620 | 1 | 8,620 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,204 | 1 | 8,204 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Page / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Ms. Page / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor2 Capys From Rail · PC · 53,472 triangles</summary>

View `pets` (-3.15, -0.34) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-pets-floor2-capys-from-rail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pet Shop floor 3 across the atrium · PC · 50,332 triangles</summary>

View `pets` (-4.52, 1.36) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,294 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-pets-floor3-atrium-across-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,924 | 1 | 21,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,064 | 1 | 9,064 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,286 | 1 | 4,286 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pet model, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,610 | 1 | 2,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Show Stage Approach From Fountain · PC · 357,255 triangles</summary>

View `city` (-30.97, 25.79) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 219,941 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-77/pc-perf-r77-pet-show-stage-approach-from-fountain-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,464 | 1 | 19,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,452 | 1 | 15,452 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 13,378 | 1 | 13,378 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 11,650 | 1 | 11,650 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Hard Launch Upper · PC · 880,255 triangles</summary>

View `city` (130.22, -54.32) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 400,823 shadow-caster triangles. 22 transparent or glow meshes with 912 triangles. [Screenshot](round-77/pc-perf-r77-tree-hard-launch-upper-day.jpg)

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
<summary>Stables Hurdles From South · PC · 910,768 triangles</summary>

View `city` (-180.89, -109.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 427,727 shadow-caster triangles. 22 transparent or glow meshes with 912 triangles. [Screenshot](round-77/pc-perf-r77-stables-hurdles-from-south-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,622 | 1 | 17,622 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Bar Stool Low Reverse · PC · 36,386 triangles</summary>

View `mafia` (8.62, 1.67) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,940 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-77/pc-perf-r77-club-bar-stool-low-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Vet Bench End At Seat · iPad · 3,798 triangles</summary>

View `vet` (-1.68, 1.96) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,902 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-vet-bench-end-at-seat-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Checkup From Aisle · iPad · 15,104 triangles</summary>

View `vet` (-0.51, 38.94) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,488 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-vet-upper-checkup-from-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,292 | 1 | 2,292 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,312 | 1 | 1,312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Yard Tub Reverse · iPad · 656,851 triangles</summary>

View `city` (-108.34, -21.64) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 343,137 shadow-caster triangles. 22 transparent or glow meshes with 1,638 triangles. [Screenshot](round-77/ipad-perf-r77-pet-yard-tub-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>School Lockers From North · iPad · 5,192 triangles</summary>

View `school` (1.33, -2.44) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,436 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-school-lockers-from-north-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Owl / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Owl / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Owl / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>School English Seat Eye · iPad · 4,348 triangles</summary>

View `cl_english` (1.63, 0.85) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,220 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-school-english-seat-eye-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 1,812 | 1 | 1,812 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,748 | 1 | 1,748 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | cl_english root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Library Reading Desk Facing Entry · iPad · 9,984 triangles</summary>

View `library` (1.14, -2.11) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,272 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-library-reading-desk-facing-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 4,792 | 1 | 4,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 4,568 | 1 | 4,568 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pets Floor1 Water Case South · iPad · 29,914 triangles</summary>

View `pets` (2.92, 1.30) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-pets-floor1-water-case-south-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,354 | 1 | 19,354 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,136 | 1 | 8,136 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 828 | 1 | 828 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPetShop / pet model, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Paws / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pets Floor2 Ducks From Aisle · iPad · 34,856 triangles</summary>

View `pets` (3.72, 2.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-pets-floor2-ducks-from-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 20,486 | 1 | 20,486 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,136 | 1 | 8,136 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / pet model, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 732 | 1 | 732 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Show Stage Jump Reverse · iPad · 485,319 triangles</summary>

View `city` (-37.85, 23.91) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 251,765 shadow-caster triangles. 19 transparent or glow meshes with 1,714 triangles. [Screenshot](round-77/ipad-perf-r77-pet-show-stage-jump-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,654 | 1 | 17,654 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,164 | 1 | 15,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,620 | 1 | 13,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,294 | 1 | 13,294 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 12,821 | 1 | 12,821 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 12,821 | 1 | 12,821 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Easy Launch Upper · iPad · 52,408 triangles</summary>

View `city` (124.67, -36.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-tree-easy-launch-upper-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,390 | 1 | 9,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 2,894 | 1 | 2,894 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 218 | 1 | 218 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Tree Hard Landing Reverse · iPad · 34,384 triangles</summary>

View `city` (123.62, -48.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/ipad-perf-r77-tree-hard-landing-reverse-night.jpg)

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
<summary>Stables Gate Rider Side · iPad · 102,844 triangles</summary>

View `city` (-169.46, -99.75) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 9,960 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-77/ipad-perf-r77-stables-gate-rider-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,847 | 1 | 16,847 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,847 | 1 | 16,847 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 96.33 × 24.93 × 31.81 | 3,328 | 1 | 3,328 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Left Lane · iPad · 2,376 triangles</summary>

View `mafia` (7.83, -7.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-77/ipad-perf-r77-club-darts-left-lane-night.jpg)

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
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet lobby corner and windows · Sideways iPhone · 3,592 triangles</summary>

View `vet` (3.31, 0.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,670 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/iphone-perf-r77-vet-counter-from-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Bear Ramp Reverse · Sideways iPhone · 15,946 triangles</summary>

View `vet` (4.21, 39.82) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,764 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/iphone-perf-r77-vet-upper-bear-ramp-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,584 | 1 | 2,584 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,556 | 1 | 1,556 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Yard Food To Hurdle · Sideways iPhone · 482,998 triangles</summary>

View `city` (-108.71, -24.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 272,209 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-77/iphone-perf-r77-pet-yard-food-to-hurdle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School hall lockers near History · Sideways iPhone · 5,800 triangles</summary>

View `school` (3.75, 0.41) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,748 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/iphone-perf-r77-school-hall-trophy-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Maple / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mrs. Maple / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Math classroom from aisle · Sideways iPhone · 2,988 triangles</summary>

View `cl_math` (-2.31, 1.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,308 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/iphone-perf-r77-school-math-map-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 1,128 | 1 | 1,128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Low Book Spines West · Sideways iPhone · 16,088 triangles</summary>

View `library` (-4.39, -1.23) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,580 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/iphone-perf-r77-library-low-book-spines-west-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 7,836 | 1 | 7,836 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 7,500 | 1 | 7,500 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pets Floor1 Adopt Prompt Aisle · Sideways iPhone · 51,506 triangles</summary>

View `pets` (-3.23, 0.38) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/iphone-perf-r77-pets-floor1-adopt-prompt-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,792 | 1 | 8,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 9 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 9 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 9 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 9 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 9 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 9 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 9 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 9 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop floor 3 window corner · Sideways iPhone · 26,304 triangles</summary>

View `pets` (3.46, -1.23) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/iphone-perf-r77-pets-floor3-bear-ramp-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 16,718 | 1 | 16,718 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,704 | 1 | 7,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / pet model, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop / pet model, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Show Stage Front To Mark · Sideways iPhone · 327,192 triangles</summary>

View `city` (-33.91, 22.58) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 189,149 shadow-caster triangles. 5 transparent or glow meshes with 862 triangles. [Screenshot](round-77/iphone-perf-r77-pet-show-stage-front-to-mark-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,464 | 1 | 19,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,452 | 1 | 15,452 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 11,978 | 1 | 11,978 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 7,548 | 1 | 7,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 7,472 | 1 | 7,472 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 7,066 | 1 | 7,066 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Medium Landing Reverse · Sideways iPhone · 872,744 triangles</summary>

View `city` (139.96, -43.28) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 398,743 shadow-caster triangles. 23 transparent or glow meshes with 1,626 triangles. [Screenshot](round-77/iphone-perf-r77-tree-medium-landing-reverse-night.jpg)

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
<summary>Stables Trail Bend From West · Sideways iPhone · 451,394 triangles</summary>

View `city` (-165.70, -95.89) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 257,416 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-77/iphone-perf-r77-stables-trail-bend-from-west-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,806 | 1 | 17,806 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,806 | 1 | 17,806 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Round Table Eastern Seat · Sideways iPhone · 26,926 triangles</summary>

View `mafia` (1.41, 0.84) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,144 shadow-caster triangles. 6 transparent or glow meshes with 58 triangles. [Screenshot](round-77/iphone-perf-r77-club-round-table-eastern-seat-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 4,056 | 1 | 4,056 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 3,888 | 1 | 3,888 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Tree Hard Launch Upper Single Client · PC · 880,527 triangles</summary>

View `city` (130.22, -54.32) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 400,823 shadow-caster triangles. 21 transparent or glow meshes with 856 triangles. [Screenshot](round-77/pc-perf-r77-tree-hard-launch-upper-single-client-day.jpg)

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
<summary>Pets Floor2 Capys From Rail Single Client · PC · 53,472 triangles</summary>

View `pets` (-3.15, -0.34) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/pc-perf-r77-pets-floor2-capys-from-rail-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pet Yard Food To Hurdle Single Client · Sideways iPhone · 483,506 triangles</summary>

View `city` (-108.71, -24.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 272,209 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-77/iphone-perf-r77-pet-yard-food-to-hurdle-single-client-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Upper Bear Ramp Reverse Single Client · Sideways iPhone · 15,946 triangles</summary>

View `vet` (4.21, 39.82) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,764 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-77/iphone-perf-r77-vet-upper-bear-ramp-reverse-single-client-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,584 | 1 | 2,584 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,556 | 1 | 1,556 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

### Single-client timing repeats

Same camera poses, with the live world sampled at separate moments. The triangle counts record changes in what was drawn.

| View | Profile | Overlapping playtest FPS | Single-client FPS | Ranked triangles, overlapping → single |
| --- | --- | --- | --- | --- |
| Pet Yard Food To Hurdle | Sideways iPhone | 0.17 | 1.44 | 482,998 → 483,506 |
| Pets Floor2 Capys From Rail | PC | 1.10 | 2.19 | 53,472 → 53,472 |
| Tree Hard Launch Upper | PC | 0.19 | 0.21 | 880,255 → 880,527 |
| Vet Upper Bear Ramp Reverse | Sideways iPhone | 1.56 | 5.45 | 15,946 → 15,946 |

## Photographer’s patrol

40 day views and 40 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Club Bar Stool Low Reverse | [Day](round-77/pc-r77-walk-club-bar-stool-low-reverse-day.jpg) | [Night](round-77/pc-r77-walk-club-bar-stool-low-reverse-night.jpg) |
| Club Darts Left Lane | [Day](round-77/pc-r77-walk-club-darts-left-lane-day.jpg) | [Night](round-77/pc-r77-walk-club-darts-left-lane-night.jpg) |
| Club Round Table Eastern Seat | [Day](round-77/pc-r77-walk-club-round-table-eastern-seat-day.jpg) | [Night](round-77/pc-r77-walk-club-round-table-eastern-seat-night.jpg) |
| Library east reading tables | [Day](round-77/pc-r77-walk-library-back-wall-window-day.jpg) | [Night](round-77/pc-r77-walk-library-back-wall-window-night.jpg) |
| Library Beanbag By Window | [Day](round-77/pc-r77-walk-library-beanbag-by-window-day.jpg) | [Night](round-77/pc-r77-walk-library-beanbag-by-window-night.jpg) |
| Library Low Book Spines West | [Day](round-77/pc-r77-walk-library-low-book-spines-west-day.jpg) | [Night](round-77/pc-r77-walk-library-low-book-spines-west-night.jpg) |
| Library Reading Desk Facing Entry | [Day](round-77/pc-r77-walk-library-reading-desk-facing-entry-day.jpg) | [Night](round-77/pc-r77-walk-library-reading-desk-facing-entry-night.jpg) |
| Pet Show Stage Approach From Fountain | [Day](round-77/pc-r77-walk-pet-show-stage-approach-from-fountain-day.jpg) | [Night](round-77/pc-r77-walk-pet-show-stage-approach-from-fountain-night.jpg) |
| Pet Show Stage Front To Mark | [Day](round-77/pc-r77-walk-pet-show-stage-front-to-mark-day.jpg) | [Night](round-77/pc-r77-walk-pet-show-stage-front-to-mark-night.jpg) |
| Pet Show Stage Jump Reverse | [Day](round-77/pc-r77-walk-pet-show-stage-jump-reverse-day.jpg) | [Night](round-77/pc-r77-walk-pet-show-stage-jump-reverse-night.jpg) |
| Pet Yard Food To Hurdle | [Day](round-77/pc-r77-walk-pet-yard-food-to-hurdle-day.jpg) | [Night](round-77/pc-r77-walk-pet-yard-food-to-hurdle-night.jpg) |
| Pet Yard Gate And Clear Path | [Day](round-77/pc-r77-walk-pet-yard-gate-and-clear-path-day.jpg) | [Night](round-77/pc-r77-walk-pet-yard-gate-and-clear-path-night.jpg) |
| Pet Yard Tub Reverse | [Day](round-77/pc-r77-walk-pet-yard-tub-reverse-day.jpg) | [Night](round-77/pc-r77-walk-pet-yard-tub-reverse-night.jpg) |
| Pets Floor1 Adopt Prompt Aisle | [Day](round-77/pc-r77-walk-pets-floor1-adopt-prompt-aisle-day.jpg) | [Night](round-77/pc-r77-walk-pets-floor1-adopt-prompt-aisle-night.jpg) |
| Pets Floor1 Water Case South | [Day](round-77/pc-r77-walk-pets-floor1-water-case-south-day.jpg) | [Night](round-77/pc-r77-walk-pets-floor1-water-case-south-night.jpg) |
| Pets Floor2 Capys From Rail | [Day](round-77/pc-r77-walk-pets-floor2-capys-from-rail-day.jpg) | [Night](round-77/pc-r77-walk-pets-floor2-capys-from-rail-night.jpg) |
| Pets Floor2 Ducks From Aisle | [Day](round-77/pc-r77-walk-pets-floor2-ducks-from-aisle-day.jpg) | [Night](round-77/pc-r77-walk-pets-floor2-ducks-from-aisle-night.jpg) |
| Pet Shop floor 3 across the atrium | [Day](round-77/pc-r77-walk-pets-floor3-atrium-across-day.jpg) | [Night](round-77/pc-r77-walk-pets-floor3-atrium-across-night.jpg) |
| Pet Shop floor 3 window corner | [Day](round-77/pc-r77-walk-pets-floor3-bear-ramp-day.jpg) | [Night](round-77/pc-r77-walk-pets-floor3-bear-ramp-night.jpg) |
| School English Seat Eye | [Day](round-77/pc-r77-walk-school-english-seat-eye-day.jpg) | [Night](round-77/pc-r77-walk-school-english-seat-eye-night.jpg) |
| School English Teacher Desk | [Day](round-77/pc-r77-walk-school-english-teacher-desk-day.jpg) | [Night](round-77/pc-r77-walk-school-english-teacher-desk-night.jpg) |
| School hall lockers near History | [Day](round-77/pc-r77-walk-school-hall-trophy-side-day.jpg) | [Night](round-77/pc-r77-walk-school-hall-trophy-side-night.jpg) |
| School Lockers From North | [Day](round-77/pc-r77-walk-school-lockers-from-north-day.jpg) | [Night](round-77/pc-r77-walk-school-lockers-from-north-night.jpg) |
| Math classroom from aisle | [Day](round-77/pc-r77-walk-school-math-map-aisle-day.jpg) | [Night](round-77/pc-r77-walk-school-math-map-aisle-night.jpg) |
| Stables Gate Rider Side | [Day](round-77/pc-r77-walk-stables-gate-rider-side-day.jpg) | [Night](round-77/pc-r77-walk-stables-gate-rider-side-night.jpg) |
| Stables Hurdles From South | [Day](round-77/pc-r77-walk-stables-hurdles-from-south-day.jpg) | [Night](round-77/pc-r77-walk-stables-hurdles-from-south-night.jpg) |
| Stables Trail Bend From West | [Day](round-77/pc-r77-walk-stables-trail-bend-from-west-day.jpg) | [Night](round-77/pc-r77-walk-stables-trail-bend-from-west-night.jpg) |
| Tree Easy Launch Upper | [Day](round-77/pc-r77-walk-tree-easy-launch-upper-day.jpg) | [Night](round-77/pc-r77-walk-tree-easy-launch-upper-night.jpg) |
| Tree Hard Landing Reverse | [Day](round-77/pc-r77-walk-tree-hard-landing-reverse-day.jpg) | [Night](round-77/pc-r77-walk-tree-hard-landing-reverse-night.jpg) |
| Tree Hard Launch Upper | [Day](round-77/pc-r77-walk-tree-hard-launch-upper-day.jpg) | [Night](round-77/pc-r77-walk-tree-hard-launch-upper-night.jpg) |
| Tree Medium Landing Reverse | [Day](round-77/pc-r77-walk-tree-medium-landing-reverse-day.jpg) | [Night](round-77/pc-r77-walk-tree-medium-landing-reverse-night.jpg) |
| Vet Bench End At Seat | [Day](round-77/pc-r77-walk-vet-bench-end-at-seat-day.jpg) | [Night](round-77/pc-r77-walk-vet-bench-end-at-seat-night.jpg) |
| Vet lobby corner and windows | [Day](round-77/pc-r77-walk-vet-counter-from-window-day.jpg) | [Night](round-77/pc-r77-walk-vet-counter-from-window-night.jpg) |
| Vet Exterior Door From West | [Day](round-77/pc-r77-walk-vet-exterior-door-from-west-day.jpg) | [Night](round-77/pc-r77-walk-vet-exterior-door-from-west-night.jpg) |
| Vet Exterior Upper Window | [Day](round-77/pc-r77-walk-vet-exterior-upper-window-day.jpg) | [Night](round-77/pc-r77-walk-vet-exterior-upper-window-night.jpg) |
| Vet Lobby Looking Up Stairs | [Day](round-77/pc-r77-walk-vet-lobby-looking-up-stairs-day.jpg) | [Night](round-77/pc-r77-walk-vet-lobby-looking-up-stairs-night.jpg) |
| Park road near the crossing | [Day](round-77/pc-r77-walk-vet-lobby-outside-window-day.jpg) | [Night](round-77/pc-r77-walk-vet-lobby-outside-window-night.jpg) |
| Vet Upper Bear Ramp Reverse | [Day](round-77/pc-r77-walk-vet-upper-bear-ramp-reverse-day.jpg) | [Night](round-77/pc-r77-walk-vet-upper-bear-ramp-reverse-night.jpg) |
| Vet Upper Checkup From Aisle | [Day](round-77/pc-r77-walk-vet-upper-checkup-from-aisle-day.jpg) | [Night](round-77/pc-r77-walk-vet-upper-checkup-from-aisle-night.jpg) |
| Vet Upper Stair Door Side | [Day](round-77/pc-r77-walk-vet-upper-stair-door-side-day.jpg) | [Night](round-77/pc-r77-walk-vet-upper-stair-door-side-night.jpg) |
