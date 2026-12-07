# Cozy Town bug hunt · Round 59

Tested **build 2026120704** on **origin/main e2bfbd16**, the live merge from PR #103. The hunt branch differed only in its lock and log. Python served the repo root. Six independent Playwright Chromium contexts shared a local presence relay. Profiles were PC 1366 × 768 with keyboard and mouse, iPad 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark UI, day and snowy night. The game used test saves for prerequisites and repeatable camera placement. Presence results cover browser-to-browser game logic on the local relay.

**New findings** · 1 lag · 1 scuff · 1 not working.

## Round 55–58 replay

These 16 rows come from [round 55](round-55.md), [round 56](round-56.md), [round 57](round-57.md) and [round 58](round-58.md). They have their own replay counts.

| Prior ID | Round 59 status | Replay result | Evidence |
| --- | --- | --- | --- |
| r55 C01 | Still present | After dismissing the friend’s invite, a player who had already competed that Saturday got See you next Saturday. Removing only the personal completion in the control reopened Just watch. | [iPad](round-59/ipad-r59-open-r55-find-show-repeat-watch-59-invite.jpg) · [iPad](round-59/ipad-r59-open-r55-find-show-repeat-watch-59-manual.jpg) · [iPad](round-59/ipad-r59-open-r55-find-show-repeat-watch-59-control.jpg) |
| r55 C02 | Still present | The blank field submitted TryName after switching a coat and clearing the edited name. | [Sideways iPhone](round-59/iphone-r59-open-r55-find-adopt-history-59-blank.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r55-find-adopt-history-59-actual.jpg) |
| r55 B01 | Still present | The same black exhaust stands 0.63 m above its supporting surface. | [Sideways iPhone](round-59/iphone-r59-open-r55-combine-inspection-0-0.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r55-combine-inspection-0-1.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r55-combine-inspection-0-2.jpg) |
| r55 A01 | Still present | 3/3 room swaps detached the lamp without a shade material disposal event. | [PC](round-59/pc-r59-open-r55-find-designer-shade-61-0-open.jpg) · [PC](round-59/pc-r59-open-r55-find-designer-shade-61-0-closed.jpg) · [PC](round-59/pc-r59-open-r55-find-designer-shade-61-1-open.jpg) · [PC](round-59/pc-r59-open-r55-find-designer-shade-61-1-closed.jpg) · [PC](round-59/pc-r59-open-r55-find-designer-shade-61-2-open.jpg) · [PC](round-59/pc-r59-open-r55-find-designer-shade-61-2-closed.jpg) |
| r56 C01 | Still present | Your best was 75 before reload and 0 after reopening the same save. | [PC](round-59/pc-r59-open-r56-darts-60-watch-ready.jpg) · [PC](round-59/pc-r59-open-r56-darts-60-watch-throw-0.jpg) · [PC](round-59/pc-r59-open-r56-darts-60-watch-throw-3.jpg) · [PC](round-59/pc-r59-open-r56-darts-60-watch-throw-6.jpg) · [iPad](round-59/ipad-r59-open-r56-darts-60-results.jpg) · [PC](round-59/pc-r59-open-r56-darts-60-watch-end.jpg) · [iPad](round-59/ipad-r59-open-r56-darts-60-board-before.jpg) · [iPad](round-59/ipad-r59-open-r56-darts-60-board-after-reload.jpg) |
| r56 A01 | Still present | 293 uploaded preview geometries stayed registered. Manually releasing the captured preview geometries reduced the count from 863 to 570 with the same images. | [Sideways iPhone](round-59/iphone-r59-open-r56-clothes-59-hat-shelf.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r56-clothes-59-cap-measured.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r56-clothes-59-swatches.jpg) |
| r56 B01 | Still present | Three glasses images reached the right edge. Sunglasses reached both edges of the 288 px render. A wider test preview showed the outer frame. | [PC](round-59/pc-r59-clothes-59-glasses-natural.jpg) · [PC](round-59/pc-r59-clothes-59-glasses-wider-control.jpg) · [PC](round-59/pc-r59-clothes-59-sunglasses-natural.jpg) · [PC](round-59/pc-r59-clothes-59-sunglasses-wider-control.jpg) · [PC](round-59/pc-r59-clothes-59-hearts-natural.jpg) · [PC](round-59/pc-r59-clothes-59-hearts-wider-control.jpg) |
| r57 C01 | Still present | One-item egg sale still logs My House. Sell all has the expected eggs and milk description. The 40-coin claw prize was recorded as Toy Store. | [Sideways iPhone](round-59/iphone-r59-open-r57-bank-sale-eggs-offer.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r57-bank-sale-eggs-response.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r57-bank-sale-all-offer.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r57-bank-sale-all-response.jpg) · [PC](round-59/pc-r59-open-r57-claw-coin-tray-before.jpg) · [PC](round-59/pc-r59-open-r57-claw-coin-result-focus.jpg) · [PC](round-59/pc-r59-open-r57-claw-coin-tray-done.jpg) · [PC](round-59/pc-r59-claw-coin-bank.jpg) |
| r57 B01 | Still present | The closest pair went from 17.8 cm to 9.8 cm after the slip. Capsule diameter is 17 cm. | [PC](round-59/pc-r59-open-r57-claw-coin-tray-before.jpg) · [PC](round-59/pc-r59-open-r57-claw-coin-result-focus.jpg) · [PC](round-59/pc-r59-open-r57-claw-coin-tray-done.jpg) · [PC](round-59/pc-r59-claw-coin-bank.jpg) · [PC](round-59/pc-r59-open-r57-claw-slip-tray-before.jpg) · [PC](round-59/pc-r59-open-r57-claw-slip-result-focus.jpg) · [PC](round-59/pc-r59-open-r57-claw-slip-tray-done.jpg) · [PC](round-59/pc-r59-claw-slip-bank.jpg) |
| r57 B02 | Still present | The return-side capture shows the signpost with no board. The 1.25 × 0.38 m plaque uses FrontSide. | [Sideways iPhone](round-59/iphone-r59-open-r57-dock-backing-front.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r57-dock-backing-back.jpg) |
| r58 C01 | Still present | Rain and snow updated the secondary weather element. The visible sideways-phone header still said Sunny until reopened. | [Sideways iPhone](round-59/iphone-r59-open-r58-weather-open-before-dark.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r58-weather-open-snow-dark.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r58-weather-open-rain-dark.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r58-weather-reopen-dark.jpg) |
| r58 C02 | Now passes | A 1,534-step count reset to zero on the open phone at midnight. Reopening kept zero. | [Sideways iPhone](round-59/iphone-r59-open-r58-home-steps-before-dark.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r58-home-steps-after-midnight-dark.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r58-home-steps-after-reopen-dark.jpg) |
| r58 C03 | Still present | Both Vet benches gave no Sit down action. A Bakery chair sat normally in the same profile. | [PC](round-59/pc-r59-open-r58-vet-waiting-bench-confirm-0.jpg) · [PC](round-59/pc-r59-open-r58-vet-waiting-bench-confirm-1.jpg) · [PC](round-59/pc-r59-open-r58-vet-bakery-chair-control.jpg) |
| r58 C04 | Still present | Vet quoted 50 a visit. One two-pet appointment charged 100 coins and cured both pets. | [iPad](round-59/ipad-r59-open-r58-vet-price-quote-light.jpg) · [iPad](round-59/ipad-r59-open-r58-vet-price-confirm-exam-light.jpg) · [iPad](round-59/ipad-r59-open-r58-vet-price-charged-light.jpg) · [iPad](round-59/ipad-r59-open-r58-vet-price-bank-light.jpg) |
| r58 B01 | Still present | The watcher saw the walking peer inside a car in 2 recorded samples while the player cleared the zebra crossing. The same two deterministic local traffic setups as the source report were used. | [iPad](round-59/ipad-r59-open-r58-traffic-zebra-59-0-watcher.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r58-traffic-zebra-59-0-player.jpg) · [iPad](round-59/ipad-r59-open-r58-traffic-zebra-59-8-watcher.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r58-traffic-zebra-59-8-player.jpg) · [iPad](round-59/ipad-r59-open-r58-traffic-zebra-59-9-watcher.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r58-traffic-zebra-59-9-player.jpg) |
| r58 A01 | Still present | The identical-pixel test batch cut 301 to 277 submissions at North Corridor. Triangles stayed at 454,754. | [PC](round-59/pc-r59-open-r58-signal-recheck-north-corridor.jpg) · [PC](round-59/pc-r59-open-r58-signal-recheck-nearly-central.jpg) · [PC](round-59/pc-r59-open-r58-signals-nearly-central.jpg) · [PC](round-59/pc-r59-open-r58-signals-north-corridor.jpg) · [PC](round-59/pc-r59-open-r58-signals-long-approach.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 8/8 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Big Sal voted out (not Mafia) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Gina Gelato voted out (not Mafia). The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-59/iphone-r59-mafia-1-Fern-result.jpg) · [iPad](round-59/ipad-r59-mafia-1-Pip-result.jpg) · [iPad](round-59/ipad-r59-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 5. 9/9 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Ash voted out (not Mafia) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Lucky Lucia voted out (Mafia!) · 👻 Round 3, night: Pip was caught · 👻 Round 4, night: Gina Gelato was caught · 👻 Round 5, night: Fern was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-59/iphone-r59-mafia-2-Fern-result.jpg) · [iPad](round-59/ipad-r59-mafia-2-Pip-result.jpg) · [iPad](round-59/ipad-r59-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Eliminated player | No | 🔍 Detective · 👻 Ghost: watch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-59/ipad-r59-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-59/iphone-r59-mafia-2-Fern-eyes.jpg) · [iPad](round-59/ipad-r59-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-59/ipad-r59-mafia-2-Ash-ghost-vote.jpg) · [iPad](round-59/ipad-r59-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-59/ipad-r59-mafia-1-Pip-night-body.jpg) · [iPad](round-59/ipad-r59-mafia-1-Pip-vote-body.jpg) · [iPad](round-59/ipad-r59-mafia-2-Ash-night-body.jpg) · [iPad](round-59/ipad-r59-mafia-2-Pip-night-body.jpg) · [iPad](round-59/ipad-r59-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-59/iphone-r59-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-59/iphone-r59-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-59/iphone-r59-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-59/iphone-r59-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

Across the touch profiles, 17/17 attempted body taps selected the aimed character. The role deals were seeded for coverage. Phase deadlines and outcomes ran through the game. An eliminated human remained at the table. The phases and ghost prompt photographs are linked above.

## Town play and watcher

| Area or action | What the run reached | Evidence |
| --- | --- | --- |
| Farm | Collected an egg and a pail of milk, filled the cow and sheep trough and fed the pigs. The hen-feed prompt needed a separate approach and was not completed in these runs. | [Sideways iPhone](round-59/iphone-r59-farm-collect-eggs.jpg) · [iPad](round-59/ipad-r59-farm-recheck-feed-the-cows-and-sheep.jpg) · [PC](round-59/pc-r59-farm-recheck-watcher-feed-the-cows-and-sheep.jpg) · [iPad](round-59/ipad-r59-farm-end-watch-milk.jpg) · [iPad](round-59/ipad-r59-farm-end-watch-pig.jpg) · [PC](round-59/pc-r59-farm-end-milk.jpg) · [PC](round-59/pc-r59-farm-end-pig.jpg) |
| Stables | Hired a horse, rode four trail stretches, jumped and came off the horse. Checked movement and legs from a separate watcher. | [Sideways iPhone](round-59/iphone-r59-trail-ride-1.jpg) · [iPad](round-59/ipad-r59-trail-watch-2.jpg) · [iPad](round-59/ipad-r59-trail-jump-watch.jpg) · [Sideways iPhone](round-59/iphone-r59-trail-jump-player.jpg) · [Sideways iPhone](round-59/iphone-r59-trail-dismount.jpg) |
| Pizza delivery | Picked up the order and checked the held box on the watcher. Used the Job card and delivered to the marked doorstep. | [Sideways iPhone](round-59/iphone-r59-pizza-picked-up.jpg) · [iPad](round-59/ipad-r59-pizza-held-watcher.jpg) · [Sideways iPhone](round-59/iphone-r59-pizza-job-phone.jpg) · [Sideways iPhone](round-59/iphone-r59-pizza-wallet-after.jpg) |
| Toy Store | Played the paid claw on touch. A second player watched the lift and the outcome from the aisle. | [Sideways iPhone](round-59/iphone-r59-claw-price.jpg) · [iPad](round-59/ipad-r59-claw-lift-watcher.jpg) · [Sideways iPhone](round-59/iphone-r59-claw-result.jpg) |
| Pet Shop | Photographed all three floors, including the second-floor railing and third-floor bear and seal. Adoption and pet care use separate actions. | [Sideways iPhone](round-59/iphone-r59-pet-shop-adopt-watch-control.jpg) · [iPad](round-59/ipad-r59-pet-shop-paid-both.jpg) · [PC](round-59/pc-r59-walk-pets-floor3-bear-day.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r55-find-adopt-history-59-actual.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r55-find-adopt-history-59-blank.jpg) |
| Home magazine and mirror | Opened the wall book and the wall mirror, paged through the book, chose a sweater colour and checked the room after leaving the mirror. | [Sideways iPhone](round-59/iphone-r59-magazine-cover-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-magazine-contents-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-magazine-contents-next-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-book-memory-0-swatches.jpg) · [Sideways iPhone](round-59/iphone-r59-mirror-live-0-swatch.jpg) |
| Phone | Checked open and changing app cards. | [iPad](round-59/ipad-r59-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-phone-vet-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-phone-msg-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-phone-map-iphone.jpg) · [PC](round-59/pc-r59-verify-cal-saturday-before.jpg) · [PC](round-59/pc-r59-verify-cal-saturday-closed.jpg) |
| Pet care | Used the dog’s Pet button and observed the increase in happiness. | [Sideways iPhone](round-59/iphone-r59-pet-care-action.jpg) |
| Darts | Played and photographed the scored run where the final result was reached. | [iPad](round-59/ipad-r59-open-r56-darts-60-results.jpg) |
| Duet | Joined both clients on the dance floor and checked song selection and the result. | [iPad](round-59/ipad-r59-dance-duet-active.jpg) · [Sideways iPhone](round-59/iphone-r59-dance-duet-active.jpg) · [iPad](round-59/ipad-r59-dance-duet-result.jpg) · [Sideways iPhone](round-59/iphone-r59-dance-duet-result.jpg) |
| Stair landings | Reached the Velvet Room through door 31 after taking the Park Apartments stairs. The Pet Shop patrol captured the atrium and upper floors. Vet arrival is shown in the check-up replay. | [Sideways iPhone](round-59/iphone-r59-door31-player.jpg) · [PC](round-59/pc-r59-walk-pets-floor2-railing-day.jpg) · [PC](round-59/pc-r59-walk-pets-floor2-railing-night.jpg) · [iPad](round-59/ipad-r59-open-r58-vet-price-confirm-exam-light.jpg) |

The pizza worker delivered a pepperoni pizza to house n3 and earned 40 coins. [Sideways iPhone](round-59/iphone-r59-pizza-wallet-after.jpg)

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 44.8 m. The watcher saw alternating arm and leg swing, peaks of 0.44 and 0.55 radians, 3.2 cm of body-height travel, and a 1.57-radian change in heading when turning. [View](round-59/r59-side-player-iphone.webm) · [iPad](round-59/ipad-r59-r38-side-player-iphone-00.jpg) · [iPad](round-59/ipad-r59-r38-side-player-iphone-04.jpg) · [iPad](round-59/ipad-r59-r38-side-player-iphone-08.jpg) · [iPad](round-59/ipad-r59-r38-side-player-iphone-12.jpg) · [iPad](round-59/ipad-r59-r38-side-player-iphone-16.jpg)

## Stair landing checks

The screenshots are from the climber’s camera during the stair action. Wall at the top describes the pre-arrival frame. A missing arrival image means the follow-up step did not finish in that run.

| Flight | Profile | Top view | Last steps and arrival |
| --- | --- | --- | --- |
| Own home · floor 2 | PC | Wall in the top frame | [Last-steps](round-59/pc-r59-stairs-home-2-last-steps.jpg) · [Top](round-59/pc-r59-stairs-home-2-top.jpg) |
| Own home · floor 3 | PC | Wall in the top frame | [Last-steps](round-59/pc-r59-stairs-home-3-last-steps.jpg) · [Top](round-59/pc-r59-stairs-home-3-top.jpg) · [Arrival](round-59/pc-r59-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | PC | Wall in the top frame | [Last-steps](round-59/pc-r59-stairs-home-4-last-steps.jpg) · [Top](round-59/pc-r59-stairs-home-4-top.jpg) |
| Own home · floor 5 | PC | Wall in the top frame | [Last-steps](round-59/pc-r59-stairs-home-5-last-steps.jpg) · [Top](round-59/pc-r59-stairs-home-5-top.jpg) · [Arrival](round-59/pc-r59-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | PC | Wall in the top frame | [Last-steps](round-59/pc-r59-stairs-home-6-last-steps.jpg) · [Top](round-59/pc-r59-stairs-home-6-top.jpg) |
| Vet · floor 2 | PC | Wall in the top frame | [Last-steps](round-59/pc-r59-stairs-vet-2-last-steps.jpg) · [Top](round-59/pc-r59-stairs-vet-2-top.jpg) |
| Pet Shop 2 | PC | Open ramp landing | [Last-steps](round-59/pc-r59-stairs-pet-shop-2-last-steps.jpg) · [Top](round-59/pc-r59-stairs-pet-shop-2-top.jpg) · [Arrival](round-59/pc-r59-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | PC | Open ramp landing | [Last-steps](round-59/pc-r59-stairs-pet-shop-3-last-steps.jpg) · [Top](round-59/pc-r59-stairs-pet-shop-3-top.jpg) · [Arrival](round-59/pc-r59-stairs-pet-shop-3-arrival.jpg) |
| Own home · floor 2 | iPad | Wall in the top frame | [Last-steps](round-59/ipad-r59-stairs-home-2-last-steps.jpg) · [Top](round-59/ipad-r59-stairs-home-2-top.jpg) |
| Own home · floor 4 | iPad | Wall in the top frame | [Last-steps](round-59/ipad-r59-stairs-home-4-last-steps.jpg) · [Top](round-59/ipad-r59-stairs-home-4-top.jpg) |
| Own home · floor 6 | iPad | Wall in the top frame | [Last-steps](round-59/ipad-r59-stairs-home-6-last-steps.jpg) · [Top](round-59/ipad-r59-stairs-home-6-top.jpg) |
| Vet · floor 2 | iPad | Wall in the top frame | [Last-steps](round-59/ipad-r59-stairs-vet-2-last-steps.jpg) · [Top](round-59/ipad-r59-stairs-vet-2-top.jpg) |
| Pet Shop 2 | iPad | Open ramp landing | [Last-steps](round-59/ipad-r59-stairs-pet-shop-2-last-steps.jpg) · [Top](round-59/ipad-r59-stairs-pet-shop-2-top.jpg) · [Arrival](round-59/ipad-r59-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | iPad | Open ramp landing | [Last-steps](round-59/ipad-r59-stairs-pet-shop-3-last-steps.jpg) · [Top](round-59/ipad-r59-stairs-pet-shop-3-top.jpg) · [Arrival](round-59/ipad-r59-stairs-pet-shop-3-arrival.jpg) |

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| A01 | Lag | 2 | Own home, magazine rack (−1.70, 4.95) · Seats spread and Sofa colours | Opening Seats and sampling Sofa colours leaves temporary 3D meshes registered after the magazine closes. The test isolated PC 228 and Sideways iPhone 179 leftover geometries. The book already has the rendered thumbnail images. | [PC](round-59/pc-r59-book-replay-0-seats.jpg) · [PC](round-59/pc-r59-book-replay-0-swatches.jpg) · [PC](round-59/pc-r59-book-replay-0-closed.jpg) · [Sideways iPhone](round-59/iphone-r59-book-memory-0-seats.jpg) · [Sideways iPhone](round-59/iphone-r59-book-memory-0-swatches.jpg) · [Sideways iPhone](round-59/iphone-r59-book-memory-0-closed.jpg) · [Sideways iPhone](round-59/iphone-r59-book-memory-0-cache.jpg) |
| B01 | Scuff | 1 | Own home · wall mirror near the front door (1.20, 4.95) | Changing the sweater from pink to blue updates the mirror editor’s avatar. The figure on the wall mirror keeps the old pink sweater after Close and after leaving and returning home. | [Sideways iPhone](round-59/iphone-r59-mirror-live-0-before.jpg) · [Sideways iPhone](round-59/iphone-r59-mirror-live-0-swatch.jpg) · [Sideways iPhone](round-59/iphone-r59-mirror-live-0-after.jpg) · [Sideways iPhone](round-59/iphone-r59-mirror-live-0-home-return.jpg) · [PC](round-59/pc-r59-mirror-live-1-before.jpg) · [PC](round-59/pc-r59-mirror-live-1-swatch.jpg) · [PC](round-59/pc-r59-mirror-live-1-after.jpg) · [PC](round-59/pc-r59-mirror-live-1-home-return.jpg) · [iPad](round-59/ipad-r59-mirror-live-2-before.jpg) · [iPad](round-59/ipad-r59-mirror-live-2-swatch.jpg) · [iPad](round-59/ipad-r59-mirror-live-2-after.jpg) · [iPad](round-59/ipad-r59-mirror-live-2-home-return.jpg) |
| C01 | Not working | 1 | Own home · furniture magazine, Seats and My stuff | With two sofas in My stuff in different colours, opening Sofa from Seats and tapping the second owned colour charges 10 coins and changes the first sofa to that colour. The swatch row shows a 10-coin recolour price. The already-owned second sofa is discoverable in My stuff, where its own detail offers Place. | [PC](round-59/pc-r59-book-pair-0-other-sofa.jpg) · [PC](round-59/pc-r59-book-pair-0-before-dye.jpg) · [PC](round-59/pc-r59-book-pair-0-after-dye.jpg) · [iPad](round-59/ipad-r59-book-pair-1-other-sofa.jpg) · [iPad](round-59/ipad-r59-book-pair-1-before-dye.jpg) · [iPad](round-59/ipad-r59-book-pair-1-after-dye.jpg) · [Sideways iPhone](round-59/iphone-r59-book-pair-2-other-sofa.jpg) · [Sideways iPhone](round-59/iphone-r59-book-pair-2-before-dye.jpg) · [Sideways iPhone](round-59/iphone-r59-book-pair-2-after-dye.jpg) |

## Suggested fix order

1. **A01.** In js/04-panels.js, give magThumb a cleanup path like thumb in js/07-designer.js. Release its temporary geometry and owned glow clones after offShot while retaining cached shared materials and thumbnail URLs.
2. **C01.** In js/04-panels.js, make magOwned and magDetail resolve a match by furniture type and picked colour before offering recolour. Keep a direct, explicitly priced recolour action for the identified stored item.
3. **B01.** In js/02-world.js, keep the tiny avatar silhouette in homeMirrorIn updatable independently of the baked shell. Refresh its vertex colours from ACT.uime in js/08-hud.js after a sweater or hair change.

## Self-review

- **A01.** Replayed the same actions from fresh browser contexts. Temporary renderer registrations stayed after Close and fell by exactly the number of captured thumbnail geometries when only those geometries were disposed in the test page.
- **B01.** Repeated on Sideways iPhone, PC, iPad. Each RGB sample on the wall figure stayed identical after the sweater swatch and the return trip, even though the saved player colour changed.
- **C01.** Replayed with two independent saves containing the same two-colour inventory. The second sofa’s separate My stuff page displayed Place. The Seats path produced two sofas of one colour and a 10-coin debit.

The Pizzeria chair race settled to one sitter in both profiles. The oven mouth is already r42 B02. The Pizzeria’s ceiling stayed day-bright in the snow-night view, matching the known unlit-shop-ceiling pattern. The curtain over the magazine rack and the pet interaction taking precedence over the mirror are already listed in the live merge handoff. The Round 55–58 rows are tracked in the replay table. These were kept out of the new counts.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared four CPU cores with the recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Client Designer Room1 | PC | 1.48 | 5.40 | 8 | 1,302 | 22 | 33 | [View](round-59/pc-perf-r55-client-designer-room1-pc.jpg) |
| Farm Cow Gate | PC | 0.94 | 5.30 | 5 | 74,116 | 124 | 29 | [View](round-59/pc-perf-r59-farm-cow-gate-day.jpg) |
| Farm Combine Rear | PC | 0.36 | 8.25 | 3 | 81,204 | 87 | 29 | [View](round-59/pc-perf-r59-farm-combine-rear-day.jpg) |
| Farm Hen House | PC | 0.77 | 5.17 | 4 | 65,328 | 102 | 29 | [View](round-59/pc-perf-r59-farm-hen-house-day.jpg) |
| Stables Yard To Trail | PC | 0.59 | 6.77 | 4 | 53,032 | 51 | 29 | [View](round-59/pc-perf-r59-stables-yard-to-trail-day.jpg) |
| Stables Stall Side | PC | 0.54 | 5.57 | 3 | 85,028 | 129 | 29 | [View](round-59/pc-perf-r59-stables-stall-side-day.jpg) |
| Pizza Street | PC | 0.18 | 11.15 | 2 | 114,991 | 74 | 35 | [View](round-59/pc-perf-r59-pizza-street-day.jpg) |
| Pizza Oven Side | PC | 1.59 | 5.02 | 8 | 1,864 | 14 | 36 | [View](round-59/pc-perf-r59-pizza-oven-side-day.jpg) |
| Home Magazine Rack | PC | 1.19 | 5.03 | 6 | 3,586 | 12 | 38 | [View](round-59/pc-perf-r59-home-magazine-rack-day.jpg) |
| Club Round Table | PC | 0.28 | 7.27 | 2 | 38,908 | 398 | 54 | [View](round-59/pc-perf-r59-club-round-table-day.jpg) |
| Home Magazine Open | PC | 0.78 | 5.13 | 4 | 3,714 | 14 | 55 | [View](round-59/pc-perf-r59-home-magazine-open-pc.jpg) |
| Home Mirror Open | PC | 0.56 | 5.33 | 3 | 3,714 | 14 | 55 | [View](round-59/pc-perf-r59-home-mirror-open-pc.jpg) |
| Farm Water Trough Side | iPad | 0.26 | 7.65 | 2 | 78,270 | 65 | 29 | [View](round-59/ipad-perf-r59-farm-water-trough-side-night.jpg) |
| Stables Saddles Side | iPad | 0.35 | 8.62 | 3 | 50,303 | 107 | 29 | [View](round-59/ipad-perf-r59-stables-saddles-side-night.jpg) |
| Pizza Counter | iPad | 0.87 | 5.73 | 5 | 3,144 | 29 | 32 | [View](round-59/ipad-perf-r59-pizza-counter-night.jpg) |
| Toy Store Claw Corner | iPad | 0.6 | 5.03 | 3 | 7,692 | 52 | 35 | [View](round-59/ipad-perf-r59-toys-claw-corner-night.jpg) |
| Toy Store Train Overhead | iPad | 1.29 | 5.42 | 7 | 7,788 | 24 | 35 | [View](round-59/ipad-perf-r59-toys-train-overhead-night.jpg) |
| Pet Shop Floor1 Kennel | iPad | 0.16 | 6.12 | 1 | 26,326 | 59 | 36 | [View](round-59/ipad-perf-r59-pets-floor1-kennel-night.jpg) |
| Pet Shop Floor2 Capys | iPad | 0.38 | 7.82 | 3 | 51,600 | 96 | 36 | [View](round-59/ipad-perf-r59-pets-floor2-capys-night.jpg) |
| Pet Shop Floor3 Bear | iPad | 0.32 | 6.28 | 2 | 50,040 | 70 | 37 | [View](round-59/ipad-perf-r59-pets-floor3-bear-night.jpg) |
| Club Back Bar | iPad | 0.93 | 5.40 | 5 | 28,288 | 79 | 50 | [View](round-59/ipad-perf-r59-club-back-bar-night.jpg) |
| Home Magazine Open | iPad | 0.33 | 6.13 | 2 | 3,714 | 14 | 52 | [View](round-59/ipad-perf-r59-home-magazine-open-ipad.jpg) |
| Home Mirror Open | iPad | 0.69 | 5.80 | 4 | 3,714 | 14 | 52 | [View](round-59/ipad-perf-r59-home-mirror-open-ipad.jpg) |
| Farm Yard Gate | Sideways iPhone | 0.17 | 11.53 | 2 | 207,166 | 512 | 31 | [View](round-59/iphone-perf-r59-farm-yard-gate-night.jpg) |
| Stables Fence Rider | Sideways iPhone | 0.15 | 13.37 | 2 | 326,408 | 233 | 46 | [View](round-59/iphone-perf-r59-stables-fence-rider-night.jpg) |
| Pizza Ceiling | Sideways iPhone | 3.55 | 5.35 | 19 | 1,788 | 15 | 49 | [View](round-59/iphone-perf-r59-pizza-ceiling-night.jpg) |
| Toy Store Claw Tray Side | Sideways iPhone | 1.1 | 5.47 | 6 | 21,306 | 60 | 53 | [View](round-59/iphone-perf-r59-toys-claw-tray-side-night.jpg) |
| Pet Shop Yard Gear | Sideways iPhone | 1.59 | 5.67 | 9 | 30,742 | 11 | 54 | [View](round-59/iphone-perf-r59-pet-shop-yard-gear-night.jpg) |
| Pet Shop Floor2 West Banister | Sideways iPhone | 1.46 | 5.48 | 8 | 41,726 | 119 | 56 | [View](round-59/iphone-perf-r59-pets-floor2-west-banister-night.jpg) |
| Pet Shop Floor3 Void | Sideways iPhone | 0.53 | 5.67 | 3 | 91,396 | 384 | 56 | [View](round-59/iphone-perf-r59-pets-floor3-void-night.jpg) |
| Home Mirror Pose | Sideways iPhone | 2.76 | 5.07 | 14 | 3,586 | 12 | 57 | [View](round-59/iphone-perf-r59-home-mirror-pose-night.jpg) |
| Club Darts Lane | Sideways iPhone | 2.79 | 5.02 | 14 | 2,400 | 22 | 61 | [View](round-59/iphone-perf-r59-club-darts-lane-night.jpg) |
| Home Magazine Open | Sideways iPhone | 1.5 | 5.32 | 8 | 3,714 | 14 | 62 | [View](round-59/iphone-perf-r59-home-magazine-open-iphone.jpg) |
| Home Mirror Open | Sideways iPhone | 1.29 | 5.42 | 7 | 3,714 | 14 | 62 | [View](round-59/iphone-perf-r59-home-mirror-open-iphone.jpg) |

The largest camera sample was **Stables Fence Rider** on Sideways iPhone, with **326,408 triangles and 233 draws**. [Heaviest view](round-59/iphone-perf-r59-stables-fence-rider-night.jpg)

The three slowest software-rendered samples were Stables Fence Rider (Sideways iPhone, 0.15 FPS), Pet Shop Floor1 Kennel (iPad, 0.16 FPS), Farm Yard Gate (Sideways iPhone, 0.17 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 300,039 from city, 44,788 from hills and far trees, 23,356 from farm static, 18,788 from Tree Park. The main frustum included about 180,496 shadow-caster triangles. Its 2 glow or transparent meshes contributed about 730 triangles.

### Geometry candidates

- **Farm and stables.** Rank the farm shell and grouped scenery before horse accessories. Preserve near horse silhouettes, leg movement and saddle edges. Trial lower segments on small hardware, remove enclosed barn faces and divide any still-long farm group by paddock for better culling.
- **Pizzeria.** Keep counter boards and toppings readable. Test fewer segments on small oven fittings and thin caps. Preserve the tiled floor and the delivery cutaway while skipping geometry behind the kitchen wall.
- **Toy Store and Pet Shop.** Keep the claw, capsules and animals independent of static shelving. Remove faces where shelf trim touches a wall and check fewer segments on small toy wheels. Keep transparent panels and atrium railings separate from opaque wall spans.
- **Home and club.** The home rack and mirror are baked into the shell. Preserve their silhouette and lettering and release their temporary render geometry once a thumbnail exists. Keep animated throws and Mafia eyes and hands independent of the static table trim.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Client Designer Room1 · PC · 1,302 triangles</summary>

View `client` (0.95, 0.28) at 12:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 272 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-59/pc-perf-r55-client-designer-room1-pc.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / buildFurn, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | client furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | client furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | client furniture · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | client furniture · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClientRoom / buildFurn, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | client furniture · Cylinder outline | 0.07 × 1.38 × 0.08 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Farm Cow Gate · PC · 74,116 triangles</summary>

View `city` (-131.80, -107.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 31,036 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-farm-cow-gate-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 8,900 | 1 | 8,900 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,840 | 1 | 3,840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 2,998 | 1 | 2,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Farm Combine Rear · PC · 81,204 triangles</summary>

View `city` (-139.45, -94.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 31,664 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-farm-combine-rear-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,608 | 1 | 4,608 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 3,801 | 1 | 3,801 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 3,801 | 1 | 3,801 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Farm Hen House · PC · 65,328 triangles</summary>

View `city` (-135.40, -97.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 29,760 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-farm-hen-house-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 8,900 | 1 | 8,900 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,480 | 1 | 4,480 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,294 | 1 | 3,294 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Yard To Trail · PC · 53,032 triangles</summary>

View `city` (-129.64, -121.15) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 27,352 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-stables-yard-to-trail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,294 | 1 | 3,294 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 2,998 | 1 | 2,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 45.88 × 11.38 × 52.13 | 1,702 | 1 | 1,702 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables Stall Side · PC · 85,028 triangles</summary>

View `city` (-116.20, -117.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 31,212 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-stables-stall-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,766 | 1 | 4,766 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,904 | 1 | 3,904 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 3,774 | 1 | 3,774 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pizza Street · PC · 114,991 triangles</summary>

View `city` (55.76, 8.52) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 81,937 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-pizza-street-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,158 | 1 | 10,158 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 7,572 | 1 | 7,572 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 6,718 | 1 | 6,718 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh | 43.60 × 7.28 × 32.05 | 5,705 | 1 | 5,705 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 30.03 × 7.35 × 32.01 | 5,431 | 1 | 5,431 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 30.03 × 5.34 × 34.18 | 5,362 | 1 | 5,362 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 5,328 | 1 | 5,328 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pizza Oven Side · PC · 1,864 triangles</summary>

View `pizza` (3.30, -1.45) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-pizza-oven-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 940 | 1 | 940 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 340 | 1 | 340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Magazine Rack · PC · 3,586 triangles</summary>

View `home` (-1.60, 2.40) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-home-magazine-rack-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Round Table · PC · 38,908 triangles</summary>

View `mafia` (0.01, 2.27) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,656 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-59/pc-perf-r59-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Home Magazine Open · PC · 3,714 triangles</summary>

View `home` (-1.70, 3.35) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-home-magazine-open-pc.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Mirror Open · PC · 3,714 triangles</summary>

View `home` (1.20, 3.25) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/pc-perf-r59-home-mirror-open-pc.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Farm Water Trough Side · iPad · 78,270 triangles</summary>

View `city` (-120.05, -115.11) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 29,876 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-59/ipad-perf-r59-farm-water-trough-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,400 | 1 | 10,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,776 | 1 | 3,776 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 2,998 | 1 | 2,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables Saddles Side · iPad · 50,303 triangles</summary>

View `city` (-118.24, -116.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 21,746 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-59/ipad-perf-r59-stables-saddles-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 1,644 | 1 | 1,644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pizza Counter · iPad · 3,144 triangles</summary>

View `pizza` (2.00, -1.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,148 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/ipad-perf-r59-pizza-counter-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 904 | 1 | 904 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Toy Store Claw Corner · iPad · 7,692 triangles</summary>

View `toys` (-3.54, -1.62) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,370 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/ipad-perf-r59-toys-claw-corner-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Toy Store Train Overhead · iPad · 7,788 triangles</summary>

View `toys` (2.24, 2.95) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/ipad-perf-r59-toys-train-overhead-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 4,434 | 1 | 4,434 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 2,482 | 1 | 2,482 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / clawAdd, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / clawAdd, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop Floor1 Kennel · iPad · 26,326 triangles</summary>

View `pets` (2.45, -1.05) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/ipad-perf-r59-pets-floor1-kennel-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 16,718 | 1 | 16,718 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,704 | 1 | 7,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 828 | 1 | 828 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop Floor2 Capys · iPad · 51,600 triangles</summary>

View `pets` (-4.90, -1.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,062 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/ipad-perf-r59-pets-floor2-capys-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,122 | 1 | 17,122 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,980 | 1 | 7,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pet Shop Floor3 Bear · iPad · 50,040 triangles</summary>

View `pets` (-3.86, -1.16) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/ipad-perf-r59-pets-floor3-bear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Back Bar · iPad · 28,288 triangles</summary>

View `mafia` (8.55, 0.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,952 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-59/ipad-perf-r59-club-back-bar-night.jpg)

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
<summary>Home Magazine Open · iPad · 3,714 triangles</summary>

View `home` (-1.70, 3.35) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/ipad-perf-r59-home-magazine-open-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Mirror Open · iPad · 3,714 triangles</summary>

View `home` (1.20, 3.25) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/ipad-perf-r59-home-mirror-open-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Farm Yard Gate · Sideways iPhone · 207,166 triangles</summary>

View `city` (-109.12, -106.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 87,968 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-59/iphone-perf-r59-farm-yard-gate-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | fa.sheep.baby.0 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | fa.sheep.baby.0 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Fence Rider · Sideways iPhone · 326,408 triangles</summary>

View `city` (-114.36, -109.47) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 180,496 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-59/iphone-perf-r59-stables-fence-rider-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,586 | 1 | 19,586 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,644 | 1 | 17,644 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,644 | 1 | 17,644 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pizza Ceiling · Sideways iPhone · 1,788 triangles</summary>

View `pizza` (-1.15, 1.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,536 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/iphone-perf-r59-pizza-ceiling-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 340 | 1 | 340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 340 | 1 | 340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store Claw Tray Side · Sideways iPhone · 21,306 triangles</summary>

View `toys` (-3.63, -0.66) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,122 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/iphone-perf-r59-toys-claw-tray-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pet Shop Yard Gear · Sideways iPhone · 30,742 triangles</summary>

View `pets` (-3.80, 2.90) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/iphone-perf-r59-pet-shop-yard-gear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,622 | 1 | 21,622 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,908 | 1 | 8,908 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Pet Shop Floor2 West Banister · Sideways iPhone · 41,726 triangles</summary>

View `pets` (-4.02, -1.82) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,434 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/iphone-perf-r59-pets-floor2-west-banister-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 18,332 | 1 | 18,332 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,100 | 1 | 7,100 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 3,830 | 1 | 3,830 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,274 | 1 | 2,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | bunny / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bunny / buildActors · Sphere outline | 0.18 × 0.18 × 0.18 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop Floor3 Void · Sideways iPhone · 91,396 triangles</summary>

View `pets` (3.65, 1.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,076 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/iphone-perf-r59-pets-floor3-void-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,908 | 1 | 9,908 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,666 | 1 | 1,666 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Home Mirror Pose · Sideways iPhone · 3,586 triangles</summary>

View `home` (1.25, 2.26) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/iphone-perf-r59-home-mirror-pose-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,400 triangles</summary>

View `mafia` (8.80, -7.02) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-59/iphone-perf-r59-club-darts-lane-night.jpg)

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
<summary>Home Magazine Open · Sideways iPhone · 3,714 triangles</summary>

View `home` (-1.70, 3.35) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/iphone-perf-r59-home-magazine-open-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Mirror Open · Sideways iPhone · 3,714 triangles</summary>

View `home` (1.20, 3.25) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-59/iphone-perf-r59-home-mirror-open-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / magRack / homeMirrorIn / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

## Photographer’s patrol

45 day views and 45 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Club Back Bar | [Day](round-59/pc-r59-walk-club-back-bar-day.jpg) | [Night](round-59/pc-r59-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-59/pc-r59-walk-club-darts-lane-day.jpg) | [Night](round-59/pc-r59-walk-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-59/pc-r59-walk-club-round-table-day.jpg) | [Night](round-59/pc-r59-walk-club-round-table-night.jpg) |
| Farm Combine Rear | [Day](round-59/pc-r59-walk-farm-combine-rear-day.jpg) | [Night](round-59/pc-r59-walk-farm-combine-rear-night.jpg) |
| Farm Combine Right | [Day](round-59/pc-r59-walk-farm-combine-right-day.jpg) | [Night](round-59/pc-r59-walk-farm-combine-right-night.jpg) |
| Farm Cow Gate | [Day](round-59/pc-r59-walk-farm-cow-gate-day.jpg) | [Night](round-59/pc-r59-walk-farm-cow-gate-night.jpg) |
| Farm Cow Lane | [Day](round-59/pc-r59-walk-farm-cow-lane-day.jpg) | [Night](round-59/pc-r59-walk-farm-cow-lane-night.jpg) |
| Farm Cow Sheep Trough | [Day](round-59/pc-r59-walk-farm-cow-sheep-trough-day.jpg) | [Night](round-59/pc-r59-walk-farm-cow-sheep-trough-night.jpg) |
| Farm Hen House | [Day](round-59/pc-r59-walk-farm-hen-house-day.jpg) | [Night](round-59/pc-r59-walk-farm-hen-house-night.jpg) |
| Farm Hens Close | [Day](round-59/pc-r59-walk-farm-hens-close-day.jpg) | [Night](round-59/pc-r59-walk-farm-hens-close-night.jpg) |
| Farm Paddock Fence | [Day](round-59/pc-r59-walk-farm-paddock-fence-day.jpg) | [Night](round-59/pc-r59-walk-farm-paddock-fence-night.jpg) |
| Farm Pig Feed Pan | [Day](round-59/pc-r59-walk-farm-pig-feed-pan-day.jpg) | [Night](round-59/pc-r59-walk-farm-pig-feed-pan-night.jpg) |
| Farm Pigs Yard | [Day](round-59/pc-r59-walk-farm-pigs-yard-day.jpg) | [Night](round-59/pc-r59-walk-farm-pigs-yard-night.jpg) |
| Farm Riding Gate | [Day](round-59/pc-r59-walk-farm-riding-gate-day.jpg) | [Night](round-59/pc-r59-walk-farm-riding-gate-night.jpg) |
| Farm Shop Approach | [Day](round-59/pc-r59-walk-farm-shop-approach-day.jpg) | [Night](round-59/pc-r59-walk-farm-shop-approach-night.jpg) |
| Farm Village Turn | [Day](round-59/pc-r59-walk-farm-village-turn-day.jpg) | [Night](round-59/pc-r59-walk-farm-village-turn-night.jpg) |
| Farm Water Trough Side | [Day](round-59/pc-r59-walk-farm-water-trough-side-day.jpg) | [Night](round-59/pc-r59-walk-farm-water-trough-side-night.jpg) |
| Home Magazine From Door | [Day](round-59/pc-r59-walk-home-magazine-from-door-day.jpg) | [Night](round-59/pc-r59-walk-home-magazine-from-door-night.jpg) |
| Home Magazine Rack | [Day](round-59/pc-r59-walk-home-magazine-rack-day.jpg) | [Night](round-59/pc-r59-walk-home-magazine-rack-night.jpg) |
| Home Mirror From Rack | [Day](round-59/pc-r59-walk-home-mirror-from-rack-day.jpg) | [Night](round-59/pc-r59-walk-home-mirror-from-rack-night.jpg) |
| Home Mirror Pose | [Day](round-59/pc-r59-walk-home-mirror-pose-day.jpg) | [Night](round-59/pc-r59-walk-home-mirror-pose-night.jpg) |
| Pet Shop Atrium Rail | [Day](round-59/pc-r59-walk-pet-shop-atrium-rail-day.jpg) | [Night](round-59/pc-r59-walk-pet-shop-atrium-rail-night.jpg) |
| Pet Shop Cat Front | [Day](round-59/pc-r59-walk-pet-shop-cat-front-day.jpg) | [Night](round-59/pc-r59-walk-pet-shop-cat-front-night.jpg) |
| Pet Shop Yard Gear | [Day](round-59/pc-r59-walk-pet-shop-yard-gear-day.jpg) | [Night](round-59/pc-r59-walk-pet-shop-yard-gear-night.jpg) |
| Pet Shop Floor2 Capys | [Day](round-59/pc-r59-walk-pets-floor2-capys-day.jpg) | [Night](round-59/pc-r59-walk-pets-floor2-capys-night.jpg) |
| Pet Shop Floor2 Ducks | [Day](round-59/pc-r59-walk-pets-floor2-ducks-day.jpg) | [Night](round-59/pc-r59-walk-pets-floor2-ducks-night.jpg) |
| Pet Shop Floor2 Owl | [Day](round-59/pc-r59-walk-pets-floor2-owl-day.jpg) | [Night](round-59/pc-r59-walk-pets-floor2-owl-night.jpg) |
| Pet Shop Floor2 Railing | [Day](round-59/pc-r59-walk-pets-floor2-railing-day.jpg) | [Night](round-59/pc-r59-walk-pets-floor2-railing-night.jpg) |
| Pet Shop Floor3 Bear | [Day](round-59/pc-r59-walk-pets-floor3-bear-day.jpg) | [Night](round-59/pc-r59-walk-pets-floor3-bear-night.jpg) |
| Pet Shop Floor3 Ceiling | [Day](round-59/pc-r59-walk-pets-floor3-ceiling-day.jpg) | [Night](round-59/pc-r59-walk-pets-floor3-ceiling-night.jpg) |
| Pet Shop Floor3 Monkey | [Day](round-59/pc-r59-walk-pets-floor3-monkey-day.jpg) | [Night](round-59/pc-r59-walk-pets-floor3-monkey-night.jpg) |
| Pet Shop Floor3 Seal | [Day](round-59/pc-r59-walk-pets-floor3-seal-day.jpg) | [Night](round-59/pc-r59-walk-pets-floor3-seal-night.jpg) |
| Pizza Ceiling | [Day](round-59/pc-r59-walk-pizza-ceiling-day.jpg) | [Night](round-59/pc-r59-walk-pizza-ceiling-night.jpg) |
| Pizza Counter | [Day](round-59/pc-r59-walk-pizza-counter-day.jpg) | [Night](round-59/pc-r59-walk-pizza-counter-night.jpg) |
| Pizza Oven Side | [Day](round-59/pc-r59-walk-pizza-oven-side-day.jpg) | [Night](round-59/pc-r59-walk-pizza-oven-side-night.jpg) |
| Pizza Street | [Day](round-59/pc-r59-walk-pizza-street-day.jpg) | [Night](round-59/pc-r59-walk-pizza-street-night.jpg) |
| Stables Fence Rider | [Day](round-59/pc-r59-walk-stables-fence-rider-day.jpg) | [Night](round-59/pc-r59-walk-stables-fence-rider-night.jpg) |
| Stables Foal | [Day](round-59/pc-r59-walk-stables-foal-day.jpg) | [Night](round-59/pc-r59-walk-stables-foal-night.jpg) |
| Stables Lesson Marker | [Day](round-59/pc-r59-walk-stables-lesson-marker-day.jpg) | [Night](round-59/pc-r59-walk-stables-lesson-marker-night.jpg) |
| Stables Night Eaves | [Day](round-59/pc-r59-walk-stables-night-eaves-day.jpg) | [Night](round-59/pc-r59-walk-stables-night-eaves-night.jpg) |
| Stables Saddles Side | [Day](round-59/pc-r59-walk-stables-saddles-side-day.jpg) | [Night](round-59/pc-r59-walk-stables-saddles-side-night.jpg) |
| Stables Stall Row | [Day](round-59/pc-r59-walk-stables-stall-row-day.jpg) | [Night](round-59/pc-r59-walk-stables-stall-row-night.jpg) |
| Stables Yard | [Day](round-59/pc-r59-walk-stables-yard-day.jpg) | [Night](round-59/pc-r59-walk-stables-yard-night.jpg) |
| Toy Store Claw Corner | [Day](round-59/pc-r59-walk-toys-claw-corner-day.jpg) | [Night](round-59/pc-r59-walk-toys-claw-corner-night.jpg) |
| Toy Store Train Overhead | [Day](round-59/pc-r59-walk-toys-train-overhead-day.jpg) | [Night](round-59/pc-r59-walk-toys-train-overhead-night.jpg) |

## PR #103 fix ledger

The hunt tip 859a6133 is an ancestor of the tested main commit. I reconciled both ledgers with the merge handoff. The appendix records the two ledgers as written. Some rows recur, cover multiple IDs, or describe one step of a larger batch. A ledger entry establishes merge provenance. Browser results below require a fresh observation on build 2026120704.

409 fixed, taken, partial or completed source rows. The direct cross-reference recognises 304 distinct round/ID pairs. The named checks in this report cover a subset of the full historical matrix. Rows without a fresh browser result remain pending.

| Reported earlier fix | Live merge decision or result |
| --- | --- |
| r30 B02 | Merge rollback. Town rivals are renamed to avoid names already used by your pets. |
| r23 B04 · r7 B04 · r44 C03 | Merge rollback. Holiday colliders match the previous live main for kit P17. The collision changes from the hunt are excluded from pass counts. |
| r2 B05 · r1 B01 | Replaced with the magazine and common shop layouts in the UI merge. The old label and old sticky header are gone. |
| r19 C01 | Café chair occupied by a friend showed Taken by. Pizzeria served as an additional control. Library, Bakery and Ice Cream variants remain pending. [iPad](round-59/ipad-r59-pizza-seat-0-taken-control.jpg) · [PC](round-59/pc-r59-pizza-seat-0-two-players-Biscuit.jpg) · [iPad](round-59/ipad-r59-pizza-seat-0-two-players-Watcher.jpg) · [iPad](round-59/ipad-r59-cafe-seat-0-taken-control.jpg) · [PC](round-59/pc-r59-cafe-seat-0-two-players-Biscuit.jpg) · [iPad](round-59/ipad-r59-cafe-seat-0-two-players-Watcher.jpg) · [Sideways iPhone](round-59/iphone-r59-pizza-seat-1-taken-control.jpg) · [iPad](round-59/ipad-r59-pizza-seat-1-two-players-Biscuit.jpg) |
| r42 B03 | Watcher lost one airborne capsule and returned to 14 after Done. Slip tray counts 14 → 13 → 13 → 14. Win tray counts 14 → 13 → 13 → 14. [iPad](round-59/ipad-r59-open-r56-claw-verify-r42-slip-before.jpg) · [iPad](round-59/ipad-r59-open-r56-claw-verify-r42-slip-lift.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r56-claw-verify-r42-slip-player-lift.jpg) · [iPad](round-59/ipad-r59-open-r56-claw-verify-r42-slip-settled.jpg) · [Sideways iPhone](round-59/iphone-r59-open-r56-claw-verify-r42-slip-result.jpg) · [iPad](round-59/ipad-r59-open-r56-claw-verify-r42-slip-after-done.jpg) · [iPad](round-59/ipad-r59-open-r56-claw-verify-r42-win-before.jpg) · [iPad](round-59/ipad-r59-open-r56-claw-verify-r42-win-lift.jpg) |
| r4 C03 | Closed Market preserved eggs and wallet on the phone Sell card. [PC](round-59/pc-r59-verify-market-closed.jpg) |
| r12 B03 | Seed shelf stayed open while the seasonal stock redraw was exercised. [PC](round-59/pc-r59-verify-seed-summer-live.jpg) · [PC](round-59/pc-r59-verify-seed-winter-live.jpg) |
| r26 C01 | Partial replay. The open Calendar advanced through Saturday closing and Sunday across midnight. The home-screen Calendar tile and touch variants remain pending. [PC](round-59/pc-r59-verify-cal-saturday-before.jpg) · [PC](round-59/pc-r59-verify-cal-saturday-closed.jpg) · [PC](round-59/pc-r59-verify-cal-sunday.jpg) |
| r54 C01 · r51 C01 | Blank input stayed clear across closing and the colour selection. Adopt disabled when closed and came back at opening. The initial suggestion still worked when no alternate name had previously been typed. [PC](round-59/pc-r59-verify-adopt-blank-before.jpg) · [PC](round-59/pc-r59-verify-adopt-blank-after.jpg) · [PC](round-59/pc-r59-verify-adopt-blank-colour.jpg) · [PC](round-59/pc-r59-verify-adopt-suggested-fallback.jpg) |
| r54 C02 | Claw Play disabled at 23:00 and returned after 07:00. The paid round could then start. [PC](round-59/pc-r59-verify-claw-before.jpg) · [PC](round-59/pc-r59-verify-claw-closed.jpg) · [PC](round-59/pc-r59-verify-claw-reopened.jpg) · [PC](round-59/pc-r59-verify-claw-paid.jpg) |
| r54 B01 | Both Salon waiting seats could be used. The observer saw both sit poses facing the room. [iPad](round-59/ipad-r59-verify-bench-59-0-seat.jpg) · [Sideways iPhone](round-59/iphone-r59-verify-bench-59-0-watcher.jpg) · [Sideways iPhone](round-59/iphone-r59-verify-bench-59-1-seat.jpg) · [iPad](round-59/ipad-r59-verify-bench-59-1-watcher.jpg) |
| r52 C01 | The expired 11:00 appointment and Cancel action disappeared from the open card at 13:10. [iPad](round-59/ipad-r59-find-vet-expiry-59-booked.jpg) · [iPad](round-59/ipad-r59-find-vet-expiry-59-expired.jpg) · [iPad](round-59/ipad-r59-find-vet-expiry-59-refresh.jpg) · [iPad](round-59/ipad-r59-find-vet-expiry-59-reopen.jpg) |
| r52 C02 | Partial replay. Upstairs refused a second exam with “I’m with Wren’s pet right now” across 13:00. The nurse copy did not get an independent confirmation. [Sideways iPhone](round-59/iphone-r59-find-vet-counter-59-direction.jpg) · [iPad](round-59/ipad-r59-find-vet-counter-59-active-exam.jpg) · [Sideways iPhone](round-59/iphone-r59-find-vet-counter-59-refused-upstairs.jpg) · [Sideways iPhone](round-59/iphone-r59-find-vet-counter-59-after-exam.jpg) |
| r52 A01 | Prior-week ribbon geometry disposed on Monday. (tracked, disposed) [(15, 15), (15, 15)]. [iPad](round-59/ipad-r59-find-ribbon-59-0-earned.jpg) · [iPad](round-59/ipad-r59-find-ribbon-59-0-weekday.jpg) · [iPad](round-59/ipad-r59-find-ribbon-59-1-earned.jpg) · [iPad](round-59/ipad-r59-find-ribbon-59-1-weekday.jpg) |
| r51 B01 | Partial replay. The second-floor adoption was captured. The third-floor replay did not reach a completed adoption. [iPad](round-59/ipad-r59-verify-adopt-59-1-target.jpg) · [iPad](round-59/ipad-r59-verify-adopt-59-1-placed.jpg) · [Sideways iPhone](round-59/iphone-r59-verify-adopt-59-1-watch.jpg) · [iPad](round-59/ipad-r59-verify-adopt-59-1-late.jpg) |
| r53 C02 | The caret stayed at character four across closing, then an inserted letter went between the original characters. [PC](round-59/pc-r59-find-adopt-caret-59-before.jpg) · [PC](round-59/pc-r59-find-adopt-caret-59-after.jpg) · [PC](round-59/pc-r59-find-adopt-caret-59-control.jpg) |
| r49 C03 | Simultaneous vet claims replayed on two clients. Final charges [50, 0]. [iPad](round-59/ipad-r59-verify-vet-live-kept-wren.jpg) · [Sideways iPhone](round-59/iphone-r59-verify-vet-live-kept-pip.jpg) · [iPad](round-59/ipad-r59-verify-vet-live-done-wren.jpg) · [Sideways iPhone](round-59/iphone-r59-verify-vet-live-done-pip.jpg) |
| r18 A02 | PC 0/5 arrival-hold draws/frames, 0 draws before the cover guard, 2 at reveal start while computed opacity was 1 · Sideways iPhone 0/23 arrival-hold draws/frames, 4 draws before the cover guard, 2 at reveal start while computed opacity was 1. The sampled opaque holds after arrival stayed clear. [PC](round-59/pc-r59-bus-light-opaque.jpg) · [PC](round-59/pc-r59-bus-light-beach-landing.jpg) · [Sideways iPhone](round-59/iphone-r59-bus-dark-opaque.jpg) · [Sideways iPhone](round-59/iphone-r59-bus-dark-beach-landing.jpg) |
| r24 B02 | One home duet in this round showed the same final scores on both screens. Biscuit and Watcher scored 5 and 0. A delayed rematch remains pending. [Sideways iPhone](round-59/iphone-r59-dance-duet-result.jpg) · [iPad](round-59/ipad-r59-dance-duet-result.jpg) |
| r1 C04 | Partial replay. Contacts correctly listed the three Mafia participants as At the Velvet Room. The Salon and Vet roster labels were not re-exercised. [Sideways iPhone](round-59/iphone-r59-phone-vet-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-phone-mp-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-phone-msg-iphone.jpg) · [Sideways iPhone](round-59/iphone-r59-phone-map-iphone.jpg) |
| r13 C01 | Native body taps selected the aimed character on iPad and sideways iPhone. The two matches also reached role cards, ghost instructions and results. [Sideways iPhone](round-59/iphone-r59-mafia-1-Fern-result.jpg) · [iPad](round-59/ipad-r59-mafia-1-Pip-result.jpg) · [iPad](round-59/ipad-r59-mafia-1-Ash-result.jpg) · [Sideways iPhone](round-59/iphone-r59-mafia-2-Fern-result.jpg) · [iPad](round-59/ipad-r59-mafia-2-Pip-result.jpg) · [iPad](round-59/ipad-r59-mafia-2-Ash-result.jpg) |
| r23 B01 | Captured 10 top or arrival views. The home top views still contain close wall or window surfaces. The checklist table shows each tested flight. |
| r23 B02 | Captured 10 top or arrival views. The home top views still contain close wall or window surfaces. The checklist table shows each tested flight. |

<details>
<summary>All ledger entries and live coverage</summary>

| Ledger row | Item | Ledger status | Round 59 runtime |
| --- | --- | --- | --- |
| [HANDLED L8](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L8) | r1 C01 dance music 404 | Fixed | Ledger · fresh play pending |
| [HANDLED L9](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L9) | r1 C04 Friends roster "In town" in club/salon/vet | Fixed | r1 C04 Partial replay. Contacts correctly listed the three Mafia participants as At the Velvet Room. The Salon and Vet roster labels were not re-exercised. |
| [HANDLED L10](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L10) | r1 B05 "Practice with Dance Buddy" opens solo | Fixed | Ledger · fresh play pending |
| [HANDLED L24](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L24) | r2 C01 paid furniture lost on reload while placing | Fixed | Ledger · fresh play pending |
| [HANDLED L25](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L25) | r2 C02 Vet: treating one booked pet clears the whole booking | Fixed | Ledger · fresh play pending |
| [HANDLED L26](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L26) | r2 C03 lesson says "jump now" while the horse stands still | Fixed | Ledger · fresh play pending |
| [HANDLED L27](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L27) | r2 C04 Chef Blaze's chat points to the hidden notepad | Fixed | Ledger · fresh play pending |
| [HANDLED L28](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L28) | r2 B02 message card covers the Tree Park guide | Fixed | Ledger · fresh play pending |
| [HANDLED L41](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L41) | r3 C02 Photo: Sit drops a client under the auto frame, 3 stars | Fixed | Ledger · fresh play pending |
| [HANDLED L42](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L42) | r3 B02 Photo: name badges printed in the photo | Fixed | Ledger · fresh play pending |
| [HANDLED L55](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L55) | r4 B01 Café board prices differ from checkout | Fixed | Ledger · fresh play pending |
| [HANDLED L56](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L56) | r4 C01 guest can say "I'll come!" to a party the host called off | Fixed | Ledger · fresh play pending |
| [HANDLED L57](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L57) | r4 C06 the arrow keeps pointing to a party that ended or was called off | Fixed | Ledger · fresh play pending |
| [HANDLED L58](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L58) | r4 C02 Map route from the back beds of garden level 2 goes through the side fence | Fixed | Ledger · fresh play pending |
| [HANDLED L59](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L59) | r4 C04 Job app shows nothing for a Photographer booking | Fixed | Ledger · fresh play pending |
| [HANDLED L60](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L60) | r4 C05 winter daily quest "Cook pumpkin soup" with no way to get a pumpkin | Fixed | Ledger · fresh play pending |
| [HANDLED L61](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L61) | r4 C07 Little Chef step ticked by any recipe | Fixed | Ledger · fresh play pending |
| [HANDLED L62](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L62) | r4 B02 mailbox says "disco floor and ball" with only a floor | Fixed | Ledger · fresh play pending |
| [HANDLED L71](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L71) | r5 C01 license unreachable with one pet (Settings shows My pets only with 2+ pets) | Fixed | Ledger · fresh play pending |
| [HANDLED L72](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L72) | r5 C03 beach timetable promises a bus home every morning 8:00-9:30 | Fixed | Ledger · fresh play pending |
| [HANDLED L73](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L73) | r5 C02 school tap on a listening child warns a goofing child ~100 px away | Fixed | Ledger · fresh play pending |
| [HANDLED L74](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L74) | r5 C04 Pet Show scores a different paw spot than the one drawn (slow frames) | Fixed | Ledger · fresh play pending |
| [HANDLED L75](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L75) | r5 B01 two wall cupboards accepted at the same spot | Fixed | Ledger · fresh play pending |
| [HANDLED L76](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L76) | r5 B03 bear lock omits the healthy weeks | Fixed | Ledger · fresh play pending |
| [HANDLED L86](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L86) | r6 C01 sale timer replaces another card (colour picker, Settings) with My stuff | Fixed | Ledger · fresh play pending |
| [HANDLED L87](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L87) | r6 C02 Friends list jumps to the top when a friend moves | Fixed | Ledger · fresh play pending |
| [HANDLED L88](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L88) | r6 C03 vet booking expires mid-exam, "missed" toast, still charged | Fixed | Ledger · fresh play pending |
| [HANDLED L89](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L89) | r6 B01 salon "Cut shorter" on a bob changes nothing you can see | Fixed | Ledger · fresh play pending |
| [HANDLED L90](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L90) | r6 B02 dark mode: locked gift name almost invisible on cream | Fixed | Ledger · fresh play pending |
| [HANDLED L91](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L91) | r6 B03 Ieva's first greeting says "Pick a horse" after closing | Fixed | Ledger · fresh play pending |
| [HANDLED L101](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L101) | R6 B02 dark-mode locked gift name still light on cream | Fixed | Ledger · fresh play pending |
| [HANDLED L102](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L102) | r7 C01 two players sit on the same Velvet Room seat | Fixed | Ledger · fresh play pending |
| [HANDLED L103](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L103) | r7 B02 Calendar on 31 Dec drops Santa and the fireworks line | Fixed | Ledger · fresh play pending |
| [HANDLED L104](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L104) | r7 C02 darts button says "Throw 2" while a dart flies, press ignored | Fixed | Ledger · fresh play pending |
| [HANDLED L117](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L117) | r8 C01 Mafia table at night, no seat: broken panel, TypeError | Fixed | Ledger · fresh play pending |
| [HANDLED L118](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L118) | r8 C07 Mafia panel for a watcher: no close, covers the hallway button | Fixed | Ledger · fresh play pending |
| [HANDLED L119](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L119) | r8 C02 Clothes Shop sells a colour you own again | Fixed | Ledger · fresh play pending |
| [HANDLED L120](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L120) | r8 C03 host at the home mirror puts the guest outside | Fixed | Ledger · fresh play pending |
| [HANDLED L121](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L121) | r8 C04 party arrow stays after the host goes offline | Fixed | Ledger · fresh play pending |
| [HANDLED L122](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L122) | r8 C05 two disco floors: only the first in the save offers Dance! | Fixed | Ledger · fresh play pending |
| [HANDLED L123](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L123) | r8 C06 guest sits on the host's occupied sofa | Fixed | Ledger · fresh play pending |
| [HANDLED L132](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L132) | r9 C01 reload during Move drops a placed client piece | Fixed | Ledger · fresh play pending |
| [HANDLED L133](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L133) | r9 C02 dog from the front yard never reaches the agility course | Fixed | Ledger · fresh play pending |
| [HANDLED L134](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L134) | r9 C03 New in! at the Flower Shop gives no quest credit or XP | Fixed | Ledger · fresh play pending |
| [HANDLED L135](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L135) | r9 C04 fern, bonsai, lavender don't count for Flower house | Fixed | Ledger · fresh play pending |
| [HANDLED L136](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L136) | r9 C05 open timetable still says the bus is here after it left | Fixed | Ledger · fresh play pending |
| [HANDLED L147](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L147) | r9 C05 open timetable's Today row stays as before the bus left | Fixed | Ledger · fresh play pending |
| [HANDLED L148](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L148) | r10 C01 reload on the photo result card: booking stuck, no new photo jobs | Fixed | Ledger · fresh play pending |
| [HANDLED L149](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L149) | r10 C02 vet slot list left open: the tapped time books the next slot | Fixed | Ledger · fresh play pending |
| [HANDLED L150](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L150) | r10 C05 open Messages list does not show a new message | Fixed | Ledger · fresh play pending |
| [HANDLED L151](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L151) | r10 B01 riding guide covers the school message | Fixed | Ledger · fresh play pending |
| [HANDLED L155](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L155) | r10 B02 dance audio delay number dark on dark | Fixed | Ledger · fresh play pending |
| [HANDLED L163](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L163) | r11 C01 a wardrobe in the new stair opening after buying the second floor | Fixed | Ledger · fresh play pending |
| [HANDLED L164](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L164) | r11 C02 first reload after the upgrade shifts furniture, sends pieces to My stuff | Fixed | Ledger · fresh play pending |
| [HANDLED L165](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L165) | r11 C03 Quest card stays on yesterday after midnight; old signup vanishes | Fixed | Ledger · fresh play pending |
| [HANDLED L166](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L166) | r11 C04 auto update reloads while on the swing | Fixed | Ledger · fresh play pending |
| [HANDLED L167](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L167) | r11 B01 sideways iPhone: Shop offscreen with a piece selected | Fixed | Ledger · fresh play pending |
| [HANDLED L178](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L178) | r11 C01 wardrobe blocks the new stairs | Fixed | Ledger · fresh play pending |
| [HANDLED L179](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L179) | r12 C01 reload on the first free ride costs the free ticket | Fixed | Ledger · fresh play pending |
| [HANDLED L180](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L180) | r12 C02 guest lands at Flower Corner when the host goes offline | Fixed | Ledger · fresh play pending |
| [HANDLED L185](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L185) | r13 C01 Mafia: tapping a head does nothing on touch | Fixed | r13 C01 Native body taps selected the aimed character on iPad and sideways iPhone. The two matches also reached role cards, ghost instructions and results. |
| [HANDLED L186](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L186) | r13 C02 Mafia: 🙅 Skip ignored by the host | Fixed | Ledger · fresh play pending |
| [HANDLED L187](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L187) | r13 C03 Mafia: the Doctor cannot pick themself | Fixed | Ledger · fresh play pending |
| [HANDLED L188](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L188) | r13 C04 song previews play with Sound off | Fixed | Ledger · fresh play pending |
| [HANDLED L189](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L189) | r13 C05 no way out of the photo viewfinder | Fixed | Ledger · fresh play pending |
| [HANDLED L191](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L191) | r13 A01 dance floor dim tile materials not freed | Fixed | Ledger · fresh play pending |
| [HANDLED L194](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L194) | r14 C01 Take me home while riding: stuck | Fixed | Ledger · fresh play pending |
| [HANDLED L196](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L196) | r14 C03 steady rain ignores the Sound switch | Fixed | Ledger · fresh play pending |
| [HANDLED L197](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L197) | r14 C04 job tips on the title do nothing | Fixed | Ledger · fresh play pending |
| [HANDLED L200](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L200) | r15 C01 duet cut short before a note pays 15 coins and a round | Fixed | Ledger · fresh play pending |
| [HANDLED L208](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L208) | r13 C01 again: Mafia head tap picks the next seat | Fixed | r13 C01 Native body taps selected the aimed character on iPad and sideways iPhone. The two matches also reached role cards, ghost instructions and results. |
| [HANDLED L209](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L209) | r16 C01 guest's Play reaches another pet after the owner's pets change | Fixed | Ledger · fresh play pending |
| [HANDLED L210](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L210) | r16 C02 vet check-up stops when you walk to the bear's side | Fixed | Ledger · fresh play pending |
| [HANDLED L211](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L211) | r16 A01 Nurse Penny drawn from upstairs (2.7k tris, 15 draws) | Fixed | Ledger · fresh play pending |
| [HANDLED L219](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L219) | r17 C01 Pet Show picker left open past 20:00 / into Sunday still starts a show and pays | Fixed | Ledger · fresh play pending |
| [HANDLED L220](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L220) | r17 C02 two pets with the same name: a guest's Pet/Play reaches the wrong one | Fixed | Ledger · fresh play pending |
| [HANDLED L221](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L221) | r17 A01 three ripe kale beds ~33.7k triangles | Fixed | Ledger · fresh play pending |
| [HANDLED L229](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L229) | r18 C01 two same-name, same-coat dogs: a guest's Pet/Play reaches the other one | Fixed | Ledger · fresh play pending |
| [HANDLED L230](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L230) | r18 C02 open Job card doesn't follow a new class or the pizza clock | Fixed | Ledger · fresh play pending |
| [HANDLED L231](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L231) | r18 A01 furniture preview: 6 geometries + 6 materials kept per Cancel | Fixed | Ledger · fresh play pending |
| [HANDLED L232](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L232) | r18 A02 the 3D scene drawn under the opaque bus picture (~539k tris) | Fixed | r18 A02 PC 0/5 arrival-hold draws/frames, 0 draws before the cover guard, 2 at reveal start while computed opacity was 1 · Sideways iPhone 0/23 arrival-hold draws/frames, 4 draws before the cover guard, 2 at reveal start while computed opacity was 1. The sampled opaque holds after arrival stayed clear. |
| [HANDLED L241](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L241) | r19 C01 two players can sit on the same café/library/ice cream/bakery chair | Fixed | r19 C01 Café chair occupied by a friend showed Taken by. Pizzeria served as an additional control. Library, Bakery and Ice Cream variants remain pending. |
| [HANDLED L242](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L242) | r21 C01 players in different apartment buildings see each other on the same floor; Friends → Go keeps your building | Fixed | Ledger · fresh play pending |
| [HANDLED L243](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L243) | r21 A01 a friend's old body (60 shapes, name tag picture) kept after each outfit change | Fixed | Ledger · fresh play pending |
| [HANDLED L244](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L244) | r18 A02 rest: 3D drawn during the opaque hold after arrival | Fixed | r18 A02 PC 0/5 arrival-hold draws/frames, 0 draws before the cover guard, 2 at reveal start while computed opacity was 1 · Sideways iPhone 0/23 arrival-hold draws/frames, 4 draws before the cover guard, 2 at reveal start while computed opacity was 1. The sampled opaque holds after arrival stayed clear. |
| [HANDLED L245](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L245) | r19 C03 the flat sand patch blocks walking | Fixed | Ledger · fresh play pending |
| [HANDLED L246](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L246) | r21 lag: Flower Shop stands ~67k of 71k triangles | Fixed | Ledger · fresh play pending |
| [HANDLED L260](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L260) | r22 C03 Friends Go in the Pet Shop lands on floor 1 when the friend is upstairs | Fixed | Ledger · fresh play pending |
| [HANDLED L261](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L261) | r22 A01 claw machine: opened capsule and won capsule shapes kept after Done | Fixed | Ledger · fresh play pending |
| [HANDLED L262](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L262) | r19 C03 rest: flat sand patch still blocks 0.31 m at its centre | Fixed | Ledger · fresh play pending |
| [HANDLED L263](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L263) | r22 B02 second-floor card promises "nothing moves" but stair-spot furniture goes to My stuff | Fixed | Ledger · fresh play pending |
| [HANDLED L264](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L264) | r22 lag: capybara 34 spheres of 30x22 segments (42,840 tris per capybara) | Fixed | Ledger · fresh play pending |
| [HANDLED L275](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L275) | r23 B01 home/vet stairs end at a closed door filling the view (owner's checklist) | Fixed | r23 B01 Captured 10 top or arrival views. The home top views still contain close wall or window surfaces. The checklist table shows each tested flight. |
| [HANDLED L276](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L276) | r23 B02 middle house floors: black area fills half the view on the climb | Fixed | r23 B02 Captured 10 top or arrival views. The home top views still contain close wall or window surfaces. The checklist table shows each tested flight. |
| [HANDLED L277](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L277) | r23 B03 apartment stairs end at a blank wall | Fixed | Ledger · fresh play pending |
| [HANDLED L287](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L287) | r24 C01 a friend on the beach sees no campsite until the builder sleeps; it vanishes when the builder gets up | Fixed | Ledger · fresh play pending |
| [HANDLED L288](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L288) | r24 B02 the same dancer gets 1 star on one duet screen and 5 on the other | Fixed | r24 B02 One home duet in this round showed the same final scores on both screens. Biscuit and Watcher scored 5 and 0. A delayed rematch remains pending. |
| [HANDLED L289](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L289) | r24 B01 duet "≥ / dash" note in the top-left corner on a sideways iPhone | Fixed | Ledger · fresh play pending |
| [HANDLED L290](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L290) | r24 lag: far trees (94-160 m) at town quality | Fixed | Ledger · fresh play pending |
| [HANDLED L299](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L299) | r25 C01 timetable misses a 4th (Welcome Bus) service day | Fixed | Ledger · fresh play pending |
| [HANDLED L300](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L300) | r25 C02 Driver Dot says the free return ends at 12:00 | Fixed | Ledger · fresh play pending |
| [HANDLED L301](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L301) | r25 C03 Chef's Ciao! card over a dance | Fixed | Ledger · fresh play pending |
| [HANDLED L303](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L303) | Codex batch 1 (11 commits) | Fixed | Ledger · fresh play pending |
| [HANDLED L305](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L305) | Fix list r22 C02 pet a friend's pet through floors | Fixed | Ledger · fresh play pending |
| [HANDLED L311](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L311) | r26 C01 open Calendar keeps "bring your pet" after the Pet Show closes and shows the old day after midnight; home tile keeps its ! | Fixed | r26 C01 Partial replay. The open Calendar advanced through Saturday closing and Sunday across midnight. The home-screen Calendar tile and touch variants remain pending. |
| [HANDLED L312](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L312) | r24 B01 (again) duet note above the buttons on a sideways iPhone | Fixed | Ledger · fresh play pending |
| [HANDLED L313](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L313) | r24 B02 (again) friend's stars blank when their result comes late | Fixed | r24 B02 One home duet in this round showed the same final scores on both screens. Biscuit and Watcher scored 5 and 0. A delayed rematch remains pending. |
| [HANDLED L314](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L314) | r26 B01 Map Places button unreadable in dark mode | Fixed | Ledger · fresh play pending |
| [HANDLED L315](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L315) | r26 B03 friends' shoes in the beach pier planks | Fixed | Ledger · fresh play pending |
| [HANDLED L316](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L316) | r26 B02 Look out to sea names a dolphin, sailboat and fish that are never drawn | Fixed | Ledger · fresh play pending |
| [HANDLED L319](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L319) | Codex batch 2 (13 commits, 316f6bb) | Fixed | Ledger · fresh play pending |
| [HANDLED L325](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L325) | r27 C01 two players book the same vet time at once | Fixed | Ledger · fresh play pending |
| [HANDLED L329](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L329) | Codex batch 3 (12 commits, 86b6546) | Fixed | Ledger · fresh play pending |
| [HANDLED L336](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L336) | r28 C01 a friend walking in front hides a photo client, 5 stars anyway; the friend's badge is in the JPEG | Fixed | Ledger · fresh play pending |
| [HANDLED L337](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L337) | r28 A02 salon wish portrait not freed | Fixed | Ledger · fresh play pending |
| [HANDLED L340](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L340) | Codex batch 4 (5f1c5ac) | Fixed | Ledger · fresh play pending |
| [HANDLED L346](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L346) | Codex batch 5 (9650d2d) | Fixed | Ledger · fresh play pending |
| [HANDLED L347](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L347) | Kit N18 after batch 5 (Friends Lane lots not the same on two screens) | Fixed | Ledger · fresh play pending |
| [HANDLED L352](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L352) | Codex batch 6 (016a63a) | Fixed | Ledger · fresh play pending |
| [HANDLED L353](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L353) | r29 C01 two friends boarding in one presence moment share a bus seat, both pay | Fixed | Ledger · fresh play pending |
| [HANDLED L354](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L354) | r29 C02 two friends picking pets ~3 s apart start two separate Pet Shows | Fixed | Ledger · fresh play pending |
| [HANDLED L355](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L355) | r29 A01 shared show stage pets' name textures not freed | Fixed | Ledger · fresh play pending |
| [HANDLED L362](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L362) | Codex batch 7 (a8d392f) | Fixed | Ledger · fresh play pending |
| [HANDLED L364](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L364) | r30 A02 a friend's crop change rebuilds their whole house | Fixed | Ledger · fresh play pending |
| [HANDLED L370](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L370) | Codex batch 8 (766db148) | Fixed | Ledger · fresh play pending |
| [HANDLED L371](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L371) | r31 C01 two friends sit on one Back Bar stool at the same moment | Fixed | Ledger · fresh play pending |
| [HANDLED L372](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L372) | r31 B01 host's overlapping rugs flicker | Fixed | Ledger · fresh play pending |
| [HANDLED L379](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L379) | r32 C02 guest's tent vanishes when the builder leaves while the guest sleeps | Fixed | Ledger · fresh play pending |
| [HANDLED L380](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L380) | r32 C03 a third camper lies in the same berth | Fixed | Ledger · fresh play pending |
| [HANDLED L381](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L381) | r32 C04 door 31: a pizza for another address blocks the club | Fixed | Ledger · fresh play pending |
| [HANDLED L393](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L393) | r33 C02 two campers take the same tent berth at once | Fixed | Ledger · fresh play pending |
| [HANDLED L397](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L397) | Codex batch 9 (c77aa049): r31 B02-B06, r32 B01, r32 C01, r10 C06, r28 B01 | Fixed | Ledger · fresh play pending |
| [HANDLED L402](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L402) | FIXLIST full-kit P32 (`farmRide` with no horse) | Fixed | Ledger · fresh play pending |
| [HANDLED L403](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L403) | FIXLIST full-kit P34 (cows stay 17 m from the trough) | Fixed | Ledger · fresh play pending |
| [HANDLED L404](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L404) | FIXLIST full-kit P1 (save pfu2-stage2 round trip) | Fixed | Ledger · fresh play pending |
| [HANDLED L406](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L406) | Codex batch 10 (f08ba213): r33 B01, r19 B01, r10 C03, r12 B03/B05/B06/A02, r13 C06/B02/B03, r14 C06/B01-B05, r15 B01/C02-C04, r16 B01-B03, r17 A02/A03/B02/B03 (27 commits) | Mixed | r12 B03 Seed shelf stayed open while the seasonal stock redraw was exercised. · other IDs pending |
| [HANDLED L411](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L411) | r34 C01 open vet picker still offers a time a friend just booked; tap does nothing | Fixed | Ledger · fresh play pending |
| [HANDLED L412](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L412) | r34 C02 Cancel during a check-up frees the time; exam goes on and charges | Fixed | Ledger · fresh play pending |
| [HANDLED L417](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L417) | Codex batch 11 (671c83f0): r34 B01, r34 B02, r23 B04, r3 B01 rest, r14 A01, r25 A01, r19 A01, r6 A03 | Fixed | r23 B04 Merge rollback. Holiday colliders match the previous live main for kit P17. The collision changes from the hunt are excluded from pass counts. · other IDs pending |
| [HANDLED L419](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L419) | r35 C01 walk-in vet exam: booking another time frees the walk-in slot | Fixed | Ledger · fresh play pending |
| [HANDLED L420](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L420) | r35 B01 friend in the aisle hides the pupil from the teacher camera | Fixed | Ledger · fresh play pending |
| [HANDLED L425](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L425) | Codex batch 12 (6e041a11): bake clip on Market, café row, vet, Toy Store/Salon, club darts lane, Pet Shop shell | Fixed | Ledger · fresh play pending |
| [HANDLED L432](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L432) | r36 B01 sideways iPhone claw card covers the tray | Fixed | Ledger · fresh play pending |
| [HANDLED L433](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L433) | r36 B02 friend in the aisle hides the claw tray | Fixed | Ledger · fresh play pending |
| [HANDLED L436](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L436) | Codex batch 13 (b795af7c): r35 B02 teacher's pets (`a.tc`), r35 B03 papers, r4 A02 Map hold, r3 A03/A04, r13 A02, r15 A01, r6 A02, r25 A03 culls | Fixed | Ledger · fresh play pending |
| [HANDLED L437](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L437) | Codex batch 13 stairs (a2204fbe) | Mixed | Ledger · fresh play pending |
| [HANDLED L445](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L445) | r37 C01 two players on one swing | Fixed | Ledger · fresh play pending |
| [HANDLED L446](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L446) | r37 C02 Flower house: moving one plant counts as a second plant (+ garden XP again) | Fixed | Ledger · fresh play pending |
| [HANDLED L449](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L449) | Codex batch 14 (d4ca04cb): r36 C01 claw Give up, r36 A01/r7 A01/r24 A01 culls, r36 B04 rider legs, r36 B03 tyre outline | Mixed | Ledger · fresh play pending |
| [HANDLED L450](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L450) | r38 C01 two walk-ins in one vet slot: both exams run, both pay | Fixed | Ledger · fresh play pending |
| [HANDLED L454](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L454) | Codex batch 15 (cf7dd35a): r37 B01, r37 B02, r34 A01, r18 A02 | Fixed | r18 A02 PC 0/5 arrival-hold draws/frames, 0 draws before the cover guard, 2 at reveal start while computed opacity was 1 · Sideways iPhone 0/23 arrival-hold draws/frames, 4 draws before the cover guard, 2 at reveal start while computed opacity was 1. The sampled opaque holds after arrival stayed clear. · other IDs pending |
| [HANDLED L461](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L461) | r38 B01 bakery pastries hover | Fixed | Ledger · fresh play pending |
| [HANDLED L462](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L462) | r38 B02 glass case dark band | Fixed | Ledger · fresh play pending |
| [HANDLED L464](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L464) | r38 C02 Flower house card text | Fixed | Ledger · fresh play pending |
| [HANDLED L472](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L472) | r39 C01 walk-in vet check-up stops at 13:00 when a friend (smaller id) booked 13:00 | Fixed | Ledger · fresh play pending |
| [HANDLED L477](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L477) | r39 B03 shop ducks under the bridge deck | Fixed | Ledger · fresh play pending |
| [HANDLED L485](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L485) | r40 C01 knock accepted after the visitor went home | Fixed | Ledger · fresh play pending |
| [HANDLED L486](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L486) | r40 B01 two bus riders on one arrival spot | Fixed | Ledger · fresh play pending |
| [HANDLED L487](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L487) | r40 B02 Market freezer scoops sunk | Fixed | Ledger · fresh play pending |
| [HANDLED L497](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L497) | r41 C01 two pupils on one lesson horse; later pupil charged with no horse | Fixed | Ledger · fresh play pending |
| [HANDLED L498](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L498) | r41 B01 café cake case dark band | Fixed | Ledger · fresh play pending |
| [HANDLED L500](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L500) | r41 B03 mannequin inside Ms. Stitch | Fixed | Ledger · fresh play pending |
| [HANDLED L509](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L509) | r42 B01 far hills: snowy slopes darker after the half-hill cut | Fixed | Ledger · fresh play pending |
| [HANDLED L510](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L510) | r42 C01 saved two-room Designer order: no way to Room 2 while decorating | Fixed | Ledger · fresh play pending |
| [HANDLED L522](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L522) | r43 C01 close duck feed: ducks keep old goals | Fixed | Ledger · fresh play pending |
| [HANDLED L523](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L523) | r43 B01 zip-line landing jump | Fixed | Ledger · fresh play pending |
| [HANDLED L524](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L524) | r43 B02 toy train into the wall | Fixed | Ledger · fresh play pending |
| [HANDLED L533](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L533) | r44 C01 Pet Show "Just watch" can't leave | Fixed | Ledger · fresh play pending |
| [HANDLED L534](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L534) | r44 B01 show card hides the pet on a sideways iPhone | Fixed | Ledger · fresh play pending |
| [HANDLED L535](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L535) | r44 C02 no-pet friend can't watch after "No, thanks" | Fixed | Ledger · fresh play pending |
| [HANDLED L536](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L536) | r44 C03 invisible lamp blockers in Flower Corner out of October | Fixed | r44 C03 Merge rollback. Holiday colliders match the previous live main for kit P17. The collision changes from the hunt are excluded from pass counts. |
| [HANDLED L545](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L545) | r45 B02 friend's dog over the Pet Shop atrium | Fixed | Ledger · fresh play pending |
| [HANDLED L553](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L553) | r46 B01 friend's pets lift on the stairs | Fixed | Ledger · fresh play pending |
| [HANDLED L554](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L554) | r46 C01 own dog stays a floor up | Fixed | Ledger · fresh play pending |
| [HANDLED L555](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L555) | r46 C02 friend's dog across the opening after Friends Go | Fixed | Ledger · fresh play pending |
| [HANDLED L556](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L556) | r46 B02 feet in the beach boardwalk | Fixed | Ledger · fresh play pending |
| [HANDLED L564](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L564) | r47 C01 dog recovery into the stair hole | Fixed | Ledger · fresh play pending |
| [HANDLED L565](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L565) | r47 B01 dog recovery over the open middle | Fixed | Ledger · fresh play pending |
| [HANDLED L566](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L566) | r47 B02 feet up before the Duck Dock planks | Fixed | Ledger · fresh play pending |
| [HANDLED L575](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L575) | r48 C01 two vet check-ups across the hour | Fixed | Ledger · fresh play pending |
| [HANDLED L576](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L576) | r48 C02 open Vet app stale after the check-up | Fixed | Ledger · fresh play pending |
| [HANDLED L585](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L585) | r49 C03 two walk-ins in one window both stop | Fixed | r49 C03 Simultaneous vet claims replayed on two clients. Final charges [50, 0]. |
| [HANDLED L586](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L586) | r49 C01 Friends Go to a Designer worker: empty client room, odd exit | Fixed | Ledger · fresh play pending |
| [HANDLED L587](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L587) | r49 C02 Move it, then Cancel sends a home piece to My stuff | Fixed | Ledger · fresh play pending |
| [HANDLED L588](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L588) | r49 B02 long pizza alert covers its footer on a sideways iPhone | Fixed | Ledger · fresh play pending |
| [HANDLED L590](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L590) | r48 C03 school after hours (fix list) | Fixed | Ledger · fresh play pending |
| [HANDLED L598](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L598) | r50 B01 bus seat race: both riders step off at one spot | Fixed | Ledger · fresh play pending |
| [HANDLED L599](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L599) | r50 C01 claw retry live after closing | Fixed | Ledger · fresh play pending |
| [HANDLED L600](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L600) | r50 B02 castle turrets past the stand | Fixed | Ledger · fresh play pending |
| [HANDLED L609](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L609) | r51 rechecks (build 2026120636) | Fixed | Ledger · fresh play pending |
| [HANDLED L610](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L610) | r51 B01 adopted pet over the Pet Shop atrium (floors 2/3) | Fixed | r51 B01 Partial replay. The second-floor adoption was captured. The third-floor replay did not reach a completed adoption. |
| [HANDLED L611](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L611) | r51 C01 adopt card stays live after 20:00 | Fixed | r51 C01 Blank input stayed clear across closing and the colour selection. Adopt disabled when closed and came back at opening. The initial suggestion still worked when no alternate name had previously been typed. |
| [HANDLED L612](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L612) | r51 A01 fitting save leaks the old local body | Fixed | Ledger · fresh play pending |
| [HANDLED L620](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L620) | r51 B02 milking prompt with the cow 7 m away (fix list) | Fixed | Ledger · fresh play pending |
| [HANDLED L621](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L621) | r51 lag: far sheep 11,460 + 10,224 tris each (`farmFar`) | Fixed | Ledger · fresh play pending |
| [HANDLED L628](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L628) | r52 B01 Dr. Rūta's bump spot stays at the small-pet table when she goes to the big-pet platform | Fixed | Ledger · fresh play pending |
| [HANDLED L629](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L629) | r52 C01 open Vet card keeps a missed time and Cancel | Fixed | r52 C01 The expired 11:00 appointment and Cancel action disappeared from the open card at 13:10. |
| [HANDLED L630](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L630) | r52 C02 Nurse Penny says nobody is waiting during a friend's exam across 13:00 | Fixed | r52 C02 Partial replay. Upstairs refused a second exam with “I’m with Wren’s pet right now” across 13:00. The nurse copy did not get an independent confirmation. |
| [HANDLED L631](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L631) | r52 C03 Adopt name field stops taking keys when the shop closes | Fixed | Ledger · fresh play pending |
| [HANDLED L632](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L632) | r52 A01 healthy-week ribbon pieces never freed | Fixed | r52 A01 Prior-week ribbon geometry disposed on Monday. (tracked, disposed) [(15, 15), (15, 15)]. |
| [HANDLED L638](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L638) | r53 C01 booked player sent upstairs during a friend's over-running exam | Fixed | Ledger · fresh play pending |
| [HANDLED L639](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L639) | r53 C02 Adopt caret moves to the end at 20:00 | Fixed | r53 C02 The caret stayed at character four across closing, then an inserted letter went between the original characters. |
| [HANDLED L641](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L641) | r53 A01 pizza doorstep materials not freed | Fixed | Ledger · fresh play pending |
| [HANDLED L648](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L648) | r54 C01 cleared Adopt name comes back at 20:00 | Fixed | r54 C01 Blank input stayed clear across closing and the colour selection. Adopt disabled when closed and came back at opening. The initial suggestion still worked when no alternate name had previously been typed. |
| [HANDLED L649](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L649) | r54 C02 first claw card Play stays on after closing | Fixed | r54 C02 Claw Play disabled at 23:00 and returned after 07:00. The paid round could then start. |
| [HANDLED L650](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L650) | r54 B01 Salon waiting bench gives no Sit down | Fixed | r54 B01 Both Salon waiting seats could be used. The observer saw both sit poses facing the room. |
| [HANDLED L651](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L651) | r54 A01 doorstep lamp shade material not freed | Fixed | Ledger · fresh play pending |
| [HANDLED L658](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/HANDLED.md#L658) | r42 B03 claw watcher sees a capsule lifted from an empty tray spot | Fixed | r42 B03 Watcher lost one airborne capsule and returned to 14 after Done. Slip tray counts 14 → 13 → 13 → 14. Win tray counts 14 → 13 → 13 → 14. |
| [FIXLIST L17](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L17) | r1 A06 dart geometry not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L18](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L18) | r1 B01 shop Close scrolls away on phone | Fixed | r1 B01 Replaced with the magazine and common shop layouts in the UI merge. The old label and old sticky header are gone. |
| [FIXLIST L19](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L19) | r1 B02 shelf seam lines | Fixed | Ledger · fresh play pending |
| [FIXLIST L20](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L20) | r1 B03 big note on sideways phone | Fixed | Ledger · fresh play pending |
| [FIXLIST L24](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L24) | r2 B01 Salon card covers the customer on a sideways phone | Fixed | Ledger · fresh play pending |
| [FIXLIST L25](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L25) | r2 A01 Salon dye leaks geometry | Fixed | Ledger · fresh play pending |
| [FIXLIST L26](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L26) | r2 A02 homework paper geometry not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L28](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L28) | r2 B03 school result cut on sideways phone | Fixed | Ledger · fresh play pending |
| [FIXLIST L29](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L29) | r2 B04 zip-line post in the finish view | Fixed | Ledger · fresh play pending |
| [FIXLIST L30](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L30) | r2 B05 "Buy & place it" away from home | Fixed | r2 B05 Replaced with the magazine and common shop layouts in the UI merge. The old label and old sticky header are gone. |
| [FIXLIST L32](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L32) | r3 B01 Dress up card covers the pet's head on a sideways phone | Fixed | Ledger · fresh play pending |
| [FIXLIST L33](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L33) | r3 A01 hat swap rebuilds the pet, geometry grows | Fixed | Ledger · fresh play pending |
| [FIXLIST L34](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L34) | r3 A02 guest lamp toggle rebuilds furniture | Fixed | Ledger · fresh play pending |
| [FIXLIST L35](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L35) | r3 A03/A04 photo view and bus cabin submit 300-600k triangles | Fixed | Ledger · fresh play pending |
| [FIXLIST L36](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L36) | r3 A05 photo client label textures not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L37](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L37) | r3 B03 bus travel card sunny while it snows | Fixed | Ledger · fresh play pending |
| [FIXLIST L38](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L38) | r4 C05 winter daily quest "Cook pumpkin soup" with no way to get a pumpkin | Fixed | Ledger · fresh play pending |
| [FIXLIST L39](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L39) | r4 C03 Market buys eggs/milk after closing | Fixed | r4 C03 Closed Market preserved eggs and wallet on the phone Sell card. |
| [FIXLIST L40](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L40) | r4 A01 garden badge textures not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L41](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L41) | r4 A02 full Map still draws the whole town behind it | Fixed | Ledger · fresh play pending |
| [FIXLIST L42](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L42) | r5 B02 repeated wrong marks on one homework answer each count | Fixed | Ledger · fresh play pending |
| [FIXLIST L43](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L43) | r5 A01 school students and planes not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L44](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L44) | r5 A02 designer Move/Cancel grows geometry | Fixed | Ledger · fresh play pending |
| [FIXLIST L45](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L45) | r5 A03 Pet Show rivals not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L46](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L46) | r6 B04 "Slow down" toast hidden behind the phone | Fixed | Ledger · fresh play pending |
| [FIXLIST L47](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L47) | r6 A01 home shop thumbnails keep geometries | Fixed | Ledger · fresh play pending |
| [FIXLIST L48](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L48) | r6 A02 stable road facing town submits ~870k triangles | Fixed | Ledger · fresh play pending |
| [FIXLIST L49](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L49) | r6 A03 first horse-return path 41-47 ms | Fixed | Ledger · fresh play pending |
| [FIXLIST L50](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L50) | r7 B01 bar purchase toast covers part of the Gelato row on a sideways iPhone | Fixed | Ledger · fresh play pending |
| [FIXLIST L51](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L51) | r7 B03 open Calendar keeps the sun after snow starts | Fixed | Ledger · fresh play pending |
| [FIXLIST L52](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L52) | r7 B04 you can walk through Santa | Fixed | r7 B04 Merge rollback. Holiday colliders match the previous live main for kit P17. The collision changes from the hunt are excluded from pass counts. |
| [FIXLIST L53](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L53) | r7 B05 friends see a zip-line rider upright, no handle | Fixed | Ledger · fresh play pending |
| [FIXLIST L54](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L54) | r7 C03 pizza timer runs while you look up the flat number | Fixed | Ledger · fresh play pending |
| [FIXLIST L55](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L55) | r7 A01 Christmas scenery ~20k triangles at Flower Corner | Fixed | Ledger · fresh play pending |
| [FIXLIST L56](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L56) | r7 A02 VIP pizza name-tag textures not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L57](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L57) | r8 B01 Just me dance shows a second lane | Fixed | Ledger · fresh play pending |
| [FIXLIST L58](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L58) | r8 A01 mirror preview geometries not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L59](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L59) | r8 A02 temporary dancer geometry not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L60](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L60) | r9 B01 painted board says 20 coins on your first (free) ride | Fixed | Ledger · fresh play pending |
| [FIXLIST L61](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L61) | r9 B02 pet card shows steak/tennis but uses fish/yarn | Fixed | Ledger · fresh play pending |
| [FIXLIST L62](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L62) | r9 B03 Friends Lane hedge bright green in winter | Fixed | Ledger · fresh play pending |
| [FIXLIST L63](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L63) | r9 A01 selection marker geometry not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L64](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L64) | r9 A02 client reviewer meshes not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L65](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L65) | r10 C03 reload during homework restarts the lesson | Fixed | Ledger · fresh play pending |
| [FIXLIST L67](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L67) | r10 C06 reload mid-haircut brings a new client | Fixed | Ledger · fresh play pending |
| [FIXLIST L68](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L68) | r10 A01 scold sprite textures not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L69](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L69) | r10 A02 salon wish portrait geometry not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L70](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L70) | r11 C04 auto update reloads while on the swing | Fixed | Ledger · fresh play pending |
| [FIXLIST L71](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L71) | r11 C05 school Fun Facts counts for Bookworm (library quest) | Fixed | Ledger · fresh play pending |
| [FIXLIST L72](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L72) | r11 B02 two overlapping rugs flicker | Fixed | Ledger · fresh play pending |
| [FIXLIST L73](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L73) | r11 A01 litter geometry/sparkles not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L74](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L74) | r11 A02 sold/moved furniture geometry not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L75](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L75) | r11 A03 old decorate grid not freed on a new floor | Fixed | Ledger · fresh play pending |
| [FIXLIST L76](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L76) | r12 B01 open shop card keeps the old open/closed note | Fixed | Ledger · fresh play pending |
| [FIXLIST L77](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L77) | r12 B02 other players see a pet that waits outside in the shop | Fixed | Ledger · fresh play pending |
| [FIXLIST L78](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L78) | r12 A01 crop change rebuilds the house shell without freeing it | Fixed | Ledger · fresh play pending |
| [FIXLIST L79](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L79) | r12 B03-B06, A02 | Fixed | r12 B03 Seed shelf stayed open while the seasonal stock redraw was exercised. |
| [FIXLIST L81](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L81) | r13 A02 Tree Park view of town ~918k triangles | Fixed | Ledger · fresh play pending |
| [FIXLIST L82](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L82) | r13 C06, B02, B03 | Fixed | Ledger · fresh play pending |
| [FIXLIST L83](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L83) | r14 C02 horse walks home through houses from east of Tree Park | Fixed | Ledger · fresh play pending |
| [FIXLIST L84](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L84) | r14 C05 horse stuck when its rider disconnects | Fixed | Ledger · fresh play pending |
| [FIXLIST L85](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L85) | r14 C06, B01-B05, A01 | Fixed | Ledger · fresh play pending |
| [FIXLIST L86](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L86) | r15 A01 Duck Dock view of town ~914k triangles | Fixed | Ledger · fresh play pending |
| [FIXLIST L87](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L87) | r15 B01, C02-C04 | Fixed | Ledger · fresh play pending |
| [FIXLIST L88](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L88) | r16 C03 classes after hours | Fixed | Ledger · fresh play pending |
| [FIXLIST L89](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L89) | r16 B01-B03 | Fixed | Ledger · fresh play pending |
| [FIXLIST L90](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L90) | r17 B01 stale guest pet card says success | Fixed | Ledger · fresh play pending |
| [FIXLIST L91](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L91) | r17 A02, A03, B02, B03 | Mixed | Ledger · fresh play pending |
| [FIXLIST L92](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L92) | r18 B01 two ceiling lamps at one spot | Fixed | Ledger · fresh play pending |
| [FIXLIST L93](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L93) | r18 B02 guest stays seated when the host puts the sofa away | Fixed | Ledger · fresh play pending |
| [FIXLIST L94](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L94) | r18 B03 lamb walks through the combine | Fixed | Ledger · fresh play pending |
| [FIXLIST L98](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L98) | r19 C02 two library shelves near the entrance can't be read | Fixed | Ledger · fresh play pending |
| [FIXLIST L99](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L99) | r19 B01 toy train cars overlap on bends, r19 B02 Hard obby flag at eye height | Fixed | Ledger · fresh play pending |
| [FIXLIST L100](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L100) | r19 A01 Library 21.9k triangles facing the exit, r20 A01 farm ~25k triangles off-screen | Fixed | Ledger · fresh play pending |
| [FIXLIST L101](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L101) | r20 B01 teacher floats for watchers, B03 wrong horse coat for watchers, B04 vet dog on floor for watchers, B05 pizza box missing for watchers | Fixed | Ledger · fresh play pending |
| [FIXLIST L102](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L102) | r21 B01 swing/slide riders stand still for watchers, B02 salon customer invisible for watchers, B03 floating on apartment stairs for watchers | Fixed | Ledger · fresh play pending |
| [FIXLIST L104](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L104) | r22 C01 claw Play button on at the daily cap (no coins taken, toast says empty) | Fixed | Ledger · fresh play pending |
| [FIXLIST L105](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L105) | r22 C02 Pet a friend's pet through the Pet Shop floors | Fixed | Ledger · fresh play pending |
| [FIXLIST L106](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L106) | r22 B01 claw idle for watchers, B04 ducks feed only for the feeder, B03 shoes in the Duck Dock deck for watchers | Fixed | Ledger · fresh play pending |
| [FIXLIST L107](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L107) | r18 A02 fade edges still draw while opaque | Fixed | r18 A02 PC 0/5 arrival-hold draws/frames, 0 draws before the cover guard, 2 at reveal start while computed opacity was 1 · Sideways iPhone 0/23 arrival-hold draws/frames, 4 draws before the cover guard, 2 at reveal start while computed opacity was 1. The sampled opaque holds after arrival stayed clear. |
| [FIXLIST L108](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L108) | r23 A01 Market draws all 31.8k shelf triangles facing the door | Fixed | Ledger · fresh play pending |
| [FIXLIST L109](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L109) | r23 A02 town distant scenery 73k tris mostly off-screen | Fixed | Ledger · fresh play pending |
| [FIXLIST L110](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L110) | r23 B04 Christmas Square gifts walk-through | Fixed | r23 B04 Merge rollback. Holiday colliders match the previous live main for kit P17. The collision changes from the hunt are excluded from pass counts. |
| [FIXLIST L111](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L111) | r23 B05 sidestep seen by friends as a forward walk; B06 sprint seen with walk step rate | Fixed | Ledger · fresh play pending |
| [FIXLIST L112](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L112) | r24 A01 shoreline 20k tris mostly off-screen at the camp, r24 A02 Pet Shop shell 33.9k off-screen | Fixed | Ledger · fresh play pending |
| [FIXLIST L114](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L114) | r23 B04 gifts, B05 sidestep, B06 sprint (watcher view) | Fixed | r23 B04 Merge rollback. Holiday colliders match the previous live main for kit P17. The collision changes from the hunt are excluded from pass counts. |
| [FIXLIST L115](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L115) | r25 C01 bus timetable misses a 4th (Welcome Bus) day | Fixed | Ledger · fresh play pending |
| [FIXLIST L116](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L116) | r25 C02 Driver Dot says the free return ends 12:00 | Fixed | Ledger · fresh play pending |
| [FIXLIST L117](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L117) | r25 C03 Chef's Ciao! card opens over a dance | Fixed | Ledger · fresh play pending |
| [FIXLIST L118](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L118) | r25 recheck r24 B02: friend's stars blank once (their result came after 1.2 s) | Fixed | r24 B02 One home duet in this round showed the same final scores on both screens. Biscuit and Watcher scored 5 and 0. A delayed rematch remains pending. |
| [FIXLIST L119](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L119) | r25 recheck r24 B01: duet note now under the banner (Codex expected it by the buttons) | Fixed | Ledger · fresh play pending |
| [FIXLIST L120](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L120) | r25 B01 a walking horse passes through jump rails | Fixed | Ledger · fresh play pending |
| [FIXLIST L121](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L121) | r25 A01 school classroom furniture drawn when out of view | Fixed | Ledger · fresh play pending |
| [FIXLIST L122](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L122) | r25 A02 336 duplicate triangles in the jump props | Fixed | Ledger · fresh play pending |
| [FIXLIST L123](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L123) | r25 A03 jump field facing town 1.04M triangles | Fixed | Ledger · fresh play pending |
| [FIXLIST L125](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L125) | r20 B01 teacher floats, B04 vet dog on the floor, B05 pizza box missing (watcher views) | Fixed | Ledger · fresh play pending |
| [FIXLIST L129](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L129) | Codex batch 3 (sent 6 Dec ~04:30): r2 B01, r2 A01, r3 B01, r3 A01, r3 A02, r5 A01-A03, r6 A01, r8 A01, r12 B01, r13 B01 | Mixed | Ledger · fresh play pending |
| [FIXLIST L130](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L130) | r26 C01 (rest) iPad Calendar home-tile badge stays when the grid opened just before 20:00 and the Pet Show closes | Fixed | r26 C01 Partial replay. The open Calendar advanced through Saturday closing and Sunday across midnight. The home-screen Calendar tile and touch variants remain pending. |
| [FIXLIST L131](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L131) | r27 C01 two friends book the same vet time at once | Fixed | Ledger · fresh play pending |
| [FIXLIST L132](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L132) | r27 B01 guest stays seated in midair when the host moves the sofa | Fixed | Ledger · fresh play pending |
| [FIXLIST L133](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L133) | r27 B02 friends do not see the cow/hen/pig feeding | Fixed | Ledger · fresh play pending |
| [FIXLIST L134](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L134) | r27 A01 vet lobby/upstairs furniture 11.5k/7.2k tris off-screen facing the exit | Fixed | Ledger · fresh play pending |
| [FIXLIST L135](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L135) | r27 A02 Café/Bakery/Ice Cream furniture 4.5-11.7k tris off-screen facing the exit | Fixed | Ledger · fresh play pending |
| [FIXLIST L137](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L137) | Codex batch 4 (sent 6 Dec ~05:20 Vilnius): r27 B01+r18 B02, r27 B02, r2 A02, r3 A05, r4 A01, r7 A02, r8 A02, r9 A01, r9 A02, r10 A01, r10 A02, r11 A01 | Fixed | Ledger · fresh play pending |
| [FIXLIST L139](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L139) | Codex batch 5 (sent 6 Dec ~06:25 Vilnius, on top of 5f1c5ac): r12 A01, r11 A02, r11 A03, r14 C05, r12 B02, r1 B01, r1 B03, r2 B03, r6 B04, r7 B01, r7 C03, r8 B01 | Fixed | r1 B01 Replaced with the magazine and common shop layouts in the UI merge. The old label and old sticky header are gone. · other IDs pending |
| [FIXLIST L140](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L140) | Codex batch 6 (sent 6 Dec ~07:25 Vilnius, on top of 9650d2d): r3 C01, r14 C02, r4 C05, r11 C04, r2 B04, r2 B05, r10 C04, r17 B01, r18 B01, r28 C02, r28 B03, r26 C01 rest | Fixed | r2 B05 Replaced with the magazine and common shop layouts in the UI merge. The old label and old sticky header are gone. · r26 C01 Partial replay. The open Calendar advanced through Saturday closing and Sunday across midnight. The home-screen Calendar tile and touch variants remain pending. · other IDs pending |
| [FIXLIST L142](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L142) | r28 C01 a friend walking in front hides a photo client, still 5 stars; friend's badge in the photo | Fixed | Ledger · fresh play pending |
| [FIXLIST L143](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L143) | r28 C02 party hat tip cut at the top of a Jump, still 5 stars | Fixed | Ledger · fresh play pending |
| [FIXLIST L144](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L144) | r28 B03 watchers see the pizza box float in front of the chest, hands below it | Fixed | Ledger · fresh play pending |
| [FIXLIST L145](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L145) | r28 B02 watchers lose the salon customer as soon as she stands (no walk out) | Fixed | Ledger · fresh play pending |
| [FIXLIST L146](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L146) | r28 B01 beach sandcastle stages not shared (friend walks through it) | Fixed | Ledger · fresh play pending |
| [FIXLIST L148](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L148) | r28 A02 salon wish portrait not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L149](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L149) | r26 C01 (rest) iPad Calendar tile badge, r3 B01 (rest) Dress up card still clips the pet head close up (round 28 recheck) | Fixed | r26 C01 Partial replay. The open Calendar advanced through Saturday closing and Sunday across midnight. The home-screen Calendar tile and touch variants remain pending. · other IDs pending |
| [FIXLIST L151](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L151) | r29 C01 two friends boarding at once get the same bus seat | Fixed | Ledger · fresh play pending |
| [FIXLIST L152](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L152) | r29 C02 two friends picking pets a few seconds apart get two separate Pet Shows | Fixed | Ledger · fresh play pending |
| [FIXLIST L153](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L153) | r29 A01 shared Pet Show stage pets: name textures not freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L154](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L154) | r29 B01 Tree Park logs: player stands 12-32 cm above the round log near its sides | Fixed | Ledger · fresh play pending |
| [FIXLIST L155](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L155) | Codex batch 7 (sent 6 Dec ~08:20 Vilnius): r29 B01, r16 C03, r19 B02, r5 B02, r11 B02, r10 C06, r23 B05, r23 B06, r28 B02, r7 B05, r1 B02 | Fixed | Ledger · fresh play pending |
| [FIXLIST L158](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L158) | r30 A02 a friend's planting/picking rebuilt their whole house (also while you are indoors) | Fixed | Ledger · fresh play pending |
| [FIXLIST L159](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L159) | r30 B01 Tree Park Easy/Medium finish: support tree blocks the straight-ahead view | Fixed | Ledger · fresh play pending |
| [FIXLIST L160](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L160) | r30 B02 shared Pet Show: town rival named differently on two screens when you own a pet with its default name | Fixed | r30 B02 Merge rollback. Town rivals are renamed to avoid names already used by your pets. |
| [FIXLIST L161](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L161) | r30 B03 parasol placed under a chandelier goes into it (the other order is blocked) | Fixed | Ledger · fresh play pending |
| [FIXLIST L162](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L162) | r30 B04 sideways iPhone: after the bus moves you to another seat, the camera still faces the old window | Fixed | Ledger · fresh play pending |
| [FIXLIST L163](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L163) | r30 A01 Christmas tree bulb materials not freed at New Year | Fixed | Ledger · fresh play pending |
| [FIXLIST L164](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L164) | Joined file size limit | Fixed | Ledger · fresh play pending |
| [FIXLIST L166](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L166) | r31 C01 two friends tap the same Back Bar stool at once and both sit | Fixed | Ledger · fresh play pending |
| [FIXLIST L167](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L167) | r31 B01 host's overlapping rugs flicker after an earlier rug is put away | Fixed | Ledger · fresh play pending |
| [FIXLIST L169](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L169) | r31 B02 friend's zip-line grip has no links to the cable | Fixed | Ledger · fresh play pending |
| [FIXLIST L170](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L170) | r31 B03 beach tennis: watcher sees no racket, ball or coach | Fixed | Ledger · fresh play pending |
| [FIXLIST L171](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L171) | r31 B04 Back Bar: friend doesn't see Tony serve | Fixed | Ledger · fresh play pending |
| [FIXLIST L172](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L172) | r31 B05 friend sinks into the high bar stool | Fixed | Ledger · fresh play pending |
| [FIXLIST L173](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L173) | r31 B06 beach surf: foam stripe detached from the water | Fixed | Ledger · fresh play pending |
| [FIXLIST L175](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L175) | r32 C02 camp tent gone for a sleeping guest when the builder leaves | Fixed | Ledger · fresh play pending |
| [FIXLIST L176](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L176) | r32 C03 third camper in the same berth | Fixed | Ledger · fresh play pending |
| [FIXLIST L177](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L177) | r32 C04 door 31 blocked for a pizza carrier going elsewhere | Fixed | Ledger · fresh play pending |
| [FIXLIST L178](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L178) | r32 C01 fire pole: success message, nothing moves | Fixed | Ledger · fresh play pending |
| [FIXLIST L179](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L179) | r32 B01 fire engine cab: no front windshield | Fixed | Ledger · fresh play pending |
| [FIXLIST L189](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L189) | r33 C02 two campers pick the same tent berth at the same moment | Fixed | Ledger · fresh play pending |
| [FIXLIST L190](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L190) | r33 B01 bakery bread display: rolls hidden inside the brown slab | Fixed | Ledger · fresh play pending |
| [FIXLIST L194](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L194) | r34 C01 vet picker stale after a friend books; r34 C02 cancel during a check-up | Fixed | Ledger · fresh play pending |
| [FIXLIST L195](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L195) | r34 A01 Tree Park: 33.4k farm instance triangles off-screen (9 draws) | Fixed | Ledger · fresh play pending |
| [FIXLIST L196](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L196) | r34 B01 Clothes Shop pink folded item hidden by the west wall; r34 B02 library visitors greet with shop lines | Fixed | Ledger · fresh play pending |
| [FIXLIST L201](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L201) | r35 C01 walk-in vet check-up: booking another time on the phone frees the walk-in slot for a friend | Fixed | Ledger · fresh play pending |
| [FIXLIST L202](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L202) | r35 B01 a friend in the classroom aisle hides the pupil the teacher must tap | Fixed | Ledger · fresh play pending |
| [FIXLIST L203](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L203) | r35 B02 friend sees the teacher's dog floating 0.85 m up during class | Fixed | Ledger · fresh play pending |
| [FIXLIST L204](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L204) | r35 B03 loose sheets sunk into the classroom desks | Fixed | Ledger · fresh play pending |
| [FIXLIST L206](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L206) | r24 A02 Pet Shop shell, r28/r32 A01 Toy Store/Salon, r31 A01 club darts lane (lag) | Fixed | Ledger · fresh play pending |
| [FIXLIST L208](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L208) | r36 B01 sideways iPhone claw: the aim card covers all 14 capsules at Stop and Drop | Fixed | Ledger · fresh play pending |
| [FIXLIST L209](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L209) | r36 B02 a friend in the Toy Store aisle hides the claw tray | Fixed | Ledger · fresh play pending |
| [FIXLIST L210](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L210) | r36 C01 claw: no way out once a paid try starts | Fixed | Ledger · fresh play pending |
| [FIXLIST L211](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L211) | r36 B03 fire engine front tyre outline breaks | Fixed | Ledger · fresh play pending |
| [FIXLIST L212](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L212) | r36 B04 friend sees the rider's thighs inside the horse | Fixed | Ledger · fresh play pending |
| [FIXLIST L213](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L213) | r36 A01 Fire Station 2.7k / Pizzeria 3.8k prop triangles off-screen | Fixed | Ledger · fresh play pending |
| [FIXLIST L216](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L216) | r37 B01 obby pet mid-air for watchers, r37 B02 Easy sign across the view, r34 A01 farm bounds, r18 A02, r23 A02 | Fixed | r18 A02 PC 0/5 arrival-hold draws/frames, 0 draws before the cover guard, 2 at reveal start while computed opacity was 1 · Sideways iPhone 0/23 arrival-hold draws/frames, 4 draws before the cover guard, 2 at reveal start while computed opacity was 1. The sampled opaque holds after arrival stayed clear. · other IDs pending |
| [FIXLIST L219](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L219) | r38 C01 two walk-ins in one vet slot both get an exam and both pay | Fixed | Ledger · fresh play pending |
| [FIXLIST L220](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L220) | r38 C02 Flower house card: a plant placed before does not count (card text does not say so) | Fixed | Ledger · fresh play pending |
| [FIXLIST L221](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L221) | r38 B01 Bakery pastries hover ~40 mm over the case | Fixed | Ledger · fresh play pending |
| [FIXLIST L222](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L222) | r38 B02 Bakery/Ice Cream glass case: dark ink band from the outline hull | Fixed | Ledger · fresh play pending |
| [FIXLIST L227](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L227) | r39 (early notes) Pet Shop ducks, Mafia swipe, fade frame | Fixed | Ledger · fresh play pending |
| [FIXLIST L228](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L228) | r39 C01 vet walk-in stops at 13:00 when a friend booked 13:00 | Fixed | Ledger · fresh play pending |
| [FIXLIST L229](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L229) | r39 B03 Pet Shop ducks swim through the bridge deck | Fixed | Ledger · fresh play pending |
| [FIXLIST L235](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L235) | r40 C01 a knock is accepted after the visitor went home: the host's late "Come in!" pulls them into the host's house | Fixed | Ledger · fresh play pending |
| [FIXLIST L236](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L236) | r40 B01 two bus riders step off onto one spot (park and beach) | Fixed | Ledger · fresh play pending |
| [FIXLIST L237](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L237) | r40 B02 Market freezer scoops sunk in the blue top | Fixed | Ledger · fresh play pending |
| [FIXLIST L239](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L239) | r41 C01 two pupils mount the one lesson horse; Stan charges a pupil while the horse is taken | Fixed | Ledger · fresh play pending |
| [FIXLIST L240](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L240) | r41 B01 café cake case dark outline band | Fixed | Ledger · fresh play pending |
| [FIXLIST L241](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L241) | r41 B03 Clothes Shop green mannequin inside Ms. Stitch | Fixed | Ledger · fresh play pending |
| [FIXLIST L243](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L243) | r41 lag: buildSky far trees + hills batch 25k tris in park views; also farm static instances (189 x 52 tris) | Fixed | Ledger · fresh play pending |
| [FIXLIST L244](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L244) | r42 B01 far hills snow darker after the half-hill cut | Fixed | Ledger · fresh play pending |
| [FIXLIST L245](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L245) | r42 C01 saved two-room Designer order stuck in Room 1 while decorating | Fixed | Ledger · fresh play pending |
| [FIXLIST L248](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L248) | r42 B03 Toy Store claw: a watcher sees the capsule lifted from an empty spot of its own tray | Fixed | r42 B03 Watcher lost one airborne capsule and returned to 14 after Done. Slip tray counts 14 → 13 → 13 → 14. Win tray counts 14 → 13 → 13 → 14. |
| [FIXLIST L249](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L249) | r43 C01 Duck Dock: a close feed takes the bread but some ducks keep their old far goal | Fixed | Ledger · fresh play pending |
| [FIXLIST L250](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L250) | r43 B01 Tree Park zip line: the view jumps ~1 m forward at the landing | Fixed | Ledger · fresh play pending |
| [FIXLIST L251](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L251) | r43 B02 own home: toy train track goes into the back wall | Fixed | Ledger · fresh play pending |
| [FIXLIST L252](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L252) | r43 A01 Pet Shop fixtures drawn when off screen | Fixed | Ledger · fresh play pending |
| [FIXLIST L253](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L253) | r44 C01 Pet Show watcher can't leave | Fixed | Ledger · fresh play pending |
| [FIXLIST L254](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L254) | r44 B01 Pet Show card hides the pet on a sideways iPhone | Fixed | Ledger · fresh play pending |
| [FIXLIST L255](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L255) | r44 C02 no-pet friend can't watch after declining | Fixed | Ledger · fresh play pending |
| [FIXLIST L256](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L256) | r44 C03 invisible Halloween lamp blockers all year | Fixed | r44 C03 Merge rollback. Holiday colliders match the previous live main for kit P17. The collision changes from the hunt are excluded from pass counts. |
| [FIXLIST L261](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L261) | r45 B02 friend's dog in midair over the Pet Shop atrium | Fixed | Ledger · fresh play pending |
| [FIXLIST L264](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L264) | r46 B01 friend's pets lift to stair height while still on the Pet Shop landing | Fixed | Ledger · fresh play pending |
| [FIXLIST L265](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L265) | r46 C01 your own pet stays a floor up when you stand right below it | Fixed | Ledger · fresh play pending |
| [FIXLIST L266](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L266) | r46 C02 friend's pet stuck across the Pet Shop opening after Friends Go | Fixed | Ledger · fresh play pending |
| [FIXLIST L267](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L267) | r46 B02 feet sunk into the beach return boardwalk | Fixed | Ledger · fresh play pending |
| [FIXLIST L270](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L270) | r47 C01 your dog's Pet Shop recovery can land in the stair hole and stay stuck | Fixed | Ledger · fresh play pending |
| [FIXLIST L271](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L271) | r47 B01 your dog's recovery can land over the open middle beside the upper rail | Fixed | Ledger · fresh play pending |
| [FIXLIST L272](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L272) | r47 B02 feet 13 cm up on the Duck Dock approach before the first plank | Fixed | Ledger · fresh play pending |
| [FIXLIST L276](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L276) | r48 C01 two vet check-ups at once when one starts just before the hour and the other just after (different time slots) | Fixed | Ledger · fresh play pending |
| [FIXLIST L277](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L277) | r48 C02 an open Vet app still says "seeing your pets now" and shows old coins after the check-up | Fixed | Ledger · fresh play pending |
| [FIXLIST L278](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L278) | r48 C03 School after 21:00: arrival says start the lesson, the desk then says closed | Fixed | Ledger · fresh play pending |
| [FIXLIST L284](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L284) | r50 B01 two friends race for one bus seat: both step off at the same spot (`busTick` re-seat kept the old `R.k`) | Fixed | Ledger · fresh play pending |
| [FIXLIST L285](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L285) | r50 C01 Toy Store claw Try again / Play again live after 23:00, the tap then says closed | Fixed | Ledger · fresh play pending |
| [FIXLIST L286](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L286) | r50 B02 Toy Store castle turrets overhang their white stand | Fixed | Ledger · fresh play pending |
| [FIXLIST L291](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L291) | r51 B02 farm: the standing "Milk a cow" prompt gives milk with the nearest cow 7 m away (avatar stays standing, far cow plays the standing clip) | Fixed | Ledger · fresh play pending |
| [FIXLIST L294](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L294) | r53 C01 vet: a booked player is told "go upstairs" while a friend's exam runs over | Fixed | Ledger · fresh play pending |
| [FIXLIST L295](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L295) | r53 C02 Adopt name: caret jumps to the end at closing time | Fixed | r53 C02 The caret stayed at character four across closing, then an inserted letter went between the original characters. |
| [FIXLIST L296](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L296) | r53 A01 pizza doorstep room: floor/wall/plate materials never freed | Fixed | Ledger · fresh play pending |
| [FIXLIST L300](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L300) | r54 C01 Adopt name: a cleared name comes back at closing time (typing gives "MiloSnowy") | Fixed | r54 C01 Blank input stayed clear across closing and the colour selection. Adopt disabled when closed and came back at opening. The initial suggestion still worked when no alternate name had previously been typed. |
| [FIXLIST L301](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L301) | r54 C02 first claw card: Play stays on after 23:00 | Fixed | r54 C02 Claw Play disabled at 23:00 and returned after 07:00. The paid round could then start. |
| [FIXLIST L302](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L302) | r54 B01 Hair Salon waiting bench: no Sit down | Fixed | r54 B01 Both Salon waiting seats could be used. The observer saw both sit poses facing the room. |
| [FIXLIST L303](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/hunt/FIXLIST.md#L303) | r54 A01 pizza doorstep lamp shade material never freed | Fixed | Ledger · fresh play pending |

</details>

Sources [PR #103](https://github.com/cute-games/cozy-town/pull/103) · [merge handoff](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/HANDOFF.md) · [merge author’s test log](https://github.com/cute-games/cozy-town/blob/e2bfbd16673467f31ef56f3603854af5deba4265/tools/checks/final-check-2026-12-07-hunt-live-1.txt)

### Independent kit results on pre-merge and merged builds

| Check | Outcome | Coverage | Observation |
| --- | --- | --- | --- |
| D1 | PASS | two players see each other, see each other walk, and chat (old + new version together) | A (old version, iPad) sees B: True; B (new version, PC) sees A: True; A saw B walk: True; chat tap ok, B saw: '⭐ ZZTEST-A: 👋 Hi!' + bubble |
| D2 | PASS | Friends Lane: each player gets a house | Friends Lane houses taken: A sees 2, B sees 2 (need 2 each) |
| D3 | PASS | visiting a friend's house works: knock, let in, go inside | B knocked from the phone (ok/ok/ok/ok); ding-dong card on A: yes, tapped ok; B ended up in: visit |

[PC](round-59/pc-r59-kit-crossbuild-peer.png) · [PC](round-59/pc-r59-kit-crossbuild-visit.png)

The separate Pets and Farm kit stage did not finish during this round. The merge author’s completed comparison is linked above.
