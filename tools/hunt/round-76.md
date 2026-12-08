# Cozy Town Bug Hunt · Round 76

Tested **2026120806**, `claude/hunt-fixes` at `a9328696c5524bf2e144b57ab672f29d32dc246e`. The second fetch ran immediately before the Playwright launch. Main was `f2fb157f` at build `2026120714`.

PC used 1366 × 768 with keyboard and mouse, iPad 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light, dark, daylight and winter night. Six separate player saves shared a local presence relay. Calendar dates, eligible bookings, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 1 scuff · 1 not working.

## VERIFY

| Prior finding | Status | What happened | Evidence |
| --- | --- | --- | --- |
| r74 C01 · Escape from paid photo result | Fixed | 2/2 paid Escape and ordinary reload replays finished with one payment and no reopened booking on 2026120806. | [PC](round-76/pc-r76-verify-paid-result-before-escape.jpg) · [PC](round-76/pc-r76-verify-paid-result-after-escape.jpg) · [PC](round-76/pc-r76-verify-paid-result-reloaded.jpg) · [iPad](round-76/ipad-r76-verify-paid-result-before-escape.jpg) · [iPad](round-76/ipad-r76-verify-paid-result-after-escape.jpg) · [iPad](round-76/ipad-r76-verify-paid-result-reloaded.jpg) |
| r74 C02 · Sideways Photos and Rosie threads | Fixed | 2/2 sideways iPhone profiles opened the chosen thread and decoded the saved photo on 2026120806. | [Sideways iPhone](round-76/iphone-r76-verify-messages-before-photos.jpg) · [Sideways iPhone](round-76/iphone-r76-verify-messages-photos-thread.jpg) · [Sideways iPhone](round-76/iphone-r76-verify-messages-rosie-thread.jpg) |
| r75 C01 · Escape from solo and pet practice | Still reproduced | Escape left solo and pet practice running on 2026120806. Neither replay opened Practice done. | [PC](round-76/pc-r76-verify-practice-solo-before-escape.jpg) · [PC](round-76/pc-r76-verify-practice-solo-after-escape.jpg) · [PC](round-76/pc-r76-verify-practice-pet-before-escape.jpg) · [PC](round-76/pc-r76-verify-practice-pet-after-escape.jpg) |
| r75 C02 · Arrow keys while the Map is open in practice | Still reproduced | All four arrow keys left the Map centre unchanged in both practice replays on 2026120806. | [PC](round-76/pc-r76-verify-practice-open-map.jpg) · [PC](round-76/pc-r76-verify-practice-map-arrowright.jpg) · [PC](round-76/pc-r76-verify-practice-map-arrowdown.jpg) |

