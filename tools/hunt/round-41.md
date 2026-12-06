# Cozy Town bug hunt · Round 41

The full playtest ran on **2026120625** at **`bc4b3dce`**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays cover light and dark themes, daylight and winter night. Test saves prepared dates, cash and eligibility. Player actions used the game controls.

**New findings** · 0 lag · 3 scuff · 1 not working.

## VERIFY

Follow-up ran on **2026120626** at **`00bfc932`**. The list comes from the Round 40 rows marked FIXED in `tools/hunt/HANDLED.md`.

| Round 40 fix | Result | Evidence |
| --- | --- | --- |
| r40 C01 knock accepted after the visitor went home | 2/2 visitors stayed in their own home with the bag open. The old host card cleared before it could be accepted in 2/2 replays. | [PC](round-41/pc-r41-verify-knock-host-pc-iphone.jpg) · [Sideways iPhone](round-41/iphone-r41-verify-knock-home-bag-pc-iphone.jpg) · [Sideways iPhone](round-41/iphone-r41-verify-knock-home-after-pc-iphone.jpg) · [PC](round-41/pc-r41-verify-knock-host-after-pc-iphone.jpg) · [iPad](round-41/ipad-r41-verify-knock-host-ipad-pc.jpg) · [PC](round-41/pc-r41-verify-knock-home-bag-ipad-pc.jpg) · [PC](round-41/pc-r41-verify-knock-home-after-ipad-pc.jpg) · [iPad](round-41/ipad-r41-verify-knock-host-after-ipad-pc.jpg) |
| r40 B01 two bus riders on one arrival spot | 4/4 bus legs ended at separate standing positions. From the Park 0.90 m apart · From the beach 1.80 m apart · From the Park 2.01 m apart · From the beach 2.01 m apart. | [iPad](round-41/ipad-r41-paired-arrivals-park.jpg) · [iPad](round-41/ipad-r41-paired-arrivals-beach.jpg) · [Sideways iPhone](round-41/iphone-r41-paired-arrivals-park.jpg) · [Sideways iPhone](round-41/iphone-r41-paired-arrivals-beach.jpg) |
| r40 B02 Market freezer scoops sunk | 72/72 sampled scoop meshes sit on the blue 1.00 m top in 12 views. The base is about 1 cm into the top, with about 15 cm visible above it. | [PC](round-41/pc-r41-verify-market-scoops-0-light.jpg) · [Sideways iPhone](round-41/iphone-r41-verify-market-scoops-0-dark.jpg) · [iPad](round-41/ipad-r41-verify-market-scoops-0-dark.jpg) · [iPad](round-41/ipad-r41-verify-market-scoops-0-light.jpg) · [PC](round-41/pc-r41-verify-market-scoops-0-dark.jpg) · [Sideways iPhone](round-41/iphone-r41-verify-market-scoops-0-light.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 2. 9/9 logged body taps selected their targets. 👻 Round 1, night: Lucky Lucia was caught · 🗳️ Round 1, vote: Big Sal voted out (not Mafia) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Vinny Cannoli voted out (not Mafia). [iPad](round-41/ipad-r41-mafia-1-Fern-result.jpg) · [Sideways iPhone](round-41/iphone-r41-mafia-1-Pip-result.jpg) · [iPad](round-41/ipad-r41-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Doctor, Pip as Townsfolk, Ash as Detective. Town won in round 5. 14/14 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Lucky Lucia voted out (Mafia!) · 👻 Round 2, night: Ash was caught · 👻 Round 3, night: Pip was caught · 👻 Round 4, night: Gina Gelato was caught · 🩺 Round 5, night: the Doctor saved someone · 🗳️ Round 5, vote: Nonna Rosa voted out (Mafia!). [iPad](round-41/ipad-r41-mafia-2-Fern-result.jpg) · [Sideways iPhone](round-41/iphone-r41-mafia-2-Pip-result.jpg) · [iPad](round-41/ipad-r41-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Waiting… |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Doctor | No | 🩺 Doctor · 👆 Tap who to vote out |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |
| Night | Eliminated player | No | 🔍 Detective · 👻 Ghost: watch |
| Vote | Eliminated player | No | 🔍 Detective · 👻 Ghost: watch |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-41/iphone-r41-mafia-1-Pip-eyes.jpg) · [Sideways iPhone](round-41/iphone-r41-mafia-2-Pip-eyes.jpg) · [iPad](round-41/ipad-r41-mafia-2-Ash-ghost-vote.jpg) · [Sideways iPhone](round-41/iphone-r41-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-41/ipad-r41-mafia-1-Ash-night-body.jpg) · [iPad](round-41/ipad-r41-mafia-1-Ash-vote-body.jpg) · [iPad](round-41/ipad-r41-mafia-1-Fern-night-body.jpg) · [iPad](round-41/ipad-r41-mafia-1-Fern-vote-body.jpg) · [iPad](round-41/ipad-r41-mafia-2-Ash-night-body.jpg) · [iPad](round-41/ipad-r41-mafia-2-Ash-vote-body.jpg) · [iPad](round-41/ipad-r41-mafia-2-Fern-night-body.jpg) · [iPad](round-41/ipad-r41-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-41/iphone-r41-mafia-1-Pip-vote-body.jpg) · [Sideways iPhone](round-41/iphone-r41-mafia-2-Pip-vote-body.jpg) · [iPad](round-41/ipad-r41-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The crowded SwiftShader run logged 12 WebGL context losses, 10 shader errors and 0 JavaScript page or HTTP errors. The independent horse, wardrobe and staircase replays kept the same game build. The rendering errors did not recur in those replays.

## Town routes and watcher

**Farm and stables.** Borrowed a paddock horse with a completed-lesson save, rode toward the trail on the movement controls, tried a moving jump and dismounted. The watcher recorded the rider and horse together. [iPad](round-41/ipad-r41-trail-mount-watch.jpg) · [Sideways iPhone](round-41/iphone-r41-trail-dismount.jpg) · [Sideways iPhone](round-41/iphone-r41-trail-ride-0.jpg) · [Sideways iPhone](round-41/iphone-r41-trail-ride-1.jpg) · [Sideways iPhone](round-41/iphone-r41-trail-ride-2.jpg) · [Sideways iPhone](round-41/iphone-r41-trail-ride-3.jpg) · [Sideways iPhone](round-41/iphone-r41-trail-ride-4.jpg) · [iPad](round-41/ipad-r41-trail-watch-0.jpg) · [iPad](round-41/ipad-r41-trail-watch-1.jpg) · [iPad](round-41/ipad-r41-trail-watch-2.jpg) · [iPad](round-41/ipad-r41-trail-watch-3.jpg) · [iPad](round-41/ipad-r41-trail-watch-4.jpg) · [iPad](round-41/ipad-r41-trail-jump-watch.jpg) · [Sideways iPhone](round-41/iphone-r41-trail-jump-player.jpg)

**Farm chores.** Collected a farm egg and milk, then earned 20 coins by selling them at the Market. [Sideways iPhone](round-41/iphone-r41-farm-chore-collect.jpg) · [Sideways iPhone](round-41/iphone-r41-farm-chore-milk.jpg) · [Sideways iPhone](round-41/iphone-r41-farm-chore-sold.jpg)

**Library.** Used the shelves, checked the Bookworm card, tried reading after closing and checked the seat from the watcher’s screen. [Sideways iPhone](round-41/iphone-r41-library-book-0.jpg) · [Sideways iPhone](round-41/iphone-r41-library-book-1.jpg) · [Sideways iPhone](round-41/iphone-r41-library-book-2.jpg) · [Sideways iPhone](round-41/iphone-r41-library-book-3.jpg) · [Sideways iPhone](round-41/iphone-r41-library-bookworm-ready.jpg) · [Sideways iPhone](round-41/iphone-r41-library-bookworm-reward.jpg) · [Sideways iPhone](round-41/iphone-r41-library-night-closed.jpg) · [iPad](round-41/ipad-r41-library-friend-seat.jpg)

**Café.** Bought a counter item and compared the shopper’s pose with the watcher’s view. [Sideways iPhone](round-41/iphone-r41-cafe-menu.jpg) · [Sideways iPhone](round-41/iphone-r41-cafe-receipt.jpg) · [iPad](round-41/ipad-r41-cafe-watcher.jpg)

**Bakery.** Bought a counter item and compared the shopper’s pose with the watcher’s view. [Sideways iPhone](round-41/iphone-r41-bakery-menu.jpg) · [Sideways iPhone](round-41/iphone-r41-bakery-receipt.jpg) · [iPad](round-41/ipad-r41-bakery-watcher.jpg)

**Ice Cream Shop.** Bought a counter item and compared the shopper’s pose with the watcher’s view. [Sideways iPhone](round-41/iphone-r41-icecream-menu.jpg) · [Sideways iPhone](round-41/iphone-r41-icecream-receipt.jpg) · [iPad](round-41/ipad-r41-icecream-watcher.jpg)

**Café row receipts.** Café cocoa cost 6 coins and added 1 to the bag, Bakery croissant cost 6 coins and added 1 to the bag, Ice Cream Shop icecream cost 12 coins and added 1 to the bag. [PC](round-41/pc-r41-retail-cafe-receipt.jpg) · [PC](round-41/pc-r41-retail-bakery-receipt.jpg) · [PC](round-41/pc-r41-retail-icecream-receipt.jpg)

**Clothes and wardrobe.** Bought a Cap, reopened the owned colour, equipped the cap at the shop mirror and returned to the shop. The watcher’s model showed the saved cap. [iPad](round-41/ipad-r41-clothes-cap-watcher.jpg) · [Sideways iPhone](round-41/iphone-r41-clothes-cap-mirror.jpg) · [Sideways iPhone](round-41/iphone-r41-clothes-cap-new.jpg) · [Sideways iPhone](round-41/iphone-r41-clothes-cap-owned.jpg)

**Home wardrobe.** Bought the blue cap. Saved it at the home wardrobe, opened the wardrobe again and cancelled a change to None. The saved blue cap stayed equipped. [Sideways iPhone](round-41/iphone-r41-wardrobe-cap-bought.jpg) · [Sideways iPhone](round-41/iphone-r41-wardrobe-cap-selected.jpg) · [Sideways iPhone](round-41/iphone-r41-wardrobe-cancel-keeps-cap.jpg) · [iPad](round-41/ipad-r41-wardrobe-cap-seen.jpg)

**Duck Dock.** Used bread at the lake dock and compared the shore view from the watcher. [iPad](round-41/ipad-r41-duck-fed-watcher.jpg) · [Sideways iPhone](round-41/iphone-r41-duck-fed.jpg)

**Duck Pond.** Fed the smaller town pond separately. The player used one piece of bread and both pages received the feeding event. [PC](round-41/pc-r41-little-pond-before.jpg) · [PC](round-41/pc-r41-little-pond-fed.jpg) · [iPad](round-41/ipad-r41-little-pond-watcher.jpg)

**Cozy Park.** The player took the slide while the watcher looked from the side. The day and winter-night views include the park fountain, paths and play equipment. [iPad](round-41/ipad-r41-park-slide-watcher.jpg) · [Sideways iPhone](round-41/iphone-r41-park-slide-rider.jpg)

**Pizza delivery.** Earned 40 coins for a delivery. The watcher stood beside the player at pickup. [Sideways iPhone](round-41/iphone-r41-pizza-picked-up.jpg) · [PC](round-41/pc-r41-pizza-held-watcher.jpg) · [Sideways iPhone](round-41/iphone-r41-pizza-wallet-after.jpg)

**Club bar.** [iPad](round-41/ipad-r41-bar-serve-1-watcher.jpg) · [iPad](round-41/ipad-r41-bar-serve-2-player.jpg) · [Sideways iPhone](round-41/iphone-r41-bar-serve-1-player.jpg) · [Sideways iPhone](round-41/iphone-r41-bar-serve-2-watcher.jpg)

**Darts.** [Sideways iPhone](round-41/iphone-r41-darts-coolmath-finish.jpg)

**Pet care.** [Sideways iPhone](round-41/iphone-r41-pet-care.jpg)

**Phone apps.** [Sideways iPhone](round-41/iphone-r41-phone-cal.jpg) · [Sideways iPhone](round-41/iphone-r41-phone-job.jpg) · [Sideways iPhone](round-41/iphone-r41-phone-map.jpg) · [Sideways iPhone](round-41/iphone-r41-phone-msg.jpg) · [Sideways iPhone](round-41/iphone-r41-phone-pets.jpg) · [Sideways iPhone](round-41/iphone-r41-phone-quest.jpg) · [Sideways iPhone](round-41/iphone-r41-phone-skills.jpg)

**Dance-off.** Joined and played a two-player song from the host’s disco floor and its guest copy. [Sideways iPhone](round-41/iphone-r41-dance-duet-result.jpg) · [iPad](round-41/ipad-r41-dance-duet-result.jpg)

**Side-on walk.** The watcher saw 0.42 rad alternating arm swing, 0.53 rad alternating leg swing, 3.4 cm of torso bob and up to 1.57 rad heading change. [View](round-41/r41-side-player-iphone.webm)

**Side-on townsfolk.** In 17 captured views, the visible gait had 0.44 rad arm swing, 0.55 rad leg swing and 3.2 cm of bob. [View](round-41/r41-side-townsfolk.webm)

**Side-on town friend.** In 17 captured views, the visible gait had 0.43 rad arm swing, 0.54 rad leg swing and 2.9 cm of bob. [View](round-41/r41-side-town-friend.webm)

## Confirmed new findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Riding lesson horse at `(-168.80, -99.90)` | Two pupils taking the lesson in the same presence interval can both mount the same lesson horse. Both stay mounted at the same spot after presence settles. The watcher sees overlapping horses and riders until one moves. Stan also charged a later pupil 100 coins and told them to tap the horse while the occupied horse offered no Get on action. | [PC](round-41/pc-r41-lesson-race-pc-iphone.jpg) · [Sideways iPhone](round-41/iphone-r41-lesson-race-pc-iphone.jpg) · [iPad](round-41/ipad-r41-lesson-race-pc-iphone.jpg) · [iPad](round-41/ipad-r41-lesson-race-separated-pc-iphone.jpg) · [iPad](round-41/ipad-r41-lesson-race-ipad-pc.jpg) · [PC](round-41/pc-r41-lesson-race-ipad-pc.jpg) · [Sideways iPhone](round-41/iphone-r41-lesson-race-ipad-pc.jpg) · [Sideways iPhone](round-41/iphone-r41-lesson-race-separated-ipad-pc.jpg) · [PC](round-41/pc-r41-lesson-wide-pc-ipad.jpg) · [iPad](round-41/ipad-r41-lesson-wide-pc-ipad.jpg) · [Sideways iPhone](round-41/iphone-r41-lesson-wide-pc-ipad.jpg) · [Sideways iPhone](round-41/iphone-r41-lesson-wide-separated-pc-ipad.jpg) · [Sideways iPhone](round-41/iphone-r41-lesson-new-pupil-offer-iphone.jpg) · [Sideways iPhone](round-41/iphone-r41-lesson-no-horse-iphone.jpg) · [iPad](round-41/ipad-r41-lesson-new-pupil-offer-ipad.jpg) · [iPad](round-41/ipad-r41-lesson-no-horse-ipad.jpg) |
| B01 | Scuff | 1 | Café cake case `(-3.30, -3.20)` | A dark opaque band fills the back of the transparent case. It competes with the food display from two normal approach angles. The transparent case itself remained in place in the paired diagnostic view. | [Sideways iPhone](round-41/iphone-r41-cafe-glass-normal-0.jpg) · [Sideways iPhone](round-41/iphone-r41-cafe-glass-without-ink-0.jpg) · [Sideways iPhone](round-41/iphone-r41-cafe-glass-normal-1.jpg) · [Sideways iPhone](round-41/iphone-r41-cafe-glass-without-ink-1.jpg) · [PC](round-41/pc-r41-cafe-glass-normal-0.jpg) · [PC](round-41/pc-r41-cafe-glass-without-ink-0.jpg) · [PC](round-41/pc-r41-cafe-glass-normal-1.jpg) · [PC](round-41/pc-r41-cafe-glass-without-ink-1.jpg) |
| B02 | Scuff | 1 | Farm paddock horse near `(-110.81, -108.94)` | The feeder sees the horse reach toward their hand and eat. A nearby friend sees the horse continue its previous animation while the feeder stands beside it. | [PC](round-41/pc-r41-hand-feed-player-pc-ipad.jpg) · [iPad](round-41/ipad-r41-hand-feed-watcher-pc-ipad.jpg) · [iPad](round-41/ipad-r41-hand-feed-watcher-later-pc-ipad.jpg) · [iPad](round-41/ipad-r41-hand-feed-player-ipad-iphone.jpg) · [Sideways iPhone](round-41/iphone-r41-hand-feed-watcher-ipad-iphone.jpg) · [Sideways iPhone](round-41/iphone-r41-hand-feed-watcher-later-ipad-iphone.jpg) |
| B03 | Scuff | 1 | Clothes Shop, mannequin `(3.20, 0.90)`, Ms. Stitch `(3.60, 1.25)` | The green mannequin stands partly inside Ms. Stitch. The two solids overlap by up to 13.8 cm on a horizontal slice. Their shoulders and bodies merge near the register. | [Sideways iPhone](round-41/iphone-r41-clothes-mannequin-stitch-0.jpg) · [Sideways iPhone](round-41/iphone-r41-clothes-mannequin-stitch-1.jpg) · [iPad](round-41/ipad-r41-clothes-mannequin-stitch-0.jpg) · [iPad](round-41/ipad-r41-clothes-mannequin-stitch-1.jpg) |

## Suggested fix order

1. **C01.** In `js/03-game.js`, `farmTargets` offers the common lesson horse to either client, `farmExtra` exempts lesson mounts from the same-horse rule and `farmActLesson` charges before checking availability. Give each lesson a distinct horse or settle a shared claim before charging and starting the guide.
2. **B01.** In `js/02-world.js`, `buildCafe` passes `ol:.015` to its transparent case. Use the same glass treatment as `glassCase` at the Bakery and Ice Cream Shop.
3. **B02.** In `js/03-game.js`, `farmHandFeed` sets a local `h.act`. Send its horse index, direction and start time through `farmStamp` so the watcher can play the same short animation.
4. **B03.** `js/02-world.js` places the mannequin in `buildClothesShop`, 0.53 m from Ms. Stitch’s stand point in `buildActors` in `js/03-game.js`. Move it clear of her pose and keep the path to the mirror open.

## Self-review

- **C01.** Replayed with independent device pairs and a third observer. After both mounts settled, moved one horse through normal input and captured the separated rigs. The occupied-horse payment check also repeated.
- **B01.** Compared normal PC and touch views with the same camera after removing only the 12 matching outline triangles in the diagnostic render. The clear glass retained opacity 0.35. The other shops’ fixes were already tracked in Round 38.
- **B02.** Repeated on two profiles and checked watcher pose twice during the six-second hand-feed. Round 27 B02 covered cow, hen and pig feeding.
- **B03.** Compared both approach angles on separate profiles. The ray test measured intersections of their opaque solid geometry and ignored the outline and name badge.
- The first dance test missed the knock at the door. A replay used the normal Knock and Come in controls from a confirmed doorstep and both players reached the duet result.

## Staircase check

The home, vet and apartment wall views are already tracked. Door 31 was reached from the Park Apartments’ third-floor hall.

| Destination | Profile | Top view | Evidence |
| --- | --- | --- | --- |
| Own home · floor 2 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-home-2-last-steps.jpg) · [Top](round-41/pc-r41-stairs-home-2-top.jpg) · [Arrival](round-41/pc-r41-stairs-home-2-arrival.jpg) |
| Own home · floor 3 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-home-3-last-steps.jpg) · [Top](round-41/pc-r41-stairs-home-3-top.jpg) · [Arrival](round-41/pc-r41-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-home-4-last-steps.jpg) · [Top](round-41/pc-r41-stairs-home-4-top.jpg) · [Arrival](round-41/pc-r41-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-home-5-last-steps.jpg) · [Top](round-41/pc-r41-stairs-home-5-top.jpg) · [Arrival](round-41/pc-r41-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-home-6-last-steps.jpg) · [Top](round-41/pc-r41-stairs-home-6-top.jpg) · [Arrival](round-41/pc-r41-stairs-home-6-arrival.jpg) |
| Vet · floor 2 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-vet-2-last-steps.jpg) · [Top](round-41/pc-r41-stairs-vet-2-top.jpg) · [Arrival](round-41/pc-r41-stairs-vet-2-arrival.jpg) |
| Apartments by the park · floor 2 | PC | Turns to a wall before fade | [Last Steps](round-41/pc-r41-stairs-apartments-2-last-steps.jpg) · [Top](round-41/pc-r41-stairs-apartments-2-top.jpg) · [Arrival](round-41/pc-r41-stairs-apartments-2-arrival.jpg) |
| Apartment building 1 · floor 2 | PC | Turns to a wall before fade | [Last Steps](round-41/pc-r41-stairs-apartments-ap1-2-last-steps.jpg) · [Top](round-41/pc-r41-stairs-apartments-ap1-2-top.jpg) · [Arrival](round-41/pc-r41-stairs-apartments-ap1-2-arrival.jpg) |
| Apartment building 1 · floor 3 | PC | Turns to a wall before fade | [Last Steps](round-41/pc-r41-stairs-apartments-ap1-3-last-steps.jpg) · [Top](round-41/pc-r41-stairs-apartments-ap1-3-top.jpg) · [Arrival](round-41/pc-r41-stairs-apartments-ap1-3-arrival.jpg) |
| Pet Shop 2 | PC | Open landing | [Last Steps](round-41/pc-r41-stairs-pet-shop-2-last-steps.jpg) · [Top](round-41/pc-r41-stairs-pet-shop-2-top.jpg) · [Arrival](round-41/pc-r41-stairs-pet-shop-2-arrival.jpg) |
| Friend’s house · floor 2 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-guest-home-2-last-steps.jpg) · [Top](round-41/pc-r41-stairs-guest-home-2-top.jpg) · [Arrival](round-41/pc-r41-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 3 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-guest-home-3-last-steps.jpg) · [Top](round-41/pc-r41-stairs-guest-home-3-top.jpg) · [Arrival](round-41/pc-r41-stairs-guest-home-3-arrival.jpg) |
| Friend’s house · floor 4 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-guest-home-4-last-steps.jpg) · [Top](round-41/pc-r41-stairs-guest-home-4-top.jpg) · [Arrival](round-41/pc-r41-stairs-guest-home-4-arrival.jpg) |
| Friend’s house · floor 5 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-guest-home-5-last-steps.jpg) · [Top](round-41/pc-r41-stairs-guest-home-5-top.jpg) · [Arrival](round-41/pc-r41-stairs-guest-home-5-arrival.jpg) |
| Friend’s house · floor 6 | PC | Wall and upstairs sign before fade | [Last Steps](round-41/pc-r41-stairs-guest-home-6-last-steps.jpg) · [Top](round-41/pc-r41-stairs-guest-home-6-top.jpg) · [Arrival](round-41/pc-r41-stairs-guest-home-6-arrival.jpg) |
| Own home · floor 2 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-home-2-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-home-2-top.jpg) · [Arrival](round-41/ipad-r41-stairs-home-2-arrival.jpg) |
| Own home · floor 3 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-home-3-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-home-3-top.jpg) · [Arrival](round-41/ipad-r41-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-home-4-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-home-4-top.jpg) · [Arrival](round-41/ipad-r41-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-home-5-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-home-5-top.jpg) · [Arrival](round-41/ipad-r41-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-home-6-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-home-6-top.jpg) · [Arrival](round-41/ipad-r41-stairs-home-6-arrival.jpg) |
| Vet · floor 2 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-vet-2-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-vet-2-top.jpg) · [Arrival](round-41/ipad-r41-stairs-vet-2-arrival.jpg) |
| Apartments by the park · floor 2 | iPad | Turns to a wall before fade | [Last Steps](round-41/ipad-r41-stairs-apartments-2-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-apartments-2-top.jpg) · [Arrival](round-41/ipad-r41-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 3 | iPad | Turns to a wall before fade | [Last Steps](round-41/ipad-r41-stairs-apartments-3-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-apartments-3-top.jpg) · [Arrival](round-41/ipad-r41-stairs-apartments-3-arrival.jpg) |
| Apartment building 1 · floor 2 | iPad | Turns to a wall before fade | [Last Steps](round-41/ipad-r41-stairs-apartments-ap1-2-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-apartments-ap1-2-top.jpg) · [Arrival](round-41/ipad-r41-stairs-apartments-ap1-2-arrival.jpg) |
| Apartment building 1 · floor 3 | iPad | Turns to a wall before fade | [Last Steps](round-41/ipad-r41-stairs-apartments-ap1-3-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-apartments-ap1-3-top.jpg) · [Arrival](round-41/ipad-r41-stairs-apartments-ap1-3-arrival.jpg) |
| Apartment building 2 · floor 2 | iPad | Turns to a wall before fade | [Last Steps](round-41/ipad-r41-stairs-apartments-ap2-2-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-apartments-ap2-2-top.jpg) · [Arrival](round-41/ipad-r41-stairs-apartments-ap2-2-arrival.jpg) |
| Apartment building 2 · floor 3 | iPad | Turns to a wall before fade | [Last Steps](round-41/ipad-r41-stairs-apartments-ap2-3-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-apartments-ap2-3-top.jpg) · [Arrival](round-41/ipad-r41-stairs-apartments-ap2-3-arrival.jpg) |
| Pet Shop 2 | iPad | Open landing | [Last Steps](round-41/ipad-r41-stairs-pet-shop-2-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-pet-shop-2-top.jpg) · [Arrival](round-41/ipad-r41-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | iPad | Open landing | [Last Steps](round-41/ipad-r41-stairs-pet-shop-3-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-pet-shop-3-top.jpg) · [Arrival](round-41/ipad-r41-stairs-pet-shop-3-arrival.jpg) |
| Friend’s house · floor 2 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-guest-home-2-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-guest-home-2-top.jpg) · [Arrival](round-41/ipad-r41-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 3 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-guest-home-3-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-guest-home-3-top.jpg) · [Arrival](round-41/ipad-r41-stairs-guest-home-3-arrival.jpg) |
| Friend’s house · floor 4 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-guest-home-4-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-guest-home-4-top.jpg) · [Arrival](round-41/ipad-r41-stairs-guest-home-4-arrival.jpg) |
| Friend’s house · floor 5 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-guest-home-5-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-guest-home-5-top.jpg) · [Arrival](round-41/ipad-r41-stairs-guest-home-5-arrival.jpg) |
| Friend’s house · floor 6 | iPad | Wall and upstairs sign before fade | [Last Steps](round-41/ipad-r41-stairs-guest-home-6-last-steps.jpg) · [Top](round-41/ipad-r41-stairs-guest-home-6-top.jpg) · [Arrival](round-41/ipad-r41-stairs-guest-home-6-arrival.jpg) |
| Apartments by the park · floor 3 | PC | Turns to a wall before fade | [Last Steps](round-41/pc-r41-stairs-apartments-3-last-steps.jpg) · [Top](round-41/pc-r41-stairs-apartments-3-top.jpg) · [Arrival](round-41/pc-r41-stairs-apartments-3-arrival.jpg) |
| Apartment building 2 · floor 2 | PC | Turns to a wall before fade | [Last Steps](round-41/pc-r41-stairs-apartments-ap2-2-last-steps.jpg) · [Top](round-41/pc-r41-stairs-apartments-ap2-2-top.jpg) · [Arrival](round-41/pc-r41-stairs-apartments-ap2-2-arrival.jpg) |
| Apartment building 2 · floor 3 | PC | Turns to a wall before fade | [Last Steps](round-41/pc-r41-stairs-apartments-ap2-3-last-steps.jpg) · [Top](round-41/pc-r41-stairs-apartments-ap2-3-top.jpg) · [Arrival](round-41/pc-r41-stairs-apartments-ap2-3-arrival.jpg) |
| Pet Shop 3 | PC | Open landing | [Last Steps](round-41/pc-r41-stairs-pet-shop-3-last-steps.jpg) · [Top](round-41/pc-r41-stairs-pet-shop-3-top.jpg) · [Arrival](round-41/pc-r41-stairs-pet-shop-3-arrival.jpg) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores in the main pass. Rows marked Isolated used a single timing profile in a separate pass. These are software-renderer measurements. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Stables Yard | PC | 1.06 | 5.68 | 6 | 64,824 | 294 | 28 | [View](round-41/pc-perf-r41-stables-yard.jpg) |
| Stables Stall Row | PC | 1.17 | 5.15 | 6 | 61,088 | 118 | 28 | [View](round-41/pc-perf-r41-stables-stall-row.jpg) |
| Farm Cow Sheep Trough | PC | 1.12 | 5.37 | 6 | 145,176 | 148 | 30 | [View](round-41/pc-perf-r41-farm-cow-sheep-trough.jpg) |
| Jump Field | PC | 2.08 | 5.28 | 11 | 48,220 | 21 | 30 | [View](round-41/pc-perf-r41-jump-field.jpg) |
| Library Entry | PC | 0.98 | 6.15 | 6 | 23,150 | 27 | 32 | [View](round-41/pc-perf-r41-library-entry.jpg) |
| Library West Table | PC | 1.35 | 5.17 | 7 | 21,432 | 41 | 33 | [View](round-41/pc-perf-r41-library-west-table.jpg) |
| Cafe Counter Plates | PC | 1.64 | 5.50 | 9 | 6,480 | 30 | 37 | [View](round-41/pc-perf-r41-cafe-counter-plates.jpg) |
| Bakery Counter Trays | PC | 1.63 | 5.52 | 9 | 4,632 | 31 | 40 | [View](round-41/pc-perf-r41-bakery-counter-trays.jpg) |
| Icecream Glass Tubs | PC | 1.63 | 5.52 | 9 | 4,172 | 29 | 43 | [View](round-41/pc-perf-r41-icecream-glass-tubs.jpg) |
| Clothes Dresses | PC | 1.54 | 5.18 | 8 | 13,276 | 38 | 44 | [View](round-41/pc-perf-r41-clothes-dresses.jpg) |
| Wardrobe Corner | PC | 1.95 | 5.12 | 10 | 5,210 | 61 | 47 | [View](round-41/pc-perf-r41-wardrobe-corner.jpg) |
| Duck Pond Dock | PC | 0.72 | 5.58 | 4 | 62,106 | 30 | 47 | [View](round-41/pc-perf-r41-duck-pond-dock.jpg) |
| Cozy Park Fountain North | PC | 0.32 | 9.43 | 3 | 277,748 | 252 | 54 | [View](round-41/pc-perf-r41-cozy-park-fountain-north.jpg) |
| Club Mafia Table | PC | 0.52 | 5.72 | 3 | 37,356 | 379 | 69 | [View](round-41/pc-perf-r41-club-mafia-table.jpg) |
| Trail West | iPad | 1.09 | 6.45 | 7 | 46,382 | 20 | 27 | [View](round-41/ipad-perf-r41-trail-west.jpg) |
| Farm Paddock Fence | iPad | 0.35 | 5.68 | 2 | 97,372 | 424 | 29 | [View](round-41/ipad-perf-r41-farm-paddock-fence.jpg) |
| Library Reading Corner | iPad | 0.48 | 6.28 | 3 | 12,476 | 15 | 30 | [View](round-41/ipad-perf-r41-library-reading-corner.jpg) |
| Cafe Entry | iPad | 0.52 | 5.77 | 3 | 10,528 | 29 | 34 | [View](round-41/ipad-perf-r41-cafe-entry.jpg) |
| Clothes Mirror | iPad | 1.55 | 5.15 | 8 | 3,124 | 13 | 36 | [View](round-41/ipad-perf-r41-clothes-mirror.jpg) |
| Duck Pond Dock Tip | iPad | 0.77 | 5.20 | 4 | 42,992 | 23 | 36 | [View](round-41/ipad-perf-r41-duck-pond-dock-tip.jpg) |
| Cozy Park Slide Entry | iPad | 0.24 | 8.43 | 2 | 150,200 | 66 | 39 | [View](round-41/ipad-perf-r41-cozy-park-slide-entry.jpg) |
| Club Darts | iPad | 0.6 | 6.68 | 4 | 2,376 | 20 | 43 | [View](round-41/ipad-perf-r41-club-darts.jpg) |
| Farm Riding Gate | Sideways iPhone | 0.79 | 5.07 | 4 | 55,766 | 65 | 30 | [View](round-41/iphone-perf-r41-farm-riding-gate.jpg) |
| Stables Night Eaves | Sideways iPhone | 0.2 | 9.97 | 2 | 54,381 | 126 | 30 | [View](round-41/iphone-perf-r41-stables-night-eaves.jpg) |
| Library East Shelves | Sideways iPhone | 0.49 | 6.12 | 3 | 6,446 | 21 | 32 | [View](round-41/iphone-perf-r41-library-east-shelves.jpg) |
| Bakery Entrance | Sideways iPhone | 0.27 | 7.45 | 2 | 7,888 | 30 | 35 | [View](round-41/iphone-perf-r41-bakery-entrance.jpg) |
| Icecream Booth | Sideways iPhone | 1.32 | 6.08 | 8 | 4,624 | 16 | 36 | [View](round-41/iphone-perf-r41-icecream-booth.jpg) |
| Clothes Register | Sideways iPhone | 0.14 | 14.23 | 2 | 5,626 | 43 | 39 | [View](round-41/iphone-perf-r41-clothes-register.jpg) |
| Duck Pond Shore | Sideways iPhone | 0.17 | 11.58 | 2 | 68,948 | 35 | 40 | [View](round-41/iphone-perf-r41-duck-pond-shore.jpg) |
| Cozy Park Swing Side | Sideways iPhone | 0.12 | 8.53 | 1 | 355,040 | 200 | 48 | [View](round-41/iphone-perf-r41-cozy-park-swing-side.jpg) |
| Club Back Bar | Sideways iPhone | 0.78 | 5.13 | 4 | 35,406 | 118 | 64 | [View](round-41/iphone-perf-r41-club-back-bar.jpg) |
| Little Duck Pond Path | Sideways iPhone | 0.08 | 39.97 | 3 | 319,514 | 228 | 56 | [View](round-41/iphone-perf-r41-little-duck-pond-path.jpg) |
| Little Duck Pond Bench | iPad | 0.16 | 6.28 | 1 | 179,777 | 99 | 39 | [View](round-41/ipad-perf-r41-little-duck-pond-bench.jpg) |
| Stables Yard Isolated | PC | 0.63 | 6.30 | 4 | 64,508 | 287 | 28 | [View](round-41/pc-perf-r41-stables-yard-isolated.jpg) |
| Library Entry Isolated | PC | 1.47 | 5.45 | 8 | 25,222 | 27 | 30 | [View](round-41/pc-perf-r41-library-entry-isolated.jpg) |
| Little Duck Pond Path Isolated | PC | 0.19 | 10.43 | 2 | 294,010 | 217 | 46 | [View](round-41/pc-perf-r41-little-duck-pond-path-isolated.jpg) |
| Cozy Park Fountain North Isolated | PC | 0.37 | 8.08 | 3 | 275,412 | 262 | 53 | [View](round-41/pc-perf-r41-cozy-park-fountain-north-isolated.jpg) |
| Home Dance Active | Sideways iPhone | 1.24 | 5.65 | 7 | 8,376 | 97 | 40 | [View](round-41/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Cozy Park Swing Side** on Sideways iPhone, with **355,040 triangles and 200 draws**. [Heaviest view](round-41/iphone-perf-r41-cozy-park-swing-side.jpg)

The three slowest software-rendered samples were Little Duck Pond Path (Sideways iPhone, 0.08 FPS), Cozy Park Swing Side (Sideways iPhone, 0.12 FPS), Clothes Register (Sideways iPhone, 0.14 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

### Geometry candidates

- **Farm and stables.** Keep horse silhouettes during the ride. Compare round pieces that remain small on screen, sections of the fence facing away and distant props. Keep the shadow count separate from the main draw.
- **Library and café row.** Shelf sides sharing the same wall and mating faces under counters are candidates for removal. Keep price boards, food silhouettes and glass legible up close.
- **Clothes Shop and wardrobe.** Focus on repeated hanger hooks and distant fixtures. Compare the preview head and accessory silhouette before reducing any close-up model.
- **Duck Pond and Cozy Park.** Split repeated shore and path scenery into shorter sections. Keep the land–water edge, duck outlines and slide profile in the comparisons.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Stables Yard · PC · 64,824 triangles</summary>

View `city` (-112.96, -106.94) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 25,610 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-stables-yard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,248 | 1 | 5,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 3,164 | 1 | 3,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 2,916 | 1 | 2,916 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 2,916 | 1 | 2,916 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Stables Stall Row · PC · 61,088 triangles</summary>

View `city` (-116.58, -116.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 30,908 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-stables-stall-row.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 1,644 | 1 | 1,644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,628 | 1 | 1,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Cow Sheep Trough · PC · 145,176 triangles</summary>

View `city` (-136.25, -106.18) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 34,410 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-farm-cow-sheep-trough.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 21,782 | 1 | 21,782 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 42 · baked mesh | 96.92 × 20.14 × 57.63 | 5,844 | 1 | 5,844 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 42 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Jump Field · PC · 48,220 triangles</summary>

View `city` (-178.00, -102.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,206 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-jump-field.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 3,774 | 1 | 3,774 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 2,926 | 1 | 2,926 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 42 · baked mesh | 45.88 × 11.38 × 52.13 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library Entry · PC · 23,150 triangles</summary>

View `library` (0.70, 3.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,632 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-library-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / bookcase scene group · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLibrary / bookcase scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Library West Table · PC · 21,432 triangles</summary>

View `library` (-2.30, 0.57) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 13,068 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-library-west-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 9,376 | 1 | 9,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,912 | 1 | 8,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Cafe Counter Plates · PC · 6,480 triangles</summary>

View `cafe` (1.48, -1.87) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,198 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-cafe-counter-plates.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / buildFurn, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,858 | 1 | 2,858 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / buildFurn, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,206 | 1 | 2,206 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / buildFurn, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Bakery Counter Trays · PC · 4,632 triangles</summary>

View `bakery` (-0.12, -1.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-bakery-counter-trays.jpg)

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
<summary>Icecream Glass Tubs · PC · 4,172 triangles</summary>

View `icecream` (1.54, -1.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-icecream-glass-tubs.jpg)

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
<summary>Clothes Dresses · PC · 13,276 triangles</summary>

View `clothes` (-2.95, 1.49) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,092 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-clothes-dresses.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 2 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 2 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 2 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Wardrobe Corner · PC · 5,210 triangles</summary>

View `home` (2.45, 2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,370 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-41/pc-perf-r41-wardrobe-corner.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | homeShell / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | homeShell / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Duck Pond Dock · PC · 62,106 triangles</summary>

View `city` (63.90, 63.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,716 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-duck-pond-dock.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,548 | 1 | 5,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,326 | 1 | 5,326 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 24.41 × 9.27 × 81.93 | 1,628 | 1 | 1,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Fountain North · PC · 277,748 triangles</summary>

View `city` (-23.70, 9.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 172,531 shadow-caster triangles. 19 transparent or glow meshes with 776 triangles. [Screenshot](round-41/pc-perf-r41-cozy-park-fountain-north.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 10,692 | 1 | 10,692 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 10,692 | 1 | 10,692 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Mafia Table · PC · 37,356 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,144 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-41/pc-perf-r41-club-mafia-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Trail West · iPad · 46,382 triangles</summary>

View `city` (-184.00, -113.90) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,182 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/ipad-perf-r41-trail-west.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 6,562 | 1 | 6,562 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 6,562 | 1 | 6,562 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 3,480 | 1 | 3,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 42 · baked mesh | 45.88 × 11.38 × 52.13 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Paddock Fence · iPad · 97,372 triangles</summary>

View `city` (-109.70, -105.65) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,448 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-41/ipad-perf-r41-farm-paddock-fence.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,504 | 1 | 5,504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,294 | 1 | 3,294 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Library Reading Corner · iPad · 12,476 triangles</summary>

View `library` (-2.50, 1.62) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,580 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/ipad-perf-r41-library-reading-corner.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 6,568 | 1 | 6,568 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 5,156 | 1 | 5,156 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Cafe Entry · iPad · 10,528 triangles</summary>

View `cafe` (-0.90, 2.55) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,058 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/ipad-perf-r41-cafe-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / buildFurn, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 4,918 | 1 | 4,918 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / buildFurn, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 4,026 | 1 | 4,026 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / buildFurn, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe / buildFurn, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe / buildFurn, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Clothes Mirror · iPad · 3,124 triangles</summary>

View `clothes` (3.92, 0.10) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 516 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/ipad-perf-r41-clothes-mirror.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | clothes root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Duck Pond Dock Tip · iPad · 42,992 triangles</summary>

View `city` (67.20, 67.10) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,268 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-41/ipad-perf-r41-duck-pond-dock-tip.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 10,257 | 1 | 10,257 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 10,257 | 1 | 10,257 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 3,392 | 1 | 3,392 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 2,796 | 1 | 2,796 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 42 · baked mesh | 96.64 × 9.61 × 32.26 | 1,406 | 1 | 1,406 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 42 · baked mesh | 24.41 × 9.27 × 81.93 | 1,222 | 1 | 1,222 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 23.95 × 9.00 × 28.19 | 962 | 1 | 962 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Slide Entry · iPad · 150,200 triangles</summary>

View `city` (-39.00, 29.30) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 120,503 shadow-caster triangles. 9 transparent or glow meshes with 838 triangles. [Screenshot](round-41/ipad-perf-r41-cozy-park-slide-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 10,805 | 1 | 10,805 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 10,805 | 1 | 10,805 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,600 | 1 | 9,600 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 9,232 | 1 | 9,232 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 8,660 | 1 | 8,660 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 8,438 | 1 | 8,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 26.12 × 4.79 × 30.04 | 6,464 | 1 | 6,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts · iPad · 2,376 triangles</summary>

View `mafia` (8.80, -7.12) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-41/ipad-perf-r41-club-darts.jpg)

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
<summary>Farm Riding Gate · Sideways iPhone · 55,766 triangles</summary>

View `city` (-167.05, -97.42) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,358 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/iphone-perf-r41-farm-riding-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 7,858 | 1 | 7,858 | Use fewer segments on far hill and tree silhouettes. |
| 4 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 3,774 | 1 | 3,774 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 45.88 × 11.38 × 52.13 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables Night Eaves · Sideways iPhone · 54,381 triangles</summary>

View `city` (-118.00, -113.70) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 22,234 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-41/iphone-perf-r41-stables-night-eaves.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 2,916 | 1 | 2,916 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 2,916 | 1 | 2,916 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 1,644 | 1 | 1,644 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library East Shelves · Sideways iPhone · 6,446 triangles</summary>

View `library` (4.30, 0.42) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,196 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/iphone-perf-r41-library-east-shelves.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 2,416 | 1 | 2,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 2,240 | 1 | 2,240 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ms. Page / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Page / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Page / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Page / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Bakery Entrance · Sideways iPhone · 7,888 triangles</summary>

View `bakery` (0.80, 2.95) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,128 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/iphone-perf-r41-bakery-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,456 | 1 | 3,456 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,328 | 1 | 2,328 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery / glassCase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Crumb / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Icecream Booth · Sideways iPhone · 4,624 triangles</summary>

View `icecream` (-1.65, 1.25) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,190 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/iphone-perf-r41-icecream-booth.jpg)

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
<summary>Clothes Register · Sideways iPhone · 5,626 triangles</summary>

View `clothes` (2.04, 2.10) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,916 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/iphone-perf-r41-clothes-register.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop scene group · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Duck Pond Shore · Sideways iPhone · 68,948 triangles</summary>

View `city` (61.40, 62.25) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,728 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-41/iphone-perf-r41-duck-pond-shore.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,434 | 1 | 12,434 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,548 | 1 | 5,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,326 | 1 | 5,326 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 3,036 | 1 | 3,036 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 2,686 | 1 | 2,686 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Swing Side · Sideways iPhone · 355,040 triangles</summary>

View `city` (-26.80, 35.18) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 182,117 shadow-caster triangles. 5 transparent or glow meshes with 862 triangles. [Screenshot](round-41/iphone-perf-r41-cozy-park-swing-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 25,022 | 1 | 25,022 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 24,374 | 1 | 24,374 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,116 | 1 | 10,116 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 9,942 | 1 | 9,942 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 9,938 | 1 | 9,938 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Club Back Bar · Sideways iPhone · 35,406 triangles</summary>

View `mafia` (8.55, 0.80) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,432 shadow-caster triangles. 4 transparent or glow meshes with 8 triangles. [Screenshot](round-41/iphone-perf-r41-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 10,640 | 1 | 10,640 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,284 | 1 | 8,284 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Little Duck Pond Path · Sideways iPhone · 319,514 triangles</summary>

View `city` (34.55, -39.90) at 21:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 194,300 shadow-caster triangles. 7 transparent or glow meshes with 844 triangles. [Screenshot](round-41/iphone-perf-r41-little-duck-pond-path.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 14,176 | 1 | 14,176 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 14,176 | 1 | 14,176 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 10,020 | 1 | 10,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 9,456 | 1 | 9,456 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Little Duck Pond Bench · iPad · 179,777 triangles</summary>

View `city` (32.60, -36.24) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 115,734 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/ipad-perf-r41-little-duck-pond-bench.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 22,106 | 1 | 22,106 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 22,106 | 1 | 22,106 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,284 | 1 | 9,284 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,944 | 1 | 8,944 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 30.03 × 5.34 × 34.18 | 7,638 | 1 | 7,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 7,446 | 1 | 7,446 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 7,352 | 1 | 7,352 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.61 × 30.69 | 7,016 | 1 | 7,016 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables Yard Isolated · PC · 64,508 triangles</summary>

View `city` (-113.00, -107.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 25,446 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-stables-yard-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,248 | 1 | 5,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 3,164 | 1 | 3,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 2,916 | 1 | 2,916 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 2,916 | 1 | 2,916 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Library Entry Isolated · PC · 25,222 triangles</summary>

View `library` (0.70, 3.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,668 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-41/pc-perf-r41-library-entry-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildLibrary / bookcase scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildLibrary / bookcase scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Little Duck Pond Path Isolated · PC · 294,010 triangles</summary>

View `city` (34.55, -39.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 186,573 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-41/pc-perf-r41-little-duck-pond-path-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 14,176 | 1 | 14,176 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 14,176 | 1 | 14,176 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Cozy Park Fountain North Isolated · PC · 275,412 triangles</summary>

View `city` (-23.70, 9.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 170,791 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-41/pc-perf-r41-cozy-park-fountain-north-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 10,692 | 1 | 10,692 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 10,692 | 1 | 10,692 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:58. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-41/iphone-perf-r39-home-dance-active.jpg)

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

68 day views and 70 winter-night views.

| View | Day | Night |
| --- | --- | --- |
| Bakery Ceiling | [Day](round-41/pc-r41-walk-bakery-ceiling-day.jpg) | [Night](round-41/pc-r41-walk-bakery-ceiling-night.jpg) |
| Bakery Counter Trays | [Day](round-41/pc-r41-walk-bakery-counter-trays-day.jpg) | [Night](round-41/pc-r41-walk-bakery-counter-trays-night.jpg) |
| Bakery Display Shelves | [Day](round-41/pc-r41-walk-bakery-display-shelves-day.jpg) | [Night](round-41/pc-r41-walk-bakery-display-shelves-night.jpg) |
| Bakery Entrance | [Day](round-41/pc-r41-walk-bakery-entrance-day.jpg) | [Night](round-41/pc-r41-walk-bakery-entrance-night.jpg) |
| Cafe Ceiling | [Day](round-41/pc-r41-walk-cafe-ceiling-day.jpg) | [Night](round-41/pc-r41-walk-cafe-ceiling-night.jpg) |
| Cafe Counter Plates | [Day](round-41/pc-r41-walk-cafe-counter-plates-day.jpg) | [Night](round-41/pc-r41-walk-cafe-counter-plates-night.jpg) |
| Cafe Entry | [Day](round-41/pc-r41-walk-cafe-entry-day.jpg) | [Night](round-41/pc-r41-walk-cafe-entry-night.jpg) |
| Cafe Row Street | [Day](round-41/pc-r41-walk-cafe-row-street-day.jpg) | [Night](round-41/pc-r41-walk-cafe-row-street-night.jpg) |
| Cafe Tables | [Day](round-41/pc-r41-walk-cafe-tables-day.jpg) | [Night](round-41/pc-r41-walk-cafe-tables-night.jpg) |
| Clothes Ceiling | [Day](round-41/pc-r41-walk-clothes-ceiling-day.jpg) | [Night](round-41/pc-r41-walk-clothes-ceiling-night.jpg) |
| Clothes Counter | [Day](round-41/pc-r41-walk-clothes-counter-day.jpg) | [Night](round-41/pc-r41-walk-clothes-counter-night.jpg) |
| Clothes Dresses | [Day](round-41/pc-r41-walk-clothes-dresses-day.jpg) | [Night](round-41/pc-r41-walk-clothes-dresses-night.jpg) |
| Clothes Edgelit | [Day](round-41/pc-r41-walk-clothes-edgelit-day.jpg) | [Night](round-41/pc-r41-walk-clothes-edgelit-night.jpg) |
| Clothes Folded Display | [Day](round-41/pc-r41-walk-clothes-folded-display-day.jpg) | [Night](round-41/pc-r41-walk-clothes-folded-display-night.jpg) |
| Clothes Mannequin East | [Day](round-41/pc-r41-walk-clothes-mannequin-east-day.jpg) | [Night](round-41/pc-r41-walk-clothes-mannequin-east-night.jpg) |
| Clothes Mirror | [Day](round-41/pc-r41-walk-clothes-mirror-day.jpg) | [Night](round-41/pc-r41-walk-clothes-mirror-night.jpg) |
| Clothes Racks | [Day](round-41/pc-r41-walk-clothes-racks-day.jpg) | [Night](round-41/pc-r41-walk-clothes-racks-night.jpg) |
| Clothes Rear | [Day](round-41/pc-r41-walk-clothes-rear-day.jpg) | [Night](round-41/pc-r41-walk-clothes-rear-night.jpg) |
| Clothes Register | [Day](round-41/pc-r41-walk-clothes-register-day.jpg) | [Night](round-41/pc-r41-walk-clothes-register-night.jpg) |
| Clothes Vanity | [Day](round-41/pc-r41-walk-clothes-vanity-day.jpg) | [Night](round-41/pc-r41-walk-clothes-vanity-night.jpg) |
| Club Back Bar | [Day](round-41/pc-r41-walk-club-back-bar-day.jpg) | [Night](round-41/pc-r41-walk-club-back-bar-night.jpg) |
| Club Darts | [Day](round-41/pc-r41-walk-club-darts-day.jpg) | [Night](round-41/pc-r41-walk-club-darts-night.jpg) |
| Club Mafia Table | [Day](round-41/pc-r41-walk-club-mafia-table-day.jpg) | [Night](round-41/pc-r41-walk-club-mafia-table-night.jpg) |
| Club Round Table | [Day](round-41/pc-r41-walk-club-round-table-day.jpg) | [Night](round-41/pc-r41-walk-club-round-table-night.jpg) |
| Cozy Park Bus Crossing | [Day](round-41/pc-r41-walk-cozy-park-bus-crossing-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-bus-crossing-night.jpg) |
| Cozy Park Entry | [Day](round-41/pc-r41-walk-cozy-park-entry-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-entry-night.jpg) |
| Cozy Park Fountain North | [Day](round-41/pc-r41-walk-cozy-park-fountain-north-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-fountain-north-night.jpg) |
| Cozy Park Fountain South | [Day](round-41/pc-r41-walk-cozy-park-fountain-south-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-fountain-south-night.jpg) |
| Cozy Park Path West | [Day](round-41/pc-r41-walk-cozy-park-path-west-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-path-west-night.jpg) |
| Cozy Park Pet Show | [Day](round-41/pc-r41-walk-cozy-park-pet-show-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-pet-show-night.jpg) |
| Cozy Park Slide Entry | [Day](round-41/pc-r41-walk-cozy-park-slide-entry-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-slide-entry-night.jpg) |
| Cozy Park Slide Foot | [Day](round-41/pc-r41-walk-cozy-park-slide-foot-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-slide-foot-night.jpg) |
| Cozy Park Swing Side | [Day](round-41/pc-r41-walk-cozy-park-swing-side-day.jpg) | [Night](round-41/pc-r41-walk-cozy-park-swing-side-night.jpg) |
| Duck Pond Dock | [Day](round-41/pc-r41-walk-duck-pond-dock-day.jpg) | [Night](round-41/pc-r41-walk-duck-pond-dock-night.jpg) |
| Duck Pond Dock Tip | [Day](round-41/pc-r41-walk-duck-pond-dock-tip-day.jpg) | [Night](round-41/pc-r41-walk-duck-pond-dock-tip-night.jpg) |
| Duck Pond Low Side | [Day](round-41/pc-r41-walk-duck-pond-low-side-day.jpg) | [Night](round-41/pc-r41-walk-duck-pond-low-side-night.jpg) |
| Duck Pond Path | [Day](round-41/pc-r41-walk-duck-pond-path-day.jpg) | [Night](round-41/pc-r41-walk-duck-pond-path-night.jpg) |
| Duck Pond Return View | [Day](round-41/pc-r41-walk-duck-pond-return-view-day.jpg) | [Night](round-41/pc-r41-walk-duck-pond-return-view-night.jpg) |
| Duck Pond Shore | [Day](round-41/pc-r41-walk-duck-pond-shore-day.jpg) | [Night](round-41/pc-r41-walk-duck-pond-shore-night.jpg) |
| Farm Cow Sheep Trough | [Day](round-41/pc-r41-walk-farm-cow-sheep-trough-day.jpg) | [Night](round-41/pc-r41-walk-farm-cow-sheep-trough-night.jpg) |
| Farm Hens Close | [Day](round-41/pc-r41-walk-farm-hens-close-day.jpg) | [Night](round-41/pc-r41-walk-farm-hens-close-night.jpg) |
| Farm Paddock Fence | — | [Night](round-41/pc-r41-walk-farm-paddock-fence-night.jpg) |
| Farm Pigs Yard | [Day](round-41/pc-r41-walk-farm-pigs-yard-day.jpg) | [Night](round-41/pc-r41-walk-farm-pigs-yard-night.jpg) |
| Farm Riding Gate | [Day](round-41/pc-r41-walk-farm-riding-gate-day.jpg) | [Night](round-41/pc-r41-walk-farm-riding-gate-night.jpg) |
| Farm Shop Approach | [Day](round-41/pc-r41-walk-farm-shop-approach-day.jpg) | [Night](round-41/pc-r41-walk-farm-shop-approach-night.jpg) |
| Farm Village Turn | [Day](round-41/pc-r41-walk-farm-village-turn-day.jpg) | [Night](round-41/pc-r41-walk-farm-village-turn-night.jpg) |
| Icecream Booth | [Day](round-41/pc-r41-walk-icecream-booth-day.jpg) | [Night](round-41/pc-r41-walk-icecream-booth-night.jpg) |
| Icecream Ceiling | [Day](round-41/pc-r41-walk-icecream-ceiling-day.jpg) | [Night](round-41/pc-r41-walk-icecream-ceiling-night.jpg) |
| Icecream Entrance | [Day](round-41/pc-r41-walk-icecream-entrance-day.jpg) | [Night](round-41/pc-r41-walk-icecream-entrance-night.jpg) |
| Icecream Glass Tubs | [Day](round-41/pc-r41-walk-icecream-glass-tubs-day.jpg) | [Night](round-41/pc-r41-walk-icecream-glass-tubs-night.jpg) |
| Jump Field | [Day](round-41/pc-r41-walk-jump-field-day.jpg) | [Night](round-41/pc-r41-walk-jump-field-night.jpg) |
| Library Back East | [Day](round-41/pc-r41-walk-library-back-east-day.jpg) | [Night](round-41/pc-r41-walk-library-back-east-night.jpg) |
| Library Beanbags | [Day](round-41/pc-r41-walk-library-beanbags-day.jpg) | [Night](round-41/pc-r41-walk-library-beanbags-night.jpg) |
| Library Ceiling | [Day](round-41/pc-r41-walk-library-ceiling-day.jpg) | [Night](round-41/pc-r41-walk-library-ceiling-night.jpg) |
| Library East Shelves | [Day](round-41/pc-r41-walk-library-east-shelves-day.jpg) | [Night](round-41/pc-r41-walk-library-east-shelves-night.jpg) |
| Library Entry | [Day](round-41/pc-r41-walk-library-entry-day.jpg) | [Night](round-41/pc-r41-walk-library-entry-night.jpg) |
| Library Exit | [Day](round-41/pc-r41-walk-library-exit-day.jpg) | [Night](round-41/pc-r41-walk-library-exit-night.jpg) |
| Library Front East | [Day](round-41/pc-r41-walk-library-front-east-day.jpg) | [Night](round-41/pc-r41-walk-library-front-east-night.jpg) |
| Library Reading Corner | [Day](round-41/pc-r41-walk-library-reading-corner-day.jpg) | [Night](round-41/pc-r41-walk-library-reading-corner-night.jpg) |
| Library Table East | [Day](round-41/pc-r41-walk-library-table-east-day.jpg) | [Night](round-41/pc-r41-walk-library-table-east-night.jpg) |
| Library Table West | [Day](round-41/pc-r41-walk-library-table-west-day.jpg) | [Night](round-41/pc-r41-walk-library-table-west-night.jpg) |
| Library West | [Day](round-41/pc-r41-walk-library-west-day.jpg) | [Night](round-41/pc-r41-walk-library-west-night.jpg) |
| Library West Table | [Day](round-41/pc-r41-walk-library-west-table-day.jpg) | [Night](round-41/pc-r41-walk-library-west-table-night.jpg) |
| Stables Foal | [Day](round-41/pc-r41-walk-stables-foal-day.jpg) | [Night](round-41/pc-r41-walk-stables-foal-night.jpg) |
| Stables Night Eaves | [Day](round-41/pc-r41-walk-stables-night-eaves-day.jpg) | [Night](round-41/pc-r41-walk-stables-night-eaves-night.jpg) |
| Stables Stall Row | — | [Night](round-41/pc-r41-walk-stables-stall-row-night.jpg) |
| Stables Yard | [Day](round-41/pc-r41-walk-stables-yard-day.jpg) | [Night](round-41/pc-r41-walk-stables-yard-night.jpg) |
| Trail South | [Day](round-41/pc-r41-walk-trail-south-day.jpg) | [Night](round-41/pc-r41-walk-trail-south-night.jpg) |
| Trail West | [Day](round-41/pc-r41-walk-trail-west-day.jpg) | [Night](round-41/pc-r41-walk-trail-west-night.jpg) |
| Wardrobe Corner | [Day](round-41/pc-r41-walk-wardrobe-corner-day.jpg) | [Night](round-41/pc-r41-walk-wardrobe-corner-night.jpg) |

Additional views from the Duck Pond path, bench and flowers. [iPad](round-41/ipad-r41-little-pond-bench-day.jpg) · [iPad](round-41/ipad-r41-little-pond-flowers-day.jpg) · [iPad](round-41/ipad-r41-little-pond-path-day.jpg) · [iPad](round-41/ipad-r41-little-pond-bench-night.jpg) · [iPad](round-41/ipad-r41-little-pond-flowers-night.jpg) · [iPad](round-41/ipad-r41-little-pond-path-night.jpg)
