# Cozy Town Bug Hunt · Round 71

Tested **2026120801**, `claude/hunt-fixes` at `fae7650b`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, eligible job bookings, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 0 scuff · 1 not working.

## VERIFY

### r70 B01 · Homework Answer key contrast

Open Answer key while grading a real daytime lesson. The requested foreground is `#167a45` on `#e3f8ec`. At these colours the contrast would be 4.84:1.

| Profile | Theme and lesson | Foreground / background | Contrast | Result | Evidence |
| --- | --- | --- | --- | --- | --- |
| Sideways iPhone | Dark · Math | `#1f9a57` / `#e3f8ec` | 3.25:1 | Still open on tested build | [Sideways iPhone](round-71/iphone-r71-school-answer-key-math-dark.jpg) |
| Sideways iPhone | Light · History | `#1f9a57` / `#e3f8ec` | 3.25:1 | Still open on tested build | [Sideways iPhone](round-71/iphone-r71-school-answer-key-history-light.jpg) |
| iPad | Light · Math | `#1f9a57` / `#e3f8ec` | 3.25:1 | Still open on tested build | [iPad](round-71/ipad-r71-school-answer-key-math-light.jpg) |
| iPad | Dark · Math | `#1f9a57` / `#e3f8ec` | 3.25:1 | Still open on tested build | [iPad](round-71/ipad-r71-school-answer-key-math-dark.jpg) |

