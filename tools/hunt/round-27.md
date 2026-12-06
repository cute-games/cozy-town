# Cozy Town bug hunt · Round 27

The initial test checkout was `ed6b066` on `claude/hunt-fixes`, build **2026120606**. The first fetch of `origin/main` returned `d80b5aa` (2026120516). `tools/hunt/HANDLED.md` and the commits after build 2026120605 were reviewed. The round 26 fixes are recorded in `ed6b066`. The delayed duet stars fix is in `a48756a`.

The fetch advanced first to `ccf45ea`, which updated the hunt records, and then to `5e17112`, still build **2026120606**. The second update changed the root page’s asset version strings and rebuilt the separately hosted `dance-test` copy. The root `js/` and `css/` source files are byte-identical between `ed6b066` and `5e17112`. Fresh Playwright tabs on `5e17112` checked Places and the Calendar boundary, climbed the apartment stairs and entered the club. The latest `HANDLED.md` leaves R26 A01 on the fix list and R26 B04 with the Mafia work.

Playwright Chromium ran PC **1366×768**, iPad **1180×820** with touch and sideways iPhone **844×390** with touch in light and dark themes. Six independent profiles used the same local presence relay. Position, saved fixtures and the shared game clock staged the scenarios. Movement, purchases, seating, vet bookings and Mafia picks used keyboard, mouse or touch. Severity **1** means minor, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss.

## Rechecks first

| Earlier ID | Result | Evidence |
| --- | --- | --- |
| R24 B01 · Duet note on sideways iPhone | **Pass** on 2026120606. Checked 8/8 score screens below the buttons. The note top and action-row bottom were y=365 and y=356. | [PC light, iPhone dark](round-27/iphone-r27-0606-pc-duet-2-result-Poppy.jpg), [iPad light, iPhone dark](round-27/iphone-r27-0606-ipad-duet-2-result-Poppy.jpg), [PC dark, iPhone light](round-27/iphone-r27-0606-pc-dark-duet-2-result-Poppy.jpg), [iPad dark, iPhone light](round-27/iphone-r27-0606-delay-duet-2-result-Poppy.jpg) |
| R24 B02 · Delayed-rematch stars | **Pass** on 2026120606. 8/8 paired results agreed after seven seconds. The delayed rematch initially left the guest star row blank. After the 3.8-second hold on its final presence update, the already-open card filled in without reopening. | [Delayed rating before delivery](round-27/ipad-r27-0606-delay-duet-2-result-Biscuit.jpg), [PC light held rematch](round-27/pc-r27-0606-pc-duet-2-result-held-Biscuit.jpg), [iPhone dark held rematch](round-27/iphone-r27-0606-pc-duet-2-result-held-Poppy.jpg), [iPad light held rematch](round-27/ipad-r27-0606-ipad-duet-2-result-held-Biscuit.jpg), [iPhone dark held rematch](round-27/iphone-r27-0606-ipad-duet-2-result-held-Poppy.jpg), [PC dark held rematch](round-27/pc-r27-0606-pc-dark-duet-2-result-held-Biscuit.jpg), [iPhone light held rematch](round-27/iphone-r27-0606-pc-dark-duet-2-result-held-Poppy.jpg), [iPad dark held rematch](round-27/ipad-r27-0606-delay-duet-2-result-held-Biscuit.jpg), [iPhone light held rematch](round-27/iphone-r27-0606-delay-duet-2-result-held-Poppy.jpg) |
| R26 C01 · Calendar stays current | **Partial**. Calendar body matched the reopened control in 4/4 closing and midnight pairs. The grid switched to SUN in all midnight checks. On iPad the grid badge cleared in 2/2 steady-open controls. It stayed in 2/2 trials when the grid opened just before 20:00. The key was unset at the last pre-close observation. Check whether initializing it in `renderPhone()` allows the first `phClock()` refresh to compare the two phases. A fresh latest-tip iPad run cleared the badge in 1/1 near-boundary trials, so the residual failure is timing-sensitive. | [Calendar after closing](round-27/iphone-r27-calendar-0-stale-at-closing.jpg), [Calendar after midnight](round-27/ipad-r27-calendar-1-stale-sunday.jpg), [Steady-open grid control](round-27/ipad-r27-grid-boundary-0.jpg), [Near-boundary iPad badge](round-27/ipad-r27-grid-boundary-1.jpg), [Latest-tip control](round-27/ipad-r27-latest-grid-boundary.jpg) |
| R26 B01 · Dark-mode map Places | **Pass**. Places used dark purple `#3d2c5e` with the list open and shut in 8 dark-theme measurements on iPad and iPhone. | [iPhone dark](round-27/iphone-r27-places-dark-0-closed.jpg), [iPad dark](round-27/ipad-r27-places-dark-0-open.jpg), [Latest-tip dark](round-27/ipad-r27-latest-places-dark-closed.jpg) |
| R26 B02 · Sea lookout copy | **Pass**. 9 lookout actions showed 4 messages. The subjects were waves, crabs, gulls and clouds. Those subjects are in the rendered beach scene. | [Sea lookout](round-27/pc-r27-pier-horizon-repeat-0.jpg), [Sea lookout](round-27/pc-r27-pier-horizon-repeat-1.jpg), [Sea lookout](round-27/pc-r27-pier-horizon-repeat-4.jpg), [Sea lookout](round-27/pc-r27-pier-horizon-repeat-8.jpg) |
| R26 B03 · Beach pier standing height | **Pass**. Peer standing origin on the pier was 0.14 m in 6 readings. The sand control was 0.00 m. | [Near deck](round-27/ipad-r27-pier-peer-0-1.jpg), [Far deck](round-27/ipad-r27-pier-peer-1-0.jpg), [Sand](round-27/ipad-r27-pier-peer-2-0.jpg) |

## Six players and route coverage

Team A used PC photographer, iPhone player and iPad watcher. Team B used an iPad and two sideways iPhones and entered the Velvet Room through Park Apartments door 31.

All six profiles saw their other five peers on the same relay on **2026120606**.

