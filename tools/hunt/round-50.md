# Cozy Town bug hunt · Round 50

Tested **2026120635** on `claude/hunt-fixes`, commit **`a478bd05`**. Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Replays covered both UI themes, daylight and winter night. Staging set independent saves, locations and eligibility. The clients used one local relay with the game’s multiplayer presence and independent input.

**New findings** · 1 lag · 3 scuff · 1 not working.

## VERIFY · Round 49 fixes

Replays cover PC keyboard and mouse, iPad touch, sideways iPhone touch, and both UI themes. Test saves give each visitor an eligible sick pet and use independent wallets. The relay holds only the presence update until both real Talk actions have started.

| Round 49 item | Result | Evidence |
| --- | --- | --- |
| C03 · Two simultaneous vet walk-ins | **Fixed.** The earlier exam alone stayed active, healed the pet and charged 50 coins in 4/4 same-window replays with two provisional exams. Both player-ID orders were exercised. | [PC](round-50/pc-r50-verify-vet-0-kept-wren.jpg) · [iPad](round-50/ipad-r50-verify-vet-0-kept-pip.jpg) · [PC](round-50/pc-r50-verify-vet-0-done-wren.jpg) · [iPad](round-50/ipad-r50-verify-vet-0-done-pip.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-vet-1-kept-wren.jpg) · [iPad](round-50/ipad-r50-verify-vet-1-kept-pip.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-vet-1-done-wren.jpg) · [iPad](round-50/ipad-r50-verify-vet-1-done-pip.jpg) · [iPad](round-50/ipad-r50-verify-vet-2-kept-wren.jpg) · [PC](round-50/pc-r50-verify-vet-2-kept-pip.jpg) · [iPad](round-50/ipad-r50-verify-vet-2-done-wren.jpg) · [PC](round-50/pc-r50-verify-vet-2-done-pip.jpg) · [iPad](round-50/ipad-r50-verify-vet-3-kept-wren.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-vet-3-kept-pip.jpg) · [iPad](round-50/ipad-r50-verify-vet-3-done-wren.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-vet-3-done-pip.jpg) |
| C01 · Friends Go while Designer is at work | **Fixed.** 2/2 Go attempts left the guest on the same spot and showed the busy message. The roster said On a Designer job. The worker stayed in flat 24’s client room. | [iPad](round-50/ipad-r50-verify-designer-go-before-0.jpg) · [iPad](round-50/ipad-r50-verify-designer-go-message-0.jpg) · [iPad](round-50/ipad-r50-verify-designer-go-after-0.jpg) · [iPad](round-50/ipad-r50-verify-designer-go-before-1.jpg) · [iPad](round-50/ipad-r50-verify-designer-go-message-1.jpg) · [iPad](round-50/ipad-r50-verify-designer-go-after-1.jpg) |
| C02 · Cancel a moved home item | **Fixed.** 3/3 chair moves restored the original item ID, floor, coordinates and rotation. The wallet and My stuff stayed the same. | [PC](round-50/pc-r50-verify-move-pc-light-before.jpg) · [PC](round-50/pc-r50-verify-move-pc-light-after.jpg) · [PC](round-50/pc-r50-verify-move-pc-light-storage.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-move-iphone-dark-before.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-move-iphone-dark-after.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-move-iphone-dark-storage.jpg) · [iPad](round-50/ipad-r50-verify-move-ipad-dark-before.jpg) · [iPad](round-50/ipad-r50-verify-move-ipad-dark-after.jpg) · [iPad](round-50/ipad-r50-verify-move-ipad-dark-storage.jpg) |
| B02 · Long pizza alert footer on sideways iPhone | **Fixed.** Measured the rendered text against the footer after the entrance animation. The full footer was in the viewport, with no visible text overlap in 2/2 long iPhone alerts. 1 iPad control. | [Sideways iPhone](round-50/iphone-r50-verify-pizza-note-home-iphone-dark.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-pizza-note-outside-iphone-light.jpg) · [iPad](round-50/ipad-r50-verify-pizza-note-outside-ipad-dark.jpg) |

### Vet start order and billing