The requested change was absent from the pinned build. These four measurements are a recheck of the existing issue and do not enter the new-finding count. [css/style-1.css](https://github.com/cute-games/cozy-town/blob/fae7650bc1ba8679c1dd347726450aad4b829f9f/css/style-1.css#L434)

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Town won in round 4. 11/11 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Ash voted out (not Mafia) · 👻 Round 2, night: Tony Meatball was caught · 🗳️ Round 2, vote: Fern voted out (Mafia!) · 🩺 Round 3, night: the Doctor saved someone · 👻 Round 4, night: Gina Gelato was caught · 🗳️ Round 4, vote: Pip voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-71/iphone-r71-mafia-1-Fern-result.jpg) · [iPad](round-71/ipad-r71-mafia-1-Pip-result.jpg) · [iPad](round-71/ipad-r71-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Big Sal was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (not Mafia) · 👻 Round 2, night: Fern was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-71/iphone-r71-mafia-2-Fern-result.jpg) · [iPad](round-71/ipad-r71-mafia-2-Pip-result.jpg) · [iPad](round-71/ipad-r71-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Eliminated player | No | 🎩 Mafia · 👻 Ghost: watch |
| Night | Doctor | No | 🩺You are the Doctor!Each night, pick someone to protect (yourself too). |
| Night | Detective | No | 🔍 Detective · 👆 Tap who to check |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-71/ipad-r71-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-71/iphone-r71-mafia-2-Fern-eyes.jpg) · [iPad](round-71/ipad-r71-mafia-1-Ash-ghost-vote.jpg) · [Sideways iPhone](round-71/iphone-r71-mafia-1-Fern-ghost-vote.jpg) · [iPad](round-71/ipad-r71-mafia-1-Pip-night-body.jpg) · [iPad](round-71/ipad-r71-mafia-1-Pip-vote-body.jpg) · [iPad](round-71/ipad-r71-mafia-2-Ash-night-body.jpg) · [iPad](round-71/ipad-r71-mafia-2-Pip-night-body.jpg) · [Sideways iPhone](round-71/iphone-r71-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-71/iphone-r71-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-71/iphone-r71-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-71/iphone-r71-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The players used the door 31 action at the Apartments by the park before sitting at the Mafia table. [Sideways iPhone](round-71/iphone-r71-door31-player.jpg)

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Pet Shop counter | Bought pet food and a ball through their own shop tabs, adopted Pudding and checked the friend’s view of the new kitten. | [iPad](round-71/ipad-r71-pet-shop-paid.jpg) · [iPad](round-71/ipad-r71-pet-shop-adopt-paid.jpg) · [Sideways iPhone](round-71/iphone-r71-pet-shop-adopt-watch.jpg) |
| Pet Shop levels | Walked both ramps with movement controls. Captures include the last steps and arrivals on floors 2 and 3, with watcher views. | [iPad](round-71/ipad-r71-pet-stairs-west-start.jpg) · [Sideways iPhone](round-71/iphone-r71-pet-stairs-west-start-watcher.jpg) · [iPad](round-71/ipad-r71-pet-stairs-west-top.jpg) · [Sideways iPhone](round-71/iphone-r71-pet-stairs-west-top-watcher.jpg) · [iPad](round-71/ipad-r71-pet-stairs-west-arrival.jpg) · [Sideways iPhone](round-71/iphone-r71-pet-stairs-west-arrival-watcher.jpg) · [iPad](round-71/ipad-r71-pet-stairs-east-start.jpg) · [Sideways iPhone](round-71/iphone-r71-pet-stairs-east-start-watcher.jpg) · [iPad](round-71/ipad-r71-pet-stairs-east-top.jpg) · [Sideways iPhone](round-71/iphone-r71-pet-stairs-east-top-watcher.jpg) · [iPad](round-71/ipad-r71-pet-stairs-east-arrival.jpg) · [Sideways iPhone](round-71/iphone-r71-pet-stairs-east-arrival-watcher.jpg) |
| Shared Pet Show | Two players entered with their pets, each used all three NOW controls, and both reached their paid result cards. Mochi took second and Waffles took third. | [iPad](round-71/ipad-r71-show-live-aim-0.jpg) · [iPad](round-71/ipad-r71-show-live-aim-1.jpg) · [iPad](round-71/ipad-r71-show-live-aim-2.jpg) · [Sideways iPhone](round-71/iphone-r71-show-live-aim-0.jpg) · [Sideways iPhone](round-71/iphone-r71-show-live-aim-1.jpg) · [Sideways iPhone](round-71/iphone-r71-show-live-aim-2.jpg) · [iPad](round-71/ipad-r71-show-live-paid.jpg) · [Sideways iPhone](round-71/iphone-r71-show-live-paid.jpg) |
| Apartments by the park | Took the stairs across all three floors, going up and down. The late turn still briefly faces an enclosed panel on the up flights. After the fade, the camera faces an open hall. Captures include the watcher view on arrival. | [Sideways iPhone](round-71/iphone-r71-apartment-up-2-last-step.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-up-2-top-turn.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-up-2-arrival.jpg) · [iPad](round-71/ipad-r71-apartment-up-2-watcher.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-up-3-last-step.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-up-3-top-turn.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-up-3-arrival.jpg) · [iPad](round-71/ipad-r71-apartment-up-3-watcher.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-down-2-last-step.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-down-2-top-turn.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-down-2-arrival.jpg) · [iPad](round-71/ipad-r71-apartment-down-2-watcher.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-down-1-last-step.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-down-1-top-turn.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-down-1-arrival.jpg) · [iPad](round-71/ipad-r71-apartment-down-1-watcher.jpg) |
| Apartment homes | Knocked at flat 11 and entered the booked Designer flat 24 through its normal door. | [iPad](round-71/ipad-r71-apartment-flat11-watcher.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-flat11-knock.jpg) · [Sideways iPhone](round-71/iphone-r71-apartment-flat24-inside.jpg) |
| Santa and Christmas square | The first talk awarded 232 coins and the repeat awarded 0. The patrol photographed the tree, gifts and square in winter snow at night. | [iPad](round-71/ipad-r71-santa-watches.jpg) · [Sideways iPhone](round-71/iphone-r71-santa-first.jpg) · [Sideways iPhone](round-71/iphone-r71-santa-repeat.jpg) · [Sideways iPhone](round-71/iphone-r71-xmas-winter-garden.jpg) · [PC](round-71/pc-r71-walked-xmas-tree-path-1.jpg) · [PC](round-71/pc-r71-walked-xmas-tree-path-2.jpg) |
| Toy Store claw | Both players took turns paying and using the Stop and Drop controls. The watcher’s tray went from 14 to 13 capsules at the lift, then back to 14 after the slip or win. Done cleared the held capsule. | [iPad](round-71/ipad-r71-claw-verify-two-local-players-slip-before.jpg) · [iPad](round-71/ipad-r71-claw-verify-two-local-players-slip-lift.jpg) · [Sideways iPhone](round-71/iphone-r71-claw-verify-two-local-players-slip-player-lift.jpg) · [iPad](round-71/ipad-r71-claw-verify-two-local-players-slip-settled.jpg) · [Sideways iPhone](round-71/iphone-r71-claw-verify-two-local-players-slip-result.jpg) · [iPad](round-71/ipad-r71-claw-verify-two-local-players-slip-after-done.jpg) · [Sideways iPhone](round-71/iphone-r71-claw-verify-two-local-players-win-before.jpg) · [Sideways iPhone](round-71/iphone-r71-claw-verify-two-local-players-win-lift.jpg) · [iPad](round-71/ipad-r71-claw-verify-two-local-players-win-player-lift.jpg) · [Sideways iPhone](round-71/iphone-r71-claw-verify-two-local-players-win-settled.jpg) · [iPad](round-71/ipad-r71-claw-verify-two-local-players-win-result.jpg) · [Sideways iPhone](round-71/iphone-r71-claw-verify-two-local-players-win-after-done.jpg) |
| Velvet Room and Back Bar | Opened the bar menu and ordered with a watcher. Played the darts lanes and reached the score view. | [Sideways iPhone](round-71/iphone-r71-velvet-dance-availability.jpg) · [Sideways iPhone](round-71/iphone-r71-bar-menu47.jpg) · [Sideways iPhone](round-71/iphone-r71-bar-order47.jpg) · [iPad](round-71/ipad-r71-bar-serve-watcher47.jpg) · [Sideways iPhone](round-71/iphone-r71-darts-coolmath-finish.jpg) · [iPad](round-71/ipad-r71-darts-coolmath-watcher.jpg) |
| Pets, phone and dance | Opened pet care and used its actions. Opened Map, Contacts, Messages and Vet. The watcher saw the phone-use pose and phone badge. Played the home duet to the results on both profiles. | [Sideways iPhone](round-71/iphone-r71-pet-care-action.jpg) · [iPad](round-71/ipad-r71-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-71/iphone-r71-phone-map-iphone.jpg) · [iPad](round-71/ipad-r71-dance-duet-active.jpg) · [iPad](round-71/ipad-r71-dance-duet-result.jpg) · [Sideways iPhone](round-71/iphone-r71-dance-duet-active.jpg) · [Sideways iPhone](round-71/iphone-r71-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 4.7 m. The watcher saw alternating arm and leg swing with peaks of 0.43 and 0.54 radians, and 3.1 cm of body-height travel. The avatar turned with the player and kept swinging after the turn. [View](round-71/r71-side-player-iphone.webm) · [iPad](round-71/ipad-r71-r38-side-player-iphone-00.jpg) · [iPad](round-71/ipad-r71-r38-side-player-iphone-04.jpg) · [iPad](round-71/ipad-r71-r38-side-player-iphone-08.jpg) · [iPad](round-71/ipad-r71-r38-side-player-iphone-12.jpg) · [iPad](round-71/ipad-r71-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Cozy Park Pet Show · entry at (−34.30, 22.85), shared stage at (−32.90, 22.60) | Join a shared Pet Show with a pet, as host or as the friend who joins. The countdown and stage cards have no Leave or Close, and Escape leaves the same locked card open. A player who changes their mind has to wait for the result card. The sampled show took 217 seconds from joining to the first exit. | [iPad](round-71/ipad-r71-show-participant-no-exit-host.jpg) · [Sideways iPhone](round-71/iphone-r71-show-participant-no-exit-joined.jpg) · [iPad](round-71/ipad-r71-show-participant-no-exit-host-stage.jpg) · [Sideways iPhone](round-71/iphone-r71-show-participant-no-exit-joined-stage.jpg) |

## Suggested fix order

1. **C01.** Add Leave with a short confirmation for active contestants in the locked countdown and stage cards. Reuse the spectator exit path where possible and keep the remaining contestants’ timeline advancing. [psWaitCard](https://github.com/cute-games/cozy-town/blob/fae7650bc1ba8679c1dd347726450aad4b829f9f/js/07-designer.js#L314) · [psLv and ACT.psleave](https://github.com/cute-games/cozy-town/blob/fae7650bc1ba8679c1dd347726450aad4b829f9f/js/07-designer.js#L388)

## Self-review

- Six isolated profiles used the game’s normal presence receiver with a local relay. Mafia cameras drew on demand so the six clients could share the host. The game timers used elapsed time. The lag pass used a separate continuously rendered client.
- Follow-up local replays checked interactions when the initial scripted route selected the wrong target or missed a control. The evidence records which controls and views completed.
- The six-client run captured no browser console errors.
- Checked the answer-key colours from computed styles on four fresh paper views. Confirmed the pupils’ marking controls still worked. Kept the recheck out of the round’s new findings.
- Tried leaving the shared Pet Show as the host and as the invited contestant. Recorded each profile’s controls and tested Escape in the countdown and on the stage.
- Measured the Pet Show picker’s pale judge tiles and the countdown’s pale player row. Text resolved to dark purple on both themes, so these contrast candidates were dropped. [Dark judge picker](round-71/iphone-r71-show-picker-judges-dark.jpg) · [Light judge picker](round-71/iphone-r71-show-picker-judges-light.jpg)
- The initial Pet Shop route tried buying a ball while Food was selected. The replay used the Toys tab first. The same route’s first Pet Show retry used an old prompt, and the fresh replay used the current entry.
- Earlier reports cover the apartments stair-end wall and the Toy Store’s two independent attempts on one cabinet. Those rows are excluded from this round’s counts. [Apartment stairs](round-23.md) · [Claw occupancy](round-61.md)
- The claw replays used the regular Play, Stop and Drop controls. The slip and win outcomes were set in the local test page so both watcher states could be observed.
- Walked toward two Christmas gift boxes with regular controls. Both approaches stopped at the boxes while the watcher remained outside. That repeat of the old gift-collision issue stayed outside the count. [North side](round-71/iphone-r71-gift-north-stopped-watcher.jpg) · [South side](round-71/ipad-r71-gift-south-stopped-watcher.jpg)

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| School Math Homework Room | Sideways iPhone | 3.42 | 5.55 | 19 | 2,800 | 16 | 35 | [View](round-71/iphone-perf-r71-school-math-homework-room-day.jpg) |
| Flat 24 Designer | Sideways iPhone | 2.09 | 5.27 | 11 | 1,262 | 30 | 39 | [View](round-71/iphone-perf-r71-flat-24-designer-day.jpg) |
| Pet Shop Front From Stairs | PC | 0.26 | 7.75 | 2 | 189,580 | 165 | 37 | [View](round-71/pc-perf-r71-pet-shop-front-from-stairs-day.jpg) |
| Pets Floor1 Kennel Back | PC | 1.68 | 5.97 | 10 | 26,410 | 59 | 37 | [View](round-71/pc-perf-r71-pets-floor1-kennel-back-day.jpg) |
| Pets Floor 2 Capys Low | PC | 1.14 | 5.27 | 6 | 32,516 | 85 | 37 | [View](round-71/pc-perf-r71-pets-floor2-capys-low-day.jpg) |
| Pets Floor3 Bear Rim | PC | 2.19 | 5.02 | 11 | 26,268 | 14 | 37 | [View](round-71/pc-perf-r71-pets-floor3-bear-rim-day.jpg) |
| Pet Show Stage Approach | PC | 0.25 | 7.98 | 2 | 285,046 | 214 | 46 | [View](round-71/pc-perf-r71-pet-show-stage-approach-day.jpg) |
| Pet Show Stage Reverse | PC | 0.25 | 7.85 | 2 | 564,758 | 487 | 67 | [View](round-71/pc-perf-r71-pet-show-stage-reverse-day.jpg) |
| Apartments Park Porch Side | PC | 0.33 | 5.98 | 2 | 175,974 | 92 | 67 | [View](round-71/pc-perf-r71-apartments-park-porch-side-day.jpg) |
| Apartments F1 Stairs From Lift | PC | 1.89 | 5.83 | 11 | 1,214 | 42 | 69 | [View](round-71/pc-perf-r71-apartments-f1-stairs-from-lift-day.jpg) |
| Apartments F2 Stairs Side | PC | 1.63 | 6.15 | 10 | 1,840 | 49 | 70 | [View](round-71/pc-perf-r71-apartments-f2-stairs-side-day.jpg) |
| Apartments F3 Left Top | PC | 1.24 | 5.67 | 7 | 1,628 | 40 | 71 | [View](round-71/pc-perf-r71-apartments-f3-left-top-day.jpg) |
| Xmas Tree East Low | PC | 0.3 | 6.70 | 2 | 367,613 | 251 | 75 | [View](round-71/pc-perf-r71-xmas-tree-east-low-night.jpg) |
| Xmas Santa Approach Wide | PC | 0.52 | 5.75 | 3 | 282,509 | 164 | 78 | [View](round-71/pc-perf-r71-xmas-santa-approach-wide-night.jpg) |
| Toys Claw Tray Top Side | PC | 0.36 | 5.58 | 2 | 13,040 | 73 | 81 | [View](round-71/pc-perf-r71-toys-claw-tray-top-side-day.jpg) |
| Club Velvet Seat Eye | PC | 0.33 | 6.08 | 2 | 39,816 | 383 | 94 | [View](round-71/pc-perf-r71-club-velvet-seat-eye-day.jpg) |
| Pets Floor1 Desk To Atrium | iPad | 0.66 | 6.10 | 4 | 72,100 | 265 | 30 | [View](round-71/ipad-perf-r71-pets-floor1-desk-to-atrium-day.jpg) |
| Pets Floor 2 Rail West Reverse | iPad | 0.97 | 5.15 | 5 | 50,746 | 196 | 32 | [View](round-71/ipad-perf-r71-pets-floor2-rail-west-reverse-day.jpg) |
| Pets Floor3 Rail East | iPad | 0.32 | 6.27 | 2 | 107,452 | 182 | 32 | [View](round-71/ipad-perf-r71-pets-floor3-rail-east-day.jpg) |
| Pet Show Stage Grass Edge | iPad | 0.47 | 6.45 | 3 | 168,056 | 126 | 32 | [View](round-71/ipad-perf-r71-pet-show-stage-grass-edge-day.jpg) |
| Pet Show Stage Side From Path | iPad | 0.17 | 5.82 | 1 | 491,901 | 373 | 56 | [View](round-71/ipad-perf-r71-pet-show-stage-side-from-path-day.jpg) |
| Apartments F1 Lift Sign | iPad | 0.94 | 6.38 | 6 | 822 | 57 | 58 | [View](round-71/ipad-perf-r71-apartments-f1-lift-sign-night.jpg) |
| Apartments by the park · floor 24 | iPad | 1.15 | 5.23 | 6 | 926 | 31 | 60 | [View](round-71/ipad-perf-r71-apartments-f2-flat-24-night.jpg) |
| Apartments F3 Velvet Door | iPad | 0.99 | 5.07 | 5 | 962 | 34 | 62 | [View](round-71/ipad-perf-r71-apartments-f3-velvet-door-night.jpg) |
| Xmas Tree West Up | iPad | 0.18 | 5.50 | 1 | 423,214 | 287 | 72 | [View](round-71/ipad-perf-r71-xmas-tree-west-up-night.jpg) |
| Xmas Winter Path Back | iPad | 0.22 | 8.97 | 2 | 328,035 | 254 | 78 | [View](round-71/ipad-perf-r71-xmas-winter-path-back-night.jpg) |
| Toys Claw From Queue | iPad | 1.24 | 5.67 | 7 | 24,142 | 64 | 82 | [View](round-71/ipad-perf-r71-toys-claw-from-queue-night.jpg) |
| Toys Castle Front Left | iPad | 2.04 | 5.40 | 11 | 7,044 | 14 | 82 | [View](round-71/ipad-perf-r71-toys-castle-front-left-night.jpg) |
| Club Back Bar To Door | iPad | 0.78 | 6.45 | 5 | 59,753 | 517 | 100 | [View](round-71/ipad-perf-r71-club-back-bar-to-door-night.jpg) |
| Pets Floor1 Toys Under Shelf | Sideways iPhone | 1.15 | 5.23 | 6 | 63,324 | 220 | 29 | [View](round-71/iphone-perf-r71-pets-floor1-toys-under-shelf-day.jpg) |
| Pets Floor1 Ramp Foot | Sideways iPhone | 1.18 | 5.10 | 6 | 44,596 | 90 | 29 | [View](round-71/iphone-perf-r71-pets-floor1-ramp-foot-day.jpg) |
| Pets Floor 2 Ramp Approach | Sideways iPhone | 0.56 | 5.32 | 3 | 126,050 | 378 | 30 | [View](round-71/iphone-perf-r71-pets-floor2-ramp-approach-day.jpg) |
| Pets Floor3 Window Corner | Sideways iPhone | 1.39 | 5.75 | 8 | 42,434 | 64 | 31 | [View](round-71/iphone-perf-r71-pets-floor3-window-corner-day.jpg) |
| Pet Show Stage Step Eye | Sideways iPhone | 0.13 | 7.55 | 1 | 318,162 | 341 | 42 | [View](round-71/iphone-perf-r71-pet-show-stage-step-eye-day.jpg) |
| Apartments F1 Hall Front | Sideways iPhone | 3.36 | 5.07 | 17 | 4,484 | 120 | 50 | [View](round-71/iphone-perf-r71-apartments-f1-hall-front-night.jpg) |
| Apartments F2 Window Back | Sideways iPhone | 1.26 | 5.55 | 7 | 1,072 | 54 | 51 | [View](round-71/iphone-perf-r71-apartments-f2-window-back-night.jpg) |
| Apartments F3 Lift Corner | Sideways iPhone | 3.46 | 5.20 | 18 | 598 | 35 | 52 | [View](round-71/iphone-perf-r71-apartments-f3-lift-corner-night.jpg) |
| Xmas Tree Under Snow | Sideways iPhone | 0.17 | 5.72 | 1 | 372,081 | 306 | 66 | [View](round-71/iphone-perf-r71-xmas-tree-under-snow-night.jpg) |
| Xmas Gift Pile Low | Sideways iPhone | 0.17 | 11.55 | 2 | 383,862 | 301 | 89 | [View](round-71/iphone-perf-r71-xmas-gift-pile-low-night.jpg) |
| Xmas Santa North Light | Sideways iPhone | 0.41 | 7.23 | 3 | 368,779 | 351 | 89 | [View](round-71/iphone-perf-r71-xmas-santa-north-light-night.jpg) |
| Xmas Square Exit To Market | Sideways iPhone | 0.22 | 9.20 | 2 | 402,140 | 286 | 93 | [View](round-71/iphone-perf-r71-xmas-square-exit-to-market-night.jpg) |
| Toys Door And Gondola | Sideways iPhone | 4.15 | 5.30 | 22 | 17,286 | 19 | 97 | [View](round-71/iphone-perf-r71-toys-door-and-gondola-night.jpg) |
| Toys Claw Chute Low | Sideways iPhone | 2.83 | 5.30 | 15 | 19,338 | 35 | 97 | [View](round-71/iphone-perf-r71-toys-claw-chute-low-night.jpg) |
| Toys Shelves Counter Back | Sideways iPhone | 5.76 | 5.03 | 29 | 2,068 | 23 | 97 | [View](round-71/iphone-perf-r71-toys-shelves-counter-back-night.jpg) |
| Club Darts Side Lane | Sideways iPhone | 2.57 | 5.07 | 13 | 2,426 | 25 | 101 | [View](round-71/iphone-perf-r71-club-darts-side-lane-night.jpg) |
| Toys Claw Aiming | Sideways iPhone | 1.54 | 5.20 | 8 | 24,290 | 65 | 102 | [View](round-71/iphone-perf-r71-toys-claw-aiming-day.jpg) |
| Pet Show Camera Active | Sideways iPhone | 0.72 | 6.90 | 5 | 344,564 | 381 | 40 | [View](round-71/iphone-perf-r71-pet-show-camera-active-day.jpg) |

The largest camera sample was **Pet Show Stage Reverse** on PC, with **564,758 triangles and 487 draws**. [Heaviest view](round-71/pc-perf-r71-pet-show-stage-reverse-day.jpg)

The three slowest software-rendered samples were Pet Show Stage Step Eye (Sideways iPhone, 0.13 FPS), Pet Show Stage Side From Path (iPad, 0.17 FPS), Xmas Tree Under Snow (Sideways iPhone, 0.17 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 522,984 from city, 45,460 from hills and far trees, 25,219 from holiday decorations and Santa, 18,788 from Tree Park. The main frustum included about 273,893 shadow-caster triangles. Its 15 glow or transparent meshes contributed about 876 triangles.

The largest draw-call sample was Club Back Bar To Door on iPad at 517 calls. Its active lights were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight, with about 16,456 main-frustum shadow-caster triangles. [Most draws](round-71/ipad-perf-r71-club-back-bar-to-door-night.jpg)

### Geometry candidates

- **Pet Shop.** Compare lower segment counts on distant items, small tub fittings and rear faces concealed by the shelves. Keep the larger pets’ silhouettes and the open atrium visible from every floor.
- **Pet Show and Christmas square.** Compare lower segment counts on small stage fittings, rear ornament faces and distant props. Keep the close costume trims, bulb silhouettes, snow, and animated light effects.
- **Apartments.** Look for compatible opaque stair and hallway fittings to batch. Keep three floor openings and their visible rails separate, and preserve the nearest window and apartment door trim.
- **Toy Store and club.** Trim concealed shelf edges and machine-cabinet contacts. Compare fewer segments on the smallest claw knobs and capsule shapes from both the aisle and close aiming camera. Keep the table, darts targets and readable signage.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh only. Matching rows can refer to the same set of copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>School Math Homework Room · Sideways iPhone · 2,800 triangles</summary>

View `cl_math` (1.45, 1.40) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,308 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-school-math-homework-room-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 1,128 | 1 | 1,128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flat 24 Designer · Sideways iPhone · 1,262 triangles</summary>

View `client` (0.00, 1.80) at 12:16. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 272 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-flat-24-designer-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / buildFurn, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop Front From Stairs · PC · 189,580 triangles</summary>

View `city` (15.21, 6.41) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 103,639 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-pet-shop-front-from-stairs-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 8,338 | 1 | 8,338 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pets Floor1 Kennel Back · PC · 26,410 triangles</summary>

View `pets` (2.40, -1.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-pets-floor1-kennel-back-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 16,718 | 1 | 16,718 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,704 | 1 | 7,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 828 | 1 | 828 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pets Floor 2 Capys Low · PC · 32,516 triangles</summary>

View `pets` (1.72, -2.25) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-pets-floor2-capys-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,354 | 1 | 19,354 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,136 | 1 | 8,136 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 732 | 1 | 732 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere | 0.34 × 0.34 × 0.33 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Bear Rim · PC · 26,268 triangles</summary>

View `pets` (2.84, -1.72) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-pets-floor3-bear-rim-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 16,718 | 1 | 16,718 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,704 | 1 | 7,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Show Stage Approach · PC · 285,046 triangles</summary>

View `city` (-31.82, 21.13) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 153,305 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-71/pc-perf-r71-pet-show-stage-approach-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,306 | 1 | 10,306 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,002 | 1 | 10,002 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Show Stage Reverse · PC · 564,758 triangles</summary>

View `city` (-39.38, 23.21) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 273,893 shadow-caster triangles. 15 transparent or glow meshes with 876 triangles. [Screenshot](round-71/pc-perf-r71-pet-show-stage-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 16,028 | 1 | 16,028 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,052 | 1 | 12,052 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Apartments Park Porch Side · PC · 175,974 triangles</summary>

View `city` (-57.30, 22.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 86,159 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-apartments-park-porch-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,171 | 1 | 17,171 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,171 | 1 | 17,171 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 11,554 | 1 | 11,554 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,036 | 1 | 10,036 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,900 | 1 | 9,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 8,668 | 1 | 8,668 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Apartments F1 Stairs From Lift · PC · 1,214 triangles</summary>

View `apt1` (-4.28, 0.39) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-apartments-f1-stairs-from-lift-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / buildCity, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / buildCity, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / buildCity, batch 0 · Cylinder | 0.84 × 0.16 × 0.84 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments F2 Stairs Side · PC · 1,840 triangles</summary>

View `apt2` (-5.73, -0.84) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-apartments-f2-stairs-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / buildCity, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor / buildCity, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor / buildCity, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor / buildCity, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartments F3 Left Top · PC · 1,628 triangles</summary>

View `apt3` (-6.64, 0.42) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-apartments-f3-left-top-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / buildCity, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor / buildCity, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor / buildCity, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor / buildCity, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor / buildCity, batch 0 · Cylinder outline | 0.48 × 0.11 × 0.48 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor / buildCity, batch 0 · Cylinder outline | 0.46 × 0.42 × 0.46 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Xmas Tree East Low · PC · 367,613 triangles</summary>

View `city` (-15.31, -12.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 207,353 shadow-caster triangles. 5 transparent or glow meshes with 778 triangles. [Screenshot](round-71/pc-perf-r71-xmas-tree-east-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,080 | 1 | 15,080 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,280 | 1 | 12,280 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,538 | 1 | 8,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,280 | 1 | 8,280 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,174 | 1 | 8,174 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Santa Approach Wide · PC · 282,509 triangles</summary>

View `city` (-15.58, -10.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 156,444 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-71/pc-perf-r71-xmas-santa-approach-wide-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 10,450 | 1 | 10,450 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 7,552 | 1 | 7,552 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Toys Claw Tray Top Side · PC · 13,040 triangles</summary>

View `toys` (-4.11, -2.45) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,370 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/pc-perf-r71-toys-claw-tray-top-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Club Velvet Seat Eye · PC · 39,816 triangles</summary>

View `mafia` (0.65, 2.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,324 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-71/pc-perf-r71-club-velvet-seat-eye-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 6,376 | 1 | 6,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 5,476 | 1 | 5,476 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pets Floor1 Desk To Atrium · iPad · 72,100 triangles</summary>

View `pets` (3.24, 0.88) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,248 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/ipad-perf-r71-pets-floor1-desk-to-atrium-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pets Floor 2 Rail West Reverse · iPad · 50,746 triangles</summary>

View `pets` (-4.17, 1.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,558 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/ipad-perf-r71-pets-floor2-rail-west-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,900 | 1 | 21,900 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,040 | 1 | 9,040 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,286 | 1 | 4,286 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,610 | 1 | 2,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Rail East · iPad · 107,452 triangles</summary>

View `pets` (3.81, 1.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,756 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/ipad-perf-r71-pets-floor3-rail-east-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,908 | 1 | 9,908 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,128 | 1 | 1,128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Show Stage Grass Edge · iPad · 168,056 triangles</summary>

View `city` (-34.92, 20.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 126,661 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-71/ipad-perf-r71-pet-show-stage-grass-edge-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,416 | 1 | 15,416 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 9,912 | 1 | 9,912 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,680 | 1 | 9,680 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,680 | 1 | 9,680 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 7,270 | 1 | 7,270 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Show Stage Side From Path · iPad · 491,901 triangles</summary>

View `city` (-37.14, 25.08) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 290,305 shadow-caster triangles. 8 transparent or glow meshes with 520 triangles. [Screenshot](round-71/ipad-perf-r71-pet-show-stage-side-from-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,910 | 1 | 17,910 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,164 | 1 | 15,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 14,038 | 1 | 14,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,982 | 1 | 13,982 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,620 | 1 | 13,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Apartments F1 Lift Sign · iPad · 822 triangles</summary>

View `apt1` (5.38, 0.08) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 60 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/ipad-perf-r71-apartments-f1-lift-sign-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 3 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildAptFloor / buildCity, batch 0 · Box outline | 0.35 × 0.27 × 1.47 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildAptFloor / buildCity, batch 0 · Box outline | 0.35 × 0.52 × 1.47 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildAptFloor / buildCity, batch 0 · Box outline | 0.35 × 0.77 × 1.47 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildAptFloor / buildCity, batch 0 · Box outline | 0.35 × 1.02 × 1.47 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments by the park · floor 24 · iPad · 926 triangles</summary>

View `apt2` (0.70, 1.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/ipad-perf-r71-apartments-f2-flat-24-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Apartments F3 Velvet Door · iPad · 962 triangles</summary>

View `apt3` (-6.95, -0.63) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/ipad-perf-r71-apartments-f3-velvet-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Xmas Tree West Up · iPad · 423,214 triangles</summary>

View `city` (-23.67, -12.54) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 223,880 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-71/ipad-perf-r71-xmas-tree-west-up-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,114 | 1 | 12,114 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Winter Path Back · iPad · 328,035 triangles</summary>

View `city` (-17.24, -20.71) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 184,145 shadow-caster triangles. 26 transparent or glow meshes with 1,694 triangles. [Screenshot](round-71/ipad-perf-r71-xmas-winter-path-back-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,676 | 1 | 19,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,588 | 1 | 10,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Toys Claw From Queue · iPad · 24,142 triangles</summary>

View `toys` (-2.67, -0.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,054 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/ipad-perf-r71-toys-claw-from-queue-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,438 | 1 | 9,438 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,262 | 1 | 6,262 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Toys Castle Front Left · iPad · 7,044 triangles</summary>

View `toys` (2.82, -0.86) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,034 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/ipad-perf-r71-toys-castle-front-left-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 4,014 | 1 | 4,014 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 2,446 | 1 | 2,446 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / clawAdd, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / clawAdd, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar To Door · iPad · 59,753 triangles</summary>

View `mafia` (11.18, -0.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 16,456 shadow-caster triangles. 13 transparent or glow meshes with 97 triangles. [Screenshot](round-71/ipad-perf-r71-club-back-bar-to-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,476 | 1 | 9,476 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,442 | 1 | 7,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 480 | 1 | 480 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor1 Toys Under Shelf · Sideways iPhone · 63,324 triangles</summary>

View `pets` (-1.23, 1.48) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 30,794 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-pets-floor1-toys-under-shelf-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,792 | 1 | 8,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 10 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 10 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 10 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 10 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 10 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 10 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pets Floor1 Ramp Foot · Sideways iPhone · 44,596 triangles</summary>

View `pets` (-0.45, 2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 30,666 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-pets-floor1-ramp-foot-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,956 | 1 | 8,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 2 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 2 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere | 2.00 × 2.00 × 1.98 | 660 | 2 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere | 2.00 × 2.00 × 1.98 | 660 | 2 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | pug / buildActors · Sphere outline | 0.41 × 0.41 × 0.41 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | pug / buildActors · Sphere | 0.38 × 0.38 × 0.38 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pets Floor 2 Ramp Approach · Sideways iPhone · 126,050 triangles</summary>

View `pets` (3.80, 2.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 30,680 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-pets-floor2-ramp-approach-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,908 | 1 | 9,908 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,666 | 1 | 1,666 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPetShop scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Window Corner · Sideways iPhone · 42,434 triangles</summary>

View `pets` (-3.86, -1.78) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,820 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-pets-floor3-window-corner-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 15,990 | 1 | 15,990 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,428 | 1 | 7,428 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pet Show Stage Step Eye · Sideways iPhone · 318,162 triangles</summary>

View `city` (-33.44, 22.03) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 190,363 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-71/iphone-perf-r71-pet-show-stage-step-eye-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,250 | 1 | 17,250 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,036 | 1 | 10,036 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,900 | 1 | 9,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 6,620 | 1 | 6,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Apartments F1 Hall Front · Sideways iPhone · 4,484 triangles</summary>

View `apt1` (7.40, 0.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-apartments-f1-hall-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / buildCity, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor / buildCity, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apartments F2 Window Back · Sideways iPhone · 1,072 triangles</summary>

View `apt2` (6.85, -0.83) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 136 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-apartments-f2-window-back-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / buildCity, batch 0 · baked mesh | 1.75 × 3.04 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildAptFloor / buildCity, batch 0 · Box outline | 0.35 × 1.77 × 1.47 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments F3 Lift Corner · Sideways iPhone · 598 triangles</summary>

View `apt3` (6.92, -0.47) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-apartments-f3-lift-corner-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / buildCity, batch 0 · baked mesh | 1.75 × 3.04 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 3 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildAptFloor / buildCity, batch 0 · Box outline | 1.38 × 0.13 × 0.26 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildAptFloor / buildCity, batch 0 · Box outline | 1.24 × 1.49 × 0.20 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildAptFloor / buildCity, batch 0 · Box outline | 3.92 × 0.10 × 0.12 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Tree Under Snow · Sideways iPhone · 372,081 triangles</summary>

View `city` (-19.32, -15.61) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 217,249 shadow-caster triangles. 25 transparent or glow meshes with 1,638 triangles. [Screenshot](round-71/iphone-perf-r71-xmas-tree-under-snow-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,676 | 1 | 19,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,418 | 1 | 15,418 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Xmas Gift Pile Low · Sideways iPhone · 383,862 triangles</summary>

View `city` (-21.42, -11.72) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 207,014 shadow-caster triangles. 6 transparent or glow meshes with 778 triangles. [Screenshot](round-71/iphone-perf-r71-xmas-gift-pile-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Santa North Light · Sideways iPhone · 368,779 triangles</summary>

View `city` (-14.72, -15.38) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 183,225 shadow-caster triangles. 27 transparent or glow meshes with 1,762 triangles. [Screenshot](round-71/iphone-perf-r71-xmas-santa-north-light-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 15,544 | 1 | 15,544 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Xmas Square Exit To Market · Sideways iPhone · 402,140 triangles</summary>

View `city` (-16.42, -10.35) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 214,022 shadow-caster triangles. 11 transparent or glow meshes with 892 triangles. [Screenshot](round-71/iphone-perf-r71-xmas-square-exit-to-market-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 10,020 | 1 | 10,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Toys Door And Gondola · Sideways iPhone · 17,286 triangles</summary>

View `toys` (1.66, 2.93) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,242 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-toys-door-and-gondola-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / clawAdd, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / clawAdd, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / clawAdd, batch 1 · baked mesh | 0.06 × 0.06 × 1.05 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / clawAdd, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / clawAdd, batch 0 · baked mesh | 0.96 × 1.08 × 1.04 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys Claw Chute Low · Sideways iPhone · 19,338 triangles</summary>

View `toys` (-4.05, -0.76) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,238 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-toys-claw-chute-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Toys Shelves Counter Back · Sideways iPhone · 2,068 triangles</summary>

View `toys` (3.15, -1.14) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,906 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-toys-shelves-counter-back-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / clawAdd, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 224 | 1 | 224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / clawAdd, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / clawAdd, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Darts Side Lane · Sideways iPhone · 2,426 triangles</summary>

View `mafia` (8.80, -6.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-71/iphone-perf-r71-club-darts-side-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys Claw Aiming · Sideways iPhone · 24,290 triangles</summary>

View `toys` (-3.46, -1.72) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,170 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-71/iphone-perf-r71-toys-claw-aiming-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,438 | 1 | 9,438 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,262 | 1 | 6,262 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pet Show Camera Active · Sideways iPhone · 344,564 triangles</summary>

View `city` (-32.90, 22.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 209,683 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-71/iphone-perf-r71-pet-show-camera-active-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 13,226 | 1 | 13,226 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 7,548 | 1 | 7,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 7,472 | 1 | 7,472 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 7,066 | 1 | 7,066 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

## Photographer’s patrol

43 day views and 43 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Apartments F1 Hall Front | [Day](round-71/pc-r71-walk-apartments-f1-hall-front-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f1-hall-front-night.jpg) |
| Apartments F1 Lift Sign | [Day](round-71/pc-r71-walk-apartments-f1-lift-sign-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f1-lift-sign-night.jpg) |
| Apartments F1 Stairs From Lift | [Day](round-71/pc-r71-walk-apartments-f1-stairs-from-lift-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f1-stairs-from-lift-night.jpg) |
| Apartments by the park · floor 24 | [Day](round-71/pc-r71-walk-apartments-f2-flat-24-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f2-flat-24-night.jpg) |
| Apartments F2 Stairs Side | [Day](round-71/pc-r71-walk-apartments-f2-stairs-side-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f2-stairs-side-night.jpg) |
| Apartments F2 Window Back | [Day](round-71/pc-r71-walk-apartments-f2-window-back-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f2-window-back-night.jpg) |
| Apartments F3 Left Top | [Day](round-71/pc-r71-walk-apartments-f3-left-top-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f3-left-top-night.jpg) |
| Apartments F3 Lift Corner | [Day](round-71/pc-r71-walk-apartments-f3-lift-corner-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f3-lift-corner-night.jpg) |
| Apartments F3 Velvet Door | [Day](round-71/pc-r71-walk-apartments-f3-velvet-door-day.jpg) | [Night](round-71/pc-r71-walk-apartments-f3-velvet-door-night.jpg) |
| Apartments Park Exterior | [Day](round-71/pc-r71-walk-apartments-park-exterior-day.jpg) | [Night](round-71/pc-r71-walk-apartments-park-exterior-night.jpg) |
| Club Back Bar To Door | [Day](round-71/pc-r71-walk-club-back-bar-to-door-day.jpg) | [Night](round-71/pc-r71-walk-club-back-bar-to-door-night.jpg) |
| Club Darts Side Lane | [Day](round-71/pc-r71-walk-club-darts-side-lane-day.jpg) | [Night](round-71/pc-r71-walk-club-darts-side-lane-night.jpg) |
| Club Velvet Seat Eye | [Day](round-71/pc-r71-walk-club-velvet-seat-eye-day.jpg) | [Night](round-71/pc-r71-walk-club-velvet-seat-eye-night.jpg) |
| Pet Shop Exterior Walkway | [Day](round-71/pc-r71-walk-pet-shop-exterior-walkway-day.jpg) | [Night](round-71/pc-r71-walk-pet-shop-exterior-walkway-night.jpg) |
| Pet Show Stage Approach | [Day](round-71/pc-r71-walk-pet-show-stage-approach-day.jpg) | [Night](round-71/pc-r71-walk-pet-show-stage-approach-night.jpg) |
| Pet Show Stage Grass Edge | [Day](round-71/pc-r71-walk-pet-show-stage-grass-edge-day.jpg) | [Night](round-71/pc-r71-walk-pet-show-stage-grass-edge-night.jpg) |
| Pet Show Stage Reverse | [Day](round-71/pc-r71-walk-pet-show-stage-reverse-day.jpg) | [Night](round-71/pc-r71-walk-pet-show-stage-reverse-night.jpg) |
| Pet Show Stage Side From Path | [Day](round-71/pc-r71-walk-pet-show-stage-side-from-path-day.jpg) | [Night](round-71/pc-r71-walk-pet-show-stage-side-from-path-night.jpg) |
| Pet Show Stage Step Eye | [Day](round-71/pc-r71-walk-pet-show-stage-step-eye-day.jpg) | [Night](round-71/pc-r71-walk-pet-show-stage-step-eye-night.jpg) |
| Pets Floor1 Desk To Atrium | [Day](round-71/pc-r71-walk-pets-floor1-desk-to-atrium-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor1-desk-to-atrium-night.jpg) |
| Pets Floor1 Kennel Back | [Day](round-71/pc-r71-walk-pets-floor1-kennel-back-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor1-kennel-back-night.jpg) |
| Pets Floor1 Ramp Foot | [Day](round-71/pc-r71-walk-pets-floor1-ramp-foot-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor1-ramp-foot-night.jpg) |
| Pets Floor1 Toys Under Shelf | [Day](round-71/pc-r71-walk-pets-floor1-toys-under-shelf-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor1-toys-under-shelf-night.jpg) |
| Pets Floor 2 Capys Low | [Day](round-71/pc-r71-walk-pets-floor2-capys-low-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor2-capys-low-night.jpg) |
| Pets Floor 2 Rail West Reverse | [Day](round-71/pc-r71-walk-pets-floor2-rail-west-reverse-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor2-rail-west-reverse-night.jpg) |
| Pets Floor 2 Ramp Approach | [Day](round-71/pc-r71-walk-pets-floor2-ramp-approach-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor2-ramp-approach-night.jpg) |
| Pets Floor3 Bear Rim | [Day](round-71/pc-r71-walk-pets-floor3-bear-rim-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor3-bear-rim-night.jpg) |
| Pets Floor3 Rail East | [Day](round-71/pc-r71-walk-pets-floor3-rail-east-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor3-rail-east-night.jpg) |
| Pets Floor3 Window Corner | [Day](round-71/pc-r71-walk-pets-floor3-window-corner-day.jpg) | [Night](round-71/pc-r71-walk-pets-floor3-window-corner-night.jpg) |
| Toys Castle Front Left | [Day](round-71/pc-r71-walk-toys-castle-front-left-day.jpg) | [Night](round-71/pc-r71-walk-toys-castle-front-left-night.jpg) |
| Toys Claw Chute Low | [Day](round-71/pc-r71-walk-toys-claw-chute-low-day.jpg) | [Night](round-71/pc-r71-walk-toys-claw-chute-low-night.jpg) |
| Toys Claw From Queue | [Day](round-71/pc-r71-walk-toys-claw-from-queue-day.jpg) | [Night](round-71/pc-r71-walk-toys-claw-from-queue-night.jpg) |
| Toys Claw Tray Top Side | [Day](round-71/pc-r71-walk-toys-claw-tray-top-side-day.jpg) | [Night](round-71/pc-r71-walk-toys-claw-tray-top-side-night.jpg) |
| Toys Door And Gondola | [Day](round-71/pc-r71-walk-toys-door-and-gondola-day.jpg) | [Night](round-71/pc-r71-walk-toys-door-and-gondola-night.jpg) |
| Toys Shelves Counter Back | [Day](round-71/pc-r71-walk-toys-shelves-counter-back-day.jpg) | [Night](round-71/pc-r71-walk-toys-shelves-counter-back-night.jpg) |
| Xmas Gift Pile Low | [Day](round-71/pc-r71-walk-xmas-gift-pile-low-day.jpg) | [Night](round-71/pc-r71-walk-xmas-gift-pile-low-night.jpg) |
| Xmas Santa Approach Wide | [Day](round-71/pc-r71-walk-xmas-santa-approach-wide-day.jpg) | [Night](round-71/pc-r71-walk-xmas-santa-approach-wide-night.jpg) |
| Xmas Santa North Light | [Day](round-71/pc-r71-walk-xmas-santa-north-light-day.jpg) | [Night](round-71/pc-r71-walk-xmas-santa-north-light-night.jpg) |
| Xmas Square Exit To Market | [Day](round-71/pc-r71-walk-xmas-square-exit-to-market-day.jpg) | [Night](round-71/pc-r71-walk-xmas-square-exit-to-market-night.jpg) |
| Xmas Tree East Low | [Day](round-71/pc-r71-walk-xmas-tree-east-low-day.jpg) | [Night](round-71/pc-r71-walk-xmas-tree-east-low-night.jpg) |
| Xmas Tree Under Snow | [Day](round-71/pc-r71-walk-xmas-tree-under-snow-day.jpg) | [Night](round-71/pc-r71-walk-xmas-tree-under-snow-night.jpg) |
| Xmas Tree West Up | [Day](round-71/pc-r71-walk-xmas-tree-west-up-day.jpg) | [Night](round-71/pc-r71-walk-xmas-tree-west-up-night.jpg) |
| Xmas Winter Path Back | [Day](round-71/pc-r71-walk-xmas-winter-path-back-day.jpg) | [Night](round-71/pc-r71-walk-xmas-winter-path-back-night.jpg) |