- Game 1 finished with a Mafia win and **5** confirmed body selections. 👻 Round 1, night: Gina Gelato was caught. 🗳️ Round 1, vote: Vinny Cannoli voted out (not Mafia). 👻 Round 2, night: Ash was caught.
- Game 2 finished with a Mafia win and **12** confirmed body selections. 👻 Round 1, night: Vinny Cannoli was caught. 👻 Round 2, night: Big Sal was caught. 👻 Round 3, night: Mama Mozzare… was caught.
- The town player threw three darts for **47**. [Darts](round-27/iphone-r27-newest-town-player-dart-3.jpg), [Watcher](round-27/ipad-r27-newest-town-observer-dart-3.jpg).
- The pizza delivery reached the 40-coin handoff. [Delivery result](round-27/iphone-r27-newest-town-player-pizza-after.jpg).
- The watcher saw the player sit on the swing and return to standing after stepping off. [On the swing](round-27/ipad-r27-newest-town-observer-swing.jpg), [Standing after leaving](round-27/ipad-r27-newest-town-observer-swing-off.jpg).
- The tap ray intersected a character torso and the pointer event went to the game surface. The Mafia saw its teammate marked with a hat. Living Townsfolk saw closed eyes at night. The Doctor saw the protection prompt and could select a person’s body. Eliminated players could watch and the ending listed the elimination story. [Body tap](round-27/ipad-team-b-Fern-r27-newest-g1-night-1-Fern-body.jpg), [Body tap](round-27/ipad-team-b-Fern-r27-newest-g1-night-2-Fern-body.jpg), [Body tap](round-27/ipad-team-b-Fern-r27-newest-g1-vote-1-Fern-body.jpg), [Body tap](round-27/ipad-team-b-Fern-r27-newest-g2-night-1-Fern-body.jpg), [Eyes closed](round-27/iphone-team-b-Ash-r27-newest-g1-night-1-Ash-eyes.jpg), [Eyes closed](round-27/iphone-team-b-Ash-r27-newest-g1-night-2-Ash-eyes.jpg), [Doctor’s protection pick](round-27/iphone-team-b-Ash-r27-newest-g2-night-1-Ash-body.jpg), [Result](round-27/iphone-team-b-Ash-r27-newest-g2-result.jpg), [Result](round-27/iphone-team-b-Pip-r27-newest-g1-result.jpg), [Result](round-27/iphone-team-b-Pip-r27-newest-g2-result.jpg).
- In a separately staged Detective deal, the player touched a character’s torso at night. The checked character’s tag showed the Mafia hat at dawn. [Role](round-27/iphone-team-b-Scout-r27-detective-role.jpg), [Pick](round-27/iphone-team-b-Scout-r27-detective-chosen.jpg), [Morning result](round-27/iphone-team-b-Scout-r27-detective-dawn.jpg).
- A separate iPhone run played practice with a pet through the results after the town route reached its job wrap-up. [Practice](round-27/iphone-r27-latest-practice-pet.jpg), [Result](round-27/iphone-r27-latest-practice-result.jpg).

## Areas and owner’s checklist

- The town photographer saved 56 day and winter-night views of the café row, Library, vet, farm and Friends Lane. [12-bakery-0](round-27/pc-r27-newest-photo-12-bakery-0.jpg), [12-cafe-1](round-27/pc-r27-newest-photo-12-cafe-1.jpg), [12-city-2](round-27/pc-r27-newest-photo-12-city-2.jpg), [12-city-7](round-27/pc-r27-newest-photo-12-city-7.jpg), [12-library-0](round-27/pc-r27-newest-photo-12-library-0.jpg), [12-vet-1](round-27/pc-r27-newest-photo-12-vet-1.jpg), [21-bakery-2](round-27/pc-r27-newest-photo-21-bakery-2.jpg), [21-cafe-3](round-27/pc-r27-newest-photo-21-cafe-3.jpg), [21-city-4](round-27/pc-r27-newest-photo-21-city-4.jpg), [21-icecream-1](round-27/pc-r27-newest-photo-21-icecream-1.jpg), [21-library-2](round-27/pc-r27-newest-photo-21-library-2.jpg), [21-vet-3](round-27/pc-r27-newest-photo-21-vet-3.jpg).
- **Friends Lane.** The guest reached the front door, knocked and entered through the owner’s accept button. The guest could sit and stand. Decoration controls were available to the host. The owner changed the sofa twice, and the guest left through the normal exit. [Guest enters](round-27/iphone-friends-guest-r27-home.jpg), [guest room](round-27/iphone-r27-home-guest-rights.jpg), [owner editing](round-27/pc-r27-home-owner-moved-0.jpg), [guest leaves](round-27/iphone-r27-home-guest-left.jpg).
- **Farm.** The first egg and milk collection each added one item. The same-day repeats left both totals at one. Selling at the Market paid **20 coins** for the pair. The stable route included Ieva, hand-feeding a paddock horse and an after-dark visit. [Egg](round-27/pc-r27-farm-chore-0-0.jpg), [milk](round-27/pc-r27-farm-chore-1-0.jpg), [sale](round-27/pc-r27-farm-market-paid.jpg), [stables at night](round-27/pc-r27-farm-stables-night.jpg).
- **Vet and pets.** Fed Waffles and Puddle using their pet cards. Opened My Pets and inspected the level 3 animal licence. Booked Waffles and Bruno together from the phone and used the reception and upper-floor exam route. Both pets cleared sickness and the balance went from 550 to 450. The clinic visit included a watcher at the exam table and bear platform. Played with Puddle at the home-yard splash tub after returning. [Feeding](round-27/pc-r27-vet-care-Waffles-fed.jpg), [licence](round-27/pc-r27-animal-licence.jpg), [booking](round-27/pc-r27-vet-phone-booked.jpg), [large pet](round-27/pc-r27-vet-owner-bear.jpg), [exam complete](round-27/pc-r27-vet-complete.jpg), [splash tub](round-27/pc-r27-pet-splash-water.jpg).
- **Library and café row.** Bought hot cocoa for 6 coins, a bakery cookie for 3 and ice cream for 12. Each purchase appeared in the bag. Checked seating from a second profile in all three shops. Read for Bookworm, earned Reading XP, claimed 15 coins for the quest, and rechecked the counter after closing. [Café purchase](round-27/pc-r27-cafe-purchased.jpg), [Bakery purchase](round-27/pc-r27-bakery-purchased.jpg), [Ice Cream purchase](round-27/pc-r27-icecream-purchased.jpg), [Bookworm reward](round-27/pc-libraryproof19-bookworm-claimed.jpg), [Library at night](round-27/pc-libraryproof19-library-after-hours.jpg).
- **Held items.** The player carried the pizza away from the Pizzeria and the watcher saw the box outdoors with the avatar. [Carrier](round-27/iphone-r27-held-pizza-player.jpg), [watcher](round-27/ipad-r27-held-pizza-watcher.jpg).