| Earlier player | Advertised slot | Observed gap | Exam after sync | Coins charged | Evidence |
| --- | --- | --- | --- | --- | --- |
| Pip · larger ID | 13:00 | 106 ms | Pip | 0 / 50 | [PC](round-50/pc-r50-verify-vet-0-kept-wren.jpg) · [iPad](round-50/ipad-r50-verify-vet-0-kept-pip.jpg) |
| Pip · smaller ID | 13:00 | 106 ms | Pip | 0 / 50 | [Sideways iPhone](round-50/iphone-r50-verify-vet-1-kept-wren.jpg) · [iPad](round-50/ipad-r50-verify-vet-1-kept-pip.jpg) |
| Pip · larger ID | 13:00 | 1,736 ms | Pip | 0 / 50 | [iPad](round-50/ipad-r50-verify-vet-2-kept-wren.jpg) · [PC](round-50/pc-r50-verify-vet-2-kept-pip.jpg) |
| Pip · smaller ID | 13:00 | 1,736 ms | Pip | 0 / 50 | [iPad](round-50/ipad-r50-verify-vet-3-kept-wren.jpg) · [Sideways iPhone](round-50/iphone-r50-verify-vet-3-kept-pip.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 3. 7/7 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Pip voted out (Mafia!) · 👻 Round 2, night: Gina Gelato was caught · 🗳️ Round 2, vote: Vinny Cannoli voted out (not Mafia) · 👻 Round 3, night: Tony Meatball was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-50/iphone-r50-mafia-1-Fern-result.jpg) · [iPad](round-50/ipad-r50-mafia-1-Pip-result.jpg) · [iPad](round-50/ipad-r50-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 3. 10/10 logged body taps selected their targets. 👻 Round 1, night: Paulie Pasta was caught · 🗳️ Round 1, vote: Vinny Cannoli voted out (Mafia!) · 👻 Round 2, night: Ash was caught · 🗳️ Round 2, vote: Lucky Lucia voted out (not Mafia) · 👻 Round 3, night: Pip was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-50/iphone-r50-mafia-2-Fern-result.jpg) · [iPad](round-50/ipad-r50-mafia-2-Pip-result.jpg) · [iPad](round-50/ipad-r50-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🔍 Detective · 👻 Ghost: watch |
| Night | Eliminated player | No | 🔍 Detective · 👻 Ghost: watch |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Night | Detective | No | 🔍 Detective · ✅ Done |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-50/ipad-r50-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-50/iphone-r50-mafia-2-Fern-eyes.jpg) · [iPad](round-50/ipad-r50-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-50/ipad-r50-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-50/ipad-r50-mafia-2-Ash-ghost-vote.jpg) · [iPad](round-50/ipad-r50-mafia-1-Pip-night-body.jpg) · [iPad](round-50/ipad-r50-mafia-1-Pip-vote-body.jpg) · [iPad](round-50/ipad-r50-mafia-2-Ash-night-body.jpg) · [iPad](round-50/ipad-r50-mafia-2-Ash-vote-body.jpg) · [iPad](round-50/ipad-r50-mafia-2-Pip-night-body.jpg) · [iPad](round-50/ipad-r50-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-50/iphone-r50-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-50/iphone-r50-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-50/iphone-r50-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-50/iphone-r50-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The two matches used deliberate initial role deals to exercise sleeping townsfolk, both night support roles and the Mafia. Game rules ran the phase timers, votes and eliminations.

17/17 ray-confirmed body attempts resolved to the tapped character. The test aimed the camera before taps when the target was outside the current view.

## Team A · town actions and watcher views

The photographer walked Market Street and the Café approaches under keyboard control and used repeatable camera angles to cover the fixtures. The player’s checkout, minigame and conversation taps use the game controls. Watcher captures show the other client’s view.

| Area or activity | Evidence |
| --- | --- |
| Market Street and Market checkout | [PC](round-50/pc-r50-walked-market-1-day.jpg) · [PC](round-50/pc-r50-walked-market-1-night.jpg) · [PC](round-50/pc-r50-walked-market-2-day.jpg) · [PC](round-50/pc-r50-walked-market-2-night.jpg) · [PC](round-50/pc-r50-walked-market-3-day.jpg) · [PC](round-50/pc-r50-walked-market-3-night.jpg) · [Sideways iPhone](round-50/iphone-r50-market-buy-menu.jpg) · [Sideways iPhone](round-50/iphone-r50-market-buy-paid.jpg) · [iPad](round-50/ipad-r50-market-shopper-watcher.jpg) |
| Café, Bakery and Ice Cream Shop purchases | [Sideways iPhone](round-50/iphone-r50-cafe-menu.jpg) · [Sideways iPhone](round-50/iphone-r50-bakery-receipt.jpg) · [Sideways iPhone](round-50/iphone-r50-cafe-receipt.jpg) · [Sideways iPhone](round-50/iphone-r50-icecream-receipt.jpg) · [iPad](round-50/ipad-r50-cafe-watcher.jpg) · [iPad](round-50/ipad-r50-bakery-watcher.jpg) · [iPad](round-50/ipad-r50-icecream-watcher.jpg) |
| Cooking with Market ingredients | [Sideways iPhone](round-50/iphone-r50-cooking-result.jpg) · [Sideways iPhone](round-50/iphone-r50-cooking-shop-milk.jpg) |
| Toy Store claw, tabletop train and toy castle | [iPad](round-50/ipad-r50-claw-lift-watcher.jpg) · [iPad](round-50/ipad-r50-claw-watches-done.jpg) · [Sideways iPhone](round-50/iphone-r50-claw-lift.jpg) · [Sideways iPhone](round-50/iphone-r50-claw-price.jpg) · [Sideways iPhone](round-50/iphone-r50-claw-result.jpg) · [iPad](round-50/ipad-r50-model-player-watcher.jpg) · [Sideways iPhone](round-50/iphone-r50-model-castle-paid.jpg) · [Sideways iPhone](round-50/iphone-r50-model-castle-shop-low.jpg) · [Sideways iPhone](round-50/iphone-r50-model-castle-shop-side.jpg) · [Sideways iPhone](round-50/iphone-r50-model-train-curve-low.jpg) · [Sideways iPhone](round-50/iphone-r50-model-train-window-side.jpg) |
| Salon job and the outside client view | [Sideways iPhone](round-50/iphone-r50-salon-first-customer.jpg) · [iPad](round-50/ipad-r50-salon-cut-dyed-watcher.jpg) · [Sideways iPhone](round-50/iphone-r50-salon-cut-dyed.jpg) · [Sideways iPhone](round-50/iphone-r50-salon-review-paid.jpg) |
| Both beach bus legs and pier lookout | [iPad](round-50/ipad-r50-bus-beach-seat.jpg) · [iPad](round-50/ipad-r50-bus-park-seat.jpg) · [Sideways iPhone](round-50/iphone-r50-bus-beach-seat.jpg) · [Sideways iPhone](round-50/iphone-r50-bus-park-seat.jpg) · [iPad](round-50/ipad-bus-beach-arrived.jpg) · [iPad](round-50/ipad-bus-park-arrived.jpg) · [Sideways iPhone](round-50/iphone-bus-beach-arrived.jpg) · [Sideways iPhone](round-50/iphone-bus-park-arrived.jpg) · [PC](round-50/pc-bus-beach-arrived.jpg) · [PC](round-50/pc-bus-park-arrived.jpg) · [iPad](round-50/ipad-perf-r50-beach-pier-lookout.jpg) · [iPad](round-50/ipad-r50-beach-pier-tip-watcher.jpg) · [Sideways iPhone](round-50/iphone-perf-r50-beach-pier-right.jpg) · [Sideways iPhone](round-50/iphone-r50-beach-pier-lookout.jpg) · [Sideways iPhone](round-50/iphone-r50-beach-pier-rail-stop.jpg) · [Sideways iPhone](round-50/iphone-r50-beach-pier-tip-player.jpg) · [PC](round-50/pc-perf-r50-beach-pier-start.jpg) · [iPad](round-50/ipad-r50-beach-native-pier-watcher-0.jpg) · [iPad](round-50/ipad-r50-beach-native-pier-watcher-1.jpg) · [iPad](round-50/ipad-r50-beach-native-pier-watcher-2.jpg) · [iPad](round-50/ipad-r50-beach-native-pier-watcher-3.jpg) · [Sideways iPhone](round-50/iphone-r50-beach-native-pier-lookout.jpg) · [Sideways iPhone](round-50/iphone-r50-beach-native-pier-owner.jpg) |
| Sandcastle building | [iPad](round-50/ipad-r50-sandcastle-watcher-reset.jpg) · [Sideways iPhone](round-50/iphone-r50-sandcastle-reset.jpg) · [Sideways iPhone](round-50/iphone-r50-sandcastle-stage-3.jpg) · [Sideways iPhone](round-50/iphone-r50-sandcastle-stage-5.jpg) · [Sideways iPhone](round-50/iphone-r50-sandcastle-start.jpg) |
| Back Bar order and Coolmath darts | [iPad](round-50/ipad-r50-bar-serve-watcher47.jpg) · [Sideways iPhone](round-50/iphone-r50-bar-menu47.jpg) · [Sideways iPhone](round-50/iphone-r50-bar-order47.jpg) · [Sideways iPhone](round-50/iphone-r50-darts-coolmath-finish.jpg) · [iPad](round-50/ipad-r50-darts-coolmath-watcher.jpg) |
| Home duet, pet care and phone | [iPad](round-50/ipad-r50-dance-duet-active.jpg) · [iPad](round-50/ipad-r50-dance-duet-result.jpg) · [iPad](round-50/ipad-r50-dance-invite.jpg) · [Sideways iPhone](round-50/iphone-r50-dance-duet-active.jpg) · [Sideways iPhone](round-50/iphone-r50-dance-duet-result.jpg) · [Sideways iPhone](round-50/iphone-r50-pet-care-action.jpg) · [Sideways iPhone](round-50/iphone-r50-phone-cal.jpg) · [Sideways iPhone](round-50/iphone-r50-phone-job.jpg) · [Sideways iPhone](round-50/iphone-r50-phone-map.jpg) · [Sideways iPhone](round-50/iphone-r50-phone-msg.jpg) · [Sideways iPhone](round-50/iphone-r50-phone-pets.jpg) · [Sideways iPhone](round-50/iphone-r50-phone-quest.jpg) · [Sideways iPhone](round-50/iphone-r50-phone-skills.jpg) |

Keyboard routes reached 10/10 street waypoints.

**Café purchase.** Used the checkout action for cocoa. [Sideways iPhone](round-50/iphone-r50-cafe-menu.jpg) · [Sideways iPhone](round-50/iphone-r50-cafe-receipt.jpg) · [iPad](round-50/ipad-r50-cafe-watcher.jpg)

**Bakery purchase.** Used the checkout action for croissant. [Sideways iPhone](round-50/iphone-r50-bakery-menu.jpg) · [Sideways iPhone](round-50/iphone-r50-bakery-receipt.jpg) · [iPad](round-50/ipad-r50-bakery-watcher.jpg)

**Ice Cream Shop purchase.** Used the checkout action for icecream. [Sideways iPhone](round-50/iphone-r50-icecream-menu.jpg) · [Sideways iPhone](round-50/iphone-r50-icecream-receipt.jpg) · [iPad](round-50/ipad-r50-icecream-watcher.jpg)

The train and Castle coverage uses the operating tabletop layout and the toy castle in the Toy Store. The beach also has the playable sandcastle. The map and destination registry list no separate Castle Hill route.

**Side-on movement.** The player moved 4.85 m over 18 watcher frames. The arm swing covered 0.88 rad, the leg swing 1.10 rad, and torso bob 3.5 cm. After the input turned, body yaw changed by 90°. [Watcher clip](round-50/r50-side-player-iphone.webm)

**Side-on townsfolk.** Across 17 tracked frames, arms swung 0.85 rad, legs swung 1.07 rad, torso bob spanned 2.7 cm and heading changed by up to 0°. [Watcher clip](round-50/r50-side-townsfolk.webm)

**Side-on town friend.** Across 17 tracked frames, arms swung 0.88 rad, legs swung 1.10 rad, torso bob spanned 3.4 cm and heading changed by up to 0°. [Watcher clip](round-50/r50-side-town-friend.webm)

**Dance.** The duet reached the results after 85 s. [Sideways iPhone](round-50/iphone-r50-dance-duet-result.jpg) · [iPad](round-50/ipad-r50-dance-duet-result.jpg)

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Beach bus at both termini · (-25.50, 0.90) and (-15.10, 5.70) | Two friends claim the same default seat in one presence update. The bus moves one to another seat. It still uses their original seat number to pick the arrival position, so both riders step out at the same coordinates. The outside watcher sees overlapped bodies and badges in 4 recorded legs. | [PC](round-50/pc-r50-find-bus-0-park-seat-milo.jpg) · [iPad](round-50/ipad-r50-find-bus-0-park-seat-nora.jpg) · [Sideways iPhone](round-50/iphone-r50-find-bus-0-park-arrival-watcher.jpg) · [PC](round-50/pc-r50-find-bus-0-beach-seat-milo.jpg) · [iPad](round-50/ipad-r50-find-bus-0-beach-seat-nora.jpg) · [Sideways iPhone](round-50/iphone-r50-find-bus-0-beach-arrival-watcher.jpg) · [Sideways iPhone](round-50/iphone-r50-find-bus-1-park-seat-milo.jpg) · [PC](round-50/pc-r50-find-bus-1-park-seat-nora.jpg) · [iPad](round-50/ipad-r50-find-bus-1-park-arrival-watcher.jpg) · [Sideways iPhone](round-50/iphone-r50-find-bus-1-beach-seat-milo.jpg) · [PC](round-50/pc-r50-find-bus-1-beach-seat-nora.jpg) · [iPad](round-50/ipad-r50-find-bus-1-beach-arrival-watcher.jpg) |
| C01 | Not working | 1 | Toy Store claw machine · player at (−3.45, −1.75) | Try again keeps its active price button after 23:00, even though tapping it rejects the action. The result card gives no closing-hours prompt before the tap. Done still exits, and the rejected retry takes no coins. Confirmed on 3 replays. | [Sideways iPhone](round-50/iphone-r50-find-claw-0-22-before.jpg) · [Sideways iPhone](round-50/iphone-r50-find-claw-0-23-result.jpg) · [Sideways iPhone](round-50/iphone-r50-find-claw-0-23-after-click.jpg) · [Sideways iPhone](round-50/iphone-r50-find-claw-0-23-menu.jpg) · [iPad](round-50/ipad-r50-find-claw-1-22-before.jpg) · [iPad](round-50/ipad-r50-find-claw-1-23-result.jpg) · [iPad](round-50/ipad-r50-find-claw-1-23-after-click.jpg) · [iPad](round-50/ipad-r50-find-claw-1-23-menu.jpg) · [PC](round-50/pc-r50-find-claw-2-22-before.jpg) · [PC](round-50/pc-r50-find-claw-2-23-result.jpg) · [PC](round-50/pc-r50-find-claw-2-23-after-click.jpg) · [PC](round-50/pc-r50-find-claw-2-23-menu.jpg) |
| B02 | Scuff | 1 | Toy Store · castle plinth at (1.00, −1.40) | The castle’s outer turret edges overhang the display base by about 2.2 cm. From the front and sides, dark spikes extend down past the edge of the white base and visibly break the silhouette. | [Sideways iPhone](round-50/iphone-r50-find-castle-0-0.jpg) · [iPad](round-50/ipad-r50-find-castle-0-1.jpg) · [Sideways iPhone](round-50/iphone-r50-find-castle-0-2.jpg) · [iPad](round-50/ipad-r50-find-castle-1-0.jpg) · [PC](round-50/pc-r50-find-castle-1-1.jpg) · [iPad](round-50/ipad-r50-find-castle-1-2.jpg) · [PC](round-50/pc-r50-find-castle-2-0.jpg) · [Sideways iPhone](round-50/iphone-r50-find-castle-2-1.jpg) · [PC](round-50/pc-r50-find-castle-2-2.jpg) |
| A01 | Lag | 2 | Velvet Room · Mafia townsfolk seats (-1.83, 0.42) and (0.00, -1.87), night phase | With the sleep screen completely opaque, the game was still submitting the hidden table scene. Across 27 covered frames on iPad and sideways iPhone, the median per-frame load was 28,664–72,161 triangles and 133–523 draws. | [iPad](round-50/ipad-r50-find-mafia-closed-eyes-1-ipad.jpg) · [Sideways iPhone](round-50/iphone-r50-find-mafia-closed-eyes-2-iphone.jpg) |
| B03 | Scuff | 1 | Velvet Room · Mafia townsfolk seat (0.00, -1.87), 844 × 390 night view | On sideways iPhone, “Tap the sheep in the air!” sits over the “Zzz… the Mafia is choosing. Wait for morning!” message. The tip overlaps up to 3,374 px² of a status line. It covers the status at the point when the game is teaching the player what to do. | [Sideways iPhone](round-50/iphone-r50-find-mafia-layout-light-before.jpg) · [Sideways iPhone](round-50/iphone-r50-find-mafia-layout-light-later.jpg) · [Sideways iPhone](round-50/iphone-r50-find-mafia-layout-dark-before.jpg) · [Sideways iPhone](round-50/iphone-r50-find-mafia-layout-dark-later.jpg) · [iPad](round-50/ipad-r50-find-mafia-layout-light-before.jpg) · [iPad](round-50/ipad-r50-find-mafia-layout-light-later.jpg) · [Sideways iPhone](round-50/iphone-r50-find-mafia-closed-eyes-2-iphone.jpg) |

## Suggested fix order

1. **A01.** In `js/09-mainloop.js`, skip `mapWorldDraw` after the `mfPlay` sleep screen covers the canvas. Resume drawing before the lids open. Keep `mfSheepTick`, the timer and multiplayer ticking.
2. **B01.** In `js/02-world.js`, update `BUS.ride.k` when `busTick` assigns another seat. `busArrive` uses that field to spread riders across the pavement.
3. **B03.** In `css/style-1.css`, lay out `#mfLids em` and `#mfLids .shTip` together in the landscape phone rules. Their independent top and bottom positions cross when the viewport is short.
4. **C01.** In `js/07-designer.js`, include `shopOpen("toys")` in the Claw Play again and Try again control state, and render the hours note in `clawResult`. Refresh the control across the hours boundary using the ordinary shop state.
5. **B02.** In `js/02-world.js`, widen the Toy Store’s castle plinth or inset the castle on its stand. Confirm in `js/01-models.js` that `FURN.castle` keeps the tower outline above the display top.

## Self-review

- **B01.** Repeated the race across 2 independently loaded client sets and checked actual seat coordinates, stored seat number, paid fare and arrival position. 1 staggered boarding runs kept separate arrival positions.
- **C01.** Completed a paid attempt before closing, left the actual result open, crossed 23:00 and tapped the visible retry on fresh saves. Compared the reopened machine card and wallet.
- **B02.** Compared front and side views across light and dark, day and night. A downward ray from just above the plinth top found floor below the outer edge of the turret and plinth surface under the inset edge.
- **A01.** Repeated in two full table games with townsfolk on different devices. Checked each cover’s bounds and opacity before and after the renderer sample. The camera hook counted only covered frames.
- **B03.** Compared both phone themes in fresh nights and took a second reading after the entrance animation. 1 iPad controls kept the messages clear. An airborne sheep tap scored and triggered the hint’s hide state in 2/2 phone replays.

- The apparent same-chair race in the food shops was dropped. The shared seat guard left a single rider after presence caught up in 3/3 replays. [iPad](round-50/ipad-r50-find-cafe-0-seat-sequential.jpg) · [PC](round-50/pc-r50-find-bakery-1-seat-sequential.jpg) · [Sideways iPhone](round-50/iphone-r50-find-icecream-2-seat-sequential.jpg)

- The apparent way around the sea boundary was dropped. Native movement stopped at local x = 11.30, including past z = 23.90. [PC](round-50/pc-r50-find-shore-0-east-12.jpg) · [Sideways iPhone](round-50/iphone-r50-find-shore-1-east-12.jpg)

## Stair tops and arrivals

The top frame comes from the last visible part of the original flight. The next frame is the normal arrival. Earlier rounds already track the window or wall sightline, so this check stays outside the new count.

| Flight | Top before fade | Last steps, top, and arrival |
| --- | --- | --- |
| Apartments 2 | Shaft wall fills the top view | [PC](round-50/pc-r50-stairs-apartments-2-last-steps.jpg) · [PC](round-50/pc-r50-stairs-apartments-2-top.jpg) · [PC](round-50/pc-r50-stairs-apartments-2-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-2-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-2-top.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | Shaft wall fills the top view | [PC](round-50/pc-r50-stairs-apartments-3-last-steps.jpg) · [PC](round-50/pc-r50-stairs-apartments-3-top.jpg) · [PC](round-50/pc-r50-stairs-apartments-3-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-3-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-3-top.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-3-arrival.jpg) |
| Apartments Ap1 2 | Shaft wall fills the top view | [PC](round-50/pc-r50-stairs-apartments-ap1-2-last-steps.jpg) · [PC](round-50/pc-r50-stairs-apartments-ap1-2-top.jpg) · [PC](round-50/pc-r50-stairs-apartments-ap1-2-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap1-2-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap1-2-top.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap1-2-arrival.jpg) |
| Apartments Ap1 3 | Shaft wall fills the top view | [PC](round-50/pc-r50-stairs-apartments-ap1-3-last-steps.jpg) · [PC](round-50/pc-r50-stairs-apartments-ap1-3-top.jpg) · [PC](round-50/pc-r50-stairs-apartments-ap1-3-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap1-3-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap1-3-top.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap1-3-arrival.jpg) |
| Apartments Ap2 2 | Shaft wall fills the top view | [PC](round-50/pc-r50-stairs-apartments-ap2-2-last-steps.jpg) · [PC](round-50/pc-r50-stairs-apartments-ap2-2-top.jpg) · [PC](round-50/pc-r50-stairs-apartments-ap2-2-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap2-2-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap2-2-top.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap2-2-arrival.jpg) |
| Apartments Ap2 3 | Shaft wall fills the top view | [PC](round-50/pc-r50-stairs-apartments-ap2-3-last-steps.jpg) · [PC](round-50/pc-r50-stairs-apartments-ap2-3-top.jpg) · [PC](round-50/pc-r50-stairs-apartments-ap2-3-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap2-3-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap2-3-top.jpg) · [iPad](round-50/ipad-r50-stairs-apartments-ap2-3-arrival.jpg) |
| Guest Home 2 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-guest-home-2-last-steps.jpg) · [PC](round-50/pc-r50-stairs-guest-home-2-top.jpg) · [PC](round-50/pc-r50-stairs-guest-home-2-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-2-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-2-top.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-2-arrival.jpg) |
| Guest Home 3 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-guest-home-3-last-steps.jpg) · [PC](round-50/pc-r50-stairs-guest-home-3-top.jpg) · [PC](round-50/pc-r50-stairs-guest-home-3-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-3-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-3-top.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-3-arrival.jpg) |
| Guest Home 4 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-guest-home-4-last-steps.jpg) · [PC](round-50/pc-r50-stairs-guest-home-4-top.jpg) · [PC](round-50/pc-r50-stairs-guest-home-4-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-4-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-4-top.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-4-arrival.jpg) |
| Guest Home 5 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-guest-home-5-last-steps.jpg) · [PC](round-50/pc-r50-stairs-guest-home-5-top.jpg) · [PC](round-50/pc-r50-stairs-guest-home-5-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-5-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-5-top.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-5-arrival.jpg) |
| Guest Home 6 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-guest-home-6-last-steps.jpg) · [PC](round-50/pc-r50-stairs-guest-home-6-top.jpg) · [PC](round-50/pc-r50-stairs-guest-home-6-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-6-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-6-top.jpg) · [iPad](round-50/ipad-r50-stairs-guest-home-6-arrival.jpg) |
| Home 2 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-home-2-last-steps.jpg) · [PC](round-50/pc-r50-stairs-home-2-top.jpg) · [PC](round-50/pc-r50-stairs-home-2-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-home-2-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-home-2-top.jpg) · [iPad](round-50/ipad-r50-stairs-home-2-arrival.jpg) |
| Home 3 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-home-3-last-steps.jpg) · [PC](round-50/pc-r50-stairs-home-3-top.jpg) · [PC](round-50/pc-r50-stairs-home-3-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-home-3-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-home-3-top.jpg) · [iPad](round-50/ipad-r50-stairs-home-3-arrival.jpg) |
| Home 4 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-home-4-last-steps.jpg) · [PC](round-50/pc-r50-stairs-home-4-top.jpg) · [PC](round-50/pc-r50-stairs-home-4-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-home-4-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-home-4-top.jpg) · [iPad](round-50/ipad-r50-stairs-home-4-arrival.jpg) |
| Home 5 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-home-5-last-steps.jpg) · [PC](round-50/pc-r50-stairs-home-5-top.jpg) · [PC](round-50/pc-r50-stairs-home-5-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-home-5-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-home-5-top.jpg) · [iPad](round-50/ipad-r50-stairs-home-5-arrival.jpg) |
| Home 6 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-home-6-last-steps.jpg) · [PC](round-50/pc-r50-stairs-home-6-top.jpg) · [PC](round-50/pc-r50-stairs-home-6-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-home-6-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-home-6-top.jpg) · [iPad](round-50/ipad-r50-stairs-home-6-arrival.jpg) |
| Pet Shop 2 | Open landing with next-floor geometry visible | [PC](round-50/pc-r50-stairs-pet-shop-2-top.jpg) · [PC](round-50/pc-r50-stairs-pet-shop-2-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-pet-shop-2-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-pet-shop-2-top.jpg) · [iPad](round-50/ipad-r50-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | Open landing with next-floor geometry visible | [PC](round-50/pc-r50-stairs-pet-shop-3-last-steps.jpg) · [PC](round-50/pc-r50-stairs-pet-shop-3-top.jpg) · [PC](round-50/pc-r50-stairs-pet-shop-3-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-pet-shop-3-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-pet-shop-3-top.jpg) · [iPad](round-50/ipad-r50-stairs-pet-shop-3-arrival.jpg) |
| Vet 2 | Window and Upstairs sign fill the top view | [PC](round-50/pc-r50-stairs-vet-2-top.jpg) · [PC](round-50/pc-r50-stairs-vet-2-arrival.jpg) · [iPad](round-50/ipad-r50-stairs-vet-2-last-steps.jpg) · [iPad](round-50/ipad-r50-stairs-vet-2-top.jpg) · [iPad](round-50/ipad-r50-stairs-vet-2-arrival.jpg) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Mafia Closed Eyes 1 Ipad | iPad | 1.39 | 5.03 | 7 | 72,161 | 523 | 66 | [View](round-50/ipad-r50-find-mafia-closed-eyes-1-ipad.jpg) |
| Mafia Closed Eyes 2 Iphone | Sideways iPhone | 1.57 | 12.77 | 20 | 28,664 | 133 | 47 | [View](round-50/iphone-r50-find-mafia-closed-eyes-2-iphone.jpg) |
| Market Main Door | PC | 0.51 | 5.88 | 3 | 300,663 | 201 | 36 | [View](round-50/pc-perf-r50-market-main-door.jpg) |
| Market Street Crossing | PC | 0.19 | 5.28 | 1 | 305,300 | 211 | 54 | [View](round-50/pc-perf-r50-market-street-crossing.jpg) |
| Market Central Crates | PC | 1.58 | 5.05 | 8 | 32,466 | 15 | 56 | [View](round-50/pc-perf-r50-market-central-crates.jpg) |
| Cafe Entry | PC | 1.52 | 5.93 | 9 | 10,528 | 30 | 60 | [View](round-50/pc-perf-r50-cafe-entry.jpg) |
| Cafe Counter Plates | PC | 1.56 | 5.12 | 8 | 6,468 | 30 | 60 | [View](round-50/pc-perf-r50-cafe-counter-plates.jpg) |
| Bakery Entrance | PC | 2.72 | 5.15 | 14 | 9,028 | 54 | 63 | [View](round-50/pc-perf-r50-bakery-entrance.jpg) |
| Ice Cream Shop entrance | PC | 2.55 | 5.10 | 13 | 6,576 | 51 | 66 | [View](round-50/pc-perf-r50-icecream-entrance.jpg) |
| Toy Store entrance | PC | 1.39 | 5.03 | 7 | 32,976 | 105 | 71 | [View](round-50/pc-perf-r50-toys-entrance.jpg) |
| Toy Store train, window view | PC | 2.19 | 5.03 | 11 | 8,900 | 23 | 71 | [View](round-50/pc-perf-r50-train-window-side.jpg) |
| Toy Store castle, side | PC | 1.74 | 5.17 | 9 | 31,280 | 103 | 71 | [View](round-50/pc-perf-r50-castle-shop-side.jpg) |
| Salon Counter | PC | 2.33 | 5.15 | 12 | 4,946 | 16 | 73 | [View](round-50/pc-perf-r50-salon-counter.jpg) |
| Park Bus Stop | PC | 0.53 | 5.68 | 3 | 322,962 | 330 | 87 | [View](round-50/pc-perf-r50-park-bus-stop.jpg) |
| Beach Pier Start | PC | 2.35 | 5.10 | 12 | 18,226 | 44 | 87 | [View](round-50/pc-perf-r50-beach-pier-start.jpg) |
| Vet Lobby Front | PC | 2.41 | 5.40 | 13 | 11,554 | 21 | 91 | [View](round-50/pc-perf-r50-vet-lobby-front.jpg) |
| Home Front | PC | 3.17 | 5.05 | 16 | 5,340 | 74 | 95 | [View](round-50/pc-perf-r50-home-front.jpg) |
| Bus Cabin Park | PC | 0.26 | 11.45 | 3 | 441,140 | 330 | 103 | [View](round-50/pc-perf-r50-bus-cabin-park.jpg) |
| Bus Cabin Park | iPad | 0.24 | 8.33 | 2 | 410,736 | 268 | 109 | [View](round-50/ipad-perf-r50-bus-cabin-park.jpg) |
| Bus Cabin Park | Sideways iPhone | 0.56 | 5.35 | 3 | 322,539 | 288 | 72 | [View](round-50/iphone-perf-r50-bus-cabin-park.jpg) |
| Bus Cabin Beach | PC | 0.97 | 5.13 | 5 | 31,632 | 41 | 109 | [View](round-50/pc-perf-r50-bus-cabin-beach.jpg) |
| Bus Cabin Beach | iPad | 1 | 6.00 | 6 | 30,856 | 39 | 116 | [View](round-50/ipad-perf-r50-bus-cabin-beach.jpg) |
| Bus Cabin Beach | Sideways iPhone | 3.95 | 5.07 | 20 | 51,074 | 94 | 76 | [View](round-50/iphone-perf-r50-bus-cabin-beach.jpg) |
| Market Street Walk | iPad | 0.24 | 12.33 | 3 | 454,142 | 328 | 46 | [View](round-50/ipad-perf-r50-market-street-walk.jpg) |
| Market West Produce | iPad | 1.47 | 5.43 | 8 | 30,688 | 14 | 47 | [View](round-50/ipad-perf-r50-market-west-produce.jpg) |
| Market Exit Up | iPad | 4.58 | 5.02 | 23 | 612 | 9 | 47 | [View](round-50/ipad-perf-r50-market-exit-up.jpg) |
| Cafe Sidewalk | iPad | 0.48 | 6.20 | 3 | 247,601 | 148 | 51 | [View](round-50/ipad-perf-r50-cafe-sidewalk.jpg) |
| Cafe Tables | iPad | 1.85 | 5.42 | 10 | 8,744 | 31 | 55 | [View](round-50/ipad-perf-r50-cafe-tables.jpg) |
| Bakery Counter Trays | iPad | 2.3 | 5.22 | 12 | 4,632 | 31 | 58 | [View](round-50/ipad-perf-r50-bakery-counter-trays.jpg) |
| Ice Cream Shop display | iPad | 2.03 | 5.42 | 11 | 4,172 | 29 | 61 | [View](round-50/ipad-perf-r50-icecream-glass-tubs.jpg) |
| Toy Store claw, front | iPad | 1.74 | 5.17 | 9 | 8,730 | 52 | 64 | [View](round-50/ipad-perf-r50-toys-claw.jpg) |
| Salon Product Shelf | iPad | 2.7 | 5.18 | 14 | 3,540 | 12 | 65 | [View](round-50/ipad-perf-r50-salon-product-shelf.jpg) |
| Salon Pink Chair | iPad | 2.27 | 5.28 | 12 | 3,186 | 17 | 66 | [View](round-50/ipad-perf-r50-salon-pink-chair.jpg) |
| Beach Bus Stop | iPad | 1.94 | 5.15 | 10 | 11,866 | 18 | 66 | [View](round-50/ipad-perf-r50-beach-bus-stop.jpg) |
| Beach Sandcastle | iPad | 1.95 | 5.63 | 11 | 21,540 | 32 | 66 | [View](round-50/ipad-perf-r50-beach-sandcastle.jpg) |
| Beach Pier Lookout | iPad | 3.17 | 5.05 | 16 | 14,262 | 30 | 66 | [View](round-50/ipad-perf-r50-beach-pier-lookout.jpg) |
| Velvet Room table | iPad | 0.97 | 5.17 | 5 | 33,842 | 343 | 77 | [View](round-50/ipad-perf-r50-club-round-table.jpg) |
| Club Back Bar | iPad | 1.57 | 5.08 | 8 | 29,436 | 91 | 89 | [View](round-50/ipad-perf-r50-club-back-bar.jpg) |
| Market East Aisle | Sideways iPhone | 3.24 | 5.55 | 18 | 17,250 | 23 | 30 | [View](round-50/iphone-perf-r50-market-east-aisle.jpg) |
| Market Meal Labels | Sideways iPhone | 2.37 | 5.48 | 13 | 27,556 | 14 | 30 | [View](round-50/iphone-perf-r50-market-meal-labels.jpg) |
| Bakery Display Shelves | Sideways iPhone | 3.96 | 5.05 | 20 | 5,030 | 14 | 32 | [View](round-50/iphone-perf-r50-bakery-display-shelves.jpg) |
| Ice Cream Shop tables | Sideways iPhone | 4.3 | 5.12 | 22 | 4,624 | 16 | 33 | [View](round-50/iphone-perf-r50-icecream-booth.jpg) |
| Toy Store claw, side | Sideways iPhone | 2.68 | 5.22 | 14 | 24,674 | 68 | 37 | [View](round-50/iphone-perf-r50-toys-claw-side.jpg) |
| Toy Store train curve | Sideways iPhone | 5.31 | 5.08 | 27 | 2,244 | 29 | 37 | [View](round-50/iphone-perf-r50-train-curve-low.jpg) |
| Toy Store castle close-up | Sideways iPhone | 2.49 | 5.22 | 13 | 16,396 | 18 | 38 | [View](round-50/iphone-perf-r50-castle-shop-low.jpg) |
| Salon Blue Chair | Sideways iPhone | 3.53 | 5.10 | 18 | 3,714 | 17 | 41 | [View](round-50/iphone-perf-r50-salon-blue-chair.jpg) |
| Salon Mirror Ceiling | Sideways iPhone | 9.54 | 5.03 | 48 | 1,506 | 13 | 41 | [View](round-50/iphone-perf-r50-salon-mirror-ceiling.jpg) |
| Beach Return Planks | Sideways iPhone | 2.15 | 5.12 | 11 | 30,170 | 51 | 47 | [View](round-50/iphone-perf-r50-beach-return-planks.jpg) |
| Beach Central Shore | Sideways iPhone | 5.51 | 5.08 | 28 | 16,514 | 28 | 47 | [View](round-50/iphone-perf-r50-beach-central-shore.jpg) |
| Beach Return Shelter Bench | Sideways iPhone | 2.76 | 5.43 | 15 | 19,750 | 31 | 47 | [View](round-50/iphone-perf-r50-beach-return-shelter-bench.jpg) |
| Beach Pier Right | Sideways iPhone | 3.61 | 5.27 | 19 | 15,838 | 37 | 47 | [View](round-50/iphone-perf-r50-beach-pier-right.jpg) |
| Beach Waterline | Sideways iPhone | 6.41 | 5.15 | 33 | 24,680 | 58 | 47 | [View](round-50/iphone-perf-r50-beach-waterline.jpg) |
| Vet second-floor landing | Sideways iPhone | 4.04 | 5.20 | 21 | 15,272 | 49 | 53 | [View](round-50/iphone-perf-r50-vet-upper-arrival.jpg) |
| Club Darts Lane | Sideways iPhone | 4.69 | 5.12 | 24 | 2,400 | 22 | 57 | [View](round-50/iphone-perf-r50-club-darts-lane.jpg) |
| Home Dance Active | Sideways iPhone | 1.66 | 6.02 | 10 | 8,718 | 110 | 115 | [View](round-50/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Market Street Walk** on iPad, with **454,142 triangles and 328 draws**. [Heaviest view](round-50/ipad-perf-r50-market-street-walk.jpg)

The three slowest software-rendered samples were Market Street Crossing (PC, 0.19 FPS), Bus Cabin Park (iPad, 0.24 FPS), Market Street Walk (iPad, 0.24 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

### Heaviest submissions by area

| Area | Heaviest measured view | Dominant main-camera mesh | Active lights | Estimated caster triangles | Transparent and glow triangles | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| Market and street | Market Street Walk, 454,142 triangles and 328 draws | farm static · baked mesh · 19,682 | 1 HemisphereLight, 1 DirectionalLight shadow | 241,669 | 910 | [View](round-50/ipad-perf-r50-market-street-walk.jpg) |
| Café row | Cafe Sidewalk, 247,601 triangles and 148 draws | buildFarm / static instance · baked mesh · 9,828 | 1 HemisphereLight, 1 DirectionalLight shadow | 180,311 | 742 | [View](round-50/ipad-perf-r50-cafe-sidewalk.jpg) |
| Toy Store and Salon | Toy Store entrance, 32,976 triangles and 105 draws | buildToyStore / buildClaw, batch 1 · baked mesh · 9,834 | 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight | 15,194 | 0 | [View](round-50/pc-perf-r50-toys-entrance.jpg) |
| Beach and bus | Bus Cabin Park, 441,140 triangles and 330 draws | buildSky, distant hills and trees · baked mesh outline · 19,676 | 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight | 221,619 | 22 | [View](round-50/pc-perf-r50-bus-cabin-park.jpg) |
| Velvet Room | Mafia Closed Eyes 1 Ipad, 72,161 triangles and 523 draws | buildMafia / mfPlay / mfNpcs, batch 0 · baked mesh · 11,416 | 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight | 20,756 | 101 | [View](round-50/ipad-r50-find-mafia-closed-eyes-1-ipad.jpg) |

Caster and transparent geometry counts describe the sampled views. The frame timings combine all scene costs.

### Geometry candidates

- **Market Street and the food shops.** Keep awning, shelf and pastry silhouettes. Remove covered joins at the backs of display cases and undersides of trays. Use fewer segments on far window-box flowers. Keep separately bounded areas so a camera turn can skip unseen frontage.
- **Toy Store and Salon.** Keep the train and claw gameplay silhouettes. For tiny shelf toy heads, claw seams and mirror bulbs, compare simpler round sections in the closest reachable view. Merge repeated opaque trim within each separately culled fixture. Hair and animated customer geometry must stay independent.
- **Beach, pier and bus.** Keep surf and open sightlines through windows and rails. Remove hidden mating faces underneath plank rails and the seat frames. Batch fixed opaque seat supports by side and keep the door, windows, driver and shadows independent.
- **Velvet Room and Vet.** Remove concealed faces behind fitted fixtures. Preserve body-tap areas, stairs, landings, staff faces and all interactive pick points.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Mafia Closed Eyes 1 Ipad · iPad · 72,161 triangles</summary>

View `mafia` (-1.83, 0.42) at 02:12. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 20,756 shadow-caster triangles. 15 transparent or glow meshes with 101 triangles. [Screenshot](round-50/ipad-r50-find-mafia-closed-eyes-1-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfPlay / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfPlay / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfPlay / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfPlay / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfPlay / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfPlay / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfPlay / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfPlay / mfNpcs, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfPlay / mfNpcs, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 480 | 1 | 480 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Mafia Closed Eyes 2 Iphone · Sideways iPhone · 28,664 triangles</summary>

View `mafia` (0.00, -1.87) at 08:47. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,720 shadow-caster triangles. 5 transparent or glow meshes with 56 triangles. [Screenshot](round-50/iphone-r50-find-mafia-closed-eyes-2-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfPlay / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 7,324 | 1 | 7,324 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfPlay / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 5,470 | 1 | 5,470 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfPlay / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfPlay / mfNpcs, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfPlay / mfNpcs, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 480 | 1 | 480 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Pip / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ash / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfPlay / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfPlay / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Market Main Door · PC · 300,663 triangles</summary>

View `city` (18.00, -6.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 198,391 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-market-main-door.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,550 | 1 | 9,550 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,550 | 1 | 9,550 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street Crossing · PC · 305,300 triangles</summary>

View `city` (11.40, -5.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 160,710 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-50/pc-perf-r50-market-street-crossing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,440 | 1 | 9,440 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,180 | 1 | 9,180 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Central Crates · PC · 32,466 triangles</summary>

View `market` (1.25, 1.15) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-market-central-crates.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,220 | 1 | 19,220 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,492 | 1 | 12,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Cafe Entry · PC · 10,528 triangles</summary>

View `cafe` (-0.90, 2.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,070 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-cafe-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / foodModel, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 4,918 | 1 | 4,918 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / foodModel, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 4,014 | 1 | 4,014 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / foodModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / foodModel, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe / foodModel, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe / foodModel, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Cafe Counter Plates · PC · 6,468 triangles</summary>

View `cafe` (1.48, -1.87) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,198 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-cafe-counter-plates.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / foodModel, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,858 | 1 | 2,858 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / foodModel, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,194 | 1 | 2,194 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / foodModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / foodModel, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Bakery Entrance · PC · 9,028 triangles</summary>

View `bakery` (0.80, 2.95) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,800 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-bakery-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,456 | 1 | 3,456 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,328 | 1 | 2,328 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery / glassCase scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBakery / glassCase scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBakery / glassCase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Shop entrance · PC · 6,576 triangles</summary>

View `icecream` (-0.75, 2.58) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,770 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-icecream-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,638 | 1 | 1,638 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream / glassCase scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildIceCream / glassCase scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 2 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 2 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildIceCream / glassCase scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildIceCream / glassCase scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 2 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Store entrance · PC · 32,976 triangles</summary>

View `toys` (0.12, 3.40) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 15,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-toys-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildClaw scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildClaw scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildClaw scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildClaw scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / buildClaw scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / buildClaw scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Store train, window view · PC · 8,900 triangles</summary>

View `toys` (1.80, 3.55) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,034 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-train-window-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / showroom train, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 5,170 | 1 | 5,170 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / showroom train, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 3,026 | 1 | 3,026 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / showroom train, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / showroom train, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store castle, side · PC · 31,280 triangles</summary>

View `toys` (2.45, -1.15) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 14,086 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-castle-shop-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / FURN.castle, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,438 | 1 | 9,438 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / FURN.castle, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,262 | 1 | 6,262 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / FURN.castle scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / FURN.castle scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / FURN.castle scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / FURN.castle scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildToyStore / FURN.castle scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Counter · PC · 4,946 triangles</summary>

View `salon` (-1.12, 2.70) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,640 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-salon-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,720 | 1 | 1,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,600 | 1 | 1,600 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon / hsCustomer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsCustomer, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Park Bus Stop · PC · 322,962 triangles</summary>

View `city` (-15.35, 1.10) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 184,313 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-50/pc-perf-r50-park-bus-stop.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,556 | 1 | 18,556 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 14,460 | 1 | 14,460 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,588 | 1 | 10,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Beach Pier Start · PC · 18,226 triangles</summary>

View `beach` (8.55, -14.00) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/pc-perf-r50-beach-pier-start.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 160.70 × 21.34 × 477.37 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 159.79 × 20.97 × 475.60 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 940 | 1 | 940 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 10 · baked mesh | 37.86 × 10.93 × 15.19 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 7 · baked mesh | 37.32 × 12.41 × 19.78 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildBus, batch 6 · baked mesh | 33.42 × 12.23 × 18.41 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 9 · baked mesh | 33.45 × 11.91 × 19.06 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Lobby Front · PC · 11,554 triangles</summary>

View `vet` (0.06, 2.77) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/pc-perf-r50-vet-lobby-front.jpg)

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
<summary>Home Front · PC · 5,340 triangles</summary>

View `home` (0.00, 2.45) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,490 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-50/pc-perf-r50-home-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn / dance, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn / dance, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn / dance, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn / dance, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bus Cabin Park · PC · 441,140 triangles</summary>

View `city` (-17.75, 2.78) at 08:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 221,619 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-50/pc-perf-r50-bus-cabin-park.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bus Cabin Park · iPad · 410,736 triangles</summary>

View `city` (-17.75, 2.78) at 08:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 209,047 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-50/ipad-perf-r50-bus-cabin-park.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,284 | 1 | 9,284 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 9,032 | 1 | 9,032 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bus Cabin Park · Sideways iPhone · 322,539 triangles</summary>

View `city` (-17.75, 2.78) at 08:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 204,590 shadow-caster triangles. 22 transparent or glow meshes with 910 triangles. [Screenshot](round-50/iphone-perf-r50-bus-cabin-park.jpg)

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
<summary>Bus Cabin Beach · PC · 31,632 triangles</summary>

View `beach` (-34.82, 3.50) at 19:34. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 20,250 shadow-caster triangles. 3 transparent or glow meshes with 36 triangles. [Screenshot](round-50/pc-perf-r50-bus-cabin-beach.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busSeat, batch 4 · baked mesh outline | 160.70 × 21.34 × 477.37 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busSeat, batch 4 · baked mesh | 159.79 × 20.97 × 475.60 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBus / busSeat, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,278 | 1 | 3,278 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBus / busSeat, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,272 | 1 | 3,272 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | bus · baked mesh | 0.66 × 1.19 × 1.10 | 1,224 | 1 | 1,224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBus / busSeat, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bus · baked mesh outline | 0.72 × 1.26 × 1.14 | 708 | 1 | 708 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Bus Cabin Beach · iPad · 30,856 triangles</summary>

View `beach` (-34.82, 3.50) at 19:34. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 18,634 shadow-caster triangles. 3 transparent or glow meshes with 36 triangles. [Screenshot](round-50/ipad-perf-r50-bus-cabin-beach.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busSeat, batch 4 · baked mesh outline | 171.25 × 21.72 × 474.67 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busSeat, batch 4 · baked mesh | 170.33 × 21.34 × 472.90 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBus / busSeat, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,278 | 1 | 3,278 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBus / busSeat, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,272 | 1 | 3,272 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | bus · baked mesh | 0.66 × 1.19 × 1.10 | 1,224 | 1 | 1,224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBus / busSeat, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bus · baked mesh outline | 0.72 × 1.26 × 1.14 | 708 | 1 | 708 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Bus Cabin Beach · Sideways iPhone · 51,074 triangles</summary>

View `beach` (-34.82, 3.50) at 19:34. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,716 shadow-caster triangles. 4 transparent or glow meshes with 46 triangles. [Screenshot](round-50/iphone-perf-r50-bus-cabin-beach.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busSeat, batch 4 · baked mesh outline | 168.82 × 21.14 × 483.96 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busSeat, batch 4 · baked mesh | 167.91 × 20.77 × 482.19 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBus / busSeat, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBus / busSeat, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBus / busSeat, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBus / busSeat, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBus / busSeat, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,732 | 1 | 2,732 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 10 | buildBus / busSeat, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 2,716 | 1 | 2,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |

</details>

<details>
<summary>Market Street Walk · iPad · 454,142 triangles</summary>

View `city` (25.10, -7.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 241,669 shadow-caster triangles. 9 transparent or glow meshes with 910 triangles. [Screenshot](round-50/ipad-perf-r50-market-street-walk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,164 | 1 | 15,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,080 | 1 | 15,080 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,620 | 1 | 13,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,280 | 1 | 12,280 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market West Produce · iPad · 30,688 triangles</summary>

View `market` (-3.25, 0.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/ipad-perf-r50-market-west-produce.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 18,332 | 1 | 18,332 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 11,604 | 1 | 11,604 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Market Exit Up · iPad · 612 triangles</summary>

View `market` (-1.40, 2.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,316 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/ipad-perf-r50-market-exit-up.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildMarket / shelfUnit, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 8 | market root · Plane | 14.00 × 10.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 9 | market root · Plane | 14.40 × 10.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Cafe Sidewalk · iPad · 247,601 triangles</summary>

View `city` (32.00, -7.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 180,311 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-50/ipad-perf-r50-cafe-sidewalk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,631 | 1 | 8,631 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,631 | 1 | 8,631 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 7,824 | 1 | 7,824 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cafe Tables · iPad · 8,744 triangles</summary>

View `cafe` (-2.14, 0.88) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,366 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/ipad-perf-r50-cafe-tables.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / foodModel, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 3,972 | 1 | 3,972 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / foodModel, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 3,188 | 1 | 3,188 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / foodModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / foodModel, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Bakery Counter Trays · iPad · 4,632 triangles</summary>

View `bakery` (-0.12, -1.77) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/ipad-perf-r50-bakery-counter-trays.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,848 | 1 | 1,848 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Shop display · iPad · 4,172 triangles</summary>

View `icecream` (1.54, -1.65) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/ipad-perf-r50-icecream-glass-tubs.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 966 | 1 | 966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Toy Store claw, front · iPad · 8,730 triangles</summary>

View `toys` (-3.63, -1.69) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,370 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/ipad-perf-r50-toys-claw.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Salon Product Shelf · iPad · 3,540 triangles</summary>

View `salon` (-3.75, 0.65) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,988 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/ipad-perf-r50-salon-product-shelf.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,784 | 1 | 1,784 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 952 | 1 | 952 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Pink Chair · iPad · 3,186 triangles</summary>

View `salon` (-0.90, -0.64) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/ipad-perf-r50-salon-pink-chair.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,156 | 1 | 1,156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 764 | 1 | 764 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Bus Stop · iPad · 11,866 triangles</summary>

View `beach` (-31.00, 1.50) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 9,398 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/ipad-perf-r50-beach-bus-stop.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 171.25 × 21.72 × 474.67 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 170.33 × 21.34 × 472.90 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Sandcastle · iPad · 21,540 triangles</summary>

View `beach` (-1.60, 4.70) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,866 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/ipad-perf-r50-beach-sandcastle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 171.25 × 21.72 × 474.67 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 170.33 × 21.34 × 472.90 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,126 | 1 | 3,126 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,120 | 1 | 3,120 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildBus, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Lookout · iPad · 14,262 triangles</summary>

View `beach` (23.45, -14.00) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,200 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/ipad-perf-r50-beach-pier-lookout.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 171.25 × 21.72 × 474.67 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 170.33 × 21.34 × 472.90 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildBus, batch 9 · baked mesh | 33.75 × 10.71 × 16.69 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildBeach / buildBus, batch 5 · baked mesh | 25.09 × 10.86 × 15.97 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildBus, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 316 | 1 | 316 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh outline | 0.51 × 2.28 × 2.42 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet Room table · iPad · 33,842 triangles</summary>

View `mafia` (0.01, 2.27) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,656 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-50/ipad-perf-r50-club-round-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Back Bar · iPad · 29,436 triangles</summary>

View `mafia` (8.55, 0.80) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,680 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/ipad-perf-r50-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,404 | 1 | 9,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,418 | 1 | 7,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Market East Aisle · Sideways iPhone · 17,250 triangles</summary>

View `market` (3.18, -0.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-market-east-aisle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 9,356 | 1 | 9,356 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 6,356 | 1 | 6,356 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Meal Labels · Sideways iPhone · 27,556 triangles</summary>

View `market` (-3.10, -1.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-market-meal-labels.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 16,688 | 1 | 16,688 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 10,116 | 1 | 10,116 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery Display Shelves · Sideways iPhone · 5,030 triangles</summary>

View `bakery` (-3.56, -0.88) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,600 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-bakery-display-shelves.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 2,844 | 1 | 2,844 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Shop tables · Sideways iPhone · 4,624 triangles</summary>

View `icecream` (-1.65, 1.25) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,190 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-icecream-booth.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,338 | 1 | 1,338 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store claw, side · Sideways iPhone · 24,674 triangles</summary>

View `toys` (-3.22, 0.13) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-toys-claw-side.jpg)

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
<summary>Toy Store train curve · Sideways iPhone · 2,244 triangles</summary>

View `toys` (2.30, 2.10) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,238 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-train-curve-low.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / showroom train, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / showroom train, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / showroom train, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 224 | 1 | 224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / showroom train, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store castle close-up · Sideways iPhone · 16,396 triangles</summary>

View `toys` (1.40, -0.17) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,214 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-castle-shop-low.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / FURN.castle, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,402 | 1 | 9,402 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / FURN.castle, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,226 | 1 | 6,226 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / FURN.castle, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / FURN.castle, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Blue Chair · Sideways iPhone · 3,714 triangles</summary>

View `salon` (2.80, -1.52) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-salon-blue-chair.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,256 | 1 | 1,256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsCustomer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Mirror Ceiling · Sideways iPhone · 1,506 triangles</summary>

View `salon` (-3.05, -2.25) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-salon-mirror-ceiling.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsCustomer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 356 | 1 | 356 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsCustomer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsCustomer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsCustomer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsCustomer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Return Planks · Sideways iPhone · 30,170 triangles</summary>

View `beach` (-25.30, 0.70) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 19,158 shadow-caster triangles. 4 transparent or glow meshes with 38 triangles. [Screenshot](round-50/iphone-perf-r50-beach-return-planks.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 168.82 × 21.14 × 483.96 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 167.91 × 20.77 × 482.19 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,516 | 1 | 2,516 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | bus · baked mesh | 0.66 × 1.19 × 1.10 | 1,224 | 1 | 1,224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bus · baked mesh outline | 0.72 × 1.26 × 1.14 | 708 | 1 | 708 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach Central Shore · Sideways iPhone · 16,514 triangles</summary>

View `beach` (5.20, -3.45) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,292 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/iphone-perf-r50-beach-central-shore.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 168.82 × 21.14 × 483.96 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 167.91 × 20.77 × 482.19 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 6 · baked mesh | 31.94 × 10.49 × 16.11 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach / buildBus, batch 8 · baked mesh | 26.27 × 10.17 × 17.43 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Return Shelter Bench · Sideways iPhone · 19,750 triangles</summary>

View `beach` (-25.75, -1.23) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,456 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/iphone-perf-r50-beach-return-shelter-bench.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 168.82 × 21.14 × 483.96 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 167.91 × 20.77 × 482.19 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,278 | 1 | 3,278 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,272 | 1 | 3,272 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / buildBus, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 212 | 1 | 212 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 176 | 1 | 176 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Right · Sideways iPhone · 15,838 triangles</summary>

View `beach` (18.40, -13.44) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,354 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/iphone-perf-r50-beach-pier-right.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 168.82 × 21.14 × 483.96 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 167.91 × 20.77 × 482.19 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildBus, batch 6 · baked mesh | 31.94 × 10.49 × 16.11 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 9 · baked mesh | 32.14 × 9.39 × 14.73 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 8 · baked mesh | 26.27 × 10.17 × 17.43 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Waterline · Sideways iPhone · 24,680 triangles</summary>

View `beach` (-1.60, 15.80) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,986 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/iphone-perf-r50-beach-waterline.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 168.82 × 21.14 × 483.96 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 167.91 × 20.77 × 482.19 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 10 · baked mesh | 39.25 × 11.59 × 17.56 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildBus, batch 7 · baked mesh | 37.23 × 10.48 × 16.32 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 6 · baked mesh | 31.94 × 10.49 × 16.11 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 9 · baked mesh | 32.14 × 9.39 × 14.73 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet second-floor landing · Sideways iPhone · 15,272 triangles</summary>

View `vet` (-3.10, 39.65) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-50/iphone-perf-r50-vet-upper-arrival.jpg)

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
<summary>Club Darts Lane · Sideways iPhone · 2,400 triangles</summary>

View `mafia` (8.80, -7.02) at 21:29. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-50/iphone-perf-r50-club-darts-lane.jpg)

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

<details>
<summary>Home Dance Active · Sideways iPhone · 8,718 triangles</summary>

View `home` (0.00, 1.48) at 22:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,354 shadow-caster triangles. 8 transparent or glow meshes with 464 triangles. [Screenshot](round-50/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn / dance, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn / dance, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

48 day views and 48 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Counter Trays | [Day](round-50/pc-r50-walk-bakery-counter-trays-day.jpg) | [Night](round-50/pc-r50-walk-bakery-counter-trays-night.jpg) |
| Bakery Display Shelves | [Day](round-50/pc-r50-walk-bakery-display-shelves-day.jpg) | [Night](round-50/pc-r50-walk-bakery-display-shelves-night.jpg) |
| Bakery Entrance | [Day](round-50/pc-r50-walk-bakery-entrance-day.jpg) | [Night](round-50/pc-r50-walk-bakery-entrance-night.jpg) |
| Bakery Sidewalk | [Day](round-50/pc-r50-walk-bakery-sidewalk-day.jpg) | [Night](round-50/pc-r50-walk-bakery-sidewalk-night.jpg) |
| Beach Bus Stop | [Day](round-50/pc-r50-walk-beach-bus-stop-day.jpg) | [Night](round-50/pc-r50-walk-beach-bus-stop-night.jpg) |
| Beach Central Shore | [Day](round-50/pc-r50-walk-beach-central-shore-day.jpg) | [Night](round-50/pc-r50-walk-beach-central-shore-night.jpg) |
| Beach Pier Lookout | [Day](round-50/pc-r50-walk-beach-pier-lookout-day.jpg) | [Night](round-50/pc-r50-walk-beach-pier-lookout-night.jpg) |
| Beach Pier Right | [Day](round-50/pc-r50-walk-beach-pier-right-day.jpg) | [Night](round-50/pc-r50-walk-beach-pier-right-night.jpg) |
| Beach Pier Start | [Day](round-50/pc-r50-walk-beach-pier-start-day.jpg) | [Night](round-50/pc-r50-walk-beach-pier-start-night.jpg) |
| Beach Return Planks | [Day](round-50/pc-r50-walk-beach-return-planks-day.jpg) | [Night](round-50/pc-r50-walk-beach-return-planks-night.jpg) |
| Beach Return Shelter Bench | [Day](round-50/pc-r50-walk-beach-return-shelter-bench-day.jpg) | [Night](round-50/pc-r50-walk-beach-return-shelter-bench-night.jpg) |
| Beach Sandcastle | [Day](round-50/pc-r50-walk-beach-sandcastle-day.jpg) | [Night](round-50/pc-r50-walk-beach-sandcastle-night.jpg) |
| Beach Surf Stand | [Day](round-50/pc-r50-walk-beach-surf-stand-day.jpg) | [Night](round-50/pc-r50-walk-beach-surf-stand-night.jpg) |
| Beach Waterline | [Day](round-50/pc-r50-walk-beach-waterline-day.jpg) | [Night](round-50/pc-r50-walk-beach-waterline-night.jpg) |
| Cafe Counter Plates | [Day](round-50/pc-r50-walk-cafe-counter-plates-day.jpg) | [Night](round-50/pc-r50-walk-cafe-counter-plates-night.jpg) |
| Cafe Entry | [Day](round-50/pc-r50-walk-cafe-entry-day.jpg) | [Night](round-50/pc-r50-walk-cafe-entry-night.jpg) |
| Cafe Sidewalk | [Day](round-50/pc-r50-walk-cafe-sidewalk-day.jpg) | [Night](round-50/pc-r50-walk-cafe-sidewalk-night.jpg) |
| Cafe Tables | [Day](round-50/pc-r50-walk-cafe-tables-day.jpg) | [Night](round-50/pc-r50-walk-cafe-tables-night.jpg) |
| Toy Store castle close-up | [Day](round-50/pc-r50-walk-castle-shop-low-day.jpg) | [Night](round-50/pc-r50-walk-castle-shop-low-night.jpg) |
| Toy Store castle, side | [Day](round-50/pc-r50-walk-castle-shop-side-day.jpg) | [Night](round-50/pc-r50-walk-castle-shop-side-night.jpg) |
| Club Darts Lane | [Day](round-50/pc-r50-walk-club-darts-lane-day.jpg) | [Night](round-50/pc-r50-walk-club-darts-lane-night.jpg) |
| Velvet Room table | [Day](round-50/pc-r50-walk-club-round-table-day.jpg) | [Night](round-50/pc-r50-walk-club-round-table-night.jpg) |
| Ice Cream Shop tables | [Day](round-50/pc-r50-walk-icecream-booth-day.jpg) | [Night](round-50/pc-r50-walk-icecream-booth-night.jpg) |
| Ice Cream Shop entrance | [Day](round-50/pc-r50-walk-icecream-entrance-day.jpg) | [Night](round-50/pc-r50-walk-icecream-entrance-night.jpg) |
| Ice Cream Shop display | [Day](round-50/pc-r50-walk-icecream-glass-tubs-day.jpg) | [Night](round-50/pc-r50-walk-icecream-glass-tubs-night.jpg) |
| Icecream Sidewalk | [Day](round-50/pc-r50-walk-icecream-sidewalk-day.jpg) | [Night](round-50/pc-r50-walk-icecream-sidewalk-night.jpg) |
| Market Central Crates | [Day](round-50/pc-r50-walk-market-central-crates-day.jpg) | [Night](round-50/pc-r50-walk-market-central-crates-night.jpg) |
| Market East Aisle | [Day](round-50/pc-r50-walk-market-east-aisle-day.jpg) | [Night](round-50/pc-r50-walk-market-east-aisle-night.jpg) |
| Market Exit Up | [Day](round-50/pc-r50-walk-market-exit-up-day.jpg) | [Night](round-50/pc-r50-walk-market-exit-up-night.jpg) |
| Market Main Door | [Day](round-50/pc-r50-walk-market-main-door-day.jpg) | [Night](round-50/pc-r50-walk-market-main-door-night.jpg) |
| Market Meal Labels | [Day](round-50/pc-r50-walk-market-meal-labels-day.jpg) | [Night](round-50/pc-r50-walk-market-meal-labels-night.jpg) |
| Market Street Crossing | [Day](round-50/pc-r50-walk-market-street-crossing-day.jpg) | [Night](round-50/pc-r50-walk-market-street-crossing-night.jpg) |
| Market Street Walk | [Day](round-50/pc-r50-walk-market-street-walk-day.jpg) | [Night](round-50/pc-r50-walk-market-street-walk-night.jpg) |
| Market West Produce | [Day](round-50/pc-r50-walk-market-west-produce-day.jpg) | [Night](round-50/pc-r50-walk-market-west-produce-night.jpg) |
| Park Bus Stop | [Day](round-50/pc-r50-walk-park-bus-stop-day.jpg) | [Night](round-50/pc-r50-walk-park-bus-stop-night.jpg) |
| Salon Blue Chair | [Day](round-50/pc-r50-walk-salon-blue-chair-day.jpg) | [Night](round-50/pc-r50-walk-salon-blue-chair-night.jpg) |
| Salon Counter | [Day](round-50/pc-r50-walk-salon-counter-day.jpg) | [Night](round-50/pc-r50-walk-salon-counter-night.jpg) |
| Salon Mirror Ceiling | [Day](round-50/pc-r50-walk-salon-mirror-ceiling-day.jpg) | [Night](round-50/pc-r50-walk-salon-mirror-ceiling-night.jpg) |
| Salon Pink Chair | [Day](round-50/pc-r50-walk-salon-pink-chair-day.jpg) | [Night](round-50/pc-r50-walk-salon-pink-chair-night.jpg) |
| Salon Product Shelf | [Day](round-50/pc-r50-walk-salon-product-shelf-day.jpg) | [Night](round-50/pc-r50-walk-salon-product-shelf-night.jpg) |
| Salon Rack Turn | [Day](round-50/pc-r50-walk-salon-rack-turn-day.jpg) | [Night](round-50/pc-r50-walk-salon-rack-turn-night.jpg) |
| Salon Street | [Day](round-50/pc-r50-walk-salon-street-day.jpg) | [Night](round-50/pc-r50-walk-salon-street-night.jpg) |
| Toy Store claw, front | [Day](round-50/pc-r50-walk-toys-claw-day.jpg) | [Night](round-50/pc-r50-walk-toys-claw-night.jpg) |
| Toy Store claw, side | [Day](round-50/pc-r50-walk-toys-claw-side-day.jpg) | [Night](round-50/pc-r50-walk-toys-claw-side-night.jpg) |
| Toy Store entrance | [Day](round-50/pc-r50-walk-toys-entrance-day.jpg) | [Night](round-50/pc-r50-walk-toys-entrance-night.jpg) |
| Toys Street | [Day](round-50/pc-r50-walk-toys-street-day.jpg) | [Night](round-50/pc-r50-walk-toys-street-night.jpg) |
| Toy Store train curve | [Day](round-50/pc-r50-walk-train-curve-low-day.jpg) | [Night](round-50/pc-r50-walk-train-curve-low-night.jpg) |
| Toy Store train, window view | [Day](round-50/pc-r50-walk-train-window-side-day.jpg) | [Night](round-50/pc-r50-walk-train-window-side-night.jpg) |
