# Cozy Town Bug Hunt · Round 61

Tested **2026120707**, `claude/hunt-fixes` at `fc02f508`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Separate player saves shared a local presence relay. Calendar dates, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 4 scuff · 0 not working.

## VERIFY

The controls were exercised on the pinned build. The prior save seeded only prerequisites such as two collected shells or an already completed Saturday show.

| Prior ID | Result | What was replayed | Evidence |
| --- | --- | --- | --- |
| r60 C01 · Third-shell hint | Pass | 2/2 third-shell pickups named the home magazine and Storage. Opened the actual Shell shelf page from the home magazine. | [PC](round-61/pc-r61-shell-third-0.jpg) · [PC](round-61/pc-r61-verify-shell-tip-0.jpg) · [PC](round-61/pc-r61-shell-phone-current-0.jpg) · [PC](round-61/pc-r61-shell-magazine-current-0.jpg) · [Sideways iPhone](round-61/iphone-r61-shell-third-1.jpg) · [Sideways iPhone](round-61/iphone-r61-verify-shell-tip-1.jpg) · [Sideways iPhone](round-61/iphone-r61-shell-phone-current-1.jpg) · [Sideways iPhone](round-61/iphone-r61-shell-magazine-current-1.jpg) |
| r60 B01 · Pet Show stage prompt | Pass with a new clipping issue | 2/2 same-day replays showed a friend’s active show on the stage prompt and entered Just watch. Leaving stopped spectating and the host countdown stayed open. | [Sideways iPhone](round-61/iphone-r61-verify-show-prompt-0.jpg) · [Sideways iPhone](round-61/iphone-r61-verify-show-spectating-0.jpg) · [iPad](round-61/ipad-r61-verify-show-prompt-1.jpg) · [iPad](round-61/ipad-r61-verify-show-spectating-1.jpg) |
| r60 B02 · Fire pole label | Pass | 2/2 native actions fit the touch label and played the pretend slide. Sideways iPhone 212 px available, 212 px total. iPad 212 px available, 212 px total. | [Sideways iPhone](round-61/iphone-r61-verify-pole-0.jpg) · [Sideways iPhone](round-61/iphone-r61-verify-pole-used-0.jpg) · [iPad](round-61/ipad-r61-verify-pole-1.jpg) · [iPad](round-61/ipad-r61-verify-pole-used-1.jpg) |

## Listed lag cuts

The build 2026120707 lag log records a Library experiment that removed the backs and bottoms of books. The author reverted it after the shadows changed in all three views. The captures compare build 2026120706 with 2026120707 from the same three camera poses. The room-only controls omit the moving people and pets and retain the Library geometry and lights.

