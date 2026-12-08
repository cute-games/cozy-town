# Cozy Town Bug Hunt · Round 74

Tested **2026120804**, `claude/hunt-fixes` at `0cc6dac741b6640b7b2e747375544fa40b8247e5`. The second fetch ran immediately before the Playwright launch. Main was `f2fb157f` at build `2026120714`.

PC used 1366 × 768 with keyboard and mouse, iPad 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light, dark, daylight, dusk and winter night. Six separate player saves shared a local presence relay. Calendar dates, eligible bookings, role deals and repeatable camera poses were staged for coverage.

**New findings** · 1 lag · 2 scuff · 2 not working.

## VERIFY

| Round 73 item | Status when testing began |
| --- | --- |
| B01 · Wardrobe can cover a standing Friends Lane guest | Not fixed yet on the tested build. |
| A01 · Lit floor lamp Move and Cancel retains shader references | Not fixed yet on the tested build. |

The second fetch still returned build 2026120804. Both replays were deferred at the requested 2026120805 threshold.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash entered through door 31 of the Apartments by the park and played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Town won in round 2. 6/6 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Fern voted out (Mafia!) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Ash voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-74/iphone-r74-mafia-1-Fern-result.jpg) · [iPad](round-74/ipad-r74-mafia-1-Pip-result.jpg) · [iPad](round-74/ipad-r74-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Detective, Ash as Doctor. Mafia won in round 2. 3/3 logged body taps selected their targets. 👻 Round 1, night: Mama Mozzare… was caught · 🗳️ Round 1, vote: Vinny Cannoli voted out (not Mafia) · 👻 Round 2, night: Ash was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-74/iphone-r74-mafia-2-Fern-result.jpg) · [iPad](round-74/ipad-r74-mafia-2-Pip-result.jpg) · [iPad](round-74/ipad-r74-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🎩 Mafia · 👻 Ghost: watch |
| Night | Eliminated player | No | 🎩 Mafia · 👻 Ghost: watch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Night | Detective | No | 🔍 Detective · ✅ Done |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-74/ipad-r74-mafia-1-Pip-eyes.jpg) · [Sideways iPhone](round-74/iphone-r74-mafia-2-Fern-eyes.jpg) · [iPad](round-74/ipad-r74-mafia-1-Pip-ghost-vote.jpg) · [Sideways iPhone](round-74/iphone-r74-mafia-1-Fern-ghost-vote.jpg) · [iPad](round-74/ipad-r74-mafia-1-Ash-night-body.jpg) · [iPad](round-74/ipad-r74-mafia-1-Ash-vote-body.jpg) · [iPad](round-74/ipad-r74-mafia-2-Ash-night-body.jpg) · [iPad](round-74/ipad-r74-mafia-2-Pip-night-body.jpg) · [Sideways iPhone](round-74/iphone-r74-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-74/iphone-r74-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-74/iphone-r74-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-74/iphone-r74-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Market Street and Market | Crossed the street during the walk, opened the counter, bought apples, bread and milk, and followed the shopper from the second page. | [PC](round-74/pc-r74-walked-market-street-1.jpg) · [PC](round-74/pc-r74-walked-market-street-2.jpg) · [Sideways iPhone](round-74/iphone-r74-market-menu.jpg) · [Sideways iPhone](round-74/iphone-r74-market-paid-apple.jpg) · [Sideways iPhone](round-74/iphone-r74-market-paid-bread.jpg) · [Sideways iPhone](round-74/iphone-r74-market-paid-milk.jpg) · [iPad](round-74/ipad-r74-market-checkout-watcher.jpg) |
| Cozy Bank | The Market purchases left a 19-coin debit. The Sell tab credited 30 coins for two eggs and milk. The Bank balance and both descriptions matched after the sale. | [Sideways iPhone](round-74/iphone-r74-bank-after-market-purchase.jpg) · [Sideways iPhone](round-74/iphone-r74-bank-after-market-sale.jpg) |
| Cozy Park playground at dusk | Approached the swing and slide using the normal prompts. Pumped the swing and compared both player and watcher views. | [Sideways iPhone](round-74/iphone-r74-playground-swing-action.jpg) · [iPad](round-74/ipad-r74-playground-swing-watcher.jpg) · [Sideways iPhone](round-74/iphone-r74-playground-slide-action.jpg) · [iPad](round-74/ipad-r74-playground-slide-watcher.jpg) |
| Duck Pond at dusk | Fed the ducks from the small pond’s bank and looked from both player and watcher views. The walking pass also followed the pond path. | [iPad](round-74/ipad-r74-replay-duck-pond-native-feed-watcher.jpg) · [Sideways iPhone](round-74/iphone-r74-replay-duck-pond-native-feed-prompt.jpg) · [Sideways iPhone](round-74/iphone-r74-replay-duck-pond-native-feed.jpg) · [PC](round-74/pc-r74-walked-pond-path-1.jpg) · [PC](round-74/pc-r74-walked-pond-path-2.jpg) |
| Beach camp at night | Arrived at the beach, built a campsite, toasted a marshmallow and checked separate berths with two players. The third-client replay compared the tent and the response to a full tent. | [iPad](round-74/ipad-r74-camp-watches-built.jpg) · [iPad](round-74/ipad-r74-camp-marshmallow.jpg) · [iPad](round-74/ipad-r74-camp-berth-2.jpg) · [Sideways iPhone](round-74/iphone-r74-camp-berth-1.jpg) · [iPad](round-74/ipad-r74-camp-wake-and-clear.jpg) · [Sideways iPhone](round-74/iphone-r74-camp-wake-and-clear.jpg) · [iPad](round-74/ipad-r74-camp-third-occupant-response.jpg) · [PC](round-74/pc-r74-camp-third-occupant-response.jpg) |
| Photographer and photo viewer | Accepted a booking, matched the requested background, used pose and zoom controls, and checked the result and archive. The sideways iPhone chat failed to open (C02). | [Sideways iPhone](round-74/iphone-r74-replay-photographer-booking.jpg) · [iPad](round-74/ipad-r74-replay-photographer-clients-watcher.jpg) · [Sideways iPhone](round-74/iphone-r74-replay-photographer-viewfinder-requested.jpg) · [Sideways iPhone](round-74/iphone-r74-replay-photographer-viewfinder-posed.jpg) · [Sideways iPhone](round-74/iphone-r74-replay-photographer-result.jpg) · [Sideways iPhone](round-74/iphone-r74-replay-photographer-photo-chat.jpg) |
| Darts | Completed all three rounds of darts (nine throws) and checked the watcher’s view. | [Sideways iPhone](round-74/iphone-r74-darts-coolmath-finish.jpg) · [iPad](round-74/ipad-r74-darts-coolmath-watcher.jpg) |
| Back Bar | Ordered from the Back Bar and watched the service from the second page. | [Sideways iPhone](round-74/iphone-r74-bar-menu47.jpg) · [Sideways iPhone](round-74/iphone-r74-bar-order47.jpg) · [iPad](round-74/ipad-r74-bar-serve-watcher47.jpg) |
| Pets, phone and dance | Opened pet care and used its controls. Opened the phone apps and checked the held-phone pose. Completed the home duet to the results on both profiles. | [Sideways iPhone](round-74/iphone-r74-pet-care-action.jpg) · [iPad](round-74/ipad-r74-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-74/iphone-r74-phone-map-iphone.jpg) · [iPad](round-74/ipad-r74-dance-duet-active.jpg) · [iPad](round-74/ipad-r74-dance-duet-result.jpg) · [Sideways iPhone](round-74/iphone-r74-dance-duet-active.jpg) · [Sideways iPhone](round-74/iphone-r74-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 4.7 m and turned about 90°. The watcher saw alternating arm and leg swing with peaks of 0.43 and 0.54 radians, and 3.3 cm of body bob. [View](round-74/r74-side-player-iphone.webm) · [iPad](round-74/ipad-r74-r38-side-player-iphone-00.jpg) · [iPad](round-74/ipad-r74-r38-side-player-iphone-04.jpg) · [iPad](round-74/ipad-r74-r38-side-player-iphone-08.jpg) · [iPad](round-74/ipad-r74-r38-side-player-iphone-12.jpg) · [iPad](round-74/ipad-r74-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow and 3 blocks play or loses progress. Only repeated findings are counted.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Photographer result card · Flower Corner (-19.12, -2.67) and School (-25.00, -53.20). | After Snap pays, Escape leaves the result card visible and marks the paid booking as waiting. Reload and the same client order can be completed a second time. The daily job counter goes from one to two for that same order, with two payments (PC +90 then +90 coins and iPad +90 then +90 coins). | [PC](round-74/pc-r74-replay-photo-escape-first-paid-pc-light.jpg) · [PC](round-74/pc-r74-replay-photo-escape-paid-card-pc-light.jpg) · [PC](round-74/pc-r74-replay-photo-escape-after-reload-pc-light.jpg) · [PC](round-74/pc-r74-replay-photo-escape-reopened-booking-pc-light.jpg) · [PC](round-74/pc-r74-replay-photo-escape-same-booking-paid-again-pc-light.jpg) · [iPad](round-74/ipad-r74-replay-photo-escape-first-paid-ipad-dark.jpg) · [iPad](round-74/ipad-r74-replay-photo-escape-paid-card-ipad-dark.jpg) · [iPad](round-74/ipad-r74-replay-photo-escape-after-reload-ipad-dark.jpg) · [iPad](round-74/ipad-r74-replay-photo-escape-reopened-booking-ipad-dark.jpg) · [iPad](round-74/ipad-r74-replay-photo-escape-same-booking-paid-again-ipad-dark.jpg) |
| C02 | Not working | 2 | Sideways iPhone · Phone → Messages → Photos or Rosie after a paid shoot, at (-25.00, -53.20), (-17.00, -2.70). | Tap the Photos or Rosie row. The right pane stays on Town chat. Photos is marked read even though the saved picture and client message never open. The same saved photo flow works on PC and iPad. | [Sideways iPhone](round-74/iphone-r74-viewer-photos-unread-in-list.jpg) · [Sideways iPhone](round-74/iphone-r74-viewer-photos-read-next-to-town-chat.jpg) · [Sideways iPhone](round-74/iphone-r74-viewer-photos-row-after-iphone-light.jpg) · [Sideways iPhone](round-74/iphone-r74-viewer-rosie-row-after-iphone-light.jpg) · [Sideways iPhone](round-74/iphone-r74-viewer-photos-row-after-iphone-dark.jpg) · [Sideways iPhone](round-74/iphone-r74-viewer-rosie-row-after-iphone-dark.jpg) · [PC](round-74/pc-r74-replay-photo-archive-inline-light.jpg) · [iPad](round-74/ipad-r74-replay-photo-archive-inline-dark.jpg) |
| A01 | Lag | 2 | Cozy Park fountain and nearby backdrops (−22.00, 11.60) | Set up the photo or cycle the backdrop. A single auto-framing action took 109–273 ms on the inspection host and did 6 occlusion raycasts before returning. The camera controls wait for that synchronous calculation. | [PC](round-74/pc-r74-photographer-budget-park-start-pc.jpg) · [PC](round-74/pc-r74-photographer-budget-park-changed-pc.jpg) · [Sideways iPhone](round-74/iphone-r74-photographer-budget-park-start-iphone.jpg) · [Sideways iPhone](round-74/iphone-r74-photographer-budget-park-changed-iphone.jpg) |
| B01 | Scuff | 1 | Beach campsite · tent (−25.40, 6.00), approach (−22.60, 6.05) and side (−25.75, 9.10). | With both berths occupied, the two name badges overlap above the tent. One sleeper’s name is partly or wholly covered. The estimated sprite rectangles overlap by up to 187 pixels horizontally in the recorded views. | [PC](round-74/pc-r74-tent-two-sleepers-front.jpg) · [PC](round-74/pc-r74-tent-two-sleepers-look-along.jpg) · [PC](round-74/pc-r74-tent-two-sleepers-far-shore.jpg) · [iPad](round-74/ipad-r74-tent-two-sleepers-front.jpg) · [iPad](round-74/ipad-r74-tent-two-sleepers-look-along.jpg) · [iPad](round-74/ipad-r74-tent-two-sleepers-far-shore.jpg) |
| B02 | Scuff | 1 | Beach campsite · tent (−25.40, 6.00), looking through the flap from (−22.60, 6.05). | The watcher sees both sleeping campers with their normal open eyes while they lie under the blanket with 💤 above them. | [PC](round-74/pc-r74-tent-two-sleepers-front.jpg) · [iPad](round-74/ipad-r74-tent-two-sleepers-front.jpg) |

## Suggested fix order

1. **C01.** Keep a paid result terminal. Constrain the Escape handler to the live viewfinder and guard ptLater against completed orders. Route an exit from the paid card through the existing Bye transition. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/03-game.js#L2636) · [js/09-mainloop.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/09-mainloop.js#L2847)
2. **C02.** Switch the app to the NPC Messages view before applying the selected thread. Update the unread count only after opening that thread. [js/06-jobs.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/06-jobs.js#L97) · [js/08-hud.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/08-hud.js#L844) · [js/05-map.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/05-map.js#L477)
3. **A01.** Narrow the raycast scene to nearby occluders and use candidate bounding boxes before touching triangle meshes. Reuse an already valid camera candidate before searching others. Keep the existing frame and visibility tests as the final check. [js/09-mainloop.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/09-mainloop.js#L2874) · [js/09-mainloop.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/09-mainloop.js#L2886)
4. **B01.** Place the two sleeper name sprites in separate screen rows when their projected widths collide. Apply separation after the special tent pose sets the sprite height. [js/02-world.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/02-world.js#L1003) · [js/03-game.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/03-game.js#L1743)
5. **B02.** Give the peer’s sleeping pose closed eyes when it enters the lying state. Restore its normal expression when it wakes. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/03-game.js#L2021) · [js/02-world.js](https://github.com/cute-games/cozy-town/blob/0cc6dac741b6640b7b2e747375544fa40b8247e5/js/02-world.js#L1003)

## Self-review

- Six isolated profiles used the game’s presence receiver with a local relay. Mafia used normal elapsed-time phase timers and touch on projected character bodies. Lag was sampled through separate continuously rendered views.
- **C01.** Used real keyboard Escape and normal browser reloads in independent test saves. Compared the order ID, saved status, wallet and daily count before and after the second shot.
- **C02.** Used native touches after completing a paid shoot in separate light and dark sideways iPhone profiles. Confirmed the selected thread and app state, the saved picture and the disappearing unread count. Opened the saved images on the larger layouts as a control.
- **A01.** Wrapped the game’s camera calculation in the browser to time the synchronous call and count its native occlusion rays. Used the normal setup and background controls. The delays describe the test host.
- **B01.** Used two different three-client sessions with the sleepers in separate berths. Repeated the front and side views with PC and iPad watchers. One occupied berth and a rejected third camper serve as controls.
- **B02.** Reviewed the tent opening in two separate sessions with two different pairs of campers in separate berths. Both profiles had entered the sleeping pose and showed the sleep marker.
- Browser logging captured no JavaScript page errors, request failures or game console errors from the six-client session.
- Discarded the first feeding capture because the action finder had selected the separate Duck Dock. The repeat checked the prompt’s coordinates and used the native action at Duck Pond.
- Compared the new rows against the archive. Earlier reports already cover sharing a campsite, capacity and berth selection, and Escape from an active photo viewfinder. The new rows concern name badges in separate berths and Escape after payment.
- The first Photographer run from inside the Market did not generate a booking. The completed repeats started outdoors in town. An initial replay script stopped after reload because it lost the camera test helpers. The independent replays used the normal reload and then finished the same booking through the game controls.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. Initial samples shared CPU with recording and playtest clients. Single-client repeats are labeled in the view name. Use draw counts and ranked meshes for scene comparison. Timings describe the SwiftShader test host. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Market Street West Crossing | PC | 0.44 | 6.82 | 3 | 287,756 | 225 | 43 | [View](round-74/pc-perf-r74-market-street-west-crossing-day.jpg) |
| Market Street From Bakery | PC | 0.54 | 5.60 | 3 | 563,195 | 456 | 62 | [View](round-74/pc-perf-r74-market-street-from-bakery-day.jpg) |
| Market Street Approach From Square | PC | 0.7 | 5.70 | 4 | 289,806 | 230 | 63 | [View](round-74/pc-perf-r74-market-street-approach-from-square-day.jpg) |
| Market Counter From Door | PC | 1.76 | 5.10 | 9 | 32,938 | 26 | 65 | [View](round-74/pc-perf-r74-market-counter-from-door-day.jpg) |
| Market Front Window Back | PC | 2.97 | 5.38 | 16 | 3,304 | 35 | 65 | [View](round-74/pc-perf-r74-market-front-window-back-day.jpg) |
| Playground West From Town | PC | 0.56 | 5.33 | 3 | 149,908 | 98 | 68 | [View](round-74/pc-perf-r74-playground-west-from-town-dusk.jpg) |
| Playground Swing West Rail | PC | 0.49 | 6.18 | 3 | 258,890 | 258 | 79 | [View](round-74/pc-perf-r74-playground-swing-west-rail-dusk.jpg) |
| Pond West Bench Path | PC | 0.45 | 6.63 | 3 | 288,362 | 219 | 80 | [View](round-74/pc-perf-r74-pond-west-bench-path-dusk.jpg) |
| Pond South Waterline | PC | 0.27 | 11.12 | 3 | 485,367 | 460 | 80 | [View](round-74/pc-perf-r74-pond-south-waterline-dusk.jpg) |
| Photo Park Mat Left | PC | 0.24 | 8.27 | 2 | 251,746 | 241 | 80 | [View](round-74/pc-perf-r74-photo-park-mat-left-day.jpg) |
| Photo School Sign Approach | PC | 0.18 | 10.83 | 2 | 134,121 | 78 | 81 | [View](round-74/pc-perf-r74-photo-school-sign-approach-day.jpg) |
| Camp Boardwalk Entry | PC | 0.66 | 6.07 | 4 | 35,753 | 58 | 86 | [View](round-74/pc-perf-r74-camp-boardwalk-entry-night.jpg) |
| Camp Tent Flap Approach | PC | 0.49 | 6.13 | 3 | 35,740 | 53 | 91 | [View](round-74/pc-perf-r74-camp-tent-flap-approach-night.jpg) |
| Camp Fire Stone Ring Side | PC | 0.89 | 5.63 | 5 | 38,689 | 88 | 91 | [View](round-74/pc-perf-r74-camp-fire-stone-ring-side-night.jpg) |
| Club Table Hall Approach | PC | 0.66 | 6.05 | 4 | 35,542 | 356 | 105 | [View](round-74/pc-perf-r74-club-table-hall-approach-day.jpg) |
| Market Bank Card Open | PC | 0.56 | 5.37 | 3 | 33,634 | 33 | 105 | [View](round-74/pc-perf-r74-market-bank-card-open-day.jpg) |
| Market Street East Crossing | iPad | 0.07 | 13.75 | 1 | 539,921 | 402 | 49 | [View](round-74/ipad-perf-r74-market-street-east-crossing-night.jpg) |
| Market Street Cafe Terrace | iPad | 0.36 | 5.62 | 2 | 245,156 | 138 | 54 | [View](round-74/ipad-perf-r74-market-street-cafe-terrace-night.jpg) |
| Market Front Crate Aisle | iPad | 0.41 | 7.33 | 3 | 32,466 | 15 | 56 | [View](round-74/ipad-perf-r74-market-front-crate-aisle-night.jpg) |
| Market Left Display Low | iPad | 0.72 | 5.57 | 4 | 30,856 | 15 | 56 | [View](round-74/ipad-perf-r74-market-left-display-low-night.jpg) |
| Playground Slide Runout | iPad | 0.11 | 8.78 | 1 | 538,507 | 390 | 74 | [View](round-74/ipad-perf-r74-playground-slide-runout-dusk.jpg) |
| Playground Swing Away Facing Park | iPad | 0.13 | 7.70 | 1 | 525,203 | 435 | 80 | [View](round-74/ipad-perf-r74-playground-swing-away-facing-park-dusk.jpg) |
| Playground Fountain Crossview | iPad | 0.25 | 12.17 | 3 | 366,009 | 294 | 80 | [View](round-74/ipad-perf-r74-playground-fountain-crossview-dusk.jpg) |
| Pond Lilies Low North Bank | iPad | 0.25 | 11.90 | 3 | 146,007 | 89 | 80 | [View](round-74/ipad-perf-r74-pond-lilies-low-north-bank-dusk.jpg) |
| Pond Bridge Approach | iPad | 0.21 | 14.32 | 3 | 228,527 | 135 | 80 | [View](round-74/ipad-perf-r74-pond-bridge-approach-dusk.jpg) |
| Photo Park Fountain Reverse | iPad | 0.16 | 12.72 | 2 | 364,345 | 243 | 81 | [View](round-74/ipad-perf-r74-photo-park-fountain-reverse-night.jpg) |
| Photo Park Stage Backdrop | iPad | 0.15 | 13.07 | 2 | 247,736 | 156 | 81 | [View](round-74/ipad-perf-r74-photo-park-stage-backdrop-night.jpg) |
| Camp Tent Peg Low | iPad | 0.96 | 5.23 | 5 | 34,429 | 89 | 84 | [View](round-74/ipad-perf-r74-camp-tent-peg-low-night.jpg) |
| Camp Shore To Tent | iPad | 0.69 | 5.82 | 4 | 20,463 | 32 | 86 | [View](round-74/ipad-perf-r74-camp-shore-to-tent-night.jpg) |
| Camp Fire To Tent | iPad | 0.58 | 5.18 | 3 | 19,067 | 27 | 86 | [View](round-74/ipad-perf-r74-camp-fire-to-tent-night.jpg) |
| Club Back Bar Booth Reverse | iPad | 0.8 | 6.23 | 5 | 47,943 | 295 | 99 | [View](round-74/ipad-perf-r74-club-back-bar-booth-reverse-night.jpg) |
| Market Street Sign Side | Sideways iPhone | 0.74 | 5.40 | 4 | 49,077 | 58 | 34 | [View](round-74/iphone-perf-r74-market-street-sign-side-night.jpg) |
| Market Street Low Kerb | Sideways iPhone | 0.38 | 5.30 | 2 | 291,206 | 166 | 49 | [View](round-74/iphone-perf-r74-market-street-low-kerb-night.jpg) |
| Market East Freezer Basin | Sideways iPhone | 1.57 | 5.08 | 8 | 14,148 | 15 | 50 | [View](round-74/iphone-perf-r74-market-east-freezer-basin-night.jpg) |
| Playground Slide Reverse Side | Sideways iPhone | 0.71 | 5.62 | 4 | 416,501 | 373 | 64 | [View](round-74/iphone-perf-r74-playground-slide-reverse-side-dusk.jpg) |
| Playground Swing East Lower | Sideways iPhone | 0.99 | 6.08 | 6 | 161,698 | 126 | 67 | [View](round-74/iphone-perf-r74-playground-swing-east-lower-dusk.jpg) |
| Playground Path North | Sideways iPhone | 0.59 | 5.12 | 3 | 209,704 | 163 | 70 | [View](round-74/iphone-perf-r74-playground-path-north-dusk.jpg) |
| Pond East Reeds Reverse | Sideways iPhone | 0.18 | 11.12 | 2 | 611,716 | 515 | 77 | [View](round-74/iphone-perf-r74-pond-east-reeds-reverse-dusk.jpg) |
| Pond Surface Along Planks | Sideways iPhone | 1.23 | 5.70 | 7 | 248,753 | 154 | 79 | [View](round-74/iphone-perf-r74-pond-surface-along-planks-dusk.jpg) |
| Pond Bench Back Toward Path | Sideways iPhone | 0.74 | 5.42 | 4 | 369,404 | 297 | 81 | [View](round-74/iphone-perf-r74-pond-bench-back-toward-path-dusk.jpg) |
| Photo Park Flowers Backdrop | Sideways iPhone | 0.67 | 5.93 | 4 | 493,059 | 375 | 83 | [View](round-74/iphone-perf-r74-photo-park-flowers-backdrop-night.jpg) |
| Photo Pond Mat Reverse | Sideways iPhone | 0.77 | 5.17 | 4 | 193,630 | 103 | 83 | [View](round-74/iphone-perf-r74-photo-pond-mat-reverse-night.jpg) |
| Photo Flower Corner Entry | Sideways iPhone | 0.56 | 5.35 | 3 | 359,029 | 236 | 83 | [View](round-74/iphone-perf-r74-photo-flower-corner-entry-night.jpg) |
| Camp Tent Reverse By Dune | Sideways iPhone | 3.31 | 5.13 | 17 | 36,735 | 57 | 88 | [View](round-74/iphone-perf-r74-camp-tent-reverse-by-dune-night.jpg) |
| Camp Route To Return Stop | Sideways iPhone | 3.96 | 5.05 | 20 | 24,568 | 39 | 90 | [View](round-74/iphone-perf-r74-camp-route-to-return-stop-night.jpg) |
| Club Darts Over Throw Line | Sideways iPhone | 4.65 | 5.17 | 24 | 2,402 | 23 | 94 | [View](round-74/iphone-perf-r74-club-darts-over-throw-line-night.jpg) |
| Photo Live Pond Viewfinder | Sideways iPhone | 0.65 | 6.12 | 4 | 470,235 | 463 | 97 | [View](round-74/iphone-perf-r74-photo-live-pond-viewfinder-day.jpg) |
| Photo Live Pond Poses | Sideways iPhone | 0.35 | 8.62 | 3 | 474,467 | 453 | 97 | [View](round-74/iphone-perf-r74-photo-live-pond-poses-day.jpg) |
| Photo Live Full Result | Sideways iPhone | 0.54 | 5.53 | 3 | 474,517 | 451 | 98 | [View](round-74/iphone-perf-r74-photo-live-full-result-day.jpg) |
| Market Street From Bakery Single Client | PC | 0.87 | 5.72 | 5 | 567,189 | 491 | 50 | [View](round-74/pc-perf-r74-market-street-from-bakery-single-client-day.jpg) |
| Playground Slide Runout Single Client | iPad | 0.96 | 5.20 | 5 | 538,973 | 422 | 57 | [View](round-74/ipad-perf-r74-playground-slide-runout-single-client-dusk.jpg) |
| Pond East Reeds Reverse Single Client | Sideways iPhone | 1.16 | 5.18 | 6 | 614,288 | 554 | 51 | [View](round-74/iphone-perf-r74-pond-east-reeds-reverse-single-client-dusk.jpg) |
| Camp Route To Return Stop Single Client | Sideways iPhone | 7.38 | 5.15 | 38 | 25,912 | 41 | 53 | [View](round-74/iphone-perf-r74-camp-route-to-return-stop-single-client-night.jpg) |

The largest camera sample was **Pond East Reeds Reverse Single Client** on Sideways iPhone, with **614,288 triangles and 554 draws**. [Heaviest view](round-74/iphone-perf-r74-pond-east-reeds-reverse-single-client-dusk.jpg)

The three slowest software-rendered samples were Market Street East Crossing (iPad, 0.07 FPS), Playground Slide Runout (iPad, 0.11 FPS), Playground Swing Away Facing Park (iPad, 0.13 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 565,543 from city, 48,148 from hills and far trees, 28,730 from farm static, 19,973 from holiday decorations and Santa. The main frustum included about 298,023 shadow-caster triangles. Its 22 glow or transparent meshes contributed about 1,658 triangles.

### Geometry candidates

- Market Street and the Duck Pond. Try tighter city batches along the street and on each side of the water. Keep the sign faces, rails and near foliage.
- Playground. Keep the moving seats and slide silhouette. Compare smaller subdivisions on small hardware and distant foliage. Instance matching caps and fence parts when they use identical materials.
- Camp. Keep the canvas outline, tent opening, glowing fire and footprints. Remove concealed mate faces on posts and logs, and compare partitioning dune batches to cull the back sides.
- Photographer. Keep close client faces and held poses. Try smaller city draw groups behind the backdrop and fewer segments on distant greenery. Compare final snapshots as well as the live viewfinder.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh. Multiple rows can refer to the same set of matching copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Market Street West Crossing · PC · 287,756 triangles</summary>

View `city` (11.35, -4.75) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 148,858 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/pc-perf-r74-market-street-west-crossing-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,802 | 1 | 8,802 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,680 | 1 | 8,680 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street From Bakery · PC · 563,195 triangles</summary>

View `city` (29.14, -8.44) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 282,691 shadow-caster triangles. 16 transparent or glow meshes with 900 triangles. [Screenshot](round-74/pc-perf-r74-market-street-from-bakery-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,342 | 1 | 16,342 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,620 | 1 | 14,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,116 | 1 | 10,116 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street Approach From Square · PC · 289,806 triangles</summary>

View `city` (10.20, -4.97) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 149,030 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/pc-perf-r74-market-street-approach-from-square-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Market Counter From Door · PC · 32,938 triangles</summary>

View `market` (-0.50, 2.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,604 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/pc-perf-r74-market-counter-from-door-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity / buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,220 | 1 | 19,220 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCity / buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,492 | 1 | 12,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCity / buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity / buildMarket, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity / buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity / buildMarket scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity / buildMarket scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity / buildMarket scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildCity / buildMarket scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildCity / buildMarket scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Front Window Back · PC · 3,304 triangles</summary>

View `market` (1.12, -0.25) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 20,120 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/pc-perf-r74-market-front-window-back-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity / buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 644 | 1 | 644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity / buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 644 | 1 | 644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity / buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity / buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity / buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity / buildMarket scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity / buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity / buildMarket scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity / buildMarket scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 4 | 24 | Already low polygon. |
| 10 | buildCity / buildMarket scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Playground West From Town · PC · 149,908 triangles</summary>

View `city` (-37.30, 30.50) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 113,893 shadow-caster triangles. 7 transparent or glow meshes with 760 triangles. [Screenshot](round-74/pc-perf-r74-playground-west-from-town-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 7,270 | 1 | 7,270 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 6,624 | 1 | 6,624 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 26.12 × 4.79 × 30.04 | 6,464 | 1 | 6,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Playground Swing West Rail · PC · 258,890 triangles</summary>

View `city` (-32.40, 35.32) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 179,618 shadow-caster triangles. 7 transparent or glow meshes with 760 triangles. [Screenshot](round-74/pc-perf-r74-playground-swing-west-rail-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 15,706 | 1 | 15,706 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 15,706 | 1 | 15,706 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,348 | 1 | 9,348 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 7,786 | 1 | 7,786 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pond West Bench Path · PC · 288,362 triangles</summary>

View `city` (31.55, -39.66) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 186,285 shadow-caster triangles. 8 transparent or glow meshes with 772 triangles. [Screenshot](round-74/pc-perf-r74-pond-west-bench-path-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 10.24 × 42.43 | 8,512 | 1 | 8,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pond South Waterline · PC · 485,367 triangles</summary>

View `city` (36.35, -39.12) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 272,874 shadow-caster triangles. 26 transparent or glow meshes with 1,654 triangles. [Screenshot](round-74/pc-perf-r74-pond-south-waterline-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Photo Park Mat Left · PC · 251,746 triangles</summary>

View `city` (-23.35, 12.88) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 164,428 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-74/pc-perf-r74-photo-park-mat-left-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 14,108 | 1 | 14,108 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 8,892 | 1 | 8,892 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photo School Sign Approach · PC · 134,121 triangles</summary>

View `city` (-23.20, -54.46) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 110,735 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/pc-perf-r74-photo-school-sign-approach-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,388 | 1 | 9,388 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,388 | 1 | 9,388 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 7,470 | 1 | 7,470 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 7,137 | 1 | 7,137 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 6,927 | 1 | 6,927 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 36.53 × 9.84 × 30.04 | 6,878 | 1 | 6,878 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 5,012 | 1 | 5,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 18.00 × 5.42 × 15.77 | 5,012 | 1 | 5,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Camp Boardwalk Entry · PC · 35,753 triangles</summary>

View `beach` (-25.82, 1.58) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 16,904 shadow-caster triangles. 5 transparent or glow meshes with 36 triangles. [Screenshot](round-74/pc-perf-r74-camp-boardwalk-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 4,832 | 1 | 4,832 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 4 · baked mesh outline | 175.77 × 22.02 × 465.78 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campPeers, batch 4 · baked mesh | 174.86 × 21.65 × 464.01 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 4,752 | 1 | 4,752 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campPeers, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campPeers, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,708 | 1 | 2,708 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campPeers, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / campPeers, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campPeers, batch 0 · baked mesh outline | 14.58 × 5.21 × 15.83 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Camp Tent Flap Approach · PC · 35,740 triangles</summary>

View `beach` (-24.61, 8.36) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 19,528 shadow-caster triangles. 5 transparent or glow meshes with 42 triangles. [Screenshot](round-74/pc-perf-r74-camp-tent-flap-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 4 · baked mesh outline | 175.77 × 22.02 × 465.78 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 4 · baked mesh | 174.86 × 21.65 × 464.01 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | busStopBeach / campPeers, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campPeers, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | bus · baked mesh | 0.66 × 1.19 × 1.10 | 1,224 | 1 | 1,224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Camp Fire Stone Ring Side · PC · 38,689 triangles</summary>

View `beach` (-23.40, 4.32) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 19,736 shadow-caster triangles. 5 transparent or glow meshes with 36 triangles. [Screenshot](round-74/pc-perf-r74-camp-fire-stone-ring-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 4,868 | 1 | 4,868 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 4,812 | 1 | 4,812 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campPeers, batch 4 · baked mesh outline | 175.77 × 22.02 × 465.78 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campPeers, batch 4 · baked mesh | 174.86 × 21.65 × 464.01 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campPeers, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campPeers, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campPeers, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,236 | 1 | 1,236 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / campPeers, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,124 | 1 | 1,124 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campPeers, batch 0 · baked mesh outline | 14.58 × 5.21 × 15.83 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Table Hall Approach · PC · 35,542 triangles</summary>

View `mafia` (0.05, 2.62) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,144 shadow-caster triangles. 9 transparent or glow meshes with 64 triangles. [Screenshot](round-74/pc-perf-r74-club-table-hall-approach-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Market Bank Card Open · PC · 33,634 triangles</summary>

View `market` (-0.15, 1.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 20,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/pc-perf-r74-market-bank-card-open-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity / buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,220 | 1 | 19,220 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCity / buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,492 | 1 | 12,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCity / buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity / buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity / buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity / buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity / buildMarket scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity / buildMarket scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity / buildMarket scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 3 | 24 | Already low polygon. |
| 10 | buildCity / buildMarket scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 3 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Street East Crossing · iPad · 539,921 triangles</summary>

View `city` (23.22, -7.41) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 265,973 shadow-caster triangles. 22 transparent or glow meshes with 1,718 triangles. [Screenshot](round-74/ipad-perf-r74-market-street-east-crossing-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,342 | 1 | 16,342 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,620 | 1 | 14,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,116 | 1 | 10,116 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street Cafe Terrace · iPad · 245,156 triangles</summary>

View `city` (20.50, 8.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 163,493 shadow-caster triangles. 11 transparent or glow meshes with 862 triangles. [Screenshot](round-74/ipad-perf-r74-market-street-cafe-terrace-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,600 | 1 | 9,600 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 9,232 | 1 | 9,232 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,699 | 1 | 8,699 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,699 | 1 | 8,699 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Market Front Crate Aisle · iPad · 32,466 triangles</summary>

View `market` (1.50, 0.95) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/ipad-perf-r74-market-front-crate-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity / buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,220 | 1 | 19,220 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCity / buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,492 | 1 | 12,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCity / buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity / buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Market Left Display Low · iPad · 30,856 triangles</summary>

View `market` (-3.68, -0.47) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,636 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/ipad-perf-r74-market-left-display-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity / buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 18,332 | 1 | 18,332 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCity / buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 11,604 | 1 | 11,604 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCity / buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity / buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Playground Slide Runout · iPad · 538,507 triangles</summary>

View `city` (-41.72, 34.87) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 279,123 shadow-caster triangles. 20 transparent or glow meshes with 1,598 triangles. [Screenshot](round-74/ipad-perf-r74-playground-slide-runout-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 14,214 | 1 | 14,214 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,114 | 1 | 12,114 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,910 | 1 | 10,910 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,324 | 1 | 10,324 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Playground Swing Away Facing Park · iPad · 525,203 triangles</summary>

View `city` (-30.95, 37.88) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 308,863 shadow-caster triangles. 21 transparent or glow meshes with 1,654 triangles. [Screenshot](round-74/ipad-perf-r74-playground-swing-away-facing-park-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,910 | 1 | 17,910 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 14,038 | 1 | 14,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,798 | 1 | 13,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Playground Fountain Crossview · iPad · 366,009 triangles</summary>

View `city` (-24.76, 30.95) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 206,841 shadow-caster triangles. 7 transparent or glow meshes with 802 triangles. [Screenshot](round-74/ipad-perf-r74-playground-fountain-crossview-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,600 | 1 | 15,600 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,972 | 1 | 13,972 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 7,976 | 1 | 7,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 7,710 | 1 | 7,710 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pond Lilies Low North Bank · iPad · 146,007 triangles</summary>

View `city` (35.30, -33.84) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 107,875 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-74/ipad-perf-r74-pond-lilies-low-north-bank-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,226 | 1 | 9,226 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,226 | 1 | 9,226 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,580 | 1 | 8,580 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 8,516 | 1 | 8,516 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,408 | 1 | 7,408 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 18.00 × 5.42 × 15.77 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pond Bridge Approach · iPad · 228,527 triangles</summary>

View `city` (32.25, -37.32) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 145,375 shadow-caster triangles. 7 transparent or glow meshes with 790 triangles. [Screenshot](round-74/ipad-perf-r74-pond-bridge-approach-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,348 | 1 | 9,348 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 7,786 | 1 | 7,786 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photo Park Fountain Reverse · iPad · 364,345 triangles</summary>

View `city` (-21.15, 18.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 216,088 shadow-caster triangles. 3 transparent or glow meshes with 826 triangles. [Screenshot](round-74/ipad-perf-r74-photo-park-fountain-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,418 | 1 | 13,418 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 12,130 | 1 | 12,130 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 10,882 | 1 | 10,882 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,758 | 1 | 10,758 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photo Park Stage Backdrop · iPad · 247,736 triangles</summary>

View `city` (-34.77, 17.73) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 160,884 shadow-caster triangles. 24 transparent or glow meshes with 1,714 triangles. [Screenshot](round-74/ipad-perf-r74-photo-park-stage-backdrop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 12,658 | 1 | 12,658 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,600 | 1 | 9,600 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 8,888 | 1 | 8,888 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Camp Tent Peg Low · iPad · 34,429 triangles</summary>

View `beach` (-27.75, 6.63) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 19,428 shadow-caster triangles. 3 transparent or glow meshes with 16 triangles. [Screenshot](round-74/ipad-perf-r74-camp-tent-peg-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 4 · baked mesh outline | 170.81 × 23.91 × 475.65 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 4 · baked mesh | 169.90 × 23.54 × 473.87 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campPeers, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campPeers, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 2,540 | 1 | 2,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,520 | 1 | 2,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campPeers, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / campPeers, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campPeers, batch 7 · baked mesh | 39.06 × 11.62 × 16.00 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Camp Shore To Tent · iPad · 20,463 triangles</summary>

View `beach` (-19.05, 8.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,238 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-74/ipad-perf-r74-camp-shore-to-tent-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 4 · baked mesh outline | 170.81 × 23.91 × 475.65 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 4 · baked mesh | 169.90 × 23.54 × 473.87 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campPeers, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 1,766 | 1 | 1,766 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campPeers, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 1,760 | 1 | 1,760 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | busStopBeach / campPeers, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campPeers, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Camp Fire To Tent · iPad · 19,067 triangles</summary>

View `beach` (-20.30, 5.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,226 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-74/ipad-perf-r74-camp-fire-to-tent-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 4 · baked mesh outline | 170.81 × 23.91 × 475.65 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 4 · baked mesh | 169.90 × 23.54 × 473.87 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 3,296 | 1 | 3,296 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 3,280 | 1 | 3,280 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | busStopBeach / campPeers, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | busStopBeach / campPeers, batch 14 · baked mesh | 5.54 × 1.97 × 2.25 | 246 | 1 | 246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / campPeers, batch 14 · baked mesh outline | 5.57 × 2.01 × 2.32 | 244 | 1 | 244 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campPeers, batch 14 · baked mesh | 0.48 × 0.66 × 0.40 | 105 | 1 | 105 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Back Bar Booth Reverse · iPad · 47,943 triangles</summary>

View `mafia` (9.79, 1.27) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 16,484 shadow-caster triangles. 7 transparent or glow meshes with 85 triangles. [Screenshot](round-74/ipad-perf-r74-club-back-bar-booth-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 8,924 | 1 | 8,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 6,962 | 1 | 6,962 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Street Sign Side · Sideways iPhone · 49,077 triangles</summary>

View `city` (18.50, -7.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 176,717 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-74/iphone-perf-r74-market-street-sign-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 50.00 × 13.18 × 45.20 | 7,450 | 1 | 7,450 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 7,386 | 1 | 7,386 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 7,028 | 1 | 7,028 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.63 × 13.24 × 42.43 | 6,156 | 1 | 6,156 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 2,184 | 1 | 2,184 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 1,172 | 1 | 1,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 888 | 1 | 888 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh | 42.60 × 11.93 × 19.91 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Market Street Low Kerb · Sideways iPhone · 291,206 triangles</summary>

View `city` (15.80, -6.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 157,858 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-74/iphone-perf-r74-market-street-low-kerb-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Market East Freezer Basin · Sideways iPhone · 14,148 triangles</summary>

View `market` (4.07, -1.47) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,636 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-74/iphone-perf-r74-market-east-freezer-basin-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity / buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 7,724 | 1 | 7,724 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCity / buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 5,504 | 1 | 5,504 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCity / buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity / buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Playground Slide Reverse Side · Sideways iPhone · 416,501 triangles</summary>

View `city` (-38.18, 35.90) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 246,577 shadow-caster triangles. 6 transparent or glow meshes with 790 triangles. [Screenshot](round-74/iphone-perf-r74-playground-slide-reverse-side-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 13,378 | 1 | 13,378 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,336 | 1 | 9,336 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Playground Swing East Lower · Sideways iPhone · 161,698 triangles</summary>

View `city` (-28.28, 34.98) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 117,515 shadow-caster triangles. 7 transparent or glow meshes with 760 triangles. [Screenshot](round-74/iphone-perf-r74-playground-swing-east-lower-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 10,360 | 1 | 10,360 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,196 | 1 | 10,196 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 26.12 × 4.79 × 30.04 | 6,464 | 1 | 6,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Playground Path North · Sideways iPhone · 209,704 triangles</summary>

View `city` (-35.28, 27.50) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 151,679 shadow-caster triangles. 11 transparent or glow meshes with 778 triangles. [Screenshot](round-74/iphone-perf-r74-playground-path-north-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,600 | 1 | 9,600 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 9,232 | 1 | 9,232 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 8,646 | 1 | 8,646 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,650 | 1 | 7,650 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,650 | 1 | 7,650 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pond East Reeds Reverse · Sideways iPhone · 611,716 triangles</summary>

View `city` (40.00, -36.55) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 296,675 shadow-caster triangles. 20 transparent or glow meshes with 1,546 triangles. [Screenshot](round-74/iphone-perf-r74-pond-east-reeds-reverse-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,342 | 1 | 16,342 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,620 | 1 | 14,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pond Surface Along Planks · Sideways iPhone · 248,753 triangles</summary>

View `city` (33.17, -37.84) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 162,950 shadow-caster triangles. 6 transparent or glow meshes with 778 triangles. [Screenshot](round-74/iphone-perf-r74-pond-surface-along-planks-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,614 | 1 | 9,614 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pond Bench Back Toward Path · Sideways iPhone · 369,404 triangles</summary>

View `city` (31.95, -40.12) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 230,374 shadow-caster triangles. 18 transparent or glow meshes with 1,138 triangles. [Screenshot](round-74/iphone-perf-r74-pond-bench-back-toward-path-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photo Park Flowers Backdrop · Sideways iPhone · 493,059 triangles</summary>

View `city` (-30.15, 14.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 260,743 shadow-caster triangles. 6 transparent or glow meshes with 862 triangles. [Screenshot](round-74/iphone-perf-r74-photo-park-flowers-backdrop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,190 | 1 | 16,190 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,480 | 1 | 14,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photo Pond Mat Reverse · Sideways iPhone · 193,630 triangles</summary>

View `city` (34.05, -30.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 106,865 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-74/iphone-perf-r74-photo-pond-mat-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,528 | 1 | 7,528 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 7,282 | 1 | 7,282 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Photo Flower Corner Entry · Sideways iPhone · 359,029 triangles</summary>

View `city` (-17.18, -2.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 234,315 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-74/iphone-perf-r74-photo-flower-corner-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,550 | 1 | 9,550 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,550 | 1 | 9,550 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Camp Tent Reverse By Dune · Sideways iPhone · 36,735 triangles</summary>

View `beach` (-25.80, 3.83) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,446 shadow-caster triangles. 5 transparent or glow meshes with 36 triangles. [Screenshot](round-74/iphone-perf-r74-camp-tent-reverse-by-dune-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 4 · baked mesh outline | 165.01 × 22.97 × 488.55 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 4 · baked mesh | 164.10 × 22.60 × 486.78 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 4,704 | 1 | 4,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 4,624 | 1 | 4,624 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campPeers, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campPeers, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,708 | 1 | 2,708 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campPeers, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | busStopBeach / campPeers, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campPeers, batch 0 · baked mesh outline | 14.58 × 5.21 × 15.83 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Camp Route To Return Stop · Sideways iPhone · 24,568 triangles</summary>

View `beach` (-24.80, 5.28) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,148 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-74/iphone-perf-r74-camp-route-to-return-stop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 4 · baked mesh outline | 165.01 × 22.97 × 488.55 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 4 · baked mesh | 164.10 × 22.60 × 486.78 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campPeers, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campPeers, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | busStopBeach / campPeers, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | busStopBeach / campPeers, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts Over Throw Line · Sideways iPhone · 2,402 triangles</summary>

View `mafia` (9.01, -6.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-74/iphone-perf-r74-club-darts-over-throw-line-night.jpg)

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
<summary>Photo Live Pond Viewfinder · Sideways iPhone · 470,235 triangles</summary>

View `city` (32.60, -41.30) at 12:20. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 250,798 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-74/iphone-perf-r74-photo-live-pond-viewfinder-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,210 | 1 | 19,210 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 14,730 | 1 | 14,730 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Photo Live Pond Poses · Sideways iPhone · 474,467 triangles</summary>

View `city` (32.60, -42.50) at 12:20. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 252,586 shadow-caster triangles. 20 transparent or glow meshes with 832 triangles. [Screenshot](round-74/iphone-perf-r74-photo-live-pond-poses-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,466 | 1 | 19,466 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,234 | 1 | 15,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Photo Live Full Result · Sideways iPhone · 474,517 triangles</summary>

View `city` (32.60, -42.50) at 12:20. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 252,586 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-74/iphone-perf-r74-photo-live-full-result-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,466 | 1 | 19,466 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,234 | 1 | 15,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Market Street From Bakery Single Client · PC · 567,189 triangles</summary>

View `city` (29.14, -8.44) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 284,879 shadow-caster triangles. 16 transparent or glow meshes with 900 triangles. [Screenshot](round-74/pc-perf-r74-market-street-from-bakery-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,342 | 1 | 16,342 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,620 | 1 | 14,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,116 | 1 | 10,116 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Playground Slide Runout Single Client · iPad · 538,973 triangles</summary>

View `city` (-41.72, 34.87) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 279,383 shadow-caster triangles. 18 transparent or glow meshes with 1,574 triangles. [Screenshot](round-74/ipad-perf-r74-playground-slide-runout-single-client-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 14,214 | 1 | 14,214 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,114 | 1 | 12,114 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,910 | 1 | 10,910 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,324 | 1 | 10,324 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pond East Reeds Reverse Single Client · Sideways iPhone · 614,288 triangles</summary>

View `city` (40.00, -36.55) at 18:38. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 298,023 shadow-caster triangles. 22 transparent or glow meshes with 1,658 triangles. [Screenshot](round-74/iphone-perf-r74-pond-east-reeds-reverse-single-client-dusk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,342 | 1 | 16,342 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,620 | 1 | 14,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Camp Route To Return Stop Single Client · Sideways iPhone · 25,912 triangles</summary>

View `beach` (-24.80, 5.28) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,148 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-74/iphone-perf-r74-camp-route-to-return-stop-single-client-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | busStopBeach / campPeers, batch 4 · baked mesh outline | 170.47 × 21.57 × 471.40 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | busStopBeach / campPeers, batch 4 · baked mesh | 169.56 × 21.20 × 469.63 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | busStopBeach / campPeers, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | busStopBeach / campPeers, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | busStopBeach / campPeers, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | busStopBeach / campPeers, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | busStopBeach / campPeers, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | busStopBeach / campPeers, batch 7 · baked mesh | 41.06 × 10.69 × 18.26 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | busStopBeach / campPeers, batch 8 · baked mesh | 24.74 × 8.73 × 18.17 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

### Single-client timing repeats

| View | Profile | Overlapping playtest FPS | Single-client FPS | Ranked triangles in single-client repeat |
| --- | --- | --- | --- | --- |
| Camp Route To Return Stop | Sideways iPhone | 3.96 | 7.38 | 25,912 |
| Market Street From Bakery | PC | 0.54 | 0.87 | 567,189 |
| Playground Slide Runout | iPad | 0.11 | 0.96 | 538,973 |
| Pond East Reeds Reverse | Sideways iPhone | 0.18 | 1.16 | 614,288 |

### Photographer auto-framing

These timings measure the camera function called by the normal Set up the photo and background controls. The values describe script time on the same host.

| View | Profile | Calls timed | Script time | Occlusion rays per call | Evidence |
| --- | --- | --- | --- | --- | --- |
| Cozy Park | PC | 4 | 109–273 ms | 6 | [PC](round-74/pc-r74-photographer-budget-park-start-pc.jpg) · [PC](round-74/pc-r74-photographer-budget-park-changed-pc.jpg) |
| Duck Pond | PC | 3 | 130–196 ms | 6 | [PC](round-74/pc-r74-photographer-budget-pond-start-pc.jpg) · [PC](round-74/pc-r74-photographer-budget-pond-changed-pc.jpg) |
| School | PC | 3 | 90–174 ms | 6 | [PC](round-74/pc-r74-photographer-budget-school-start-pc.jpg) · [PC](round-74/pc-r74-photographer-budget-school-changed-pc.jpg) |
| Cozy Park | Sideways iPhone | 4 | 62–221 ms | 6 | [Sideways iPhone](round-74/iphone-r74-photographer-budget-park-start-iphone.jpg) · [Sideways iPhone](round-74/iphone-r74-photographer-budget-park-changed-iphone.jpg) |
| Duck Pond | Sideways iPhone | 3 | 108–172 ms | 6 | [Sideways iPhone](round-74/iphone-r74-photographer-budget-pond-start-iphone.jpg) · [Sideways iPhone](round-74/iphone-r74-photographer-budget-pond-changed-iphone.jpg) |
| School | Sideways iPhone | 3 | 107–264 ms | 6 | [Sideways iPhone](round-74/iphone-r74-photographer-budget-school-start-iphone.jpg) · [Sideways iPhone](round-74/iphone-r74-photographer-budget-school-changed-iphone.jpg) |

## Photographer’s patrol

45 day views and 45 dusk or winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Dusk or night |
| --- | --- | --- |
| Camp Boardwalk Entry | [Day](round-74/pc-r74-walk-camp-boardwalk-entry-day.jpg) | [Dusk or night](round-74/pc-r74-walk-camp-boardwalk-entry-night.jpg) |
| Camp Fire Stone Ring Side | [Day](round-74/pc-r74-walk-camp-fire-stone-ring-side-day.jpg) | [Dusk or night](round-74/pc-r74-walk-camp-fire-stone-ring-side-night.jpg) |
| Camp Fire To Tent | [Day](round-74/pc-r74-walk-camp-fire-to-tent-day.jpg) | [Dusk or night](round-74/pc-r74-walk-camp-fire-to-tent-night.jpg) |
| Camp Route To Return Stop | [Day](round-74/pc-r74-walk-camp-route-to-return-stop-day.jpg) | [Dusk or night](round-74/pc-r74-walk-camp-route-to-return-stop-night.jpg) |
| Camp Shore To Tent | [Day](round-74/pc-r74-walk-camp-shore-to-tent-day.jpg) | [Dusk or night](round-74/pc-r74-walk-camp-shore-to-tent-night.jpg) |
| Camp Tent Flap Approach | [Day](round-74/pc-r74-walk-camp-tent-flap-approach-day.jpg) | [Dusk or night](round-74/pc-r74-walk-camp-tent-flap-approach-night.jpg) |
| Camp Tent Peg Low | [Day](round-74/pc-r74-walk-camp-tent-peg-low-day.jpg) | [Dusk or night](round-74/pc-r74-walk-camp-tent-peg-low-night.jpg) |
| Camp Tent Reverse By Dune | [Day](round-74/pc-r74-walk-camp-tent-reverse-by-dune-day.jpg) | [Dusk or night](round-74/pc-r74-walk-camp-tent-reverse-by-dune-night.jpg) |
| Club Back Bar Booth Reverse | [Day](round-74/pc-r74-walk-club-back-bar-booth-reverse-day.jpg) | [Dusk or night](round-74/pc-r74-walk-club-back-bar-booth-reverse-night.jpg) |
| Club Darts Over Throw Line | [Day](round-74/pc-r74-walk-club-darts-over-throw-line-day.jpg) | [Dusk or night](round-74/pc-r74-walk-club-darts-over-throw-line-night.jpg) |
| Club Table Hall Approach | [Day](round-74/pc-r74-walk-club-table-hall-approach-day.jpg) | [Dusk or night](round-74/pc-r74-walk-club-table-hall-approach-night.jpg) |
| Market Counter From Door | [Day](round-74/pc-r74-walk-market-counter-from-door-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-counter-from-door-night.jpg) |
| Market East Freezer Basin | [Day](round-74/pc-r74-walk-market-east-freezer-basin-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-east-freezer-basin-night.jpg) |
| Market Front Crate Aisle | [Day](round-74/pc-r74-walk-market-front-crate-aisle-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-front-crate-aisle-night.jpg) |
| Market Front Window Back | [Day](round-74/pc-r74-walk-market-front-window-back-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-front-window-back-night.jpg) |
| Market Left Display Low | [Day](round-74/pc-r74-walk-market-left-display-low-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-left-display-low-night.jpg) |
| Market Street Approach From Square | [Day](round-74/pc-r74-walk-market-street-approach-from-square-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-street-approach-from-square-night.jpg) |
| Market Street Cafe Terrace | [Day](round-74/pc-r74-walk-market-street-cafe-terrace-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-street-cafe-terrace-night.jpg) |
| Market Street East Crossing | [Day](round-74/pc-r74-walk-market-street-east-crossing-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-street-east-crossing-night.jpg) |
| Market Street From Bakery | [Day](round-74/pc-r74-walk-market-street-from-bakery-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-street-from-bakery-night.jpg) |
| Market Street Low Kerb | [Day](round-74/pc-r74-walk-market-street-low-kerb-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-street-low-kerb-night.jpg) |
| Market Street Sign Side | [Day](round-74/pc-r74-walk-market-street-sign-side-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-street-sign-side-night.jpg) |
| Market Street West Crossing | [Day](round-74/pc-r74-walk-market-street-west-crossing-day.jpg) | [Dusk or night](round-74/pc-r74-walk-market-street-west-crossing-night.jpg) |
| Photo Flower Corner Entry | [Day](round-74/pc-r74-walk-photo-flower-corner-entry-day.jpg) | [Dusk or night](round-74/pc-r74-walk-photo-flower-corner-entry-night.jpg) |
| Photo Park Flowers Backdrop | [Day](round-74/pc-r74-walk-photo-park-flowers-backdrop-day.jpg) | [Dusk or night](round-74/pc-r74-walk-photo-park-flowers-backdrop-night.jpg) |
| Photo Park Fountain Reverse | [Day](round-74/pc-r74-walk-photo-park-fountain-reverse-day.jpg) | [Dusk or night](round-74/pc-r74-walk-photo-park-fountain-reverse-night.jpg) |
| Photo Park Mat Left | [Day](round-74/pc-r74-walk-photo-park-mat-left-day.jpg) | [Dusk or night](round-74/pc-r74-walk-photo-park-mat-left-night.jpg) |
| Photo Park Stage Backdrop | [Day](round-74/pc-r74-walk-photo-park-stage-backdrop-day.jpg) | [Dusk or night](round-74/pc-r74-walk-photo-park-stage-backdrop-night.jpg) |
| Photo Pond Mat Reverse | [Day](round-74/pc-r74-walk-photo-pond-mat-reverse-day.jpg) | [Dusk or night](round-74/pc-r74-walk-photo-pond-mat-reverse-night.jpg) |
| Photo School Sign Approach | [Day](round-74/pc-r74-walk-photo-school-sign-approach-day.jpg) | [Dusk or night](round-74/pc-r74-walk-photo-school-sign-approach-night.jpg) |
| Playground Fountain Crossview | [Day](round-74/pc-r74-walk-playground-fountain-crossview-day.jpg) | [Dusk or night](round-74/pc-r74-walk-playground-fountain-crossview-night.jpg) |
| Playground Path North | [Day](round-74/pc-r74-walk-playground-path-north-day.jpg) | [Dusk or night](round-74/pc-r74-walk-playground-path-north-night.jpg) |
| Playground Slide Reverse Side | [Day](round-74/pc-r74-walk-playground-slide-reverse-side-day.jpg) | [Dusk or night](round-74/pc-r74-walk-playground-slide-reverse-side-night.jpg) |
| Playground Slide Runout | [Day](round-74/pc-r74-walk-playground-slide-runout-day.jpg) | [Dusk or night](round-74/pc-r74-walk-playground-slide-runout-night.jpg) |
| Playground Swing Away Facing Park | [Day](round-74/pc-r74-walk-playground-swing-away-facing-park-day.jpg) | [Dusk or night](round-74/pc-r74-walk-playground-swing-away-facing-park-night.jpg) |
| Playground Swing East Lower | [Day](round-74/pc-r74-walk-playground-swing-east-lower-day.jpg) | [Dusk or night](round-74/pc-r74-walk-playground-swing-east-lower-night.jpg) |
| Playground Swing West Rail | [Day](round-74/pc-r74-walk-playground-swing-west-rail-day.jpg) | [Dusk or night](round-74/pc-r74-walk-playground-swing-west-rail-night.jpg) |
| Playground West From Town | [Day](round-74/pc-r74-walk-playground-west-from-town-day.jpg) | [Dusk or night](round-74/pc-r74-walk-playground-west-from-town-night.jpg) |
| Pond Bench Back Toward Path | [Day](round-74/pc-r74-walk-pond-bench-back-toward-path-day.jpg) | [Dusk or night](round-74/pc-r74-walk-pond-bench-back-toward-path-night.jpg) |
| Pond Bridge Approach | [Day](round-74/pc-r74-walk-pond-bridge-approach-day.jpg) | [Dusk or night](round-74/pc-r74-walk-pond-bridge-approach-night.jpg) |
| Pond East Reeds Reverse | [Day](round-74/pc-r74-walk-pond-east-reeds-reverse-day.jpg) | [Dusk or night](round-74/pc-r74-walk-pond-east-reeds-reverse-night.jpg) |
| Pond Lilies Low North Bank | [Day](round-74/pc-r74-walk-pond-lilies-low-north-bank-day.jpg) | [Dusk or night](round-74/pc-r74-walk-pond-lilies-low-north-bank-night.jpg) |
| Pond South Waterline | [Day](round-74/pc-r74-walk-pond-south-waterline-day.jpg) | [Dusk or night](round-74/pc-r74-walk-pond-south-waterline-night.jpg) |
| Pond Surface Along Planks | [Day](round-74/pc-r74-walk-pond-surface-along-planks-day.jpg) | [Dusk or night](round-74/pc-r74-walk-pond-surface-along-planks-night.jpg) |
| Pond West Bench Path | [Day](round-74/pc-r74-walk-pond-west-bench-path-day.jpg) | [Dusk or night](round-74/pc-r74-walk-pond-west-bench-path-night.jpg) |