| Stair flight | PC player’s eyes | iPad player’s eyes |
| --- | --- | --- |
| Home 2 | [last steps](round-27/pc-r27-stairs-home-2-last-steps.jpg), [top](round-27/pc-r27-stairs-home-2-top.jpg), [arrival](round-27/pc-r27-stairs-home-2-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-home-2-last-steps.jpg), [top](round-27/ipad-r27-stairs-home-2-top.jpg), [arrival](round-27/ipad-r27-stairs-home-2-arrival.jpg) |
| Home 3 | [last steps](round-27/pc-r27-stairs-home-3-last-steps.jpg), [top](round-27/pc-r27-stairs-home-3-top.jpg), [arrival](round-27/pc-r27-stairs-home-3-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-home-3-last-steps.jpg), [top](round-27/ipad-r27-stairs-home-3-top.jpg), [arrival](round-27/ipad-r27-stairs-home-3-arrival.jpg) |
| Home 4 | [last steps](round-27/pc-r27-stairs-home-4-last-steps.jpg), [top](round-27/pc-r27-stairs-home-4-top.jpg), [arrival](round-27/pc-r27-stairs-home-4-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-home-4-last-steps.jpg), [top](round-27/ipad-r27-stairs-home-4-top.jpg), [arrival](round-27/ipad-r27-stairs-home-4-arrival.jpg) |
| Home 5 | [last steps](round-27/pc-r27-stairs-home-5-last-steps.jpg), [top](round-27/pc-r27-stairs-home-5-top.jpg), [arrival](round-27/pc-r27-stairs-home-5-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-home-5-last-steps.jpg), [top](round-27/ipad-r27-stairs-home-5-top.jpg), [arrival](round-27/ipad-r27-stairs-home-5-arrival.jpg) |
| Home 6 | [last steps](round-27/pc-r27-stairs-home-6-last-steps.jpg), [top](round-27/pc-r27-stairs-home-6-top.jpg), [arrival](round-27/pc-r27-stairs-home-6-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-home-6-last-steps.jpg), [top](round-27/ipad-r27-stairs-home-6-top.jpg), [arrival](round-27/ipad-r27-stairs-home-6-arrival.jpg) |
| Guest Home 2 | [last steps](round-27/pc-r27-stairs-guest-home-2-last-steps.jpg), [top](round-27/pc-r27-stairs-guest-home-2-top.jpg), [arrival](round-27/pc-r27-stairs-guest-home-2-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-guest-home-2-last-steps.jpg), [top](round-27/ipad-r27-stairs-guest-home-2-top.jpg), [arrival](round-27/ipad-r27-stairs-guest-home-2-arrival.jpg) |
| Guest Home 3 | [last steps](round-27/pc-r27-stairs-guest-home-3-last-steps.jpg), [top](round-27/pc-r27-stairs-guest-home-3-top.jpg), [arrival](round-27/pc-r27-stairs-guest-home-3-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-guest-home-3-last-steps.jpg), [top](round-27/ipad-r27-stairs-guest-home-3-top.jpg), [arrival](round-27/ipad-r27-stairs-guest-home-3-arrival.jpg) |
| Apartments 2 | [last steps](round-27/pc-r27-stairs-apartments-2-last-steps.jpg), [top](round-27/pc-r27-stairs-apartments-2-top.jpg), [arrival](round-27/pc-r27-stairs-apartments-2-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-apartments-2-last-steps.jpg), [top](round-27/ipad-r27-stairs-apartments-2-top.jpg), [arrival](round-27/ipad-r27-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | [last steps](round-27/pc-r27-stairs-apartments-3-last-steps.jpg), [top](round-27/pc-r27-stairs-apartments-3-top.jpg), [arrival](round-27/pc-r27-stairs-apartments-3-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-apartments-3-last-steps.jpg), [top](round-27/ipad-r27-stairs-apartments-3-top.jpg), [arrival](round-27/ipad-r27-stairs-apartments-3-arrival.jpg) |
| Vet 2 | [last steps](round-27/pc-r27-stairs-vet-2-last-steps.jpg), [top](round-27/pc-r27-stairs-vet-2-top.jpg), [arrival](round-27/pc-r27-stairs-vet-2-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-vet-2-last-steps.jpg), [top](round-27/ipad-r27-stairs-vet-2-top.jpg), [arrival](round-27/ipad-r27-stairs-vet-2-arrival.jpg) |
| Pet Shop 2 | [last steps](round-27/pc-r27-stairs-pet-shop-2-last-steps.jpg), [top](round-27/pc-r27-stairs-pet-shop-2-top.jpg), [arrival](round-27/pc-r27-stairs-pet-shop-2-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-pet-shop-2-last-steps.jpg), [top](round-27/ipad-r27-stairs-pet-shop-2-top.jpg), [arrival](round-27/ipad-r27-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | [last steps](round-27/pc-r27-stairs-pet-shop-3-last-steps.jpg), [top](round-27/pc-r27-stairs-pet-shop-3-top.jpg), [arrival](round-27/pc-r27-stairs-pet-shop-3-arrival.jpg) | [last steps](round-27/ipad-r27-stairs-pet-shop-3-last-steps.jpg), [top](round-27/ipad-r27-stairs-pet-shop-3-top.jpg), [arrival](round-27/ipad-r27-stairs-pet-shop-3-arrival.jpg) |

The Pet Shop flights opened into the next storey. The home, guest home, vet and apartment tops face a short window landing past the doorway, and the next floor appears after the transition. The school hall and History classroom were on one playable level. The Market, Toy Store, Library, Flower Shop, Clothes Shop, Salon, Café, Pizzeria, Bakery and Ice Cream Shop had no upstairs action. The Fire Station has a separate pole. The Velvet Room has a level entrance from apartment door 31.

The watcher saw the player’s arms and legs swing in opposite pairs. On the forward walk, arm pitch ranged from -0.44 to 0.42 rad, leg pitch from -0.52 to 0.55 rad and torso lift from 0.13 to 3.46 cm. The final frames eased through the turn. The previously reported side-step and sprint differences (R23 B05 and B06) remain in their original round. [gait close D](round-27/gait-close-D.webm), [gait close W](round-27/gait-close-W.webm), [gait close run](round-27/gait-close-run.webm).
- **Club regular.** Opposite arms and legs alternated. Arm pitch -0.43 to 0.44 rad, leg pitch -0.55 to 0.54 rad, torso lift 0.21 to 3.50 cm. The heading changed during this clip. [Side-on film](round-27/side-club-regular.webm).
- **Town friend.** Opposite arms and legs alternated. Arm pitch -0.44 to 0.44 rad, leg pitch -0.55 to 0.55 rad, torso lift 0.07 to 3.50 cm. The heading changed during this clip. [Side-on film](round-27/side-town-friend.webm).
- **Townsfolk.** Opposite arms and legs alternated. Arm pitch -0.44 to 0.44 rad, leg pitch -0.55 to 0.55 rad, torso lift 0.04 to 3.50 cm. The heading changed during this clip. [Side-on film](round-27/side-townsfolk.webm).

## Confirmed new findings

**5 new findings** · 2 lag · 2 scuff · 1 not working.

| ID | Severity | Where | Reproduction and repeat check | Screenshot |
| --- | --- | --- | --- | --- |
| C01 | 2 | Phone → Vet, Park sidewalk near `(−16.50, 8.75)` and `(−15.00, 8.75)` | Two players tapped the same 9:00–11:00 slot together. Both phones confirmed the window for their own pet. After presence caught up, each client could see the other’s booking and still held its own. Repeated on two game days. With one player booking first and the other reopening after the update, the second phone correctly showed the slot as taken. | [Wren’s confirmation](round-27/pc-r27-vet-booking-race-0-pc.jpg), [Milo’s confirmation](round-27/iphone-r27-vet-booking-race-0-touch.jpg), [Next-day repeat](round-27/pc-r27-vet-booking-race-1-pc.jpg), [Sequential control](round-27/iphone-r27-vet-booking-race-sequential-control.jpg) |
| B01 | 1 | Friends Lane guest room, sofa moved from `(0.00, −2.25)` to `(2.25, −2.25)`, then to `(−2.50, −2.25)` | The host used Move it while the guest sat on the sofa. Both pages showed the sofa in its new spot. The guest still had Stand up at the old spot, and the host saw a seated avatar over bare floor. The guest could stand up and sit on the relocated sofa. The next move reproduced the unsupported pose. | [Host sees the unsupported pose](round-27/pc-r27-home-owner-after-move-0.jpg), [Guest still has Stand up](round-27/iphone-r27-home-guest-after-move-0.jpg), [Second move](round-27/pc-r27-home-owner-after-move-1.jpg) |
| B02 | 1 | Farm trough `(−140.00, −104.00)` and hen and pig pens near `(−80.16, −106.03)` and `(−112.49, −91.60)` | Using Feed the cows and sheep brings the cows to the trough on the player’s page. On the watcher’s page the same cows continue wandering. Both clients shared the same game time and saw the sheep feeding event. The measured position difference for the same cow reached 3.68 m on the first feed and 18.15 m on the repeat. Two hen feeds also moved the same hens only for the feeder. A successful pig feed sent no feed event to the watcher. | [Feeding player](round-27/pc-r27-farm-feed-0-player.jpg), [Watcher](round-27/ipad-r27-farm-feed-0-watcher.jpg), [Repeat from the player](round-27/pc-r27-farm-feed-3-player.jpg), [Repeat from the watcher](round-27/ipad-r27-farm-feed-3-watcher.jpg), [Hens feeding](round-27/pc-r27-farm-feed-proof-chicken-1-player.jpg), [Same hens on watcher](round-27/ipad-r27-farm-feed-proof-chicken-1-watcher.jpg), [Pig feeder](round-27/pc-r27-farm-feed-proof-pig-1-player.jpg), [Pig watcher](round-27/ipad-r27-farm-feed-proof-pig-1-watcher.jpg) |
| A01 | 1 | Vet lobby `(0.00, 3.55)` facing the exit, and upper corridor `(−1.70, 0.50)` on floor 2 facing the landing wall | The lobby sends two large furniture and outline draws containing 6,534 and 4,944 triangles while both are entirely outside the exit-facing frustum. Those 11,478 triangles are part of a 13,274-triangle frame. The upper corridor repeated the pattern with 7,212 clipped triangles across its two furniture draws. Turning the camera toward the lobby restored portions of the same meshes to the visible area. This involves the static room props. | [Lobby exit](round-27/pc-r27-geometry-vet-0.jpg), [Lobby control toward the counter](round-27/pc-r27-geometry-vet-1.jpg), [Upper corridor toward the wall](round-27/pc-r27-geometry-vet-3.jpg), [Independent iPad exit angle](round-27/ipad-r27-vet-exit-repeat-0.jpg) |
| A02 | 1 | Café exit `(0.00, 3.10)`, Bakery and Ice Cream Shop exits `(0.00, 3.20)` | Facing the exit in each room leaves both whole furniture batches submitted. Conservative triangle clipping excluded all 11,712 triangles in these draws at the Café, 5,868 at the Bakery and 4,472 at the Ice Cream Shop. Turning back toward each counter put portions of the same meshes in view. Repeated the exit-facing check across all three shops. | [Café exit](round-27/pc-r27-geometry-cafe-0.jpg), [Bakery exit](round-27/pc-r27-geometry-bakery-0.jpg), [Ice Cream exit](round-27/pc-r27-geometry-icecream-0.jpg), [Café counter control](round-27/pc-r27-geometry-cafe-1.jpg) |

## Suggested fix order

| Order | ID | Likely cause and scope |
| --- | --- | --- |
| 1 | C01 | `js/04-panels.js` · `ACT.vetbk` and `js/03-game.js` · `vetTaken()`. The button checks cached peer presence before accepting a local booking. Claim the shared day-and-time slot atomically, or resolve simultaneous claims consistently and return the losing player to the slot list with a message. |
| 2 | B01 | `js/03-game.js` · `visFill()` rebuilds guest furniture and leaves the current sit state at its original coordinates. Validate the seat on each layout update and stand the guest up if that seat disappeared or moved. |
| 3 | B02 | `js/03-game.js` · `farmFeed()` and `farmStamp()`. The shared presence timestamp drives sheep, while the other feeding sequence reads the local `FARM.feed` event. Share the feed time, target position and species, then derive each affected animal’s route from that event. |
| 4 | A01 | `js/02-world.js` · `buildVet()` bakes each floor’s props into one group with a single outline companion. Give the front benches, reception furniture and upstairs exam groups independent bounds. Compare the extra draws with triangles culled from the exit views. |
| 5 | A02 | `js/02-world.js` · `buildCafe()`, `buildBakery()` and `buildIceCream()` each bake the props together. Partition the display, counter and seating props, then measure whether culling the far groups saves more than the added draws. |

## Self-review

The vet booking was repeated after changing the game day, then compared with a sequential booking that correctly displayed Taken. The sofa was moved to two different spots while the same guest occupied it. The cow check was repeated around the trough with both profiles on the same simulated clock. Sheep positions provided a synced comparison. A farm setup that selected the bucket during a hen/pig attempt was discarded, then the correct actions were verified at their own pens. Exit-facing geometry was checked against views toward each counter or the exam props. The iPad vet repeat used two neighbouring exit positions. Previously reported Library furniture batching, indoor dart-watch posture and the Mafia ghost vote wording remain in their original rounds.
The six-profile console monitors were clear.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. The lowest samples include windows with very few software-rendered frames. Frame rates on physical devices require separate measurements. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Apartments 3 · pc | PC | 50.64 | 5.23 | 4,992 | 102 | 43 | [View](round-27/pc-perf-r27-apartments-3-pc.jpg) |
| Velvet · pc | PC | 58.21 | 5.02 | 44,074 | 319 | 52 | [View](round-27/pc-perf-r27-velvet-pc.jpg) |
| Vet · pc | PC | 48.64 | 5.02 | 17,656 | 46 | 33 | [View](round-27/pc-perf-r27-vet-pc.jpg) |
| Petshop 2 · pc | PC | 49.04 | 5.02 | 65,796 | 59 | 33 | [View](round-27/pc-perf-r27-petshop-2-pc.jpg) |
| Petshop 3 · pc | PC | 52.23 | 5.02 | 42,096 | 17 | 34 | [View](round-27/pc-perf-r27-petshop-3-pc.jpg) |
| Home 2 · pc | PC | 52.43 | 5.02 | 3,436 | 11 | 31 | [View](round-27/pc-perf-r27-home-2-pc.jpg) |
| Home 6 · pc | PC | 46.45 | 5.02 | 2,788 | 11 | 35 | [View](round-27/pc-perf-r27-home-6-pc.jpg) |
| History · pc | PC | 51.03 | 5.02 | 3,714 | 17 | 44 | [View](round-27/pc-perf-r27-history-pc.jpg) |
| Apartments 3 · ipad | iPad | 56.41 | 5.02 | 4,942 | 97 | 41 | [View](round-27/ipad-perf-r27-apartments-3-ipad.jpg) |
| Velvet · ipad | iPad | 51.43 | 5.02 | 40,134 | 247 | 48 | [View](round-27/ipad-perf-r27-velvet-ipad.jpg) |
| Vet · ipad | iPad | 57.61 | 5.02 | 17,644 | 45 | 54 | [View](round-27/ipad-perf-r27-vet-ipad.jpg) |
| Petshop 2 · ipad | iPad | 50.04 | 5.02 | 65,924 | 61 | 54 | [View](round-27/ipad-perf-r27-petshop-2-ipad.jpg) |
| Petshop 3 · ipad | iPad | 58.81 | 5.02 | 41,692 | 14 | 55 | [View](round-27/ipad-perf-r27-petshop-3-ipad.jpg) |
| Home 2 · ipad | iPad | 54.22 | 5.02 | 3,424 | 10 | 31 | [View](round-27/ipad-perf-r27-home-2-ipad.jpg) |
| Home 6 · ipad | iPad | 56.02 | 5.02 | 2,776 | 10 | 35 | [View](round-27/ipad-perf-r27-home-6-ipad.jpg) |
| History · ipad | iPad | 58.41 | 5.02 | 3,702 | 16 | 64 | [View](round-27/ipad-perf-r27-history-ipad.jpg) |
| Vet exam Room 1 | iPad | 1.07 | 5.60 | 38,116 | 84 | 33 | [View](round-27/ipad-perf-r27-vet-room1.jpg) |
| Vet large-pet platform | iPad | 1.13 | 5.32 | 31,936 | 46 | 35 | [View](round-27/ipad-perf-r27-vet-room2.jpg) |
| Pet yard splash tub | PC | 0.28 | 10.90 | 272,895 | 103 | 41 | [View](round-27/pc-perf-r27-pet-yard.jpg) |
| Farm trough | iPad | 0.71 | 7.07 | 147,853 | 158 | 29 | [View](round-27/ipad-perf-r27-farm-trough.jpg) |
| Farm stables yard | iPad | 0.42 | 7.22 | 327,019 | 441 | 30 | [View](round-27/ipad-perf-r27-stable-yard.jpg) |
| Farm stables at night | PC | 0.46 | 8.65 | 167,107 | 377 | 33 | [View](round-27/pc-perf-r27-stable-night.jpg) |
| Café counter aisle | PC | 0.12 | 8.50 | 15,470 | 48 | 34 | [View](round-27/pc-perf-r27-cafe.jpg) |
| Bakery aisle | PC | 0.72 | 5.58 | 11,700 | 54 | 37 | [View](round-27/pc-perf-r27-bakery.jpg) |
| Ice Cream Shop aisle | PC | 0.91 | 6.60 | 6,072 | 40 | 40 | [View](round-27/pc-perf-r27-icecream.jpg) |
| Library at night | PC | 0.84 | 5.93 | 22,370 | 13 | 43 | [View](round-27/pc-perf-r27-library.jpg) |
| Friends Lane guest room | iPhone | 3.08 | 5.20 | 3,222 | 7 | 40 | [View](round-27/iphone-perf-r27-friends-home.jpg) |
| Beach lookout and pier | PC | 1.89 | 6.35 | 24,148 | 43 | 28 | [View](round-27/pc-perf-r27-beach-pier.jpg) |
| Farm hen pen | PC | 0.77 | 5.22 | 128,033 | 49 | 28 | [View](round-27/pc-perf-r27-farmpen-hens.jpg) |
| Farm pig pen | PC | 0.45 | 6.68 | 223,801 | 324 | 30 | [View](round-27/pc-perf-r27-farmpen-pigs.jpg) |
| Vet facing exit | PC | 0.76 | 6.55 | 13,274 | 16 | 29 | [View](round-27/pc-perf-r27-geometry-vet-0.jpg) |
| Vet facing back | PC | 0.68 | 5.85 | 16,104 | 36 | 32 | [View](round-27/pc-perf-r27-geometry-vet-1.jpg) |
| Bakery facing exit | PC | 0.83 | 6.03 | 6,464 | 15 | 43 | [View](round-27/pc-perf-r27-geometry-bakery-0.jpg) |
| Bakery facing back | PC | 0.93 | 6.43 | 11,604 | 54 | 45 | [View](round-27/pc-perf-r27-geometry-bakery-1.jpg) |
| Vet exit repeat 1 · iPad | iPad | 1.09 | 5.48 | 13,274 | 16 | 28 | [View](round-27/ipad-perf-r27-vet-exit-repeat-0.jpg) |
| Vet exit repeat 2 · iPad | iPad | 1.33 | 5.25 | 13,210 | 15 | 28 | [View](round-27/ipad-perf-r27-vet-exit-repeat-1.jpg) |
| Cattle trough | iPad | 0.48 | 8.42 | 168,569 | 177 | 30 | [View](round-27/ipad-perf-r27-farm-proof-cow.jpg) |
| Home duet during song | iPad | 0.94 | 6.37 | 7,170 | 96 | 32 | [View](round-27/ipad-perf-r26-new-duet.jpg) |
| Home duet during song · duet-ipad | iPad | 0.96 | 6.23 | 7,170 | 96 | 42 | [View](round-27/ipad-perf-r26-new-duet.jpg) |
| Home duet during song · duet-pc-dark | PC | 0.22 | 9.25 | 7,174 | 98 | 48 | [View](round-27/pc-perf-r26-new-duet.jpg) |
| Home duet during song · duet-pc | PC | 0.70 | 5.75 | 7,172 | 97 | 47 | [View](round-27/pc-perf-r26-new-duet.jpg) |

The highest triangle sample was **Farm stables yard** with **327,019 triangles** and **441 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **25,670 triangles**. The camera frustum contained about **121,048 triangles** on shadow casters and **0** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

**Geometry candidates**

- **Vet and Pet Shop.** Keep silhouettes of the exam table, platforms, landings and live pets. Partition baked surfaces by actual room or floor where the camera often faces away, and trim fully covered joins. Keep props on another storey out of the active scene.
- **Farm.** Keep nearby animals, stables and trough props. Partition instances by area so nearby animals do not submit the whole paddock. Reduce invisible round segments on distant hardware as a matched solid and outline pair.
- **Library and café row.** Keep legible signs and shelf silhouettes. Rooms divided into shelf bays, counter areas and seating rows can cull those groups independently. Remove faces where built-in display cases touch the walls.
- **Friends Lane interiors.** Preserve the nearby furniture silhouette and walkable floor. Reuse shared geometry for repeated chair cylinders and flat trim. Free resources from a guest’s detached furniture before dropping references to its scene objects.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Apartments 3 · pc · 4,992 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 12:07. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-apartments-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -4.67, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -6.08, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -4.67, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -6.08, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet · pc · 44,074 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:18. Sources include `js/09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 8 glow or transparent meshes and 12,596 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-velvet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet · pc · 17,656 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `js/02-world.js buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,692 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-vet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 0.00, 0.00, 40.00 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Petshop 2 · pc · 65,796 triangles in the ranked frame</summary>

View `pets (-5.96, -0.24)` at 12:10. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,756 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-petshop-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.56, 4.08, -3.02 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.43, 4.09, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Petshop 3 · pc · 42,096 triangles in the ranked frame</summary>

View `pets (5.96, -0.24)` at 12:16. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-petshop-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.26 × 0.26 × 0.26 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.86, 7.89, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.08, 7.89, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.83, 8.04, -0.33 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home 2 · pc · 3,436 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-home-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.08 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.47, 39.84 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 40.26 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 39.99 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 39.98 | 12 | 1 | 12 | Already low polygon. |
| 10 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Home 6 · pc · 2,788 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-home-6-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.08 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.85 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 200.26 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 199.99 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 199.99 | 12 | 1 | 12 | Already low polygon. |
| 10 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>History · pc · 3,714 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:09. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,650 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-history-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.10, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.12, 1.49, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.26, 1.34, 3.55 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.01, 1.33, 3.53 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartments 3 · ipad · 4,942 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-apartments-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -4.67, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -6.08, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -4.67, 1.10, 2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -6.08, 1.10, -2.10 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet · ipad · 40,134 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `js/09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 6 glow or transparent meshes and 12,084 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-velvet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet · ipad · 17,644 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `js/02-world.js buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,680 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-vet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 0.00, 0.00, 40.00 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Petshop 2 · ipad · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.16)` at 12:12. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-petshop-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.52, 4.09, -3.10 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.34, 4.08, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Petshop 3 · ipad · 41,692 triangles in the ranked frame</summary>

View `pets (5.96, -0.18)` at 12:22. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,870 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-petshop-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.06, 7.91, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.84, 7.91, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.81, 8.05, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 6.04, 8.03, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 5.94, 8.12, -0.05 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home 2 · ipad · 3,424 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-home-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.09 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.86 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.00 | 12 | 1 | 12 | Already low polygon. |
| 9 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | homeShell, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 40.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Home 6 · ipad · 2,776 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-home-6-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.00 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.01 | 12 | 1 | 12 | Already low polygon. |
| 9 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | homeShell, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 200.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>History · ipad · 3,702 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:07. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,638 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-history-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.10, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.13, 1.48, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.01, 1.33, 3.53 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.01, 1.54, 3.53 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet exam Room 1 · 38,116 triangles in the ranked frame</summary>

View `vet (-1.70, 40.50)` at 12:10. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,324 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-vet-room1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Bruno / remote bear · baked mesh | 0.84 × 0.82 × 0.91 | -2.03, 0.85, 40.06 | 3,288 | 1 | 3,288 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Bruno / remote bear · baked mesh | 1.06 × 1.13 × 1.76 | -1.40, -0.27, 40.32 | 3,260 | 1 | 3,260 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Bruno / remote bear · baked mesh outline | 1.09 × 1.16 × 1.74 | -1.40, -0.27, 40.32 | 2,864 | 1 | 2,864 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | Bruno / remote bear · baked mesh outline | 0.87 × 0.85 × 0.89 | -2.03, 0.85, 40.06 | 1,964 | 1 | 1,964 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Bruno / remote bear · baked mesh | 0.40 × 1.01 × 0.51 | -2.67, 0.52, 40.09 | 1,148 | 3 | 1,148 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet large-pet platform · 31,936 triangles in the ranked frame</summary>

View `vet (4.15, 41.25)` at 12:10. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,524 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-vet-room2.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Bruno / remote bear · baked mesh | 0.84 × 0.82 × 0.91 | 3.20, 1.37, 38.08 | 3,288 | 1 | 3,288 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Bruno / remote bear · baked mesh | 1.06 × 1.13 × 1.76 | 3.20, 0.28, 37.40 | 3,260 | 1 | 3,260 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Bruno / remote bear · baked mesh outline | 1.09 × 1.16 × 1.74 | 3.20, 0.28, 37.40 | 2,864 | 1 | 2,864 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | Bruno / remote bear · baked mesh outline | 0.87 × 0.85 × 0.89 | 3.20, 1.37, 38.08 | 1,964 | 1 | 1,964 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Bruno / remote bear · baked mesh | 0.40 × 1.01 × 0.51 | 3.46, 1.05, 38.66 | 1,148 | 4 | 1,148 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Bruno / remote bear · baked mesh | 0.40 × 1.01 × 0.51 | 2.93, 1.05, 38.66 | 1,148 | 4 | 1,148 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Bruno / remote bear · baked mesh | 0.40 × 1.01 × 0.51 | 3.87, 0.95, 37.78 | 1,148 | 4 | 1,148 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Bruno / remote bear · baked mesh | 0.40 × 1.01 × 0.51 | 2.53, 0.95, 37.78 | 1,148 | 4 | 1,148 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet yard splash tub · 272,895 triangles in the ranked frame</summary>

View `city (-92.85, -20.35)` at 13:10. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 95,118 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-pet-yard.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 0.00, 0.00, 0.00 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.13 × 5.76 × 42.43 | 0.00, 0.00, 0.00 | 7,980 | 1 | 7,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm trough · 147,997 triangles in the ranked frame</summary>

View `city (-136.65, -101.55)` at 12:10. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 32,864 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-farm-trough.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm stables yard · 327,019 triangles in the ranked frame</summary>

View `city (-107.71, -108.97)` at 14:07. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 121,048 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-stable-yard.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -129.41, 0.00, -98.66 | 11,460 | 3 | 11,460 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -130.85, 0.00, -97.92 | 11,460 | 4 | 11,460 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -130.86, 0.00, -101.15 | 11,460 | 4 | 11,460 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -131.10, 0.00, -101.15 | 11,460 | 4 | 11,460 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -131.24, 0.00, -102.07 | 11,460 | 4 | 11,460 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -131.89, 0.00, -97.96 | 11,460 | 3 | 11,460 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -135.00, 0.00, -97.16 | 11,460 | 3 | 11,460 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm stables at night · 167,107 triangles in the ranked frame</summary>

View `city (-118.00, -103.00)` at 21:18. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 40,332 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-stable-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Café counter aisle · 15,470 triangles in the ranked frame</summary>

View `cafe (0.00, 2.85)` at 12:01. Sources include `js/02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,254 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-cafe.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe scene group · baked mesh | 0.62 × 0.56 × 0.71 | 1.16, 1.27, 2.82 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 1.55, 1.10, 2.24 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 1.16, 1.27, 2.82 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCafe scene group · baked mesh | 0.64 × 0.81 × 0.55 | 1.25, 1.21, -1.14 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCafe, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery aisle · 11,700 triangles in the ranked frame</summary>

View `bakery (0.00, 2.85)` at 12:01. Sources include `js/02-world.js buildBakery`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,052 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-bakery.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1.77, 1.22, -1.47 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.77, 1.22, -1.47 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery scene group · baked mesh | 0.62 × 0.56 × 0.71 | 0.91, 1.27, 1.64 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 2.00, 1.30, -4.20 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBakery scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 0.91, 1.27, 1.64 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 2.00, 1.30, -4.20 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.37, -4.20 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Shop aisle · 6,072 triangles in the ranked frame</summary>

View `icecream (0.00, 2.85)` at 12:00. Sources include `js/02-world.js buildIceCream`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,470 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-icecream.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 0.00, 0.00, 0.00 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 0.00, 0.00, 0.00 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream scene group · baked mesh | 0.64 × 0.81 × 0.55 | -3.91, 1.21, -2.60 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.10, 1.30, -4.20 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildIceCream scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | -3.91, 1.21, -2.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.10, 1.30, -4.20 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildIceCream scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -4.23, 1.16, -2.60 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Library at night · 22,370 triangles in the ranked frame</summary>

View `library (0.00, 2.40)` at 21:18. Sources include `js/02-world.js buildLibrary`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,284 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-library.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 0.00, 0.00, 0.00 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 0.00, 0.00, 0.00 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.48, 2.47 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.02, 1.45, 2.28 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 2.26 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.03, 1.33, 2.71 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.10, 1.54, 2.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.11, 1.33, 2.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Friends Lane guest room · 3,222 triangles in the ranked frame</summary>

View `visit (2.25, -2.25)` at 21:21. Sources include `js/02-world.js buildVisit / visFill`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 1 glow or transparent meshes and 0 triangles on visible shadow casters. [Screenshot](round-27/iphone-perf-r27-friends-home.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVisit / visFill, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 0.00, 0.00, 0.00 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVisit / visFill, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 0.00, 0.00, 0.00 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVisit / visFill, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 0.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVisit / visFill, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVisit / visFill, batch 2 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 0.00 | 2 | 1 | 2 | Already low polygon. |
| 6 | buildVisit / visFill, batch 2 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 0.00 | 2 | 1 | 2 | Already low polygon. |
| 7 | visit furniture · Plane | 1.00 × 1.00 × 0.00 | -2.00, 0.03, -1.50 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Beach lookout and pier · 24,148 triangles in the ranked frame</summary>

View `beach (23.20, -14.00)` at 12:05. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 6,226 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-beach-pier.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 165.71 × 49.34 × 471.29 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 164.80 × 48.44 × 469.51 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 10 · baked mesh | 36.81 × 10.68 × 16.56 | 212.46, 72.24, 114.09 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 7 · baked mesh | 39.85 × 10.85 × 17.50 | 292.25, 64.77, -67.40 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 6 · baked mesh | 32.25 × 11.42 × 17.62 | 103.03, 53.01, 25.02 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 23.20, 1.50, -14.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Farm hen pen · 128,033 triangles in the ranked frame</summary>

View `city (-79.87, -105.61)` at 12:06. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 21,244 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-farmpen-hens.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | buildCity, batch 42 · baked mesh | 98.79 × 8.32 × 49.75 | 0.00, 0.00, 0.00 | 3,404 | 1 | 3,404 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm pig pen · 223,801 triangles in the ranked frame</summary>

View `city (-109.74, -90.56)` at 12:06. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 72,910 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-farmpen-pigs.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -130.70, 0.00, -101.23 | 11,460 | 1 | 11,460 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | fa.sheep.adult.1 / farmFar · baked mesh outline | 0.90 × 1.12 × 1.54 | -130.70, 0.00, -101.23 | 10,224 | 1 | 10,224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | -124.13, 0.04, -100.43 | 6,000 | 2 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | -127.36, 0.04, -100.77 | 6,000 | 2 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | -124.13, 0.04, -100.43 | 6,000 | 2 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | -127.36, 0.04, -100.77 | 6,000 | 2 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet facing exit · 13,274 triangles in the ranked frame</summary>

View `vet (0.00, 3.55)` at 12:05. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,734 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-geometry-vet-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 0.00, 0.00, 0.00 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 0.00, 0.00, 0.00 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 0.00, 0.00, 0.00 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 0.00, 0.00, 0.00 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.11, 1.33, 3.64 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, 3.64 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 0.00, 0.00, 0.00 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.15, 1.48, 3.63 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.08, 1.45, 3.63 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.01, 1.54, 3.42 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet facing back · 16,104 triangles in the ranked frame</summary>

View `vet (0.00, 3.55)` at 12:05. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,130 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-geometry-vet-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 0.00, 0.00, 0.00 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 0.00, 0.00, 0.00 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 0.00, 0.00, 0.00 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 2.90, 0.00, -2.20 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 2.90, 0.00, -2.20 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 0.00, 0.00, 0.00 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 2.90, 1.17, -2.20 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 2.90, 1.17, -2.20 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildVet, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 3.18, 1.11, -2.07 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery facing exit · 6,464 triangles in the ranked frame</summary>

View `bakery (0.00, 3.20)` at 12:05. Sources include `js/02-world.js buildBakery`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,692 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-geometry-bakery-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.11, 1.33, 3.29 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, 3.29 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.14, 1.48, 3.29 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.09, 1.45, 3.29 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.00, 1.54, 3.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 3.05 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery facing back · 11,604 triangles in the ranked frame</summary>

View `bakery (0.00, 3.20)` at 12:05. Sources include `js/02-world.js buildBakery`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,004 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r27-geometry-bakery-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery scene group · baked mesh | 0.66 × 0.63 × 0.60 | -4.68, 1.02, -1.04 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | -4.68, 1.02, -1.04 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery scene group · baked mesh | 0.62 × 0.56 × 0.71 | 0.00, 1.24, 1.10 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 2.00, 1.30, -4.20 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBakery scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 0.00, 1.24, 1.10 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 2.00, 1.30, -4.20 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.37, -4.20 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet exit repeat 1 · iPad · 13,274 triangles in the ranked frame</summary>

View `vet (0.30, 3.55)` at 12:06. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,734 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-vet-exit-repeat-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 0.00, 0.00, 0.00 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 0.00, 0.00, 0.00 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 0.00, 0.00, 0.00 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 0.00, 0.00, 0.00 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.19, 1.33, 3.64 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.41, 1.33, 3.64 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 0.00, 0.00, 0.00 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.44, 1.48, 3.63 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.21, 1.45, 3.63 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.30, 1.54, 3.42 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet exit repeat 2 · iPad · 13,210 triangles in the ranked frame</summary>

View `vet (1.20, 3.33)` at 12:06. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,670 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-vet-exit-repeat-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 0.00, 0.00, 0.00 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 0.00, 0.00, 0.00 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 0.00, 0.00, 0.00 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 0.00, 0.00, 0.00 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.30, 1.33, 3.42 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 0.00, 0.00, 0.00 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 1.32, 1.49, 3.42 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 1.10, 1.45, 3.42 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 1.18, 1.54, 3.20 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 1.46, 1.34, 3.18 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Cattle trough · 168,569 triangles in the ranked frame</summary>

View `city (-136.65, -102.15)` at 12:16. Sources include `js/02-world.js buildFarm; js/03-game.js farmFeed`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 43,804 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r27-farm-proof-cow.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 5 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | -136.87, 0.05, -103.42 | 6,000 | 1 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | -136.87, 0.05, -103.42 | 6,000 | 1 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Home duet during song · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.59)` at 22:17. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.77, 1.09, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.78, 1.07, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.89, 0.62, -0.29 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.68, 0.62, -0.29 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.88, 0.62, -0.31 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.66, 0.62, -0.31 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet-ipad · 7,170 triangles in the ranked frame</summary>

View `home (0.00, 1.59)` at 22:13. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-27/ipad-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.77, 1.10, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.77, 1.09, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.88, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.67, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.66, 0.62, -0.33 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.88, 0.62, -0.33 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet-pc-dark · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.66)` at 22:59. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.86, 1.07, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.89, 1.08, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.97, 0.62, -0.28 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.76, 0.62, -0.28 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.99, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.78, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home duet during song · duet-pc · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.66)` at 22:13. Sources include `js/09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-27/pc-perf-r26-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.94, 1.06, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.94, 1.10, -0.35 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.01, 0.59, -0.30 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.80, 0.61, -0.30 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 1.03, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.82, 0.62, -0.32 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>
