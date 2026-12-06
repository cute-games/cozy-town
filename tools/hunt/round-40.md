# Cozy Town bug hunt · Round 40

The full playtest ran on **2026120624** at **`c3b20696`**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays cover light and dark themes, daylight, and winter night. Test saves prepared dates, cash and eligibility. Player actions used the game controls.

**New findings** · 1 lag · 2 scuff · 1 not working.

## VERIFY

### Round 38 · Bakery, Ice Cream Shop and Flower house

| ID and check | Observed result | Evidence |
| --- | --- | --- |
| B01 · Pastry base on the case at 0.850 m | Cupcakes and both buns sit on the case. The four donut toruses are still 4.69 mm above the case. Their six-sided cross-sections stop short of the ideal torus radius. The gap is reduced from 39.69 mm on the previous placement. | [PC](round-40/pc-r40-verify-bakery-0-light.jpg) · [iPad](round-40/ipad-r40-verify-bakery-0-dark.jpg) · [Sideways iPhone](round-40/iphone-r40-verify-bakery-0-dark.jpg) |
| B02 · Dark band behind glass | Pass in 12/12 views. The case retains one 30% opaque glass mesh. The back-face outline scan found no glass-sized outline faces in either shop. | [PC](round-40/pc-r40-verify-bakery-0-light.jpg) · [iPad](round-40/ipad-r40-verify-bakery-0-dark.jpg) · [Sideways iPhone](round-40/iphone-r40-verify-bakery-0-dark.jpg) · [PC](round-40/pc-r40-verify-icecream-0-light.jpg) · [iPad](round-40/ipad-r40-verify-icecream-0-dark.jpg) · [Sideways iPhone](round-40/iphone-r40-verify-icecream-0-dark.jpg) |
| C02 · Flower house card wording | Pass. “Put 2 new flowers or plants in your house” appeared on the Quest card. The completed next-day PC and iPhone replays compared the already-credited fern to the first placements of the tulips and bonsai. 0/2 → 1/2 → 2/2, 0/2 → 1/2 → 2/2. | [PC](round-40/pc-r40-flower-newday-light-quest-light.jpg) · [Sideways iPhone](round-40/iphone-r40-flower-newday-dark-quest-dark.jpg) · [PC](round-40/pc-r40-decor-flower-quest-signed-light.jpg) · [iPad](round-40/ipad-r40-decor-flower-quest-signed-dark.jpg) · [Sideways iPhone](round-40/iphone-r40-decor-flower-quest-signed-dark.jpg) |

### Round 39 fix list

Regression follow-up used **2026120625** at **`071dad5b`**. The report follows rows explicitly marked FIXED in `tools/hunt/HANDLED.md`.

| ID and fix | Observed result | Evidence |
| --- | --- | --- |
| r39 C01 walk-in vet check-up stops at 13:00 when a friend (smaller id) booked 13:00 | 2/2 accepted walk-ins finished and charged exactly 50 coins after 13:00 while the other player held 13:00–15:00. | [Sideways iPhone](round-40/iphone-r40-vet-next-slot-booked-iphone-ipad-light.jpg) · [iPad](round-40/ipad-r40-vet-walkin-before-boundary-iphone-ipad-light.jpg) · [iPad](round-40/ipad-r40-vet-walkin-after-boundary-iphone-ipad-light.jpg) · [PC](round-40/pc-r40-vet-next-slot-booked-pc-ipad-dark.jpg) · [iPad](round-40/ipad-r40-vet-walkin-before-boundary-pc-ipad-dark.jpg) · [iPad](round-40/ipad-r40-vet-walkin-after-boundary-pc-ipad-dark.jpg) |
| r39 B03 shop ducks under the bridge deck | 0 deck intersections in 240 sampled frames across 3 swim sessions. | [Sideways iPhone](round-40/iphone-r40-verify-ducks-dark-front.jpg) · [Sideways iPhone](round-40/iphone-r40-verify-ducks-dark-side.jpg) · [PC](round-40/pc-r40-verify-ducks-light-front.jpg) · [PC](round-40/pc-r40-verify-ducks-light-side.jpg) · [iPad](round-40/ipad-r40-verify-ducks-dark-front.jpg) · [iPad](round-40/ipad-r40-verify-ducks-dark-side.jpg) |

## Two teams and venue coverage