End-of-run game ref for dance replays · `claude/hunt-fixes` `a9328696c5524bf2e144b57ab672f29d32dc246e` · build `2026120806`.
Build 2026120807 was unavailable at the final fetch. The two dance rows describe the last published build.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash entered through door 31 of the Apartments by the park and played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 3. 9/9 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 👻 Round 2, night: Nonna Rosa was caught · 👻 Round 3, night: Vinny Cannoli was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-76/iphone-r76-mafia-1-Fern-result.jpg) · [iPad](round-76/ipad-r76-mafia-1-Pip-result.jpg) · [iPad](round-76/ipad-r76-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 10/10 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Mama Mozzare… voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-76/iphone-r76-mafia-2-Fern-result.jpg) · [iPad](round-76/ipad-r76-mafia-2-Pip-result.jpg) · [iPad](round-76/ipad-r76-mafia-2-Ash-result.jpg)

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

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-76/ipad-r76-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-76/iphone-r76-mafia-2-Fern-eyes.jpg) · [iPad](round-76/ipad-r76-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-76/ipad-r76-mafia-1-Pip-night-body.jpg) · [iPad](round-76/ipad-r76-mafia-1-Pip-vote-body.jpg) · [iPad](round-76/ipad-r76-mafia-2-Ash-night-body.jpg) · [iPad](round-76/ipad-r76-mafia-2-Ash-vote-body.jpg) · [iPad](round-76/ipad-r76-mafia-2-Pip-night-body.jpg) · [iPad](round-76/ipad-r76-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-76/iphone-r76-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-76/iphone-r76-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-76/iphone-r76-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-76/iphone-r76-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Flower Shop | Bought 2 plants for 90 coins and checked the Flower power quest. The Job list offers no florist role on this build. The purchase and quest are the playable Flower Shop activity. | [Sideways iPhone](round-76/iphone-r76-flower-shop-before.jpg) · [Sideways iPhone](round-76/iphone-r76-flower-shop-paid.jpg) · [iPad](round-76/ipad-r76-flower-shop-watcher.jpg) · [Sideways iPhone](round-76/iphone-r76-flower-quest-from-shop.jpg) · [PC](round-76/pc-r76-walked-flower-shop-1.jpg) · [PC](round-76/pc-r76-walked-flower-shop-2.jpg) |
| Fire Station and pole | Rang the bell, used the Pretend fire-pole slide prompt, and spoke with Chief Sparky. The pole displayed the pretend-slide effect. The watcher saw the player remain at floor height. | [Sideways iPhone](round-76/iphone-r76-fire-native-bell.jpg) · [Sideways iPhone](round-76/iphone-r76-fire-pole-native-prompt.jpg) · [Sideways iPhone](round-76/iphone-r76-fire-pole-native-response.jpg) · [iPad](round-76/ipad-r76-fire-pole-watcher.jpg) · [Sideways iPhone](round-76/iphone-r76-fire-chief-chat.jpg) · [PC](round-76/pc-r76-walked-fire-engine-1.jpg) · [PC](round-76/pc-r76-walked-fire-engine-2.jpg) |
| Salon job | Matched the customer’s requested style, colour and length, completed the haircut and collected 120 coins. Checked the chair and the styling pose from the watcher’s page. | [Sideways iPhone](round-76/iphone-r76-salon-first-customer.jpg) · [iPad](round-76/ipad-r76-salon-cut-dyed-watcher.jpg) · [Sideways iPhone](round-76/iphone-r76-salon-cut-dyed.jpg) · [Sideways iPhone](round-76/iphone-r76-salon-review-paid.jpg) · [PC](round-76/pc-r76-walked-salon-aisle-1.jpg) · [PC](round-76/pc-r76-walked-salon-aisle-2.jpg) |
| Christmas square at night | Spoke to Santa in snow. He gave 232 coins and kept the wallet at 8262 on the second visit that night. Looked across the winter garden and the nearby fountain. The pinned build offers no separate skating destination. | [iPad](round-76/ipad-r76-xmas-santa-watcher.jpg) · [Sideways iPhone](round-76/iphone-r76-xmas-santa-native-paid.jpg) · [Sideways iPhone](round-76/iphone-r76-xmas-santa-native-prompt.jpg) · [Sideways iPhone](round-76/iphone-r76-xmas-santa-once-per-day.jpg) · [Sideways iPhone](round-76/iphone-r76-xmas-corner-low-pond-edge-night-window.jpg) · [Sideways iPhone](round-76/iphone-r76-xmas-corner-pond-reverse-night-window.jpg) · [Sideways iPhone](round-76/iphone-r76-xmas-park-fountain-winter-night-window.jpg) |
| The Velvet Room | Ordered at the Back Bar and played the three-round darts match. The watcher checked the order and dart throws. | [Sideways iPhone](round-76/iphone-r76-bar-menu47.jpg) · [iPad](round-76/ipad-r76-bar-serve-watcher47.jpg) · [Sideways iPhone](round-76/iphone-r76-darts-coolmath-finish.jpg) · [iPad](round-76/ipad-r76-darts-coolmath-watcher.jpg) |
| Pets, phone and dance-off | Used pet care and opened phone apps. The watcher checked the held-phone pose. Both pages reached the end of the home duet. | [Sideways iPhone](round-76/iphone-r76-pet-care-action.jpg) · [iPad](round-76/ipad-r76-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-76/iphone-r76-phone-map-iphone.jpg) · [iPad](round-76/ipad-r76-dance-duet-active.jpg) · [iPad](round-76/ipad-r76-dance-duet-result.jpg) · [Sideways iPhone](round-76/iphone-r76-dance-duet-active.jpg) · [Sideways iPhone](round-76/iphone-r76-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 16.9 m and turned about 90°. The watcher saw alternating arm and leg swing with peaks of 0.43 and 0.54 radians, and 3.5 cm of body bob. [View](round-76/r76-side-player-iphone.webm) · [iPad](round-76/ipad-r76-r38-side-player-iphone-00.jpg) · [iPad](round-76/ipad-r76-r38-side-player-iphone-04.jpg) · [iPad](round-76/ipad-r76-r38-side-player-iphone-08.jpg) · [iPad](round-76/ipad-r76-r38-side-player-iphone-12.jpg) · [iPad](round-76/ipad-r76-r38-side-player-iphone-16.jpg)

## Stair approaches

| Flight | Profile | Last steps, top, turn and arrival |
| --- | --- | --- |
| Apartments by the park → floor 2 | iPad | [Last steps](round-76/ipad-r76-stairs-apartments-2-last-steps.jpg) · [Facing up the flight](round-76/ipad-r76-stairs-apartments-2-top.jpg) · [Turn before fade](round-76/ipad-r76-stairs-apartments-2-top-after-turn.jpg) · [Arrival](round-76/ipad-r76-stairs-apartments-2-arrival.jpg) |
| Apartments by the park → floor 2 | PC | [Last steps](round-76/pc-r76-stairs-apartments-2-last-steps.jpg) · [Facing up the flight](round-76/pc-r76-stairs-apartments-2-top.jpg) · [Turn before fade](round-76/pc-r76-stairs-apartments-2-top-after-turn.jpg) · [Arrival](round-76/pc-r76-stairs-apartments-2-arrival.jpg) |
| Apartments by the park → floor 3 | iPad | [Last steps](round-76/ipad-r76-stairs-apartments-3-last-steps.jpg) · [Facing up the flight](round-76/ipad-r76-stairs-apartments-3-top.jpg) · [Turn before fade](round-76/ipad-r76-stairs-apartments-3-top-after-turn.jpg) · [Arrival](round-76/ipad-r76-stairs-apartments-3-arrival.jpg) |
| Apartments by the park → floor 3 | PC | [Last steps](round-76/pc-r76-stairs-apartments-3-last-steps.jpg) · [Facing up the flight](round-76/pc-r76-stairs-apartments-3-top.jpg) · [Turn before fade](round-76/pc-r76-stairs-apartments-3-top-after-turn.jpg) · [Arrival](round-76/pc-r76-stairs-apartments-3-arrival.jpg) |
| Own home → floor 2 | iPad | [Last steps](round-76/ipad-r76-stairs-home-2-last-steps.jpg) · [Facing up the flight](round-76/ipad-r76-stairs-home-2-top.jpg) · [Turn before fade](round-76/ipad-r76-stairs-home-2-top-after-turn.jpg) · [Arrival](round-76/ipad-r76-stairs-home-2-arrival.jpg) |
| Own home → floor 2 | PC | [Last steps](round-76/pc-r76-stairs-home-2-last-steps.jpg) · [Facing up the flight](round-76/pc-r76-stairs-home-2-top.jpg) · [Turn before fade](round-76/pc-r76-stairs-home-2-top-after-turn.jpg) · [Arrival](round-76/pc-r76-stairs-home-2-arrival.jpg) |

The camera faces a wall on the last steps and after the turn. The next hall or room first appears after the fade. This matches the stairs issue recorded in earlier rounds and is excluded from the new counts.

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow and 3 blocks play or loses progress. Only repeated findings are counted.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Flower Shop, west sales stand (−3.60, −2.05) | Open Buy flowers before closing and stay on the card. At 23:00 the sign still says OPEN and the shop rejects a purchase. Reopen the card while the shop is closed and leave it up until 07:00. Even though the shop opens, its CLOSED shutter stays over the stock and a tap does nothing. Closing and reopening the card lets you buy again. | [PC · Open stale after close](round-76/pc-r76-flower-hours-open-stale-after-close.jpg) · [PC · Stale shutter at opening](round-76/pc-r76-flower-hours-stale-shutter-at-opening.jpg) · [PC · Reopened in morning](round-76/pc-r76-flower-hours-reopened-in-morning.jpg) · [PC · Control buy paid](round-76/pc-r76-flower-hours-control-buy-paid.jpg) · [Sideways iPhone · Open stale after close](round-76/iphone-r76-flower-hours-open-stale-after-close.jpg) · [Sideways iPhone · Stale shutter at opening](round-76/iphone-r76-flower-hours-stale-shutter-at-opening.jpg) · [Sideways iPhone · Reopened in morning](round-76/iphone-r76-flower-hours-reopened-in-morning.jpg) · [Sideways iPhone · Control buy paid](round-76/iphone-r76-flower-hours-control-buy-paid.jpg) |
| B01 | Scuff | 2 | Salon, stylist (−2.40, 0.25), visitor around (−2.41, −0.77) | A friend walking the aisle can fill the active styling view and hide the customer’s hair while the cut, comb and dye controls remain up. The hair returns as soon as the visitor moves aside. | [PC · Clear](round-76/pc-r76-salon-sightline-clear.jpg) · [PC · Visitor blocked](round-76/pc-r76-salon-sightline-visitor-blocked.jpg) · [iPad · Visitor between chair pc](round-76/ipad-r76-salon-visitor-between-chair-pc.jpg) · [PC · Visitor clear again](round-76/pc-r76-salon-sightline-visitor-clear-again.jpg) · [Sideways iPhone · Clear](round-76/iphone-r76-salon-sightline-clear.jpg) · [Sideways iPhone · Visitor blocked](round-76/iphone-r76-salon-sightline-visitor-blocked.jpg) · [iPad · Visitor between chair](round-76/ipad-r76-salon-visitor-between-chair.jpg) · [Sideways iPhone · Visitor clear again](round-76/iphone-r76-salon-sightline-visitor-clear-again.jpg) |

## Suggested fix order

1. **C01.** Refresh the store’s sign, shutter and button states on an hours transition in `dayTick` and `shopFrame`. Preserve the selection and scroll. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/a9328696c5524bf2e144b57ab672f29d32dc246e/js/03-game.js#L220) · [js/04-panels.js](https://github.com/cute-games/cozy-town/blob/a9328696c5524bf2e144b57ab672f29d32dc246e/js/04-panels.js#L300)
2. **B01.** Keep the customer visible in the styling camera while `hsCard` is open. Reuse the local foreground-visitor suppression pattern from the Toy Store claw. [js/02-world.js](https://github.com/cute-games/cozy-town/blob/a9328696c5524bf2e144b57ab672f29d32dc246e/js/02-world.js#L191) · [js/07-designer.js](https://github.com/cute-games/cozy-town/blob/a9328696c5524bf2e144b57ab672f29d32dc246e/js/07-designer.js#L675)

## Self-review

- Six isolated profiles used the game’s presence receiver with a local relay. Mafia used normal elapsed-time phase timers and touch on projected character bodies. Lag was sampled through separate continuously rendered views.
- **C01.** Repeated on PC light and sideways iPhone dark. Coins stayed at 8,000 through the stale shutter, then one real flower purchase took 30 coins immediately after reopening. This is the morning shutter intercepting the purchase, an extension of the earlier hours-note issue.
- **B01.** Reproduced with real styling cards on PC light and sideways iPhone dark. The visitor is in the walkable aisle. Each run checked the cleared sightline on both sides of the blocked shot. The styling panel itself stayed clear of the projected customer head samples.
- The Flower Shop stock batches reappear among the largest draws in several angles. Their off-camera submissions were recorded in earlier rounds and stay in the lag table as context.
- The Salon’s day-bright ceiling and the existing Christmas bulb and street glows were excluded from the new counts. The Fire Station button describes the pole as a pretend slide and the observed toast and effects match that prompt.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. Initial samples shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe the SwiftShader test host. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Flowers Street Gate | PC | 0.67 | 6.00 | 4 | 173,986 | 108 | 33 | [View](round-76/pc-perf-r76-flowers-street-gate-day.jpg) |
| Flowers Counter Plant Bowls | PC | 0.95 | 5.28 | 5 | 48,234 | 20 | 40 | [View](round-76/pc-perf-r76-flowers-counter-plant-bowls-day.jpg) |
| Flowers Centre Aisle Stand | PC | 1.81 | 5.52 | 10 | 51,506 | 38 | 36 | [View](round-76/pc-perf-r76-flowers-centre-aisle-stand-day.jpg) |
| Fire Outside Low Trim | PC | 0.55 | 5.42 | 3 | 183,832 | 132 | 44 | [View](round-76/pc-perf-r76-fire-outside-low-trim-day.jpg) |
| Fire Engine Front Grille | PC | 1.73 | 5.20 | 9 | 2,706 | 19 | 45 | [View](round-76/pc-perf-r76-fire-engine-front-grille-day.jpg) |
| Fire Bell And Sign | PC | 3.23 | 5.27 | 17 | 1,554 | 11 | 45 | [View](round-76/pc-perf-r76-fire-bell-and-sign-day.jpg) |
| Salon Worker Chair Side | PC | 1.85 | 5.40 | 10 | 4,586 | 17 | 47 | [View](round-76/pc-perf-r76-salon-worker-chair-side-day.jpg) |
| Salon Front Desk Low | PC | 1.74 | 5.17 | 9 | 3,474 | 17 | 47 | [View](round-76/pc-perf-r76-salon-front-desk-low-day.jpg) |
| Xmas Square Santa West | PC | 0.24 | 12.68 | 3 | 312,980 | 223 | 60 | [View](round-76/pc-perf-r76-xmas-square-santa-west-day.jpg) |
| Xmas Gift Ground From West | PC | 0.15 | 20.30 | 3 | 479,340 | 356 | 72 | [View](round-76/pc-perf-r76-xmas-gift-ground-from-west-day.jpg) |
| Xmas Park Fountain Winter | PC | 0.23 | 13.22 | 3 | 223,384 | 205 | 77 | [View](round-76/pc-perf-r76-xmas-park-fountain-winter-day.jpg) |
| Club Darts Lane | PC | 1.13 | 5.33 | 6 | 4,618 | 35 | 82 | [View](round-76/pc-perf-r76-club-darts-lane-day.jpg) |
| Flowers Front Sign East | iPad | 0.19 | 10.78 | 2 | 421,549 | 360 | 52 | [View](round-76/ipad-perf-r76-flowers-front-sign-east-night.jpg) |
| Flowers West Rack Side | iPad | 0.91 | 5.48 | 5 | 48,392 | 16 | 54 | [View](round-76/ipad-perf-r76-flowers-west-rack-side-night.jpg) |
| Flowers Window From Counter | iPad | 1.42 | 6.33 | 9 | 48,072 | 11 | 54 | [View](round-76/ipad-perf-r76-flowers-window-from-counter-night.jpg) |
| Fire Engine Window Nearside | iPad | 1.79 | 5.02 | 9 | 2,250 | 11 | 55 | [View](round-76/ipad-perf-r76-fire-engine-window-nearside-night.jpg) |
| Fire Pole Ring From North | iPad | 5.24 | 5.15 | 27 | 752 | 10 | 55 | [View](round-76/ipad-perf-r76-fire-pole-ring-from-north-night.jpg) |
| Salon Pavement To Window | iPad | 0.26 | 11.73 | 3 | 185,296 | 140 | 55 | [View](round-76/ipad-perf-r76-salon-pavement-to-window-night.jpg) |
| Salon Product High Shelf | iPad | 1.09 | 5.50 | 6 | 792 | 9 | 56 | [View](round-76/ipad-perf-r76-salon-product-high-shelf-night.jpg) |
| Salon Ceiling Over Chair | iPad | 2.73 | 5.13 | 14 | 4,154 | 14 | 57 | [View](round-76/ipad-perf-r76-salon-ceiling-over-chair-night.jpg) |
| Xmas Tree Bulbs From East | iPad | 0.36 | 8.32 | 3 | 299,906 | 160 | 57 | [View](round-76/ipad-perf-r76-xmas-tree-bulbs-from-east-night.jpg) |
| Flower Corner winter path at ground level | iPad | 0.18 | 10.82 | 2 | 224,087 | 104 | 61 | [View](round-76/ipad-perf-r76-xmas-corner-low-pond-edge-night.jpg) |
| Club Table Hall Corner | iPad | 0.92 | 5.43 | 5 | 30,062 | 266 | 70 | [View](round-76/ipad-perf-r76-club-table-hall-corner-night.jpg) |
| Fire Pole Feedback | iPad | 1.9 | 5.25 | 10 | 1,496 | 14 | 71 | [View](round-76/ipad-perf-r76-fire-pole-feedback-day.jpg) |
| Flowers Entry Reverse | Sideways iPhone | 2.28 | 5.27 | 12 | 49,022 | 25 | 32 | [View](round-76/iphone-perf-r76-flowers-entry-reverse-night.jpg) |
| Flowers East Pots Look Low | Sideways iPhone | 2.51 | 5.18 | 13 | 49,186 | 28 | 32 | [View](round-76/iphone-perf-r76-flowers-east-pots-look-low-night.jpg) |
| Fire Outside East Approach | Sideways iPhone | 0.54 | 5.55 | 3 | 283,648 | 185 | 40 | [View](round-76/iphone-perf-r76-fire-outside-east-approach-night.jpg) |
| Fire Engine Rear Wheel | Sideways iPhone | 3.25 | 5.53 | 18 | 2,274 | 17 | 41 | [View](round-76/iphone-perf-r76-fire-engine-rear-wheel-night.jpg) |
| Fire Pole Floor From Door | Sideways iPhone | 4.34 | 5.30 | 23 | 3,106 | 16 | 41 | [View](round-76/iphone-perf-r76-fire-pole-floor-from-door-night.jpg) |
| Salon Mirror After Door | Sideways iPhone | 5.71 | 5.08 | 29 | 4,946 | 16 | 43 | [View](round-76/iphone-perf-r76-salon-mirror-after-door-night.jpg) |
| Salon Bench From East | Sideways iPhone | 2.22 | 5.40 | 12 | 1,056 | 18 | 45 | [View](round-76/iphone-perf-r76-salon-bench-from-east-night.jpg) |
| Xmas Square Santa Front | Sideways iPhone | 0.37 | 5.35 | 2 | 303,877 | 164 | 50 | [View](round-76/iphone-perf-r76-xmas-square-santa-front-night.jpg) |
| Xmas Tree Snow Crown Reverse | Sideways iPhone | 0.57 | 5.27 | 3 | 356,407 | 212 | 58 | [View](round-76/iphone-perf-r76-xmas-tree-snow-crown-reverse-night.jpg) |
| Flower Corner winter garden reverse | Sideways iPhone | 0.17 | 12.02 | 2 | 418,130 | 330 | 73 | [View](round-76/iphone-perf-r76-xmas-corner-pond-reverse-night.jpg) |
| Club Back Bar Reverse | Sideways iPhone | 1.28 | 5.47 | 7 | 34,248 | 125 | 88 | [View](round-76/iphone-perf-r76-club-back-bar-reverse-night.jpg) |
| Flowers Shop Card Active | Sideways iPhone | 1.43 | 5.60 | 8 | 50,656 | 24 | 89 | [View](round-76/iphone-perf-r76-flowers-shop-card-active-day.jpg) |
| Xmas Gift Ground From West Single Client | PC | 1.01 | 5.95 | 6 | 459,824 | 299 | 52 | [View](round-76/pc-perf-r76-xmas-gift-ground-from-west-single-client-day.jpg) |
| Flowers Centre Aisle Stand Single Client | PC | 2.97 | 5.05 | 15 | 48,530 | 26 | 55 | [View](round-76/pc-perf-r76-flowers-centre-aisle-stand-single-client-day.jpg) |
| Xmas Square Santa Front Single Client | Sideways iPhone | 1.54 | 5.83 | 9 | 306,499 | 216 | 35 | [View](round-76/iphone-perf-r76-xmas-square-santa-front-single-client-night.jpg) |
| Salon Mirror After Door Single Client | Sideways iPhone | 12.12 | 5.12 | 62 | 4,946 | 16 | 38 | [View](round-76/iphone-perf-r76-salon-mirror-after-door-single-client-night.jpg) |

The largest camera sample was **Xmas Gift Ground From West** on PC, with **479,340 triangles and 356 draws**. [Heaviest view](round-76/pc-perf-r76-xmas-gift-ground-from-west-day.jpg)

The three slowest software-rendered samples were Xmas Gift Ground From West (PC, 0.15 FPS), Flower Corner winter garden reverse (Sideways iPhone, 0.17 FPS), Flower Corner winter path at ground level (iPad, 0.18 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 428,364 from city, 43,612 from hills and far trees, 23,900 from holiday decorations and Santa, 18,788 from Tree Park. The main frustum included about 238,506 shadow-caster triangles. Its 1 glow or transparent meshes contributed about 22 triangles.

The largest draw-call sample was Flowers Front Sign East on iPad at 360 calls. Its active lights were 1 HemisphereLight, 1 DirectionalLight shadow, with about 219,059 main-frustum shadow-caster triangles. [Most draws](round-76/ipad-perf-r76-flowers-front-sign-east-night.jpg)

### Geometry candidates

- Flower Shop. Preserve the leaf silhouettes close to the aisle. Shrink round pot undersides and hidden caps first. Batch identical pots where material and culling bounds let them share a draw.
- Fire Station. Keep the engine’s silhouette and windshield and preserve the silver pole. Try fewer sides on cabinet and pipe caps and on the concealed inner faces of wheel hubs.
- Salon. Preserve the hair silhouettes and the large mirror frames. Merge identical bottles by shelf and simplify small caps and the backs of fixtures facing the wall.
- Christmas square and club. Use smaller static groups where one sightline hides part of the room or street. Keep Santa’s face, coin and tree outline. Lower segments on distant bulbs and beneath fixtures first.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh. Multiple rows can refer to the same set of matching copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Flowers Street Gate · PC · 173,986 triangles</summary>

View `city` (29.10, 8.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 97,641 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-flowers-street-gate-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,348 | 1 | 9,348 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 7,786 | 1 | 7,786 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 6,770 | 1 | 6,770 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Flowers Counter Plant Bowls · PC · 48,234 triangles</summary>

View `flowers` (-2.80, -1.34) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-flowers-counter-plant-bowls-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flowers Centre Aisle Stand · PC · 51,506 triangles</summary>

View `flowers` (1.31, 1.51) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 25,592 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-flowers-centre-aisle-stand-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Fire Outside Low Trim · PC · 183,832 triangles</summary>

View `city` (-57.40, -28.45) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 98,566 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-76/pc-perf-r76-fire-outside-low-trim-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.65 × 32.70 | 5,376 | 1 | 5,376 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 30.01 × 5.74 × 32.64 | 5,308 | 1 | 5,308 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Fire Engine Front Grille · PC · 2,706 triangles</summary>

View `fire` (-2.57, 3.54) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,964 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-fire-engine-front-grille-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,244 | 1 | 1,244 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 636 | 1 | 636 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chief Sparky / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |
| 9 | Chief Sparky / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 10 | Chief Sparky / buildActors · baked mesh | 0.19 × 0.62 × 0.27 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Fire Bell And Sign · PC · 1,554 triangles</summary>

View `fire` (2.59, -2.03) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,620 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-fire-bell-and-sign-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 756 | 1 | 756 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 364 | 1 | 364 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | fire root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Salon Worker Chair Side · PC · 4,586 triangles</summary>

View `salon` (-0.49, -0.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-salon-worker-chair-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,720 | 1 | 1,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,600 | 1 | 1,600 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Salon Front Desk Low · PC · 3,474 triangles</summary>

View `salon` (1.12, -0.04) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-salon-front-desk-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,256 | 1 | 1,256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 400 | 1 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Square Santa West · PC · 312,980 triangles</summary>

View `city` (-18.05, -10.96) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 176,513 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-xmas-square-santa-west-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Gift Ground From West · PC · 479,340 triangles</summary>

View `city` (-23.05, -12.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 238,506 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-76/pc-perf-r76-xmas-gift-ground-from-west-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Xmas Park Fountain Winter · PC · 223,384 triangles</summary>

View `city` (-24.65, 19.01) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 163,144 shadow-caster triangles. 16 transparent or glow meshes with 806 triangles. [Screenshot](round-76/pc-perf-r76-xmas-park-fountain-winter-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,056 | 1 | 11,056 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,604 | 1 | 10,604 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 9,662 | 1 | 9,662 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 8,108 | 1 | 8,108 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Lane · PC · 4,618 triangles</summary>

View `mafia` (9.63, -6.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-76/pc-perf-r76-club-darts-lane-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 1 · Sphere | 0.84 × 0.42 × 0.84 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 1 · Torus | 0.30 × 0.30 × 0.02 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Flowers Front Sign East · iPad · 421,549 triangles</summary>

View `city` (35.80, 8.63) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 219,059 shadow-caster triangles. 29 transparent or glow meshes with 1,786 triangles. [Screenshot](round-76/ipad-perf-r76-flowers-front-sign-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,333 | 1 | 17,333 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,333 | 1 | 17,333 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Flowers West Rack Side · iPad · 48,392 triangles</summary>

View `flowers` (-3.77, 0.57) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,088 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/ipad-perf-r76-flowers-west-rack-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flowers Window From Counter · iPad · 48,072 triangles</summary>

View `flowers` (-2.27, -1.08) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/ipad-perf-r76-flowers-window-from-counter-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | flowers root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Fire Engine Window Nearside · iPad · 2,250 triangles</summary>

View `fire` (-1.10, 2.96) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,620 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/ipad-perf-r76-fire-engine-window-nearside-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,244 | 1 | 1,244 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 572 | 1 | 572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | fire root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Fire Pole Ring From North · iPad · 752 triangles</summary>

View `fire` (3.24, -3.43) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,620 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/ipad-perf-r76-fire-pole-ring-from-north-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 280 | 1 | 280 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 40 | 1 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | fire root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Salon Pavement To Window · iPad · 185,296 triangles</summary>

View `city` (-56.15, 41.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 88,681 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-76/ipad-perf-r76-salon-pavement-to-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,548 | 1 | 6,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 6,170 | 1 | 6,170 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 6,166 | 1 | 6,166 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Product High Shelf · iPad · 792 triangles</summary>

View `salon` (3.38, 0.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,976 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/ipad-perf-r76-salon-product-high-shelf-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | salon root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 9 | salon root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Salon Ceiling Over Chair · iPad · 4,154 triangles</summary>

View `salon` (-0.95, 1.24) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/ipad-perf-r76-salon-ceiling-over-chair-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,472 | 1 | 1,472 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,400 | 1 | 1,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsPeer, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Tree Bulbs From East · iPad · 299,906 triangles</summary>

View `city` (-15.35, -11.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 196,263 shadow-caster triangles. 3 transparent or glow meshes with 754 triangles. [Screenshot](round-76/ipad-perf-r76-xmas-tree-bulbs-from-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,538 | 1 | 19,538 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,628 | 1 | 13,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 11,028 | 1 | 11,028 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,538 | 1 | 8,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 8,078 | 1 | 8,078 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 7,980 | 1 | 7,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Flower Corner winter path at ground level · iPad · 224,087 triangles</summary>

View `city` (-16.05, -18.48) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 142,462 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-76/ipad-perf-r76-xmas-corner-low-pond-edge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 8,004 | 1 | 8,004 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 7,552 | 1 | 7,552 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 7,496 | 1 | 7,496 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 7,482 | 1 | 7,482 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Table Hall Corner · iPad · 30,062 triangles</summary>

View `mafia` (0.82, 2.47) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,644 shadow-caster triangles. 7 transparent or glow meshes with 60 triangles. [Screenshot](round-76/ipad-perf-r76-club-table-hall-corner-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 6,376 | 1 | 6,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 5,476 | 1 | 5,476 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Fire Pole Feedback · iPad · 1,496 triangles</summary>

View `fire` (3.80, -0.95) at 12:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/ipad-perf-r76-fire-pole-feedback-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 696 | 1 | 696 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 340 | 1 | 340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flowers Entry Reverse · Sideways iPhone · 49,022 triangles</summary>

View `flowers` (-2.06, 2.32) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,296 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/iphone-perf-r76-flowers-entry-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ms. Petal / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 8 | Ms. Petal / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 9 | Ms. Petal / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Petal / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Flowers East Pots Look Low · Sideways iPhone · 49,186 triangles</summary>

View `flowers` (2.30, -0.31) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,448 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/iphone-perf-r76-flowers-east-pots-look-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Petal / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Petal / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Fire Outside East Approach · Sideways iPhone · 283,648 triangles</summary>

View `city` (-56.17, -32.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 167,027 shadow-caster triangles. 4 transparent or glow meshes with 766 triangles. [Screenshot](round-76/iphone-perf-r76-fire-outside-east-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,960 | 1 | 18,960 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 14,948 | 1 | 14,948 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,116 | 1 | 10,116 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 7,272 | 1 | 7,272 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Fire Engine Rear Wheel · Sideways iPhone · 2,274 triangles</summary>

View `fire` (-1.04, -2.44) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,952 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/iphone-perf-r76-fire-engine-rear-wheel-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 964 | 1 | 964 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 544 | 1 | 544 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Pole Floor From Door · Sideways iPhone · 3,106 triangles</summary>

View `fire` (3.84, 0.77) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,940 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/iphone-perf-r76-fire-pole-floor-from-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,424 | 1 | 1,424 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 928 | 1 | 928 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Mirror After Door · Sideways iPhone · 4,946 triangles</summary>

View `salon` (-1.32, 2.24) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,640 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/iphone-perf-r76-salon-mirror-after-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,720 | 1 | 1,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,600 | 1 | 1,600 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsPeer, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Bench From East · Sideways iPhone · 1,056 triangles</summary>

View `salon` (4.72, 1.82) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,128 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/iphone-perf-r76-salon-bench-from-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Square Santa Front · Sideways iPhone · 303,877 triangles</summary>

View `city` (-16.05, -10.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 178,005 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-76/iphone-perf-r76-xmas-square-santa-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,012 | 1 | 8,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Tree Snow Crown Reverse · Sideways iPhone · 356,407 triangles</summary>

View `city` (-20.15, -16.64) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 220,020 shadow-caster triangles. 25 transparent or glow meshes with 1,638 triangles. [Screenshot](round-76/iphone-perf-r76-xmas-tree-snow-crown-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,466 | 1 | 19,466 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,418 | 1 | 15,418 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,000 | 1 | 11,000 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,532 | 1 | 10,532 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,116 | 1 | 10,116 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Flower Corner winter garden reverse · Sideways iPhone · 418,130 triangles</summary>

View `city` (-20.11, -24.11) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 252,456 shadow-caster triangles. 28 transparent or glow meshes with 1,762 triangles. [Screenshot](round-76/iphone-perf-r76-xmas-corner-pond-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,584 | 1 | 17,584 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,488 | 1 | 13,488 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Back Bar Reverse · Sideways iPhone · 34,248 triangles</summary>

View `mafia` (8.50, 0.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,168 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-76/iphone-perf-r76-club-back-bar-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 10,180 | 1 | 10,180 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,122 | 1 | 8,122 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Flowers Shop Card Active · Sideways iPhone · 50,656 triangles</summary>

View `flowers` (-2.75, -2.90) at 12:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 25,152 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/iphone-perf-r76-flowers-shop-card-active-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Xmas Gift Ground From West Single Client · PC · 459,824 triangles</summary>

View `city` (-23.05, -12.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 228,044 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-xmas-gift-ground-from-west-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Flowers Centre Aisle Stand Single Client · PC · 48,530 triangles</summary>

View `flowers` (1.31, 1.51) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,056 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/pc-perf-r76-flowers-centre-aisle-stand-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Xmas Square Santa Front Single Client · Sideways iPhone · 306,499 triangles</summary>

View `city` (-16.05, -10.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 179,513 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-76/iphone-perf-r76-xmas-square-santa-front-single-client-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,012 | 1 | 8,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Salon Mirror After Door Single Client · Sideways iPhone · 4,946 triangles</summary>

View `salon` (-1.32, 2.24) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,640 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-76/iphone-perf-r76-salon-mirror-after-door-single-client-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,720 | 1 | 1,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,600 | 1 | 1,600 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsPeer, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

### Single-client timing repeats

Same camera poses, with the live world sampled at separate moments. The triangle counts record changes in what was drawn.

| View | Profile | Overlapping playtest FPS | Single-client FPS | Ranked triangles, overlapping → single |
| --- | --- | --- | --- | --- |
| Flowers Centre Aisle Stand | PC | 1.81 | 2.97 | 51,506 → 48,530 |
| Salon Mirror After Door | Sideways iPhone | 5.71 | 12.12 | 4,946 → 4,946 |
| Xmas Gift Ground From West | PC | 0.15 | 1.01 | 479,340 → 459,824 |
| Xmas Square Santa Front | Sideways iPhone | 0.37 | 1.54 | 303,877 → 306,499 |

## Photographer’s patrol

34 day views and 34 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Club Back Bar Reverse | [Day](round-76/pc-r76-walk-club-back-bar-reverse-day.jpg) | [Night](round-76/pc-r76-walk-club-back-bar-reverse-night.jpg) |
| Club Darts Lane | [Day](round-76/pc-r76-walk-club-darts-lane-day.jpg) | [Night](round-76/pc-r76-walk-club-darts-lane-night.jpg) |
| Club Table Hall Corner | [Day](round-76/pc-r76-walk-club-table-hall-corner-day.jpg) | [Night](round-76/pc-r76-walk-club-table-hall-corner-night.jpg) |
| Fire Bell And Sign | [Day](round-76/pc-r76-walk-fire-bell-and-sign-day.jpg) | [Night](round-76/pc-r76-walk-fire-bell-and-sign-night.jpg) |
| Fire Engine Front Grille | [Day](round-76/pc-r76-walk-fire-engine-front-grille-day.jpg) | [Night](round-76/pc-r76-walk-fire-engine-front-grille-night.jpg) |
| Fire Engine Rear Wheel | [Day](round-76/pc-r76-walk-fire-engine-rear-wheel-day.jpg) | [Night](round-76/pc-r76-walk-fire-engine-rear-wheel-night.jpg) |
| Fire Engine Window Nearside | [Day](round-76/pc-r76-walk-fire-engine-window-nearside-day.jpg) | [Night](round-76/pc-r76-walk-fire-engine-window-nearside-night.jpg) |
| Fire Outside East Approach | [Day](round-76/pc-r76-walk-fire-outside-east-approach-day.jpg) | [Night](round-76/pc-r76-walk-fire-outside-east-approach-night.jpg) |
| Fire Outside Low Trim | [Day](round-76/pc-r76-walk-fire-outside-low-trim-day.jpg) | [Night](round-76/pc-r76-walk-fire-outside-low-trim-night.jpg) |
| Fire Pole Floor From Door | [Day](round-76/pc-r76-walk-fire-pole-floor-from-door-day.jpg) | [Night](round-76/pc-r76-walk-fire-pole-floor-from-door-night.jpg) |
| Fire Pole Ring From North | [Day](round-76/pc-r76-walk-fire-pole-ring-from-north-day.jpg) | [Night](round-76/pc-r76-walk-fire-pole-ring-from-north-night.jpg) |
| Flowers Centre Aisle Stand | [Day](round-76/pc-r76-walk-flowers-centre-aisle-stand-day.jpg) | [Night](round-76/pc-r76-walk-flowers-centre-aisle-stand-night.jpg) |
| Flowers Counter Plant Bowls | [Day](round-76/pc-r76-walk-flowers-counter-plant-bowls-day.jpg) | [Night](round-76/pc-r76-walk-flowers-counter-plant-bowls-night.jpg) |
| Flowers East Pots Look Low | [Day](round-76/pc-r76-walk-flowers-east-pots-look-low-day.jpg) | [Night](round-76/pc-r76-walk-flowers-east-pots-look-low-night.jpg) |
| Flowers Entry Reverse | [Day](round-76/pc-r76-walk-flowers-entry-reverse-day.jpg) | [Night](round-76/pc-r76-walk-flowers-entry-reverse-night.jpg) |
| Flowers Front Sign East | [Day](round-76/pc-r76-walk-flowers-front-sign-east-day.jpg) | [Night](round-76/pc-r76-walk-flowers-front-sign-east-night.jpg) |
| Flowers Street Gate | [Day](round-76/pc-r76-walk-flowers-street-gate-day.jpg) | [Night](round-76/pc-r76-walk-flowers-street-gate-night.jpg) |
| Flowers West Rack Side | [Day](round-76/pc-r76-walk-flowers-west-rack-side-day.jpg) | [Night](round-76/pc-r76-walk-flowers-west-rack-side-night.jpg) |
| Flowers Window From Counter | [Day](round-76/pc-r76-walk-flowers-window-from-counter-day.jpg) | [Night](round-76/pc-r76-walk-flowers-window-from-counter-night.jpg) |
| Salon Bench From East | [Day](round-76/pc-r76-walk-salon-bench-from-east-day.jpg) | [Night](round-76/pc-r76-walk-salon-bench-from-east-night.jpg) |
| Salon Ceiling Over Chair | [Day](round-76/pc-r76-walk-salon-ceiling-over-chair-day.jpg) | [Night](round-76/pc-r76-walk-salon-ceiling-over-chair-night.jpg) |
| Salon Front Desk Low | [Day](round-76/pc-r76-walk-salon-front-desk-low-day.jpg) | [Night](round-76/pc-r76-walk-salon-front-desk-low-night.jpg) |
| Salon Mirror After Door | [Day](round-76/pc-r76-walk-salon-mirror-after-door-day.jpg) | [Night](round-76/pc-r76-walk-salon-mirror-after-door-night.jpg) |
| Salon Pavement To Window | [Day](round-76/pc-r76-walk-salon-pavement-to-window-day.jpg) | [Night](round-76/pc-r76-walk-salon-pavement-to-window-night.jpg) |
| Salon Product High Shelf | [Day](round-76/pc-r76-walk-salon-product-high-shelf-day.jpg) | [Night](round-76/pc-r76-walk-salon-product-high-shelf-night.jpg) |
| Salon Worker Chair Side | [Day](round-76/pc-r76-walk-salon-worker-chair-side-day.jpg) | [Night](round-76/pc-r76-walk-salon-worker-chair-side-night.jpg) |
| Flower Corner winter path at ground level | [Day](round-76/pc-r76-walk-xmas-corner-low-pond-edge-day.jpg) | [Night](round-76/pc-r76-walk-xmas-corner-low-pond-edge-night.jpg) |
| Flower Corner winter garden reverse | [Day](round-76/pc-r76-walk-xmas-corner-pond-reverse-day.jpg) | [Night](round-76/pc-r76-walk-xmas-corner-pond-reverse-night.jpg) |
| Xmas Gift Ground From West | [Day](round-76/pc-r76-walk-xmas-gift-ground-from-west-day.jpg) | [Night](round-76/pc-r76-walk-xmas-gift-ground-from-west-night.jpg) |
| Xmas Park Fountain Winter | [Day](round-76/pc-r76-walk-xmas-park-fountain-winter-day.jpg) | [Night](round-76/pc-r76-walk-xmas-park-fountain-winter-night.jpg) |
| Xmas Square Santa Front | [Day](round-76/pc-r76-walk-xmas-square-santa-front-day.jpg) | [Night](round-76/pc-r76-walk-xmas-square-santa-front-night.jpg) |
| Xmas Square Santa West | [Day](round-76/pc-r76-walk-xmas-square-santa-west-day.jpg) | [Night](round-76/pc-r76-walk-xmas-square-santa-west-night.jpg) |
| Xmas Tree Bulbs From East | [Day](round-76/pc-r76-walk-xmas-tree-bulbs-from-east-day.jpg) | [Night](round-76/pc-r76-walk-xmas-tree-bulbs-from-east-night.jpg) |
| Xmas Tree Snow Crown Reverse | [Day](round-76/pc-r76-walk-xmas-tree-snow-crown-reverse-day.jpg) | [Night](round-76/pc-r76-walk-xmas-tree-snow-crown-reverse-night.jpg) |