| View and profile | Triangles · old → new | Draws · old → new | Pixels changed above 0 / 1 / 6 | Before / after |
| --- | --- | --- | --- | --- |
| library-west-table · iPad light · whole view | 21,170 → 21,170 | 39 → 39 | 473 / 166 / 97 | [iPad](round-61/ipad-r61-lag-library-west-table-old.png) · [iPad](round-61/ipad-r61-lag-library-west-table-new.png) |
| library-high-shelf · iPad light · whole view | 11,690 → 11,690 | 17 → 17 | 166 / 166 / 166 | [iPad](round-61/ipad-r61-lag-library-high-shelf-old.png) · [iPad](round-61/ipad-r61-lag-library-high-shelf-new.png) |
| library-books-close · iPad light · whole view | 10,676 → 10,676 | 14 → 14 | 0 / 0 / 0 | [iPad](round-61/ipad-r61-lag-library-books-close-old.png) · [iPad](round-61/ipad-r61-lag-library-books-close-new.png) |
| library-west-table · iPad light · room and lights only | 17,306 → 17,306 | 8 → 8 | 0 / 0 / 0 | [iPad](round-61/ipad-r61-lag-library-west-table-old-static.png) · [iPad](round-61/ipad-r61-lag-library-west-table-new-static.png) |
| library-high-shelf · iPad light · room and lights only | 10,356 → 10,356 | 6 → 6 | 0 / 0 / 0 | [iPad](round-61/ipad-r61-lag-library-high-shelf-old-static.png) · [iPad](round-61/ipad-r61-lag-library-high-shelf-new-static.png) |
| library-books-close · iPad light · room and lights only | 10,476 → 10,476 | 6 → 6 | 0 / 0 / 0 | [iPad](round-61/ipad-r61-lag-library-books-close-old-static.png) · [iPad](round-61/ipad-r61-lag-library-books-close-new-static.png) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 6/6 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Mama Mozzare… voted out (not Mafia) · 👻 Round 2, night: Tony Meatball was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-61/iphone-r61-mafia-1-Fern-result.jpg) · [iPad](round-61/ipad-r61-mafia-1-Pip-result.jpg) · [iPad](round-61/ipad-r61-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 10/10 logged body taps selected their targets. 👻 Round 1, night: Gina Gelato was caught · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Paulie Pasta voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-61/iphone-r61-mafia-2-Fern-result.jpg) · [iPad](round-61/ipad-r61-mafia-2-Pip-result.jpg) · [iPad](round-61/ipad-r61-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-61/ipad-r61-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-61/iphone-r61-mafia-2-Fern-eyes.jpg) · [iPad](round-61/ipad-r61-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-61/ipad-r61-mafia-1-Pip-night-body.jpg) · [iPad](round-61/ipad-r61-mafia-1-Pip-vote-body.jpg) · [iPad](round-61/ipad-r61-mafia-2-Ash-night-body.jpg) · [iPad](round-61/ipad-r61-mafia-2-Ash-vote-body.jpg) · [iPad](round-61/ipad-r61-mafia-2-Pip-night-body.jpg) · [iPad](round-61/ipad-r61-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-61/iphone-r61-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-61/iphone-r61-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-61/iphone-r61-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-61/iphone-r61-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Zoo | Inspected animal exhibits on the three Pet Shop storeys and the farm pens, the animal destinations available on the map. | [Sideways iPhone](round-61/iphone-r61-exhibit-pets-floor2-capys.jpg) · [Sideways iPhone](round-61/iphone-r61-exhibit-pets-floor2-ducks.jpg) · [Sideways iPhone](round-61/iphone-r61-exhibit-pets-floor3-bear.jpg) · [Sideways iPhone](round-61/iphone-r61-exhibit-pets-floor3-seal.jpg) · [Sideways iPhone](round-61/iphone-r61-exhibit-pets-west-hill.jpg) · [PC](round-61/pc-r61-walk-zoo-hen-door-rise-night.jpg) · [PC](round-61/pc-r61-walk-zoo-lamb-trough-night.jpg) · [PC](round-61/pc-r61-walk-zoo-piglet-fence-night.jpg) · [iPad](round-61/ipad-r61-pet-shop-player-watcher.jpg) |
| Train and Castle | Photographed the operating tabletop train and toy castle display in the Toy Store from the aisle and platform side. | [iPad](round-61/ipad-r61-train-walked-watch.jpg) · [Sideways iPhone](round-61/iphone-r61-train-walked-player.jpg) · [Sideways iPhone](round-61/iphone-r61-rail-castle-shop-lower.jpg) · [Sideways iPhone](round-61/iphone-r61-rail-castle-shop-side.jpg) · [Sideways iPhone](round-61/iphone-r61-rail-train-end-on.jpg) |
| Market Street | Walked the Market frontage with movement keys. Bought an apple, bread and milk through the Fruit and Pantry tabs for 19 coins. Compared the aisle shelves and freezer from two angles. | [PC](round-61/pc-r61-walked-market-1.jpg) · [PC](round-61/pc-r61-walked-market-2.jpg) · [Sideways iPhone](round-61/iphone-r61-market-buy-menu.jpg) · [Sideways iPhone](round-61/iphone-r61-market-paid-apple.jpg) · [Sideways iPhone](round-61/iphone-r61-market-paid-bread.jpg) · [Sideways iPhone](round-61/iphone-r61-market-paid-milk.jpg) · [iPad](round-61/ipad-r61-market-checkout-watcher.jpg) |
| Mall arcade | Played the claw at the Toy Store arcade. The player paid, aimed and reached the result, with an aisle watcher. | [Sideways iPhone](round-61/iphone-r61-claw-price.jpg) · [iPad](round-61/ipad-r61-claw-lift-watcher.jpg) · [Sideways iPhone](round-61/iphone-r61-claw-lift.jpg) · [Sideways iPhone](round-61/iphone-r61-claw-result.jpg) |
| School at night | Checked the School exterior, entrance, hall and all three classrooms at 21:00 with snow configured. Tried the hall Fun Facts board after hours. The daytime English lesson finished with all six papers marked and 210 coins paid. | [Sideways iPhone](round-61/iphone-r61-school-closed-board.jpg) · [iPad](round-61/ipad-r61-school-hall-friend.jpg) · [Sideways iPhone](round-61/iphone-r61-school-english-paid.jpg) · [PC](round-61/pc-r61-walked-school-1.jpg) · [PC](round-61/pc-r61-walked-school-2.jpg) |
| Playground at night | Rode the swing using the touch pump and took the slide. Checked the rider and the watcher on their separate profiles. | [iPad](round-61/ipad-r61-winter-swing-watcher.jpg) · [Sideways iPhone](round-61/iphone-r61-winter-swing-rider.jpg) · [iPad](round-61/ipad-r61-winter-slide-watcher.jpg) · [Sideways iPhone](round-61/iphone-r61-winter-slide-rider.jpg) |
| Club bar and darts | Opened the bar menu and ordered. The darts result was checked on both the player and watcher screens. | [Sideways iPhone](round-61/iphone-r61-bar-menu47.jpg) · [Sideways iPhone](round-61/iphone-r61-bar-order47.jpg) · [Sideways iPhone](round-61/iphone-r61-darts-coolmath-finish.jpg) · [iPad](round-61/ipad-r61-darts-coolmath-watcher.jpg) |
| Pets, phone and dance | Petting increased Waffles’s happiness. Opened Vet, Contacts, Messages and Map. Both home-duet players reached the result. | [Sideways iPhone](round-61/iphone-r61-pet-care-action.jpg) · [iPad](round-61/ipad-r61-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-61/iphone-r61-phone-map-iphone.jpg) · [iPad](round-61/ipad-r61-dance-duet-active.jpg) · [iPad](round-61/ipad-r61-dance-duet-result.jpg) · [Sideways iPhone](round-61/iphone-r61-dance-duet-active.jpg) · [Sideways iPhone](round-61/iphone-r61-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 19.5 m. The watcher saw alternating arm and leg swing, peaks of 0.44 and 0.54 radians, 3.0 cm of body-height travel, and a 1.57-radian heading change. [View](round-61/r61-side-player-iphone.webm) · [iPad](round-61/ipad-r61-r38-side-player-iphone-00.jpg) · [iPad](round-61/ipad-r61-r38-side-player-iphone-04.jpg) · [iPad](round-61/ipad-r61-r38-side-player-iphone-08.jpg) · [iPad](round-61/ipad-r61-r38-side-player-iphone-12.jpg) · [iPad](round-61/ipad-r61-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run with the player order swapped.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Cozy Park Pet Show stage at (−34.30, 22.85) | The new stage prompt correctly announces a friend’s show, but cuts off “watch” on both touch layouts. The join card still shows Just watch. Prompt space / text width measured Sideways iPhone 294 px / 327 px, iPad 294 px / 327 px. | [Sideways iPhone](round-61/iphone-r61-verify-show-prompt-10.jpg) · [Sideways iPhone](round-61/iphone-r61-verify-show-spectating-10.jpg) · [iPad](round-61/ipad-r61-verify-show-prompt-11.jpg) · [iPad](round-61/ipad-r61-verify-show-spectating-11.jpg) |
| B02 | Scuff | 1 | Toy Store arcade, claw controls near (−3.65, −1.75) | With ten prior wins in the save, the limit says “The claw machine is empty for today!” with fourteen capsules still visible in the tray. Beside that player, a friend can start normally. A nine-prize control also offers Play. This is the machine wording, separate from the previously reported enabled-button issue. | [PC](round-61/pc-r61-claw-cap-full-tray-0.jpg) · [PC](round-61/pc-r61-claw-cap-empty-card-0.jpg) · [Sideways iPhone](round-61/iphone-r61-claw-cap-friend-can-play-0.jpg) · [PC](round-61/pc-r61-claw-cap-nine-control-0.jpg) · [Sideways iPhone](round-61/iphone-r61-claw-cap-full-tray-1.jpg) · [Sideways iPhone](round-61/iphone-r61-claw-cap-empty-card-1.jpg) · [PC](round-61/pc-r61-claw-cap-friend-can-play-1.jpg) · [Sideways iPhone](round-61/iphone-r61-claw-cap-nine-control-1.jpg) |
| B03 | Scuff | 1 | Cozy Park Pet Show stage, view at (−34.30, 22.85) | Town pets’ coloured bows and party hats render black. In the stage model, a vertex-colour mesh has no colour attribute. Matching accessory geometry produced by the normal outfit builder kept that attribute and showed its colours on the same head in a test capture. Repeated on PC and iPad. | [PC](round-61/pc-r61-pet-show-hats-stage-0.jpg) · [PC](round-61/pc-r61-pet-show-hats-colour-control-0.jpg) · [iPad](round-61/ipad-r61-pet-show-hats-stage-1.jpg) · [iPad](round-61/ipad-r61-pet-show-hats-colour-control-1.jpg) |
| B04 | Scuff | 1 | Toy Store arcade, two players beside the claw machine (−5.20, −1.75) | Two players can pay 10 coins each and start separate attempts at the same cabinet. A third player receives both attempts and sees one trajectory. In one replay the displayed attempt switched as the tracked player left. The cabinet chooses by participant ID, so a watcher can follow one friend while seeing the other’s attempt. Reproduced with the player and second player swapped. | [Sideways iPhone](round-61/iphone-r61-claw-second-in-line-0.jpg) · [PC](round-61/pc-r61-claw-dual-first-aim-0.jpg) · [Sideways iPhone](round-61/iphone-r61-claw-dual-second-aim-0.jpg) · [iPad](round-61/ipad-r61-claw-dual-watcher-0.jpg) · [iPad](round-61/ipad-r61-claw-dual-watcher-switch-0.jpg) · [PC](round-61/pc-r61-claw-second-in-line-1.jpg) · [Sideways iPhone](round-61/iphone-r61-claw-dual-first-aim-1.jpg) · [PC](round-61/pc-r61-claw-dual-second-aim-1.jpg) · [iPad](round-61/ipad-r61-claw-dual-watcher-1.jpg) · [iPad](round-61/ipad-r61-claw-dual-watcher-switch-1.jpg) |

## Suggested fix order

1. **B01.** Shorten the prompt returned by `psTargetLabel()` to “Join or watch Pet Show” so both options fit. [js/07-designer.js](../../js/07-designer.js#L219)
2. **B02.** Name the player’s daily prize limit in `clawEmptyNote` and `clawEmpty()` so the message agrees with the full tray. [js/07-designer.js](../../js/07-designer.js#L692)
3. **B03.** Keep the already-baked outfit children intact when `psModel()` bakes the pet again, or preserve their vertex colours in `bake()`. [js/07-designer.js](../../js/07-designer.js#L244)
4. **B04.** Show whose attempt `clawWatch()` is displaying. A shared cabinet could reuse the seat-claim pattern in `clawOpen()` and `ACT.clawgo`. [js/07-designer.js](../../js/07-designer.js#L637)

## Self-review

- The new-find count excludes known train car intersections (r19 B01), known capsule clipping on a slip (r57 B01), and ranges already discussed in the Market and classroom performance reports. The renderer table still shows what this build draws.
- The local presence relay exercises the multiplayer logic in six isolated browsers. The frame timings use software rendering. Matching the requested destinations to the available map meant using the Pet Shop and farm enclosures for Zoo, the Toy Store models for train and Castle, and the Toy Store claw for Mall arcade.
- The first checkout replay tried to buy bread while the Fruit tab was visible. The repeat used the Pantry tab and verified the items and wallet against the displayed prices.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Pets West Hill | PC | 0.66 | 6.10 | 4 | 46,634 | 161 | 30 | [View](round-61/pc-perf-r61-pets-west-hill-day.jpg) |
| Pets Floor2 Capys | PC | 0.37 | 8.12 | 3 | 57,532 | 126 | 30 | [View](round-61/pc-perf-r61-pets-floor2-capys-day.jpg) |
| Zoo Hen Door Rise | PC | 0.36 | 5.55 | 2 | 81,837 | 231 | 31 | [View](round-61/pc-perf-r61-zoo-hen-door-rise-day.jpg) |
| Train Window Side | PC | 0.77 | 5.22 | 4 | 10,364 | 47 | 32 | [View](round-61/pc-perf-r61-train-window-side-day.jpg) |
| Castle Shop Front | PC | 0.61 | 6.58 | 4 | 17,342 | 28 | 33 | [View](round-61/pc-perf-r61-castle-shop-front-day.jpg) |
| Market Street Low Corner | PC | 0.15 | 6.72 | 1 | 278,882 | 211 | 47 | [View](round-61/pc-perf-r61-market-street-low-corner-day.jpg) |
| Market Exit Back View | PC | 1.08 | 5.57 | 6 | 33,586 | 39 | 49 | [View](round-61/pc-perf-r61-market-exit-back-view-day.jpg) |
| Arcade Claw Roof | PC | 2.59 | 5.02 | 13 | 15,040 | 37 | 51 | [View](round-61/pc-perf-r61-arcade-claw-roof-day.jpg) |
| School Middle Floor | PC | 1.75 | 5.13 | 9 | 5,936 | 32 | 58 | [View](round-61/pc-perf-r61-school-middle-floor-night.jpg) |
| Park Swing Winter Back | PC | 0.24 | 12.25 | 3 | 558,858 | 403 | 73 | [View](round-61/pc-perf-r61-park-swing-winter-back-night.jpg) |
| Club Round Table | PC | 1.1 | 5.47 | 6 | 42,100 | 431 | 89 | [View](round-61/pc-perf-r61-club-round-table-day.jpg) |
| Pets Floor3 Bear | iPad | 0.88 | 5.67 | 5 | 51,212 | 76 | 29 | [View](round-61/ipad-perf-r61-pets-floor3-bear-night.jpg) |
| Train Platform Low | iPad | 1.95 | 5.12 | 10 | 16,982 | 25 | 31 | [View](round-61/ipad-perf-r61-train-platform-low-night.jpg) |
| Market Freezer Aisle | iPad | 3.1 | 5.17 | 16 | 8,412 | 15 | 32 | [View](round-61/ipad-perf-r61-market-freezer-aisle-night.jpg) |
| Arcade Claw Chute | iPad | 1.84 | 5.43 | 10 | 10,542 | 54 | 33 | [View](round-61/ipad-perf-r61-arcade-claw-chute-night.jpg) |
| School Front | iPad | 0.9 | 5.53 | 5 | 119,147 | 71 | 38 | [View](round-61/ipad-perf-r61-school-front-night.jpg) |
| School Hall Trophies | iPad | 3.63 | 5.23 | 19 | 4,498 | 15 | 40 | [View](round-61/ipad-perf-r61-school-hall-trophies-night.jpg) |
| School English Desk | iPad | 1.76 | 5.12 | 9 | 1,548 | 18 | 45 | [View](round-61/ipad-perf-r61-school-english-desk-night.jpg) |
| Park Slide Winter Rail | iPad | 0.63 | 6.30 | 4 | 303,940 | 206 | 53 | [View](round-61/ipad-perf-r61-park-slide-winter-rail-night.jpg) |
| Club Back Bar | iPad | 1.7 | 5.28 | 9 | 29,272 | 92 | 66 | [View](round-61/ipad-perf-r61-club-back-bar-night.jpg) |
| Pets Floor2 Ducks | Sideways iPhone | 2.29 | 5.25 | 12 | 32,892 | 109 | 29 | [View](round-61/iphone-perf-r61-pets-floor2-ducks-night.jpg) |
| Pets Floor3 Seal | Sideways iPhone | 1.73 | 5.22 | 9 | 53,220 | 190 | 32 | [View](round-61/iphone-perf-r61-pets-floor3-seal-night.jpg) |
| Train Aisle Low | Sideways iPhone | 6.19 | 5.33 | 33 | 2,196 | 25 | 33 | [View](round-61/iphone-perf-r61-train-aisle-low-night.jpg) |
| Castle Shop Lower | Sideways iPhone | 3.38 | 5.33 | 18 | 15,078 | 16 | 34 | [View](round-61/iphone-perf-r61-castle-shop-lower-night.jpg) |
| Market Street Facing Crossing | Sideways iPhone | 0.28 | 10.53 | 3 | 275,859 | 158 | 55 | [View](round-61/iphone-perf-r61-market-street-facing-crossing-night.jpg) |
| Market Street Front Toyshop | Sideways iPhone | 0.74 | 5.42 | 4 | 133,221 | 72 | 55 | [View](round-61/iphone-perf-r61-market-street-front-toyshop-night.jpg) |
| Market Shelves Floor | Sideways iPhone | 2.19 | 5.48 | 12 | 27,558 | 15 | 57 | [View](round-61/iphone-perf-r61-market-shelves-floor-night.jpg) |
| Arcade Checkout | Sideways iPhone | 2.35 | 5.12 | 12 | 24,674 | 68 | 60 | [View](round-61/iphone-perf-r61-arcade-checkout-night.jpg) |
| School Math Aisle | Sideways iPhone | 4.12 | 5.10 | 21 | 3,120 | 20 | 65 | [View](round-61/iphone-perf-r61-school-math-aisle-night.jpg) |
| School History Board | Sideways iPhone | 4.68 | 5.13 | 24 | 3,226 | 17 | 69 | [View](round-61/iphone-perf-r61-school-history-board-night.jpg) |
| Park Fountain Reflections | Sideways iPhone | 0.32 | 6.18 | 2 | 395,174 | 305 | 85 | [View](round-61/iphone-perf-r61-park-fountain-reflections-night.jpg) |
| Club Darts Lane | Sideways iPhone | 4.12 | 5.10 | 21 | 2,388 | 21 | 89 | [View](round-61/iphone-perf-r61-club-darts-lane-night.jpg) |

The largest camera sample was **Park Swing Winter Back** on PC, with **558,858 triangles and 403 draws**. [Heaviest view](round-61/pc-perf-r61-park-swing-winter-back-night.jpg)

The three slowest software-rendered samples were Market Street Low Corner (PC, 0.15 FPS), Park Swing Winter Back (PC, 0.24 FPS), Market Street Facing Crossing (Sideways iPhone, 0.28 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 554,462 from city, 47,308 from hills and far trees, 25,413 from holiday decorations and Santa, 23,596 from farm static. The main frustum included about 315,095 shadow-caster triangles. Its 20 glow or transparent meshes contributed about 1,726 triangles.

### Geometry candidates

- **Exhibits and farm.** Keep near animal silhouettes. Compare fewer segments on small bowls, rail caps and distant animals. Cull occluded fixtures by exhibit rather than removing the visible rail or its shadow.
- **Toy Store train, castle and arcade.** Keep the train moving pieces and the claw tray independent of the static room. Try fewer segments on the capsule underside and rail cross-section and remove fully covered faces under the castle stand.
- **Market Street and school.** Test narrower spans for long street meshes, particularly those hiding behind the Market. Classroom trim can drop faces that meet against the wall. Keep papers and the pupil hit shapes independent for the teacher view.
- **Playground and club.** Trim unseen underside joins on the platform and combine repeated static fence parts. Leave moving swing hangers, club characters and their animations separate. Compare the snow and evening shadows in any visual test.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Pets West Hill · PC · 46,634 triangles</summary>

View `pets` (-3.10, 0.33) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,434 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-pets-west-hill-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,900 | 1 | 21,900 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,040 | 1 | 9,040 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,286 | 1 | 4,286 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,610 | 1 | 2,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bunny / buildActors · Sphere outline | 0.18 × 0.18 × 0.18 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bunny / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor2 Capys · PC · 57,532 triangles</summary>

View `pets` (-4.90, -1.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,062 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-pets-floor2-capys-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,122 | 1 | 17,122 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,980 | 1 | 7,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Zoo Hen Door Rise · PC · 81,837 triangles</summary>

View `city` (-138.60, -102.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,548 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-zoo-hen-door-rise-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,504 | 1 | 5,504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 2,699 | 1 | 2,699 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 2,699 | 1 | 2,699 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Train Window Side · PC · 10,364 triangles</summary>

View `toys` (1.80, 3.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,862 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-train-window-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / updateTrain, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 5,170 | 1 | 5,170 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / updateTrain, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 3,026 | 1 | 3,026 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / updateTrain scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / updateTrain scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / updateTrain, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / updateTrain scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / updateTrain scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / updateTrain, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Castle Shop Front · PC · 17,342 triangles</summary>

View `toys` (1.30, -0.17) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,730 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-castle-shop-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,402 | 1 | 9,402 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,226 | 1 | 6,226 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildFurn scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildFurn scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / buildFurn, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildToyStore / buildFurn scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Street Low Corner · PC · 278,882 triangles</summary>

View `city` (13.65, -7.41) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 147,986 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-market-street-low-corner-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,996 | 1 | 16,996 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,996 | 1 | 16,996 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 8,498 | 1 | 8,498 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,470 | 1 | 8,470 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Exit Back View · PC · 33,586 triangles</summary>

View `market` (1.72, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,964 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-market-exit-back-view-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,232 | 1 | 19,232 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,504 | 1 | 12,504 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMarket scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMarket scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMarket scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Claw Roof · PC · 15,040 triangles</summary>

View `toys` (-3.60, -0.78) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,218 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-arcade-claw-roof-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildClaw, batch 1 · baked mesh | 0.06 × 0.06 × 1.05 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | moving claw / buildClaw · Sphere outline | 0.07 × 0.07 × 0.07 | 80 | 1 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | moving claw / buildClaw · Sphere | 0.06 × 0.06 × 0.06 | 80 | 1 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildToyStore / buildClaw, batch 0 · baked mesh | 0.96 × 1.08 × 1.04 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Middle Floor · PC · 5,936 triangles</summary>

View `school` (-0.67, -0.32) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,876 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/pc-perf-r61-school-middle-floor-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Maple / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Park Swing Winter Back · PC · 558,858 triangles</summary>

View `city` (-28.78, 39.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 315,095 shadow-caster triangles. 20 transparent or glow meshes with 1,726 triangles. [Screenshot](round-61/pc-perf-r61-park-swing-winter-back-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,144 | 1 | 18,144 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,342 | 1 | 16,342 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,620 | 1 | 14,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,982 | 1 | 13,982 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,985 | 1 | 9,985 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,985 | 1 | 9,985 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,874 | 1 | 9,874 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Club Round Table · PC · 42,100 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,492 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-61/pc-perf-r61-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pets Floor3 Bear · iPad · 51,212 triangles</summary>

View `pets` (-3.86, -1.16) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/ipad-perf-r61-pets-floor3-bear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Train Platform Low · iPad · 16,982 triangles</summary>

View `toys` (3.65, 3.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/ipad-perf-r61-train-platform-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / updateTrain, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / updateTrain, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / updateTrain, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / updateTrain, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Market Freezer Aisle · iPad · 8,412 triangles</summary>

View `market` (4.38, -1.34) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,636 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/ipad-perf-r61-market-freezer-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 4,700 | 1 | 4,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Arcade Claw Chute · iPad · 10,542 triangles</summary>

View `toys` (-3.70, -2.05) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,610 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/ipad-perf-r61-arcade-claw-chute-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>School Front · iPad · 119,147 triangles</summary>

View `city` (-24.80, -53.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 82,862 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-61/ipad-perf-r61-school-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 18,014 | 1 | 18,014 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 7,496 | 1 | 7,496 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 7,390 | 1 | 7,390 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,100 | 1 | 7,100 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,100 | 1 | 7,100 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 5,462 | 1 | 5,462 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,928 | 1 | 4,928 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>School Hall Trophies · iPad · 4,498 triangles</summary>

View `school` (-3.15, 2.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,916 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/ipad-perf-r61-school-hall-trophies-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>School English Desk · iPad · 1,548 triangles</summary>

View `cl_english` (1.45, -1.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,360 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/ipad-perf-r61-school-english-desk-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Park Slide Winter Rail · iPad · 303,940 triangles</summary>

View `city` (-37.10, 34.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 204,515 shadow-caster triangles. 5 transparent or glow meshes with 862 triangles. [Screenshot](round-61/ipad-perf-r61-park-slide-winter-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,280 | 1 | 8,280 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,174 | 1 | 8,174 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 7,976 | 1 | 7,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 7,710 | 1 | 7,710 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Back Bar · iPad · 29,272 triangles</summary>

View `mafia` (8.55, 0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,416 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-61/ipad-perf-r61-club-back-bar-night.jpg)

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
<summary>Pets Floor2 Ducks · Sideways iPhone · 32,892 triangles</summary>

View `pets` (4.67, -1.56) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,050 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/iphone-perf-r61-pets-floor2-ducks-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 18,358 | 1 | 18,358 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,596 | 1 | 8,596 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,584 | 1 | 1,584 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / pen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 876 | 1 | 876 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere | 0.34 × 0.34 × 0.33 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Seal · Sideways iPhone · 53,220 triangles</summary>

View `pets` (-2.67, -2.85) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,422 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/iphone-perf-r61-pets-floor3-seal-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pen, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,032 | 1 | 23,032 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pen, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,672 | 1 | 9,672 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pen, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,586 | 1 | 4,586 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / pen, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,838 | 1 | 2,838 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Train Aisle Low · Sideways iPhone · 2,196 triangles</summary>

View `toys` (2.30, 2.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,214 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/iphone-perf-r61-train-aisle-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / updateTrain, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / updateTrain, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / updateTrain, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 224 | 1 | 224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / updateTrain, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Shop Lower · Sideways iPhone · 15,078 triangles</summary>

View `toys` (0.45, 0.42) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/iphone-perf-r61-castle-shop-lower-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 8,630 | 1 | 8,630 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,694 | 1 | 5,694 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildFurn, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Market Street Facing Crossing · Sideways iPhone · 275,859 triangles</summary>

View `city` (20.50, -8.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 162,882 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-61/iphone-perf-r61-market-street-facing-crossing-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,284 | 1 | 9,284 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,944 | 1 | 8,944 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street Front Toyshop · Sideways iPhone · 133,221 triangles</summary>

View `city` (53.60, -30.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 93,181 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-61/iphone-perf-r61-market-street-front-toyshop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Market Shelves Floor · Sideways iPhone · 27,558 triangles</summary>

View `market` (-3.85, -0.35) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/iphone-perf-r61-market-shelves-floor-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 16,688 | 1 | 16,688 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 10,116 | 1 | 10,116 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Arcade Checkout · Sideways iPhone · 24,674 triangles</summary>

View `toys` (-3.30, 2.30) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/iphone-perf-r61-arcade-checkout-night.jpg)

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
<summary>School Math Aisle · Sideways iPhone · 3,120 triangles</summary>

View `cl_math` (-2.85, 2.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,436 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/iphone-perf-r61-school-math-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 1,128 | 1 | 1,128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>School History Board · Sideways iPhone · 3,226 triangles</summary>

View `cl_history` (0.35, 2.35) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,662 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-61/iphone-perf-r61-school-history-board-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 1,340 | 1 | 1,340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 896 | 1 | 896 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Park Fountain Reflections · Sideways iPhone · 395,174 triangles</summary>

View `city` (-18.70, 15.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 228,300 shadow-caster triangles. 7 transparent or glow meshes with 886 triangles. [Screenshot](round-61/iphone-perf-r61-park-fountain-reflections-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,080 | 1 | 15,080 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,280 | 1 | 12,280 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 12,130 | 1 | 12,130 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,388 triangles</summary>

View `mafia` (8.80, -7.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-61/iphone-perf-r61-club-darts-lane-night.jpg)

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

40 day views and 40 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Arcade Checkout | [Day](round-61/pc-r61-walk-arcade-checkout-day.jpg) | [Night](round-61/pc-r61-walk-arcade-checkout-night.jpg) |
| Arcade Claw Chute | [Day](round-61/pc-r61-walk-arcade-claw-chute-day.jpg) | [Night](round-61/pc-r61-walk-arcade-claw-chute-night.jpg) |
| Arcade Claw Roof | [Day](round-61/pc-r61-walk-arcade-claw-roof-day.jpg) | [Night](round-61/pc-r61-walk-arcade-claw-roof-night.jpg) |
| Castle Shop Front | [Day](round-61/pc-r61-walk-castle-shop-front-day.jpg) | [Night](round-61/pc-r61-walk-castle-shop-front-night.jpg) |
| Castle Shop Lower | [Day](round-61/pc-r61-walk-castle-shop-lower-day.jpg) | [Night](round-61/pc-r61-walk-castle-shop-lower-night.jpg) |
| Castle Shop Side | [Day](round-61/pc-r61-walk-castle-shop-side-day.jpg) | [Night](round-61/pc-r61-walk-castle-shop-side-night.jpg) |
| Club Back Bar | [Day](round-61/pc-r61-walk-club-back-bar-day.jpg) | [Night](round-61/pc-r61-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-61/pc-r61-walk-club-darts-lane-day.jpg) | [Night](round-61/pc-r61-walk-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-61/pc-r61-walk-club-round-table-day.jpg) | [Night](round-61/pc-r61-walk-club-round-table-night.jpg) |
| Market Exit Back View | [Day](round-61/pc-r61-walk-market-exit-back-view-day.jpg) | [Night](round-61/pc-r61-walk-market-exit-back-view-night.jpg) |
| Market Freezer Aisle | [Day](round-61/pc-r61-walk-market-freezer-aisle-day.jpg) | [Night](round-61/pc-r61-walk-market-freezer-aisle-night.jpg) |
| Market Shelves Floor | [Day](round-61/pc-r61-walk-market-shelves-floor-day.jpg) | [Night](round-61/pc-r61-walk-market-shelves-floor-night.jpg) |
| Market Street Facing Crossing | [Day](round-61/pc-r61-walk-market-street-facing-crossing-day.jpg) | [Night](round-61/pc-r61-walk-market-street-facing-crossing-night.jpg) |
| Market Street Front Toyshop | [Day](round-61/pc-r61-walk-market-street-front-toyshop-day.jpg) | [Night](round-61/pc-r61-walk-market-street-front-toyshop-night.jpg) |
| Market Street Low Corner | [Day](round-61/pc-r61-walk-market-street-low-corner-day.jpg) | [Night](round-61/pc-r61-walk-market-street-low-corner-night.jpg) |
| Market Street Opposite | [Day](round-61/pc-r61-walk-market-street-opposite-day.jpg) | [Night](round-61/pc-r61-walk-market-street-opposite-night.jpg) |
| Park Fountain Reflections | [Day](round-61/pc-r61-walk-park-fountain-reflections-day.jpg) | [Night](round-61/pc-r61-walk-park-fountain-reflections-night.jpg) |
| Park Slide Winter Rail | [Day](round-61/pc-r61-walk-park-slide-winter-rail-day.jpg) | [Night](round-61/pc-r61-walk-park-slide-winter-rail-night.jpg) |
| Park Swing Winter Back | [Day](round-61/pc-r61-walk-park-swing-winter-back-day.jpg) | [Night](round-61/pc-r61-walk-park-swing-winter-back-night.jpg) |
| Pets Floor2 Capys | [Day](round-61/pc-r61-walk-pets-floor2-capys-day.jpg) | [Night](round-61/pc-r61-walk-pets-floor2-capys-night.jpg) |
| Pets Floor2 Ducks | [Day](round-61/pc-r61-walk-pets-floor2-ducks-day.jpg) | [Night](round-61/pc-r61-walk-pets-floor2-ducks-night.jpg) |
| Pets Floor3 Bear | [Day](round-61/pc-r61-walk-pets-floor3-bear-day.jpg) | [Night](round-61/pc-r61-walk-pets-floor3-bear-night.jpg) |
| Pets Floor3 Seal | [Day](round-61/pc-r61-walk-pets-floor3-seal-day.jpg) | [Night](round-61/pc-r61-walk-pets-floor3-seal-night.jpg) |
| Pets West Hill | [Day](round-61/pc-r61-walk-pets-west-hill-day.jpg) | [Night](round-61/pc-r61-walk-pets-west-hill-night.jpg) |
| School East Threshold | [Day](round-61/pc-r61-walk-school-east-threshold-day.jpg) | [Night](round-61/pc-r61-walk-school-east-threshold-night.jpg) |
| School English Desk | [Day](round-61/pc-r61-walk-school-english-desk-day.jpg) | [Night](round-61/pc-r61-walk-school-english-desk-night.jpg) |
| School Entry Inside | [Day](round-61/pc-r61-walk-school-entry-inside-day.jpg) | [Night](round-61/pc-r61-walk-school-entry-inside-night.jpg) |
| School Front | [Day](round-61/pc-r61-walk-school-front-day.jpg) | [Night](round-61/pc-r61-walk-school-front-night.jpg) |
| School Hall Trophies | [Day](round-61/pc-r61-walk-school-hall-trophies-day.jpg) | [Night](round-61/pc-r61-walk-school-hall-trophies-night.jpg) |
| School History Board | [Day](round-61/pc-r61-walk-school-history-board-day.jpg) | [Night](round-61/pc-r61-walk-school-history-board-night.jpg) |
| School Math Aisle | [Day](round-61/pc-r61-walk-school-math-aisle-day.jpg) | [Night](round-61/pc-r61-walk-school-math-aisle-night.jpg) |
| School Middle Floor | [Day](round-61/pc-r61-walk-school-middle-floor-day.jpg) | [Night](round-61/pc-r61-walk-school-middle-floor-night.jpg) |
| School Side Window | [Day](round-61/pc-r61-walk-school-side-window-day.jpg) | [Night](round-61/pc-r61-walk-school-side-window-night.jpg) |
| Train Aisle Low | [Day](round-61/pc-r61-walk-train-aisle-low-day.jpg) | [Night](round-61/pc-r61-walk-train-aisle-low-night.jpg) |
| Train End On | [Day](round-61/pc-r61-walk-train-end-on-day.jpg) | [Night](round-61/pc-r61-walk-train-end-on-night.jpg) |
| Train Platform Low | [Day](round-61/pc-r61-walk-train-platform-low-day.jpg) | [Night](round-61/pc-r61-walk-train-platform-low-night.jpg) |
| Train Window Side | [Day](round-61/pc-r61-walk-train-window-side-day.jpg) | [Night](round-61/pc-r61-walk-train-window-side-night.jpg) |
| Zoo Hen Door Rise | [Day](round-61/pc-r61-walk-zoo-hen-door-rise-day.jpg) | [Night](round-61/pc-r61-walk-zoo-hen-door-rise-night.jpg) |
| Zoo Lamb Trough | [Day](round-61/pc-r61-walk-zoo-lamb-trough-day.jpg) | [Night](round-61/pc-r61-walk-zoo-lamb-trough-night.jpg) |
| Zoo Piglet Fence | [Day](round-61/pc-r61-walk-zoo-piglet-fence-day.jpg) | [Night](round-61/pc-r61-walk-zoo-piglet-fence-night.jpg) |