**All 6 clients joined one local relay.** Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked on the town routes. Fern, Pip and Ash played the club matches with town regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 8/8 logged body taps selected their targets. 👻 Round 1, night: Big Sal was caught · 👻 Round 2, night: Nonna Rosa was caught · 🗳️ Round 2, vote: Lucky Lucia voted out (not Mafia). [iPad](round-40/ipad-r40-mafia-1-Fern-result.jpg) · [Sideways iPhone](round-40/iphone-r40-mafia-1-Pip-result.jpg) · [iPad](round-40/ipad-r40-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Doctor, Pip as Detective, Ash as Townsfolk. Mafia won in round 4. 16/16 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🩺 Round 2, night: the Doctor saved someone · 👻 Round 3, night: Fern was caught · 👻 Round 4, night: Pip was caught · 🗳️ Round 4, vote: Ash voted out (not Mafia). [iPad](round-40/ipad-r40-mafia-2-Fern-result.jpg) · [Sideways iPhone](round-40/iphone-r40-mafia-2-Pip-result.jpg) · [iPad](round-40/ipad-r40-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Waiting… |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Vote | Doctor | No | 🩺 Doctor · 👆 Tap who to vote out |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |

Picks used ray-confirmed body points and real touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-40/ipad-r40-mafia-1-Ash-eyes.jpg) · [iPad](round-40/ipad-r40-mafia-2-Ash-eyes.jpg) · [iPad](round-40/ipad-r40-mafia-2-Fern-ghost-vote.jpg) · [Sideways iPhone](round-40/iphone-r40-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-40/ipad-r40-door31-player.jpg)

The iPad and iPhone seat views both responded to a look-around drag during votes. The first game showed the Mafia partners’ differing picks and resolved the night before dawn. In the second game, eliminated players could watch through the result, and the Doctor’s two saves were each announced at dawn.

**Market.** Bought an apple, bread and milk for 19 coins. The shopper and watcher entered from Market Street and met beside the checkout shelves. [Sideways iPhone](round-40/iphone-r40-market-buy-menu.jpg) · [Sideways iPhone](round-40/iphone-r40-market-buy-paid.jpg) · [iPad](round-40/ipad-r40-market-shopper-watcher.jpg)

**Bus.** Boarded at park and both arrived in beach. The two wallets showed 7981 and 8000 coins after arrival. [Sideways iPhone](round-40/iphone-r40-bus-park-seat.jpg) · [iPad](round-40/ipad-r40-bus-park-seat.jpg)

**Bus.** Boarded at beach and both arrived in city. The two wallets showed 7961 and 7980 coins after arrival. [Sideways iPhone](round-40/iphone-r40-bus-beach-seat.jpg) · [iPad](round-40/ipad-r40-bus-beach-seat.jpg)

At the two stops, a watching client compared both seated riders, their standing poses at arrival and the view after one walked away. The player also walked the pier and used the lookout action. [Sideways iPhone](round-40/iphone-r40-beach-pier-tip-player.jpg) · [iPad](round-40/ipad-r40-beach-pier-tip-watcher.jpg) · [Sideways iPhone](round-40/iphone-r40-beach-pier-lookout.jpg) · [iPad](round-40/ipad-bus-park-in-transit.jpg) · [Sideways iPhone](round-40/iphone-bus-park-in-transit.jpg) · [iPad](round-40/ipad-bus-beach-in-transit.jpg) · [Sideways iPhone](round-40/iphone-bus-beach-in-transit.jpg)

**Christmas square.** Walked both sides of the tree and took Santa’s coin gift. A second conversation gave the one-per-day message. [Sideways iPhone](round-40/iphone-r40-santa-first.jpg) · [Sideways iPhone](round-40/iphone-r40-santa-repeat.jpg) · [iPad](round-40/ipad-r40-santa-watches.jpg)

**Friends Lane.** Knocked from the lane, accepted on the host’s screen, entered the guest room and exercised the sofa and live furniture updates. The simultaneous sofa control settled to one sitter in each pair. [Sideways iPhone](round-40/iphone-r40-friends-lane-knock.jpg) · [iPad](round-40/ipad-r40-friend-home-arrival.jpg) · [Sideways iPhone](round-40/iphone-r40-home-sees-visitor.jpg) · [iPad](round-40/ipad-r40-sofa-sequential-ipad-pc.jpg) · [Sideways iPhone](round-40/iphone-r40-sofa-sequential-pc-iphone.jpg) · [PC](round-40/pc-r40-sofa-sequential-ipad-pc.jpg) · [PC](round-40/pc-r40-sofa-sequential-pc-iphone.jpg)

**Dance-off.** Joined and played a two-player song from the host’s home disco floor and its guest copy. [Sideways iPhone](round-40/iphone-r40-dance-duet-result.jpg) · [iPad](round-40/ipad-r40-dance-duet-result.jpg)

**Pizza delivery.** Picked up the order with the watcher beside the counter, delivered it at the assigned address and earned 40 coins. [Sideways iPhone](round-40/iphone-r40-pizza-picked-up.jpg) · [PC](round-40/pc-r40-pizza-held-watcher.jpg) · [Sideways iPhone](round-40/iphone-r40-pizza-wallet-after.jpg)

**Club bar.** [iPad](round-40/ipad-r40-bar-serve-1-watcher.jpg) · [iPad](round-40/ipad-r40-bar-serve-2-player.jpg) · [Sideways iPhone](round-40/iphone-r40-bar-serve-1-player.jpg) · [Sideways iPhone](round-40/iphone-r40-bar-serve-2-watcher.jpg)

**Darts.** [Sideways iPhone](round-40/iphone-r40-darts-coolmath-finish.jpg)

**Pet care.** [Sideways iPhone](round-40/iphone-r40-pet-care.jpg)

**Phone apps.** [Sideways iPhone](round-40/iphone-r40-phone-cal.jpg) · [Sideways iPhone](round-40/iphone-r40-phone-job.jpg) · [Sideways iPhone](round-40/iphone-r40-phone-map.jpg) · [Sideways iPhone](round-40/iphone-r40-phone-msg.jpg) · [Sideways iPhone](round-40/iphone-r40-phone-pets.jpg) · [Sideways iPhone](round-40/iphone-r40-phone-quest.jpg) · [Sideways iPhone](round-40/iphone-r40-phone-skills.jpg)

**Side-on walk.** The watcher saw 0.43 rad alternating arm swing, 0.54 rad leg swing and 3.5 cm of torso bob on the straight section. Heading changed 0.00 rad in this clip. [View](round-40/r40-side-player-iphone.webm)

**Side-on townsfolk.** In 17 captured views, the visible gait had 0.44 rad arm swing, 0.54 rad leg swing and 3.0 cm of bob. [View](round-40/r40-side-townsfolk.webm)

**Side-on town friend.** In 17 captured views, the visible gait had 0.44 rad arm swing, 0.55 rad leg swing and 3.4 cm of bob. [View](round-40/r40-side-town-friend.webm)

**Walking around a corner.** A PC player used two sections of the Market sidewalk. On the iPad watcher, the heading changed 1.57 rad between the moving poses. [View](round-40/r40-side-on-turn-pc.webm)

The six-client run observed 0 browser errors or warnings after excluding the routine graphics notices.

## Confirmed new findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Friends Lane knock at `(-97.00, -9.40)`, then the guest’s own home | A visitor knocks, leaves and uses Take me home. They open their bag in their own house. When the original host answers, the game closes the bag and moves the visitor into the host’s room. The same sequence repeated on a second profile. | [PC](round-40/pc-r40-pending-knock-home.jpg) · [Sideways iPhone](round-40/iphone-r40-left-pending-knock-home.jpg) · [Sideways iPhone](round-40/iphone-r40-accepted-after-leaving-home.jpg) · [iPad](round-40/ipad-r40-pending-knock-home-pc.jpg) · [PC](round-40/pc-r40-left-pending-knock-home-pc.jpg) · [PC](round-40/pc-r40-accepted-after-leaving-home-pc.jpg) |
| B01 | Scuff | 1 | Beach gate `(−25.50, 0.00)` and Park stop `(−13.30, 5.70)` | Two riders in separate seats spawn at the same standing position when the bus arrives. A third player sees one fused silhouette and overlapping name badges until a rider moves. It happened on the outbound and return legs. | [PC](round-40/pc-r40-paired-arrivals-park.jpg) · [PC](round-40/pc-r40-paired-arrivals-separated-park.jpg) · [PC](round-40/pc-r40-paired-arrivals-beach.jpg) · [PC](round-40/pc-r40-paired-arrivals-separated-beach.jpg) · [iPad](round-40/ipad-r40-paired-arrivals-park.jpg) · [iPad](round-40/ipad-r40-paired-arrivals-separated-park.jpg) · [iPad](round-40/ipad-r40-paired-arrivals-beach.jpg) · [iPad](round-40/ipad-r40-paired-arrivals-separated-beach.jpg) |
| B02 | Scuff | 1 | Market east freezer/display `(5.90, −1.60)` | The ice-cream scoops are buried in the opaque blue top. The case surface is at 1.00 m and the scoop meshes run from 0.87 to 1.03 m. Only the top 3 cm show as flattened dots with partial outlines. Sampled 6 scoops in the case. | [PC](round-40/pc-r40-market-frozen-display-light-0.jpg) · [PC](round-40/pc-r40-market-frozen-display-light-1.jpg) · [iPad](round-40/ipad-r40-market-frozen-display-dark-0.jpg) · [iPad](round-40/ipad-r40-market-frozen-display-dark-1.jpg) · [Sideways iPhone](round-40/iphone-r40-market-frozen-display-dark-0.jpg) · [Sideways iPhone](round-40/iphone-r40-market-frozen-display-dark-1.jpg) |
| A01 | Lag | 1 | Friends Lane guest room camera `(0.00, 2.35)`, host fern starts `(1.80, −1.70)` | Moving one fern reconstructs all 9 furniture objects on the guest’s page. Every one of the 8 untouched items gets new geometry, including 3 pieces upstairs. All 91 original geometries emit disposal events. The repeated rebuild creates extra work every time the host moves an item. | [Sideways iPhone](round-40/iphone-r40-visit-layout-before-pc-iphone.jpg) · [Sideways iPhone](round-40/iphone-r40-visit-layout-after-pc-iphone.jpg) · [PC](round-40/pc-r40-owner-layout-after-pc-iphone.jpg) · [PC](round-40/pc-r40-visit-layout-before-ipad-pc.jpg) · [PC](round-40/pc-r40-visit-layout-after-ipad-pc.jpg) · [iPad](round-40/ipad-r40-owner-layout-after-ipad-pc.jpg) |

## Suggested fix order

1. **C01.** In `js/03-game.js`, `visTick` accepts a pending knock after the visitor has moved on. Cancel on a deliberate room change or when the visitor walks away from the door. Clear the host’s stale knock card when the request ends.
2. **B01.** In `js/02-world.js`, `busArrive` always chooses one spawn point per stop. Place disembarking riders at distinct safe offsets along the platform using their last seat or a peer-aware spawn check.
3. **B02.** In `js/02-world.js`, `buildMarket` puts the scoop centres below the display surface. Raise the scoops or add shallow cups with visible rims.
4. **A01.** In `js/03-game.js`, `visFill` clears the full `L.items` group on any layout change. Keep stable furniture identities in the guest layout and update the changed object, collision and action entries only.

## Self-review

- **C01.** Replayed the normal Knock and Come in controls in independent pairs. Captured the visitor’s location and pending request before the host answered, then checked where the visitor landed.
- **B01.** Observed both stops after the fades finished. Confirmed two visible remote roots at the same coordinates, then moved one rider and measured the roots separating by more than 0.9 m. Round 29 C01 concerned seat claims before departure.
- **B02.** Checked opposing angles in daylight and after closing. The coloured geometry scan measured the scoop meshes separately from the table face and ink hulls.
- **A01.** Used the real Move control in two invited visits. Compared each unchanged item’s UUID and geometry IDs, and attached disposal counters to the old geometries before moving the fern.
- The home sofa conflict was dropped. Both taps briefly started to sit while presence was held. Releasing it settled each race to one sitter, and the other player got Taken by. [PC](round-40/pc-r40-sofa-race-0-pc-iphone.jpg) · [Sideways iPhone](round-40/iphone-r40-sofa-race-0-pc-iphone.jpg) · [PC](round-40/pc-r40-sofa-race-1-pc-iphone.jpg) · [Sideways iPhone](round-40/iphone-r40-sofa-race-1-pc-iphone.jpg) · [iPad](round-40/ipad-r40-sofa-race-0-ipad-pc.jpg) · [PC](round-40/pc-r40-sofa-race-0-ipad-pc.jpg) · [iPad](round-40/ipad-r40-sofa-race-1-ipad-pc.jpg) · [PC](round-40/pc-r40-sofa-race-1-ipad-pc.jpg)

## Staircase check

The home, vet and apartment wall views are already tracked. Door 31 was reached from the Park Apartments’ third-floor hall.

| Destination | Profile | Top view | Evidence |
| --- | --- | --- | --- |
| Own home · floor 2 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-home-2-last-steps.jpg) · [Top](round-40/pc-r40-stairs-home-2-top.jpg) · [Arrival](round-40/pc-r40-stairs-home-2-arrival.jpg) |
| Own home · floor 3 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-home-3-last-steps.jpg) · [Top](round-40/pc-r40-stairs-home-3-top.jpg) · [Arrival](round-40/pc-r40-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-home-4-last-steps.jpg) · [Top](round-40/pc-r40-stairs-home-4-top.jpg) · [Arrival](round-40/pc-r40-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-home-5-last-steps.jpg) · [Top](round-40/pc-r40-stairs-home-5-top.jpg) · [Arrival](round-40/pc-r40-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-home-6-last-steps.jpg) · [Top](round-40/pc-r40-stairs-home-6-top.jpg) · [Arrival](round-40/pc-r40-stairs-home-6-arrival.jpg) |
| Vet · floor 2 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-vet-2-last-steps.jpg) · [Top](round-40/pc-r40-stairs-vet-2-top.jpg) · [Arrival](round-40/pc-r40-stairs-vet-2-arrival.jpg) |
| Apartments by the park · floor 2 | PC | Turns to a wall before fade | [Last Steps](round-40/pc-r40-stairs-apartments-2-last-steps.jpg) · [Top](round-40/pc-r40-stairs-apartments-2-top.jpg) · [Arrival](round-40/pc-r40-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 3 | PC | Turns to a wall before fade | [Last Steps](round-40/pc-r40-stairs-apartments-3-last-steps.jpg) · [Top](round-40/pc-r40-stairs-apartments-3-top.jpg) · [Arrival](round-40/pc-r40-stairs-apartments-3-arrival.jpg) |
| Apartment building 1 · floor 2 | PC | Turns to a wall before fade | [Last Steps](round-40/pc-r40-stairs-apartments-ap1-2-last-steps.jpg) · [Top](round-40/pc-r40-stairs-apartments-ap1-2-top.jpg) · [Arrival](round-40/pc-r40-stairs-apartments-ap1-2-arrival.jpg) |
| Apartment building 1 · floor 3 | PC | Turns to a wall before fade | [Last Steps](round-40/pc-r40-stairs-apartments-ap1-3-last-steps.jpg) · [Top](round-40/pc-r40-stairs-apartments-ap1-3-top.jpg) · [Arrival](round-40/pc-r40-stairs-apartments-ap1-3-arrival.jpg) |
| Apartment building 2 · floor 2 | PC | Turns to a wall before fade | [Last Steps](round-40/pc-r40-stairs-apartments-ap2-2-last-steps.jpg) · [Top](round-40/pc-r40-stairs-apartments-ap2-2-top.jpg) · [Arrival](round-40/pc-r40-stairs-apartments-ap2-2-arrival.jpg) |
| Apartment building 2 · floor 3 | PC | Turns to a wall before fade | [Last Steps](round-40/pc-r40-stairs-apartments-ap2-3-last-steps.jpg) · [Top](round-40/pc-r40-stairs-apartments-ap2-3-top.jpg) · [Arrival](round-40/pc-r40-stairs-apartments-ap2-3-arrival.jpg) |
| Pet Shop 2 | PC | Open landing | [Last Steps](round-40/pc-r40-stairs-pet-shop-2-last-steps.jpg) · [Top](round-40/pc-r40-stairs-pet-shop-2-top.jpg) · [Arrival](round-40/pc-r40-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | PC | Open landing | [Last Steps](round-40/pc-r40-stairs-pet-shop-3-last-steps.jpg) · [Top](round-40/pc-r40-stairs-pet-shop-3-top.jpg) · [Arrival](round-40/pc-r40-stairs-pet-shop-3-arrival.jpg) |
| Friend’s house · floor 2 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-guest-home-2-last-steps.jpg) · [Top](round-40/pc-r40-stairs-guest-home-2-top.jpg) · [Arrival](round-40/pc-r40-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 3 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-guest-home-3-last-steps.jpg) · [Top](round-40/pc-r40-stairs-guest-home-3-top.jpg) · [Arrival](round-40/pc-r40-stairs-guest-home-3-arrival.jpg) |
| Friend’s house · floor 4 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-guest-home-4-last-steps.jpg) · [Top](round-40/pc-r40-stairs-guest-home-4-top.jpg) · [Arrival](round-40/pc-r40-stairs-guest-home-4-arrival.jpg) |
| Friend’s house · floor 5 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-guest-home-5-last-steps.jpg) · [Top](round-40/pc-r40-stairs-guest-home-5-top.jpg) · [Arrival](round-40/pc-r40-stairs-guest-home-5-arrival.jpg) |
| Friend’s house · floor 6 | PC | Wall and upstairs sign before fade | [Last Steps](round-40/pc-r40-stairs-guest-home-6-last-steps.jpg) · [Top](round-40/pc-r40-stairs-guest-home-6-top.jpg) · [Arrival](round-40/pc-r40-stairs-guest-home-6-arrival.jpg) |
| Own home · floor 2 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-home-2-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-home-2-top.jpg) · [Arrival](round-40/ipad-r40-stairs-home-2-arrival.jpg) |
| Own home · floor 3 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-home-3-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-home-3-top.jpg) · [Arrival](round-40/ipad-r40-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-home-4-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-home-4-top.jpg) · [Arrival](round-40/ipad-r40-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-home-5-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-home-5-top.jpg) · [Arrival](round-40/ipad-r40-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-home-6-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-home-6-top.jpg) · [Arrival](round-40/ipad-r40-stairs-home-6-arrival.jpg) |
| Vet · floor 2 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-vet-2-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-vet-2-top.jpg) · [Arrival](round-40/ipad-r40-stairs-vet-2-arrival.jpg) |
| Apartments by the park · floor 2 | iPad | Turns to a wall before fade | [Last Steps](round-40/ipad-r40-stairs-apartments-2-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-apartments-2-top.jpg) · [Arrival](round-40/ipad-r40-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 3 | iPad | Turns to a wall before fade | [Last Steps](round-40/ipad-r40-stairs-apartments-3-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-apartments-3-top.jpg) · [Arrival](round-40/ipad-r40-stairs-apartments-3-arrival.jpg) |
| Apartment building 1 · floor 2 | iPad | Turns to a wall before fade | [Last Steps](round-40/ipad-r40-stairs-apartments-ap1-2-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-apartments-ap1-2-top.jpg) · [Arrival](round-40/ipad-r40-stairs-apartments-ap1-2-arrival.jpg) |
| Apartment building 1 · floor 3 | iPad | Turns to a wall before fade | [Last Steps](round-40/ipad-r40-stairs-apartments-ap1-3-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-apartments-ap1-3-top.jpg) · [Arrival](round-40/ipad-r40-stairs-apartments-ap1-3-arrival.jpg) |
| Apartment building 2 · floor 2 | iPad | Turns to a wall before fade | [Last Steps](round-40/ipad-r40-stairs-apartments-ap2-2-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-apartments-ap2-2-top.jpg) · [Arrival](round-40/ipad-r40-stairs-apartments-ap2-2-arrival.jpg) |
| Apartment building 2 · floor 3 | iPad | Turns to a wall before fade | [Last Steps](round-40/ipad-r40-stairs-apartments-ap2-3-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-apartments-ap2-3-top.jpg) · [Arrival](round-40/ipad-r40-stairs-apartments-ap2-3-arrival.jpg) |
| Pet Shop 2 | iPad | Open landing | [Last Steps](round-40/ipad-r40-stairs-pet-shop-2-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-pet-shop-2-top.jpg) · [Arrival](round-40/ipad-r40-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | iPad | Open landing | [Last Steps](round-40/ipad-r40-stairs-pet-shop-3-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-pet-shop-3-top.jpg) · [Arrival](round-40/ipad-r40-stairs-pet-shop-3-arrival.jpg) |
| Friend’s house · floor 2 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-guest-home-2-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-guest-home-2-top.jpg) · [Arrival](round-40/ipad-r40-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 3 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-guest-home-3-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-guest-home-3-top.jpg) · [Arrival](round-40/ipad-r40-stairs-guest-home-3-arrival.jpg) |
| Friend’s house · floor 4 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-guest-home-4-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-guest-home-4-top.jpg) · [Arrival](round-40/ipad-r40-stairs-guest-home-4-arrival.jpg) |
| Friend’s house · floor 5 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-guest-home-5-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-guest-home-5-top.jpg) · [Arrival](round-40/ipad-r40-stairs-guest-home-5-arrival.jpg) |
| Friend’s house · floor 6 | iPad | Wall and upstairs sign before fade | [Last Steps](round-40/ipad-r40-stairs-guest-home-6-last-steps.jpg) · [Top](round-40/ipad-r40-stairs-guest-home-6-top.jpg) · [Arrival](round-40/ipad-r40-stairs-guest-home-6-arrival.jpg) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Timing rows without the Isolated suffix used the shared host during the multi-client run. Isolated rows were captured separately after that run. Every FPS value comes from the same SwiftShader setup. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Market Centre | PC | 1.14 | 6.13 | 7 | 20,556 | 25 | 32 | [View](round-40/pc-perf-r40-market-centre.jpg) |
| Market West Produce | PC | 1.37 | 5.10 | 7 | 32,932 | 26 | 32 | [View](round-40/pc-perf-r40-market-west-produce.jpg) |
| Market Street Crossing | PC | 0.17 | 11.67 | 2 | 374,051 | 480 | 58 | [View](round-40/pc-perf-r40-market-street-crossing.jpg) |
| Market Main Door | PC | 0.13 | 15.48 | 2 | 305,845 | 157 | 66 | [View](round-40/pc-perf-r40-market-main-door.jpg) |
| Market Doors Inside | PC | 1.93 | 5.18 | 10 | 624 | 10 | 66 | [View](round-40/pc-perf-r40-market-doors-inside.jpg) |
| Xmas Square Gate | PC | 0.2 | 10.13 | 2 | 295,661 | 200 | 67 | [View](round-40/pc-perf-r40-xmas-square-gate.jpg) |
| Xmas Santa Front | PC | 0.27 | 11.20 | 3 | 284,109 | 202 | 67 | [View](round-40/pc-perf-r40-xmas-santa-front.jpg) |
| Xmas Tree Under | PC | 0.76 | 5.28 | 4 | 62,373 | 57 | 67 | [View](round-40/pc-perf-r40-xmas-tree-under.jpg) |
| Beach West Shore | PC | 1.32 | 5.30 | 7 | 28,002 | 55 | 68 | [View](round-40/pc-perf-r40-beach-west-shore.jpg) |
| Beach Central Shore | PC | 2.09 | 5.27 | 11 | 19,042 | 28 | 68 | [View](round-40/pc-perf-r40-beach-central-shore.jpg) |
| Beach Pier Seaward | PC | 1.81 | 5.52 | 10 | 17,900 | 24 | 68 | [View](round-40/pc-perf-r40-beach-pier-seaward.jpg) |
| Beach Return Stop Sight | PC | 1.32 | 5.32 | 7 | 23,248 | 28 | 70 | [View](round-40/pc-perf-r40-beach-return-stop-sight.jpg) |
| Friends Lane Front | PC | 0.62 | 6.50 | 4 | 206,707 | 105 | 70 | [View](round-40/pc-perf-r40-friends-lane-front.jpg) |
| Friends Lane Along Road | PC | 0.76 | 5.23 | 4 | 131,532 | 81 | 70 | [View](round-40/pc-perf-r40-friends-lane-along-road.jpg) |
| Friends Lane Home Living | PC | 1.46 | 5.47 | 8 | 4,444 | 61 | 74 | [View](round-40/pc-perf-r40-friends-lane-home-living.jpg) |
| Club Table | PC | 0.22 | 8.92 | 2 | 41,056 | 419 | 89 | [View](round-40/pc-perf-r40-club-table.jpg) |
| Club Table | Sideways iPhone | 0.72 | 5.55 | 4 | 41,878 | 421 | 90 | [View](round-40/iphone-perf-r40-club-table.jpg) |
| Bus Park Seated | PC | 0.3 | 6.67 | 2 | 451,862 | 347 | 112 | [View](round-40/pc-perf-r40-bus-park-seated.jpg) |
| Bus Park Seated | Sideways iPhone | 0.23 | 13.22 | 3 | 316,049 | 269 | 95 | [View](round-40/iphone-perf-r40-bus-park-seated.jpg) |
| Market East Aisle | iPad | 2.32 | 5.17 | 12 | 8,898 | 17 | 31 | [View](round-40/ipad-perf-r40-market-east-aisle.jpg) |
| Xmas Santa Side | iPad | 0.29 | 10.23 | 3 | 307,392 | 226 | 42 | [View](round-40/ipad-perf-r40-xmas-santa-side.jpg) |
| Beach Pier Entrance | iPad | 1 | 5.02 | 5 | 17,792 | 26 | 42 | [View](round-40/ipad-perf-r40-beach-pier-entrance.jpg) |
| Friends Lane Mailboxes | iPad | 0.29 | 10.42 | 3 | 141,742 | 106 | 42 | [View](round-40/ipad-perf-r40-friends-lane-mailboxes.jpg) |
| Club Darts | iPad | 1.17 | 5.12 | 6 | 2,376 | 20 | 46 | [View](round-40/ipad-perf-r40-club-darts.jpg) |
| Market Meal Labels | Sideways iPhone | 2.24 | 5.37 | 12 | 27,556 | 14 | 29 | [View](round-40/iphone-perf-r40-market-meal-labels.jpg) |
| Market Street Lamp | Sideways iPhone | 0.27 | 7.50 | 2 | 292,903 | 174 | 35 | [View](round-40/iphone-perf-r40-market-street-lamp.jpg) |
| Xmas Tree North | Sideways iPhone | 0.11 | 8.88 | 1 | 390,161 | 306 | 42 | [View](round-40/iphone-perf-r40-xmas-tree-north.jpg) |
| Beach Pier Support | Sideways iPhone | 1.97 | 5.07 | 10 | 17,842 | 27 | 42 | [View](round-40/iphone-perf-r40-beach-pier-support.jpg) |
| Friends Lane West Foot | Sideways iPhone | 0.16 | 6.25 | 1 | 793,487 | 565 | 73 | [View](round-40/iphone-perf-r40-friends-lane-west-foot.jpg) |
| Friends Lane Guest Room | iPad | 1.79 | 5.58 | 10 | 4,438 | 58 | 33 | [View](round-40/ipad-perf-r40-friends-lane-guest-room.jpg) |
| Market Centre Isolated | PC | 2.1 | 5.25 | 11 | 20,988 | 37 | 31 | [View](round-40/pc-perf-r40-market-centre-isolated.jpg) |
| Xmas Santa Side Isolated | PC | 0.65 | 6.20 | 4 | 346,967 | 227 | 44 | [View](round-40/pc-perf-r40-xmas-santa-side-isolated.jpg) |
| Beach Pier Seaward Isolated | PC | 3.79 | 5.02 | 19 | 18,236 | 26 | 44 | [View](round-40/pc-perf-r40-beach-pier-seaward-isolated.jpg) |
| Friends Lane West Foot Isolated | PC | 0.58 | 5.20 | 3 | 781,543 | 558 | 78 | [View](round-40/pc-perf-r40-friends-lane-west-foot-isolated.jpg) |
| Home Dance Active | Sideways iPhone | 1 | 6.02 | 6 | 8,376 | 97 | 123 | [View](round-40/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Friends Lane West Foot** on Sideways iPhone, with **793,487 triangles and 565 draws**. [Heaviest view](round-40/iphone-perf-r40-friends-lane-west-foot.jpg)

The three slowest software-rendered samples were Xmas Tree North (Sideways iPhone, 0.11 FPS), Market Main Door (PC, 0.13 FPS), Friends Lane West Foot (Sideways iPhone, 0.16 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

### Geometry candidates

- **Market.** Leave product silhouettes and price copy legible at arm’s length. Use fewer segments on the smallest round goods and partition shelf strips so only visible rows submit.
- **Square.** Keep the tree outline, bulbs, gifts and Santa’s silhouette. Test lower segments on distant greenery and small trim. Separate shadow costs from the main draw and from transparent glows.
- **Beach and bus.** Preserve the open door and views through the bus windows. Compare smaller wheel and thin trim silhouettes and use per-side bounds on interior parts. On the beach, consider chunking repeated pier posts and rail pieces by length while preserving whole sections visible from the path.
- **Friends Lane.** Compare distant window faces, small roof details and dense foliage before reducing close furniture. Retain the guest’s unchanged meshes when a player moves one item.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Market Centre · PC · 20,556 triangles</summary>

View `market` (-0.15, 0.42) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,856 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/pc-perf-r40-market-centre.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 11,876 | 1 | 11,876 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 7,104 | 1 | 7,104 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market West Produce · PC · 32,932 triangles</summary>

View `market` (-3.25, 0.25) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,744 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/pc-perf-r40-market-west-produce.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,232 | 1 | 19,232 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,504 | 1 | 12,504 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMarket / shelfUnit scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMarket / shelfUnit scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildMarket / shelfUnit scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Street Crossing · PC · 374,051 triangles</summary>

View `city` (-2.55, 3.68) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 191,245 shadow-caster triangles. 23 transparent or glow meshes with 934 triangles. [Screenshot](round-40/pc-perf-r40-market-street-crossing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 20,087 | 1 | 20,087 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 20,087 | 1 | 20,087 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,206 | 1 | 11,206 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,922 | 1 | 10,922 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Main Door · PC · 305,845 triangles</summary>

View `city` (18.00, -6.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 195,771 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/pc-perf-r40-market-main-door.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,818 | 1 | 11,818 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,818 | 1 | 11,818 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Doors Inside · PC · 624 triangles</summary>

View `market` (1.43, 2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,316 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/pc-perf-r40-market-doors-inside.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildMarket / shelfUnit, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildMarket / shelfUnit, batch 0 · baked mesh | 0.10 × 1.30 × 1.40 | 12 | 1 | 12 | Already low polygon. |
| 9 | market root · Plane | 14.00 × 10.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | market root · Plane | 14.40 × 10.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Xmas Square Gate · PC · 295,661 triangles</summary>

View `city` (-19.35, -8.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 196,523 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/pc-perf-r40-xmas-square-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,838 | 1 | 8,838 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Santa Front · PC · 284,109 triangles</summary>

View `city` (-16.05, -10.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 169,969 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/pc-perf-r40-xmas-santa-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,998 | 1 | 7,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Tree Under · PC · 62,373 triangles</summary>

View `city` (-20.28, -10.07) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 185,997 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/pc-perf-r40-xmas-tree-under.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 7,792 | 1 | 7,792 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 7,624 | 1 | 7,624 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 7,318 | 1 | 7,318 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 50.00 × 13.18 × 45.20 | 3,392 | 1 | 3,392 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | holiday decoration · baked mesh | 42.75 × 6.31 × 48.54 | 3,174 | 1 | 3,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 13.24 × 42.43 | 2,126 | 1 | 2,126 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 1,172 | 1 | 1,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach West Shore · PC · 28,002 triangles</summary>

View `beach` (-16.50, 8.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,814 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-40/pc-perf-r40-beach-west-shore.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildCourt, batch 4 · baked mesh outline | 164.50 × 46.12 × 483.26 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildCourt, batch 4 · baked mesh | 163.59 × 45.22 × 481.49 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildCourt, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,126 | 1 | 3,126 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildCourt, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,120 | 1 | 3,120 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildCourt, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildCourt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildCourt, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildCourt, batch 10 · baked mesh | 36.93 × 10.31 × 18.20 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildCourt, batch 7 · baked mesh | 41.50 × 12.64 × 17.81 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach Central Shore · PC · 19,042 triangles</summary>

View `beach` (5.20, -3.45) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,446 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-40/pc-perf-r40-beach-central-shore.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildCourt, batch 4 · baked mesh outline | 164.50 × 46.12 × 483.26 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildCourt, batch 4 · baked mesh | 163.59 × 45.22 × 481.49 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildCourt, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildCourt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildCourt, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildCourt, batch 10 · baked mesh | 36.93 × 10.31 × 18.20 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach / buildCourt, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildCourt, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildCourt, batch 0 · baked mesh outline | 0.51 × 2.28 × 2.42 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Seaward · PC · 17,900 triangles</summary>

View `beach` (20.85, -13.75) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,224 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-40/pc-perf-r40-beach-pier-seaward.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildCourt, batch 4 · baked mesh outline | 164.50 × 46.12 × 483.26 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildCourt, batch 4 · baked mesh | 163.59 × 45.22 × 481.49 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildCourt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildCourt, batch 10 · baked mesh | 36.93 × 10.31 × 18.20 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildCourt, batch 7 · baked mesh | 41.50 × 12.64 × 17.81 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / buildCourt, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildCourt, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildCourt, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildCourt, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 308 | 1 | 308 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Return Stop Sight · PC · 23,248 triangles</summary>

View `beach` (-26.10, 3.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,712 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-40/pc-perf-r40-beach-return-stop-sight.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildCourt, batch 4 · baked mesh outline | 164.50 × 46.12 × 483.26 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildCourt, batch 4 · baked mesh | 163.59 × 45.22 × 481.49 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildCourt, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,278 | 1 | 3,278 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildCourt, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,272 | 1 | 3,272 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildCourt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildCourt, batch 10 · baked mesh | 36.93 × 10.31 × 18.20 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach / buildCourt, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 464 | 1 | 464 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildCourt, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildCourt, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane Front · PC · 206,707 triangles</summary>

View `city` (-97.00, -5.45) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 122,516 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-40/pc-perf-r40-friends-lane-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 6,862 | 1 | 6,862 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.56 × 7.34 × 33.10 | 6,734 | 1 | 6,734 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Along Road · PC · 131,532 triangles</summary>

View `city` (-106.55, -4.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 18,864 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-40/pc-perf-r40-friends-lane-along-road.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 25 · baked mesh | 10.20 × 9.86 × 8.80 | 3,524 | 1 | 3,524 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Home Living · PC · 4,444 triangles</summary>

View `home` (2.10, 1.21) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 728 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-40/pc-perf-r40-friends-lane-home-living.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | rug / buildFurn · Cylinder outline | 2.24 × 0.06 × 2.24 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | rug / buildFurn · Cylinder | 2.20 × 0.03 × 2.20 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | rug / buildFurn · Cylinder | 1.44 × 0.03 × 1.44 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | homeShell / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Table · PC · 41,056 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,800 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-40/pc-perf-r40-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Table · Sideways iPhone · 41,878 triangles</summary>

View `mafia` (0.01, 2.27) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,384 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-40/iphone-perf-r40-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Bus Park Seated · PC · 451,862 triangles</summary>

View `city` (-17.75, 2.78) at 11:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 225,083 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-40/pc-perf-r40-bus-park-seated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 22,754 | 1 | 22,754 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 22,754 | 1 | 22,754 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Bus Park Seated · Sideways iPhone · 316,049 triangles</summary>

View `city` (-17.75, 2.78) at 09:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 203,194 shadow-caster triangles. 21 transparent or glow meshes with 854 triangles. [Screenshot](round-40/iphone-perf-r40-bus-park-seated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market East Aisle · iPad · 8,898 triangles</summary>

View `market` (3.18, -0.21) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,760 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/ipad-perf-r40-market-east-aisle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 4,700 | 1 | 4,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh | 0.13 × 0.51 × 0.15 | 24 | 1 | 24 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Santa Side · iPad · 307,392 triangles</summary>

View `city` (-13.92, -11.68) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 193,281 shadow-caster triangles. 4 transparent or glow meshes with 766 triangles. [Screenshot](round-40/ipad-perf-r40-xmas-santa-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 8,078 | 1 | 8,078 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 7,980 | 1 | 7,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach Pier Entrance · iPad · 17,792 triangles</summary>

View `beach` (14.00, -11.20) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,288 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-40/ipad-perf-r40-beach-pier-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildCourt, batch 4 · baked mesh outline | 172.26 × 49.40 × 487.20 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildCourt, batch 4 · baked mesh | 171.35 × 48.50 × 485.43 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildCourt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildCourt, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 756 | 1 | 756 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildCourt, batch 6 · baked mesh | 32.72 × 10.97 × 17.87 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / buildCourt, batch 5 · baked mesh | 25.60 × 10.85 × 14.94 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildCourt, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildCourt, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildCourt, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane Mailboxes · iPad · 141,742 triangles</summary>

View `city` (-94.20, -5.15) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 44,154 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-40/ipad-perf-r40-friends-lane-mailboxes.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 11,974 | 1 | 11,974 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,988 | 1 | 4,988 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts · iPad · 2,376 triangles</summary>

View `mafia` (8.80, -7.12) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-40/ipad-perf-r40-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Market Meal Labels · Sideways iPhone · 27,556 triangles</summary>

View `market` (-3.10, -1.00) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/iphone-perf-r40-market-meal-labels.jpg)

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
<summary>Market Street Lamp · Sideways iPhone · 292,903 triangles</summary>

View `city` (-4.10, 5.60) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 171,525 shadow-caster triangles. 26 transparent or glow meshes with 1,738 triangles. [Screenshot](round-40/iphone-perf-r40-market-street-lamp.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,584 | 1 | 17,584 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,488 | 1 | 13,488 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,110 | 1 | 12,110 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,110 | 1 | 12,110 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Tree North · Sideways iPhone · 390,161 triangles</summary>

View `city` (-18.95, -16.70) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 222,595 shadow-caster triangles. 27 transparent or glow meshes with 1,750 triangles. [Screenshot](round-40/iphone-perf-r40-xmas-tree-north.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,676 | 1 | 19,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,110 | 1 | 12,110 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,110 | 1 | 12,110 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach Pier Support · Sideways iPhone · 17,842 triangles</summary>

View `beach` (15.80, -11.40) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,522 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-40/iphone-perf-r40-beach-pier-support.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildCourt, batch 4 · baked mesh outline | 162.42 × 45.09 × 467.18 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildCourt, batch 4 · baked mesh | 161.51 × 44.19 × 465.41 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildCourt, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,300 | 1 | 1,300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildCourt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildCourt, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 868 | 1 | 868 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / buildCourt, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildCourt, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildCourt, batch 0 · baked mesh outline | 0.51 × 2.28 × 2.42 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane West Foot · Sideways iPhone · 793,487 triangles</summary>

View `city` (-131.21, -4.95) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 370,153 shadow-caster triangles. 25 transparent or glow meshes with 1,694 triangles. [Screenshot](round-40/iphone-perf-r40-friends-lane-west-foot.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 24,050 | 1 | 24,050 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 24,050 | 1 | 24,050 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Friends Lane Guest Room · iPad · 4,438 triangles</summary>

View `visit` (1.30, 1.25) at 15:54. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 728 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-40/ipad-perf-r40-friends-lane-guest-room.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | visitShell / visFill, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | visitShell / visFill, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | visitShell / visFill, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | visit furniture · Cylinder outline | 2.24 × 0.06 × 2.24 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | visit furniture · Cylinder | 2.20 × 0.03 × 2.20 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | visit furniture · Cylinder | 1.44 × 0.03 × 1.44 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | visitShell / visFill, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | visit furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | visit furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | visit furniture · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Centre Isolated · PC · 20,988 triangles</summary>

View `market` (-0.15, 0.42) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 20,120 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-40/pc-perf-r40-market-centre-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 11,876 | 1 | 11,876 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 7,104 | 1 | 7,104 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMarket / shelfUnit scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMarket / shelfUnit scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMarket / shelfUnit scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |
| 10 | buildMarket / shelfUnit scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Xmas Santa Side Isolated · PC · 346,967 triangles</summary>

View `city` (-13.92, -11.68) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 192,845 shadow-caster triangles. 4 transparent or glow meshes with 766 triangles. [Screenshot](round-40/pc-perf-r40-xmas-santa-side-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 17,272 | 1 | 17,272 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,396 | 1 | 13,396 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 10,606 | 1 | 10,606 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 8,078 | 1 | 8,078 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach Pier Seaward Isolated · PC · 18,236 triangles</summary>

View `beach` (20.85, -13.75) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,224 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-40/pc-perf-r40-beach-pier-seaward-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildCourt, batch 4 · baked mesh outline | 158.73 × 47.37 × 480.07 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildCourt, batch 4 · baked mesh | 157.82 × 46.47 × 478.29 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildCourt, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildCourt, batch 10 · baked mesh | 39.09 × 11.37 × 17.01 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildCourt, batch 6 · baked mesh | 33.12 × 11.29 × 16.22 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / buildCourt, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildCourt, batch 8 · baked mesh | 27.55 × 10.13 × 16.64 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildCourt, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildCourt, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane West Foot Isolated · PC · 781,543 triangles</summary>

View `city` (-131.21, -4.95) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 364,189 shadow-caster triangles. 25 transparent or glow meshes with 1,738 triangles. [Screenshot](round-40/pc-perf-r40-friends-lane-west-foot-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 24,050 | 1 | 24,050 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 24,050 | 1 | 24,050 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:53. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-40/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | dnFloor / dnLaneDraw, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | dnFloor / dnLaneDraw, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

64 day views and 64 winter-night views.

| View | Day | Night |
| --- | --- | --- |
| Beach Bus Shelter | [Day](round-40/pc-r40-walk-beach-bus-shelter-day.jpg) | [Night](round-40/pc-r40-walk-beach-bus-shelter-night.jpg) |
| Beach Bus Stop | [Day](round-40/pc-r40-walk-beach-bus-stop-day.jpg) | [Night](round-40/pc-r40-walk-beach-bus-stop-night.jpg) |
| Beach Central Shore | [Day](round-40/pc-r40-walk-beach-central-shore-day.jpg) | [Night](round-40/pc-r40-walk-beach-central-shore-night.jpg) |
| Beach Cove | [Day](round-40/pc-r40-walk-beach-cove-day.jpg) | [Night](round-40/pc-r40-walk-beach-cove-night.jpg) |
| Beach Kiosk Door | [Day](round-40/pc-r40-walk-beach-kiosk-door-day.jpg) | [Night](round-40/pc-r40-walk-beach-kiosk-door-night.jpg) |
| Beach Lagoon | [Day](round-40/pc-r40-walk-beach-lagoon-day.jpg) | [Night](round-40/pc-r40-walk-beach-lagoon-night.jpg) |
| Beach Pier Entrance | [Day](round-40/pc-r40-walk-beach-pier-entrance-day.jpg) | [Night](round-40/pc-r40-walk-beach-pier-entrance-night.jpg) |
| Beach Pier Rail | [Day](round-40/pc-r40-walk-beach-pier-rail-day.jpg) | [Night](round-40/pc-r40-walk-beach-pier-rail-night.jpg) |
| Beach Pier Seaward | [Day](round-40/pc-r40-walk-beach-pier-seaward-day.jpg) | [Night](round-40/pc-r40-walk-beach-pier-seaward-night.jpg) |
| Beach Pier Start | [Day](round-40/pc-r40-walk-beach-pier-start-day.jpg) | [Night](round-40/pc-r40-walk-beach-pier-start-night.jpg) |
| Beach Pier Support | [Day](round-40/pc-r40-walk-beach-pier-support-day.jpg) | [Night](round-40/pc-r40-walk-beach-pier-support-night.jpg) |
| Beach Pier Tip | [Day](round-40/pc-r40-walk-beach-pier-tip-day.jpg) | [Night](round-40/pc-r40-walk-beach-pier-tip-night.jpg) |
| Beach Return Stop Sight | [Day](round-40/pc-r40-walk-beach-return-stop-sight-day.jpg) | [Night](round-40/pc-r40-walk-beach-return-stop-sight-night.jpg) |
| Beach Rocks East | [Day](round-40/pc-r40-walk-beach-rocks-east-day.jpg) | [Night](round-40/pc-r40-walk-beach-rocks-east-night.jpg) |
| Beach Surf | [Day](round-40/pc-r40-walk-beach-surf-day.jpg) | [Night](round-40/pc-r40-walk-beach-surf-night.jpg) |
| Beach Surf Side | [Day](round-40/pc-r40-walk-beach-surf-side-day.jpg) | [Night](round-40/pc-r40-walk-beach-surf-side-night.jpg) |
| Beach Surf Stand | [Day](round-40/pc-r40-walk-beach-surf-stand-day.jpg) | [Night](round-40/pc-r40-walk-beach-surf-stand-night.jpg) |
| Beach Waterline | [Day](round-40/pc-r40-walk-beach-waterline-day.jpg) | [Night](round-40/pc-r40-walk-beach-waterline-night.jpg) |
| Beach West Shore | [Day](round-40/pc-r40-walk-beach-west-shore-day.jpg) | [Night](round-40/pc-r40-walk-beach-west-shore-night.jpg) |
| Camp Fire | [Day](round-40/pc-r40-walk-camp-fire-day.jpg) | [Night](round-40/pc-r40-walk-camp-fire-night.jpg) |
| Camp Front | [Day](round-40/pc-r40-walk-camp-front-day.jpg) | [Night](round-40/pc-r40-walk-camp-front-night.jpg) |
| Camp Side | [Day](round-40/pc-r40-walk-camp-side-day.jpg) | [Night](round-40/pc-r40-walk-camp-side-night.jpg) |
| Club Back Bar | [Day](round-40/pc-r40-walk-club-back-bar-day.jpg) | [Night](round-40/pc-r40-walk-club-back-bar-night.jpg) |
| Club Darts | [Day](round-40/pc-r40-walk-club-darts-day.jpg) | [Night](round-40/pc-r40-walk-club-darts-night.jpg) |
| Club Darts Lane | [Day](round-40/pc-r40-walk-club-darts-lane-day.jpg) | [Night](round-40/pc-r40-walk-club-darts-lane-night.jpg) |
| Club Mafia Table | [Day](round-40/pc-r40-walk-club-mafia-table-day.jpg) | [Night](round-40/pc-r40-walk-club-mafia-table-night.jpg) |
| Club Round Table | [Day](round-40/pc-r40-walk-club-round-table-day.jpg) | [Night](round-40/pc-r40-walk-club-round-table-night.jpg) |
| Club Table | [Day](round-40/pc-r40-walk-club-table-day.jpg) | [Night](round-40/pc-r40-walk-club-table-night.jpg) |
| Friends Lane Along Road | [Day](round-40/pc-r40-walk-friends-lane-along-road-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-along-road-night.jpg) |
| Friends Lane Back Yard | [Day](round-40/pc-r40-walk-friends-lane-back-yard-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-back-yard-night.jpg) |
| Friends Lane Front | [Day](round-40/pc-r40-walk-friends-lane-front-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-front-night.jpg) |
| Friends Lane Home Entry | [Day](round-40/pc-r40-walk-friends-lane-home-entry-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-home-entry-night.jpg) |
| Friends Lane Home Living | [Day](round-40/pc-r40-walk-friends-lane-home-living-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-home-living-night.jpg) |
| Friends Lane Home Window | [Day](round-40/pc-r40-walk-friends-lane-home-window-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-home-window-night.jpg) |
| Friends Lane Mailboxes | [Day](round-40/pc-r40-walk-friends-lane-mailboxes-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-mailboxes-night.jpg) |
| Friends Lane Sign | [Day](round-40/pc-r40-walk-friends-lane-sign-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-sign-night.jpg) |
| Friends Lane West Foot | [Day](round-40/pc-r40-walk-friends-lane-west-foot-day.jpg) | [Night](round-40/pc-r40-walk-friends-lane-west-foot-night.jpg) |
| Market Central Crates | [Day](round-40/pc-r40-walk-market-central-crates-day.jpg) | [Night](round-40/pc-r40-walk-market-central-crates-night.jpg) |
| Market Centre | [Day](round-40/pc-r40-walk-market-centre-day.jpg) | [Night](round-40/pc-r40-walk-market-centre-night.jpg) |
| Market Doors Inside | [Day](round-40/pc-r40-walk-market-doors-inside-day.jpg) | [Night](round-40/pc-r40-walk-market-doors-inside-night.jpg) |
| Market East Aisle | [Day](round-40/pc-r40-walk-market-east-aisle-day.jpg) | [Night](round-40/pc-r40-walk-market-east-aisle-night.jpg) |
| Market Exit Up | [Day](round-40/pc-r40-walk-market-exit-up-day.jpg) | [Night](round-40/pc-r40-walk-market-exit-up-night.jpg) |
| Market Main Door | [Day](round-40/pc-r40-walk-market-main-door-day.jpg) | [Night](round-40/pc-r40-walk-market-main-door-night.jpg) |
| Market Meal Labels | [Day](round-40/pc-r40-walk-market-meal-labels-day.jpg) | [Night](round-40/pc-r40-walk-market-meal-labels-night.jpg) |
| Market Rear Price | [Day](round-40/pc-r40-walk-market-rear-price-day.jpg) | [Night](round-40/pc-r40-walk-market-rear-price-night.jpg) |
| Market Sidewalk East | [Day](round-40/pc-r40-walk-market-sidewalk-east-day.jpg) | [Night](round-40/pc-r40-walk-market-sidewalk-east-night.jpg) |
| Market Street Crossing | [Day](round-40/pc-r40-walk-market-street-crossing-day.jpg) | [Night](round-40/pc-r40-walk-market-street-crossing-night.jpg) |
| Market Street Lamp | [Day](round-40/pc-r40-walk-market-street-lamp-day.jpg) | [Night](round-40/pc-r40-walk-market-street-lamp-night.jpg) |
| Market Street Low Corner | [Day](round-40/pc-r40-walk-market-street-low-corner-day.jpg) | [Night](round-40/pc-r40-walk-market-street-low-corner-night.jpg) |
| Market Street Walk | [Day](round-40/pc-r40-walk-market-street-walk-day.jpg) | [Night](round-40/pc-r40-walk-market-street-walk-night.jpg) |
| Market West Produce | [Day](round-40/pc-r40-walk-market-west-produce-day.jpg) | [Night](round-40/pc-r40-walk-market-west-produce-night.jpg) |
| Xmas Garden Path | [Day](round-40/pc-r40-walk-xmas-garden-path-day.jpg) | [Night](round-40/pc-r40-walk-xmas-garden-path-night.jpg) |
| Xmas Garden Sculpture | [Day](round-40/pc-r40-walk-xmas-garden-sculpture-day.jpg) | [Night](round-40/pc-r40-walk-xmas-garden-sculpture-night.jpg) |
| Xmas Market View | [Day](round-40/pc-r40-walk-xmas-market-view-day.jpg) | [Night](round-40/pc-r40-walk-xmas-market-view-night.jpg) |
| Xmas Santa Front | [Day](round-40/pc-r40-walk-xmas-santa-front-day.jpg) | [Night](round-40/pc-r40-walk-xmas-santa-front-night.jpg) |
| Xmas Santa Queue | [Day](round-40/pc-r40-walk-xmas-santa-queue-day.jpg) | [Night](round-40/pc-r40-walk-xmas-santa-queue-night.jpg) |
| Xmas Santa Side | [Day](round-40/pc-r40-walk-xmas-santa-side-day.jpg) | [Night](round-40/pc-r40-walk-xmas-santa-side-night.jpg) |
| Xmas Square Gate | [Day](round-40/pc-r40-walk-xmas-square-gate-day.jpg) | [Night](round-40/pc-r40-walk-xmas-square-gate-night.jpg) |
| Xmas Tree East | [Day](round-40/pc-r40-walk-xmas-tree-east-day.jpg) | [Night](round-40/pc-r40-walk-xmas-tree-east-night.jpg) |
| Xmas Tree Gifts Side | [Day](round-40/pc-r40-walk-xmas-tree-gifts-side-day.jpg) | [Night](round-40/pc-r40-walk-xmas-tree-gifts-side-night.jpg) |
| Xmas Tree North | [Day](round-40/pc-r40-walk-xmas-tree-north-day.jpg) | [Night](round-40/pc-r40-walk-xmas-tree-north-night.jpg) |
| Xmas Tree South | [Day](round-40/pc-r40-walk-xmas-tree-south-day.jpg) | [Night](round-40/pc-r40-walk-xmas-tree-south-night.jpg) |
| Xmas Tree Under | [Day](round-40/pc-r40-walk-xmas-tree-under-day.jpg) | [Night](round-40/pc-r40-walk-xmas-tree-under-night.jpg) |
| Xmas West Sidewalk | [Day](round-40/pc-r40-walk-xmas-west-sidewalk-day.jpg) | [Night](round-40/pc-r40-walk-xmas-west-sidewalk-night.jpg) |
