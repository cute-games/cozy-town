# Cozy Town bug hunt · Round 30

Played PR #97 at **46b3476b**, build **2026120610**, from `origin/claude/hunt-fixes`. The inspection checkout was served locally over HTTP. The report branch contains the report and browser captures.

Chromium profiles were PC 1366×768 with keyboard and mouse, iPad 1180×820 with touch, and sideways iPhone 844×390 with touch, in light and dark themes. Winter views include daylight and night with snowfall. The six Playwright players used isolated saves, the game’s normal presence handlers, and a local relay in place of production multiplayer. Test helpers staged travel, times, saved unlocks and repeatable bookings. The Mafia phase countdowns used the live match clock. Shared Pet Show and game-day boundary tests used controlled clocks.

## Fix rechecks

| Earlier ID | Result | What was verified | Evidence |
| --- | --- | --- | --- |
| R03 C01 · Indoor bowl and toy | Pass | PC and sideways iPhone. Waffles stayed inside. The filled bowl counted down 899 → 859 s, 899 → 859 s. Happiness fell 0.392, 0.392 points over about 40 seconds with the toy. The front-yard control remained eligible for care. | [PC bowl](round-30/pc-bowl-filled.jpg), [Phone indoor Waffles](round-30/iphone-bowl-pet-waits-inside.jpg) |
| R14 C02 · East Tree Park horse return | Pass | PC and iPad. Released into an opening segment of 0.21 m, 0.26 m with no sampled collision. 2 return passes reached the brown horse’s paddock home and made the horse available. | [Horse at Tree Park](round-30/pc-r30-horse-east-returns.jpg), [Paddock on iPad](round-30/ipad-r30-horse-east-home.jpg) |
| R02 B04 · Zip-line post | Post moved, view still obstructed | The launch post cleared the old centre ray on Easy and Medium. A different, wider support tree blocks straight-ahead views on the same finish decks. Both zip rides remained usable. See the finding below. | [Easy finish](round-30/pc-r30-zip-ray-easy-0.jpg), [Medium finish](round-30/ipad-r30-zip-ray-medium-0.jpg), [Landed](round-30/pc-r30-zip-landed-medium.jpg) |
| R02 B05 · Buy to My stuff | Pass | 4/4 sofa and bed purchases on PC and iPad said Buy, charged the stated price and added the item to My stuff with a placement hint. | [Buy sofa](round-30/pc-r30-furniture-buy-sofa.jpg), [Stored bed](round-30/ipad-r30-furniture-stored-bed.jpg) |
| R17 B01 · Stale guest pet card | Pass | 2/2 stale Play and Pet taps on the iPhone guest closed the old card, showed “That pet has gone” and transmitted no care action after the PC host told Waffles to stay. The other pet remained visible. | [Old card](round-30/iphone-paws17-unique-1-open.jpg), [Play after departure](round-30/iphone-paws17-unique-1-message.jpg), [Pet after departure](round-30/iphone-paws17-unique-2-message.jpg) |
| R18 B01 · Two ceiling lights on one spot | Pass | 2/2 layouts blocked a chandelier at the ceiling lamp’s grid cell and allowed a separate placement. Tested downstairs in daylight and upstairs at night. | [PC blocked (red)](round-30/pc-r30-overlapping-lights-placed-chandelier.jpg), [Phone separated](round-30/iphone-r30-overlapping-lights-separated-control.jpg) |
| R28 C02 · Party hat at photo edge | Pass | 6/6 deliberate hat-edge crops were flagged as cut off by both preview calculation and the saved photo result, across 3 profiles. The clear controls earned five stars. | [PC frame](round-30/pc-r30-hat-cropped-0-frame.jpg), [iPad result](round-30/ipad-r30-photo-jump-0-printed.jpg), [Phone frame](round-30/iphone-r30-hat-cropped-1-frame.jpg) |
| R28 B03 · Pizza in watcher’s hands | Pass | The iPhone carrier collected a mushroom pizza and walked out. The iPad watcher saw the box between the two bent arms at the counter and from opposite sides on the pavement. Both arms were posed at −1.10 rad flexion and opposite 0.19 rad lateral angles. | [Counter](round-30/ipad-r30-held-pizza-lane-counter-watcher.jpg), [ipad-r30-held-pizza-pavement-0.jpg](round-30/ipad-r30-held-pizza-pavement-0.jpg), [ipad-r30-held-pizza-pavement-1.jpg](round-30/ipad-r30-held-pizza-pavement-1.jpg) |
| R26 C01 · Calendar tile at closing | Pass | 9/9 open phone grids displayed the badge before Saturday 20:00 and removed it at the next phone refresh after closing, with the grid still open. All three profiles. | [iPad before](round-30/ipad-r30-calendar-after-closing-2-dark.jpg), [iPad clear](round-30/ipad-r30-calendar-grid-2-dark.jpg), [Phone clear](round-30/iphone-r30-calendar-grid-1-light.jpg), [PC clear](round-30/pc-r30-calendar-grid-0-light.jpg) |
| R29 C01 · Same-seat bus race | Pass | 4 simultaneous boardings settled into distinct seats. The original shared preference was seat 4, and the outbound and return trips each charged each rider once. Both players arrived. On the ID-order rerun, seat pairs in smaller/larger peer-ID order were [(4, 0), (4, 0)]. | [Outbound rider](round-30/ipad-r30-bus-park-same-seat.jpg), [Return rider](round-30/pc-r30-bus-beach-same-seat.jpg), [Beach arrival](round-30/ipad-r30-bus-park-arrive.jpg) |
| R29 C02 · Later Pet Show host joins earlier one | Pass | 2/2 pairs of already-open pickers merged when the second player tapped about three game-clock seconds later. Matching stage timestamps were 1796538174, 1796538174. Both clients saw the same contestants in this control. | [Earlier host](round-30/ipad-r30-showpair-0-dual-wait-a.jpg), [Later host](round-30/iphone-r30-showpair-0-dual-wait-b.jpg), [Shared stage](round-30/iphone-r30-showpair-0-dual-start-b.jpg) |
| R29 A01 · Shared-stage pet name cleanup | Pass | 4 participant exits detached the stage-only peer pet. Disposals were 100/100 mesh geometries, 4/4 name textures and 4/4 name materials after Bye and the licence acknowledgement. | [Peer on stage](round-30/ipad-r30-showtags-0-a-live.jpg), [After leaving](round-30/iphone-r30-showtags-0-b-done.jpg) |

## Six-player patrol

- **Two teams.** All six clients saw all five other profiles. Town used Camera (PC light), Player (sideways iPhone dark) and Watcher (iPad light). Mafia used Fern (iPad light), Pip (sideways iPhone dark) and Ash (sideways iPhone light).
- **Presence duration.** The town Player was visible to the Mafia team at the start of both matches. That idle client aged out of the host’s peer list near the second ending.
- **Mafia game 1.** Mafia won. 8 confirmed body picks. Roles were Fern as Detective, Pip as Mafia, Ash as Mafia. 🗳️ Round 1, vote: Paulie Pasta voted out (not Mafia) · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Pip voted out (Mafia!) · 👻 Round 3, night: Tony Meatball was caught · 🗳️ Round 3, vote: Big Sal voted out (not Mafia). [ipad-team-b-Fern-r30-newest-g1-result.jpg](round-30/ipad-team-b-Fern-r30-newest-g1-result.jpg), [iphone-team-b-Ash-r30-newest-g1-result.jpg](round-30/iphone-team-b-Ash-r30-newest-g1-result.jpg), [iphone-team-b-Pip-r30-newest-g1-result.jpg](round-30/iphone-team-b-Pip-r30-newest-g1-result.jpg)
- **Mafia game 2.** Mafia won. 2 confirmed body picks. Roles were Fern as Town, Pip as Doctor, Ash as Detective. 👻 Round 1, night: Fern was caught · 🗳️ Round 1, vote: Pip voted out (not Mafia) · 👻 Round 2, night: Mama Mozzare… was caught. [ipad-team-b-Fern-r30-newest-g2-result.jpg](round-30/ipad-team-b-Fern-r30-newest-g2-result.jpg), [iphone-team-b-Ash-r30-newest-g2-result.jpg](round-30/iphone-team-b-Ash-r30-newest-g2-result.jpg), [iphone-team-b-Pip-r30-newest-g2-result.jpg](round-30/iphone-team-b-Pip-r30-newest-g2-result.jpg)
- **Night roles observed.** Mafia with open view and teammate hints, Doctor with protection targets, Detective with check targets, Town with closed-eye overlay. [ipad-team-b-Fern-r30-newest-g2-night-1-Fern-eyes.jpg](round-30/ipad-team-b-Fern-r30-newest-g2-night-1-Fern-eyes.jpg), [ipad-team-b-Fern-r30-newest-g1-night-1-Fern-body.jpg](round-30/ipad-team-b-Fern-r30-newest-g1-night-1-Fern-body.jpg), [ipad-team-b-Fern-r30-newest-g1-night-2-Fern-body.jpg](round-30/ipad-team-b-Fern-r30-newest-g1-night-2-Fern-body.jpg), [iphone-team-b-Ash-r30-newest-g1-night-1-Ash-body.jpg](round-30/iphone-team-b-Ash-r30-newest-g1-night-1-Ash-body.jpg)
- **Role controls.** Supplemental fixed-seed rounds used the game’s deal and phase clock to check specific seats. The Doctor’s protection registered and the following dawn announced the save. [Doctor uses protection](round-30/ipad-r30-role-doctor-protect.jpg), [Doctor save at dawn](round-30/ipad-r30-role-d-dawn.jpg), [Town eyes close](round-30/iphone-r30-role-t-night.jpg), [Town eyes reopen](round-30/iphone-r30-role-t-dawn.jpg)
- **Body-only touch.** 10/10 attempts aimed at eligible iPad and iPhone bodies matched the aim in the action record. Inspected the phase banners, seat positions, lids and ending. [ipad-team-b-Fern-r30-newest-g1-night-1-Fern-body.jpg](round-30/ipad-team-b-Fern-r30-newest-g1-night-1-Fern-body.jpg), [ipad-team-b-Fern-r30-newest-g1-night-2-Fern-body.jpg](round-30/ipad-team-b-Fern-r30-newest-g1-night-2-Fern-body.jpg), [ipad-team-b-Fern-r30-newest-g1-vote-1-Fern-body.jpg](round-30/ipad-team-b-Fern-r30-newest-g1-vote-1-Fern-body.jpg), [iphone-team-b-Ash-r30-newest-g1-night-1-Ash-body.jpg](round-30/iphone-team-b-Ash-r30-newest-g1-night-1-Ash-body.jpg), [iphone-team-b-Ash-r30-newest-g1-night-2-Ash-body.jpg](round-30/iphone-team-b-Ash-r30-newest-g1-night-2-Ash-body.jpg), [iphone-team-b-Ash-r30-newest-g1-night-3-Ash-body.jpg](round-30/iphone-team-b-Ash-r30-newest-g1-night-3-Ash-body.jpg)
- **Known Mafia prompt.** The ghost gets the living players’ Vote time banner with no enabled vote controls. This is R26 B04 and stays out of the new count. [ipad-team-b-Fern-r30-newest-g1-vote-2-Fern-ghost-vote.jpg](round-30/ipad-team-b-Fern-r30-newest-g1-vote-2-Fern-ghost-vote.jpg), [ipad-team-b-Fern-r30-newest-g1-vote-3-Fern-ghost-vote.jpg](round-30/ipad-team-b-Fern-r30-newest-g1-vote-3-Fern-ghost-vote.jpg)
- **Photographer.** 55 fresh daytime and snowy-night patrol views. [12-school-0.jpg](round-30/pc-r30-patrol-12-school-0.jpg), [21-school-0.jpg](round-30/pc-r30-patrol-21-school-0.jpg), [12-cl_math-0.jpg](round-30/pc-r30-patrol-12-cl_math-0.jpg), [21-cl_english-0.jpg](round-30/pc-r30-patrol-21-cl_english-0.jpg), [12-cl_history-0.jpg](round-30/pc-r30-patrol-12-cl_history-0.jpg), [21-home-0.jpg](round-30/pc-r30-patrol-21-home-0.jpg), [12-city-0.jpg](round-30/pc-r30-patrol-12-city-0.jpg), [21-city-0.jpg](round-30/pc-r30-patrol-21-city-0.jpg)
- **Pet food.** [Player](round-30/iphone-r30-town-pet-food-player.jpg), [Watcher](round-30/ipad-r30-town-pet-food-watcher.jpg)
- **Zip line in motion.** [Player](round-30/iphone-r30-town-zip-in-motion-player.jpg), [Watcher](round-30/ipad-r30-town-zip-in-motion-watcher.jpg)
- **Phone Quests.** [Player](round-30/iphone-r30-town-phone-quests-player.jpg), [Watcher](round-30/ipad-r30-town-phone-quests-watcher.jpg)
- **Darts, 16 points across three throws.** [Player](round-30/iphone-r30-town-dart-3-player.jpg), [Watcher](round-30/ipad-r30-town-dart-3-watcher.jpg)
- **Pizza handoff, 40 coins.** [Player](round-30/iphone-r30-town-pizza-paid-player.jpg), [Watcher](round-30/ipad-r30-town-pizza-paid-watcher.jpg)
- **Known watcher poses.** The player still appeared seated at the darts line (R20 B02) and glided with arms down on the zip line (R07 B05). The player completed both actions. [Darts watcher](round-30/ipad-r30-town-dart-3-watcher.jpg), [Zip-line watcher](round-30/ipad-r30-town-zip-in-motion-watcher.jpg)
- **Pizza outside view.** The two pavement angles record the held box on the active carrier. [First side](round-30/ipad-r30-held-pizza-pavement-0.jpg), [Other side](round-30/ipad-r30-held-pizza-pavement-1.jpg)
- **Back Bar order.** [Receipt](round-30/pc-r30-club-bar-purchase.jpg)
- **Dance practice.** [iphone-r30-newest-dance-practice-done.jpg](round-30/iphone-r30-newest-dance-practice-done.jpg), [ipad-r30-newest-dance-practice-end-observer.jpg](round-30/ipad-r30-newest-dance-practice-end-observer.jpg), [ipad-r30-newest-dance-practice-observer.jpg](round-30/ipad-r30-newest-dance-practice-observer.jpg)
- **School.** Walked the hallway and visited Math, English and History. The teacher job ran through two 40-second lessons, full homework grading and payouts of 210 and 150 coins. [iphone-school-1-summary.jpg](round-30/iphone-school-1-summary.jpg), [iphone-school-1-homework-hint.jpg](round-30/iphone-school-1-homework-hint.jpg), [iphone-school-1-homework.jpg](round-30/iphone-school-1-homework.jpg)
- **Home garden and decorating.** [ipad-r30-garden-planted-kale.jpg](round-30/ipad-r30-garden-planted-kale.jpg), [ipad-r30-garden-planted-snowdrops.jpg](round-30/ipad-r30-garden-planted-snowdrops.jpg), [ipad-r30-garden-harvest-kale.jpg](round-30/ipad-r30-garden-harvest-kale.jpg), [ipad-r30-garden-harvest-snowdrops.jpg](round-30/ipad-r30-garden-harvest-snowdrops.jpg), [ipad-r30-snowdrops-placed.jpg](round-30/ipad-r30-snowdrops-placed.jpg)
- **Farm and stables.** [pc-r30-farm-mounted.jpg](round-30/pc-r30-farm-mounted.jpg), [pc-r30-farm-trail-ride.jpg](round-30/pc-r30-farm-trail-ride.jpg), [pc-r30-farm-trail-return.jpg](round-30/pc-r30-farm-trail-return.jpg)
- **Winter Christmas Square.** [pc-r30-xmas-12-5.jpg](round-30/pc-r30-xmas-12-5.jpg), [pc-r30-xmas-21-5.jpg](round-30/pc-r30-xmas-21-5.jpg), [pc-r30-santa-next-day.jpg](round-30/pc-r30-santa-next-day.jpg)
- **Browser console.** No uncaught page errors or failed HTTP responses were recorded on the six pages in the reported patrol and completed matches.

## Owner’s stair and walk checks

The last tread, top and arrival were captured at player-eye height. Park Apartments represents the shared hall and stair model. The club is entered through door 31 on the third floor. The school’s three classrooms are reached from its ground-floor hall. The shop sweep includes the Pet Shop’s two usable flights and single-storey controls.

| Flight | PC player’s eyes | iPad player’s eyes |
| --- | --- | --- |
| Apartments 2 | [last steps](round-30/pc-r30-stairs-apartments-2-last-steps.jpg), [top](round-30/pc-r30-stairs-apartments-2-top.jpg), [arrival](round-30/pc-r30-stairs-apartments-2-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-apartments-2-last-steps.jpg), [top](round-30/ipad-r30-stairs-apartments-2-top.jpg), [arrival](round-30/ipad-r30-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | [last steps](round-30/pc-r30-stairs-apartments-3-last-steps.jpg), [top](round-30/pc-r30-stairs-apartments-3-top.jpg), [arrival](round-30/pc-r30-stairs-apartments-3-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-apartments-3-last-steps.jpg), [top](round-30/ipad-r30-stairs-apartments-3-top.jpg), [arrival](round-30/ipad-r30-stairs-apartments-3-arrival.jpg) |
| Vet 2 | [last steps](round-30/pc-r30-stairs-vet-2-last-steps.jpg), [top](round-30/pc-r30-stairs-vet-2-top.jpg), [arrival](round-30/pc-r30-stairs-vet-2-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-vet-2-last-steps.jpg), [top](round-30/ipad-r30-stairs-vet-2-top.jpg), [arrival](round-30/ipad-r30-stairs-vet-2-arrival.jpg) |
| Pet Shop 2 | [last steps](round-30/pc-r30-stairs-pet-shop-2-last-steps.jpg), [top](round-30/pc-r30-stairs-pet-shop-2-top.jpg), [arrival](round-30/pc-r30-stairs-pet-shop-2-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-pet-shop-2-last-steps.jpg), [top](round-30/ipad-r30-stairs-pet-shop-2-top.jpg), [arrival](round-30/ipad-r30-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | [last steps](round-30/pc-r30-stairs-pet-shop-3-last-steps.jpg), [top](round-30/pc-r30-stairs-pet-shop-3-top.jpg), [arrival](round-30/pc-r30-stairs-pet-shop-3-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-pet-shop-3-last-steps.jpg), [top](round-30/ipad-r30-stairs-pet-shop-3-top.jpg), [arrival](round-30/ipad-r30-stairs-pet-shop-3-arrival.jpg) |
| Home 2 | [last steps](round-30/pc-r30-stairs-home-2-last-steps.jpg), [top](round-30/pc-r30-stairs-home-2-top.jpg), [arrival](round-30/pc-r30-stairs-home-2-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-home-2-last-steps.jpg), [top](round-30/ipad-r30-stairs-home-2-top.jpg), [arrival](round-30/ipad-r30-stairs-home-2-arrival.jpg) |
| Home 3 | [last steps](round-30/pc-r30-stairs-home-3-last-steps.jpg), [top](round-30/pc-r30-stairs-home-3-top.jpg), [arrival](round-30/pc-r30-stairs-home-3-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-home-3-last-steps.jpg), [top](round-30/ipad-r30-stairs-home-3-top.jpg), [arrival](round-30/ipad-r30-stairs-home-3-arrival.jpg) |
| Home 4 | [last steps](round-30/pc-r30-stairs-home-4-last-steps.jpg), [top](round-30/pc-r30-stairs-home-4-top.jpg), [arrival](round-30/pc-r30-stairs-home-4-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-home-4-last-steps.jpg), [top](round-30/ipad-r30-stairs-home-4-top.jpg), [arrival](round-30/ipad-r30-stairs-home-4-arrival.jpg) |
| Home 5 | [last steps](round-30/pc-r30-stairs-home-5-last-steps.jpg), [top](round-30/pc-r30-stairs-home-5-top.jpg), [arrival](round-30/pc-r30-stairs-home-5-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-home-5-last-steps.jpg), [top](round-30/ipad-r30-stairs-home-5-top.jpg), [arrival](round-30/ipad-r30-stairs-home-5-arrival.jpg) |
| Home 6 | [last steps](round-30/pc-r30-stairs-home-6-last-steps.jpg), [top](round-30/pc-r30-stairs-home-6-top.jpg), [arrival](round-30/pc-r30-stairs-home-6-arrival.jpg) | [last steps](round-30/ipad-r30-stairs-home-6-last-steps.jpg), [top](round-30/ipad-r30-stairs-home-6-top.jpg), [arrival](round-30/ipad-r30-stairs-home-6-arrival.jpg) |

The Pet Shop’s next floor is visible at the top tread. At homes (floors 2–6), the Apartments and the Vet, a window and wall remain directly ahead before the fade. Each destination is open at arrival. These pre-fade views still fall short of the owner’s opening criterion (R23 B01/B03). The old black wedge from R23 B02 was absent on the home flights.

**Player seen by watcher.** The player stayed visible while walking. Left leg -32° to 31°, left arm -25° to 25°, body bob 3.4 cm and 85° of visible turning. [Side-on film](round-30/gait-close-W.webm), [Still](round-30/ipad-r30-gait-close-W-08.jpg)

**Club regular.** Left leg -31° to 31°, left arm -25° to 25°, body bob 3.2 cm. Visible heading change 79°. [Side-on film](round-30/side-club-regular.webm), [Still](round-30/pc-r30-side-club-regular-08.jpg)

**Town friend.** Left leg -31° to 32°, left arm -25° to 25°, body bob 3.5 cm. Visible heading change 0°. [Side-on film](round-30/side-town-friend.webm), [Still](round-30/pc-r30-side-town-friend-08.jpg)

**Town pedestrian.** Left leg -31° to 31°, left arm -25° to 25°, body bob 3.3 cm. Visible heading change 91°. [Side-on film](round-30/side-townsfolk.webm), [Still](round-30/pc-r30-side-townsfolk-08.jpg)

**Market Street pedestrian.** Left leg -28° to 27°, left arm -22° to 22°, body bob 1.0 cm. Visible heading change 0°. [Still](round-30/pc-r30-side-townsfolk-market-03.jpg)

## Confirmed new findings

**2 lag · 4 visual · 1 gameplay.** Severity 1 is minor, 2 disrupts play and 3 blocks a core activity.

| ID | Severity | Where | What and repeat | Evidence |
| --- | --- | --- | --- | --- |
| B01 | 1 | Tree Park Easy finish `(124.14, −36.88)` and Medium finish `(129.73, −43.92)` | A wide support-tree trunk blocks the straight-ahead view from each finish deck after the launch pole moved right. Centre ray hits were about 1.85 m and 1.67 m away, respectively. Repeated on PC and iPad. A sideways step cleared the centre and the zip ride worked. | [Easy PC](round-30/pc-r30-zip-ray-easy-0.jpg), [Medium iPad](round-30/ipad-r30-zip-ray-medium-0.jpg), [Side-step control](round-30/pc-r30-zip-side-medium.jpg) |
| B02 | 1 | Shared Pet Show, park stage spectator point `(−32.90, 22.60)` | A player who owns a town rival’s default name sees a different name for that same town pet than their friend does. Played two shared shows on different Saturdays with the matching-name pet staying home. Zoe’s rival was Pugsy on the owner’s page and Wrinkles on the guest’s (21 points). Leo’s rival was Whiskers on the owner’s page and Mochi on the guest’s (16 points). Both views agreed on the stage timestamp and roster order. The ordinary two-player recheck had matching names. | [First owner](round-30/ipad-r30-show-npc-0-owner.jpg), [First friend](round-30/iphone-r30-show-npc-0-friend.jpg), [Second owner](round-30/iphone-r30-show-npc-1-owner.jpg), [Second friend](round-30/pc-r30-show-npc-1-friend.jpg) |
| B03 | 1 | Home ground-floor decorating `(0.00, −1.25)` and reverse-order control at `(2.00, −2.25)` | Place a gold chandelier then place a parasol directly below it. The game accepts the overlap. The parasol rises to 2.360 m into the chandelier, whose lowest part is at 2.2635 m. Placing the parasol first blocks the same arrangement. Repeated on PC and sideways iPhone. | [Chandelier first](round-30/pc-r30-ceilstack-overlap.jpg), [Phone repeat](round-30/iphone-r30-ceilstack-overlap.jpg), [Reverse blocked](round-30/pc-r30-ceilstack-reverse-order.jpg) |
| A01 | 1 | Christmas Square, town `(−19.35, −8.40)`, December to January | Across two simulated New Year rollovers, the tree and its holiday group detached, and all 8 tracked bulb mesh geometries were disposed. 8 private bulb materials received zero disposal events. The captures use the same camera before and after the holiday. This is a seasonal resource cleanup issue. | [Before rollover](round-30/pc-r30-winter-bulbs-live-0.jpg), [After rollover](round-30/pc-r30-winter-bulbs-retired-0.jpg), [Second rollover](round-30/pc-r30-winter-bulbs-retired-1.jpg) |
| B04 | 1 | Park and Beach bus seats `(-15.55, 2.78) and (-34.82, 1.30)` | On sideways iPhone, the passenger who moves from seat 4 to seat 0 keeps the first seat’s window-facing camera angle. On both legs the same rider, in the same settled seat after boarding normally, faced the other window. The mismatch was 2.36 radians (135°). The fare and arrival both worked. | [Reseated at Park](round-30/iphone-r30-bus-order-dark-park-same-seat.jpg), [Same seat after normal boarding](round-30/iphone-r30-bus-order-dark-park-different-seat.jpg), [Reseated at Beach](round-30/iphone-r30-bus-order-dark-beach-same-seat.jpg) |
| A02 | 2 | Friends Lane garden beds, town `(−121.00, 19.58)` and `(−123.70, 19.58)`. Watcher indoors at home `(0.00, 2.10)`. | A friend’s plant, ripe and harvest updates rebuild their entire six-storey house exterior on the watcher’s client, even while the watcher is indoors and the town is hidden. Two kale cycles replaced the house and its two labels six times and disposed 66 old geometries. The observed calls took 163–891 ms on the shared test machine. This is repeated work, with geometry cleanup working each time. | [Gardener plants](round-30/ipad-r30-guest-garden-planted-0.jpg), [Watcher stays indoors](round-30/pc-r30-guest-garden-observer-planted-0.jpg), [Second cycle](round-30/pc-r30-guest-garden-observer-after-1.jpg) |
| C01 | 2 | Velvet Room Mafia table, local `(0.00, 0.00)`, sideways iPhone body taps | During Mafia selection, tapping the body of a contestant who cannot be picked can lock in a different eligible contestant. Pip tapped Ash at (583, 203) during night and the game recorded Tony Meatball. Ash tapped Pip at (261, 203) during night and the game recorded Fern. Ash tapped Fern at (289, 133) during vote and the game recorded Pip. The taps hit the bodies below the tags. The two teammate substitutions repeated on the next night. Direct taps on eligible bodies selected the expected contestants in the same match. | [iphone-team-b-Pip-r30-newest-g1-night-1-Pip-wrong-seat.jpg](round-30/iphone-team-b-Pip-r30-newest-g1-night-1-Pip-wrong-seat.jpg), [iphone-team-b-Ash-r30-newest-g1-night-1-Ash-wrong-seat.jpg](round-30/iphone-team-b-Ash-r30-newest-g1-night-1-Ash-wrong-seat.jpg), [iphone-team-b-Pip-r30-newest-g1-night-2-Pip-wrong-seat.jpg](round-30/iphone-team-b-Pip-r30-newest-g1-night-2-Pip-wrong-seat.jpg), [iphone-team-b-Ash-r30-newest-g1-night-2-Ash-wrong-seat.jpg](round-30/iphone-team-b-Ash-r30-newest-g1-night-2-Ash-wrong-seat.jpg), [iphone-team-b-Ash-r30-newest-g1-vote-2-Ash-wrong-seat.jpg](round-30/iphone-team-b-Ash-r30-newest-g1-vote-2-Ash-wrong-seat.jpg), [iphone-team-b-Pip-r30-newest-g2-vote-1-Pip-wrong-seat.jpg](round-30/iphone-team-b-Pip-r30-newest-g2-vote-1-Pip-wrong-seat.jpg), [iphone-team-b-Ash-r30-newest-g2-vote-1-Ash-wrong-seat.jpg](round-30/iphone-team-b-Ash-r30-newest-g2-vote-1-Ash-wrong-seat.jpg), [iphone-team-b-Ash-r30-newest-g2-night-2-Ash-wrong-seat.jpg](round-30/iphone-team-b-Ash-r30-newest-g2-night-2-Ash-wrong-seat.jpg) |

## Suggested fix order

1. **C01.** In `js/09-mainloop.js`, resolve the rendered body hit first in `mfTapScene`, then check `mfCanPick` on that person. Use any forgiving hit area only on empty space and keep the player’s action unset when they tap an ineligible body.
2. **A02.** In `js/03-game.js`, move crop presence changes out of the exterior key in `laneRefresh`. Update a separate crop group built by `laneHouse` and defer hidden-lot rebuilds until the town is visible.
3. **B01.** In `js/09-mainloop.js`, keep the relocated hardware in `tpZipLine`. In `buildTreePark`, reserve the finish approach sightline when choosing a supporting tree, or use discreet deck supports away from that sightline.
4. **B04.** In `js/02-world.js`, update the phone’s boarding seat view offset when `busTick` assigns a seat on the other side. Reuse the initial orientation calculation in `busBoard` and preserve any look input the rider already applied.
5. **B03.** In `js/03-game.js`, share the ceiling-height/footprint test in both placement directions in `decoUpdate`. Keep shorter floor furniture valid under lights.
6. **B02.** In `js/07-designer.js`, make `psRivals` naming deterministic for a shared show. Distinguish rivals with the owner line or share the resolved names from the single show plan.
7. **A01.** In `js/09-mainloop.js`, mark the four locally created bulb materials as holiday-owned in `holBuild` so `holClear` releases them. Dispose each unique material once. Keep shared town materials alive.

## Self-review

- Compared each finding with earlier reports and the batch 6 handoff. The wide support trees are separate from the relocated zip-line hardware. The placement order case uses a floor item and a ceiling light, while R18 B01 uses two lights.
- Checked the changed yaw on the same seat and passenger after ordinary boarding. The paired trips arrived with the expected fare. The rival-name checks preserved contestant identity, owner labels and scores across the two views.
- Checked the Mafia wrong-target controls against direct taps on eligible models and taps on ineligible ones. The selected character was read from the live action state.
- Compared holiday cleanup before and after the date change. The tree and its meshes were removed. The recorded material events identify a cleanup gap independently of FPS.
- The peer crop check compared exterior and sign identities on each update and recorded disposal of all retired meshes. It differs from R12 A01’s owner-side leak. The stair checklist and known gameplay concerns retain their earlier IDs. Browser or script setup errors were used to correct the test setup.
- The Chromium tests used a local multiplayer relay and emulated viewport sizes. Timing uses software rendering. One club-entry capture timed out. The Mafia run reached the table via door 31 and used the table’s normal action. Character selections used touch on the rendered bodies.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. Several samples include only a few frames. A ✓ marks an explicit main-camera render counter during the timing window. The other FPS values count browser animation callbacks and serve as rough observations. Triangles and draws come from the ranked main-camera frame. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Frames | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Park Apartments floor 3 | PC | 55.02 | 5.02 | 276 | 4,980 | 101 | 43 | [View](round-30/pc-perf-r30-apartments-3-pc.jpg) |
| Velvet Room | PC | 54.02 | 5.02 | 271 | 44,454 | 318 | 52 | [View](round-30/pc-perf-r30-velvet-pc.jpg) |
| Vet Clinic floor 2 | PC | 54.62 | 5.02 | 274 | 17,656 | 46 | 75 | [View](round-30/pc-perf-r30-vet-pc.jpg) |
| Pet Shop floor 2 | PC | 54.42 | 5.02 | 273 | 65,924 | 61 | 75 | [View](round-30/pc-perf-r30-petshop-2-pc.jpg) |
| Pet Shop floor 3 | PC | 56.02 | 5.02 | 281 | 42,096 | 17 | 76 | [View](round-30/pc-perf-r30-petshop-3-pc.jpg) |
| Home floor 2 | PC | 52.23 | 5.02 | 262 | 3,436 | 11 | 30 | [View](round-30/pc-perf-r30-home-2-pc.jpg) |
| Home floor 6 | PC | 45.64 | 5.08 | 232 | 2,800 | 12 | 34 | [View](round-30/pc-perf-r30-home-6-pc.jpg) |
| History classroom | PC | 54.22 | 5.02 | 272 | 3,714 | 17 | 86 | [View](round-30/pc-perf-r30-history-pc.jpg) |
| Park Apartments floor 3 | iPad | 41.78 | 5.05 | 211 | 4,942 | 97 | 40 | [View](round-30/ipad-perf-r30-apartments-3-ipad.jpg) |
| Velvet Room | iPad | 47.84 | 5.02 | 240 | 40,286 | 245 | 47 | [View](round-30/ipad-perf-r30-velvet-ipad.jpg) |
| Vet Clinic floor 2 | iPad | 50.03 | 5.02 | 251 | 17,644 | 45 | 53 | [View](round-30/ipad-perf-r30-vet-ipad.jpg) |
| Pet Shop floor 2 | iPad | 42.86 | 5.02 | 215 | 65,924 | 61 | 53 | [View](round-30/ipad-perf-r30-petshop-2-ipad.jpg) |
| Pet Shop floor 3 | iPad | 57.01 | 5.02 | 286 | 41,704 | 15 | 54 | [View](round-30/ipad-perf-r30-petshop-3-ipad.jpg) |
| Home floor 2 | iPad | 51.63 | 5.02 | 259 | 3,424 | 10 | 30 | [View](round-30/ipad-perf-r30-home-2-ipad.jpg) |
| Home floor 6 | iPad | 35.28 | 5.02 | 177 | 2,776 | 10 | 34 | [View](round-30/ipad-perf-r30-home-6-ipad.jpg) |
| History classroom | iPad | 58.61 | 5.02 | 294 | 3,702 | 16 | 63 | [View](round-30/ipad-perf-r30-history-ipad.jpg) |
| Tree Park, Easy finish | PC | 0.87 | 6.88 | 6 | 108,097 | 27 | 52 | [View](round-30/pc-perf-r30-treepark-finish.jpg) |
| Pizzeria pavement | PC | 0.49 | 6.08 | 3 | 213,325 | 72 | 59 | [View](round-30/pc-perf-r30-pizza-street.jpg) |
| Bus at Cozy Park, window view | PC | 0.24 | 8.47 | 2 | 504,792 | 298 | 71 | [View](round-30/pc-perf-r30-bus-park-seat.jpg) |
| Home ground floor | PC | 1.58 ✓ | 5.68 | 9 | 2,896 | 35 | 71 | [View](round-30/pc-perf-r30-home-ground.jpg) |
| School hallway | PC | 0.99 ✓ | 5.05 | 5 | 6,806 | 44 | 36 | [View](round-30/pc-perf-r30-school-hall.jpg) |
| Math classroom | PC | 1.76 ✓ | 5.68 | 10 | 4,110 | 17 | 41 | [View](round-30/pc-perf-r30-classroom-math.jpg) |
| English classroom | PC | 1.06 ✓ | 5.68 | 6 | 5,140 | 18 | 46 | [View](round-30/pc-perf-r30-classroom-english.jpg) |
| History classroom | PC | 0.91 ✓ | 5.48 | 5 | 3,714 | 17 | 50 | [View](round-30/pc-perf-r30-classroom-history.jpg) |
| Christmas Square, front of tree, daylight | PC | 0.29 | 6.92 | 2 | 428,799 | 196 | 33 | [View](round-30/pc-perf-r30-xmas-12-0.jpg) |
| Christmas Square, across the bench, daylight | PC | 0.34 | 5.87 | 2 | 475,702 | 291 | 84 | [View](round-30/pc-perf-r30-xmas-12-4.jpg) |
| Christmas Square, front of tree, snowfall | PC | 0.37 ✓ | 8.18 | 3 | 431,923 | 193 | 78 | [View](round-30/pc-perf-r30-xmas-21-0.jpg) |
| Christmas Square, across the bench, snowfall | PC | 0.13 | 7.42 | 1 | 473,474 | 269 | 87 | [View](round-30/pc-perf-r30-xmas-21-4.jpg) |
| Christmas Square, same angle out of season | PC | 0.41 | 9.82 | 4 | 416,163 | 176 | 87 | [View](round-30/pc-perf-r30-xmas-off-control.jpg) |
| Home exterior, garden entrance | iPad | 0.37 | 8.02 | 3 | 255,997 | 105 | 34 | [View](round-30/ipad-perf-r30-garden-house.jpg) |
| Home garden, ripe crops | iPad | 0.91 | 5.48 | 5 | 226,945 | 81 | 39 | [View](round-30/ipad-perf-r30-garden-ripe.jpg) |
| Home interior, after placing harvest | iPad | 1.55 | 5.17 | 8 | 7,068 | 61 | 37 | [View](round-30/ipad-perf-r30-garden-home-furnished.jpg) |
| Farm, approach to the stables | PC | 0.53 ✓ | 7.50 | 4 | 137,331 | 291 | 51 | [View](round-30/pc-perf-r30-farm-stables.jpg) |
| Farm, cow and sheep field | PC | 0.29 ✓ | 6.98 | 2 | 145,471 | 172 | 52 | [View](round-30/pc-perf-r30-farm-cow.jpg) |
| Farm, jump field toward west | PC | 1.02 ✓ | 5.90 | 6 | 112,517 | 27 | 52 | [View](round-30/pc-perf-r30-farm-jump.jpg) |
| Farm, paddock at night in the snow | PC | 0.09 | 11.53 | 1 | 167,909 | 435 | 62 | [View](round-30/pc-perf-r30-farm-night.jpg) |
| Beach shoreline in daylight | PC | 1.08 | 5.57 | 6 | 43,912 | 61 | 59 | [View](round-30/pc-perf-r30-beach-day.jpg) |
| Beach shoreline at night in snow | iPad | 1.08 | 5.55 | 6 | 34,854 | 49 | 56 | [View](round-30/ipad-perf-r30-beach-night.jpg) |
| Pet Shop ground floor | PC | 0.53 ✓ | 5.70 | 3 | 85,576 | 361 | 52 | [View](round-30/pc-perf-r30-petshop-1.jpg) |
| Velvet Room darts room | PC | 0.78 ✓ | 5.12 | 4 | 20,948 | 15 | 70 | [View](round-30/pc-perf-r30-club-darts.jpg) |
| Velvet Room Back Bar | PC | 0.29 ✓ | 6.85 | 2 | 38,874 | 140 | 69 | [View](round-30/pc-perf-r30-club-backbar.jpg) |
| Christmas Square, controlled PC rerun | PC | 0.12 | 8.10 | 1 | 435,057 | 209 | 34 | [View](round-30/pc-perf-r30-xmas-isolated-on.jpg) |
| Christmas Square, controlled PC out of season | PC | 0.39 | 5.12 | 2 | 413,023 | 150 | 42 | [View](round-30/pc-perf-r30-xmas-isolated-off.jpg) |
| Stables, controlled PC rerun | PC | 0.40 | 9.98 | 4 | 136,551 | 302 | 43 | [View](round-30/pc-perf-r30-farm-isolated.jpg) |
| School hallway, controlled PC rerun | PC | 0.38 | 5.25 | 2 | 6,806 | 44 | 51 | [View](round-30/pc-perf-r30-school-isolated.jpg) |
| Christmas Square, controlled PC camera turned away | PC | 0.30 | 9.87 | 3 | 470,364 | 262 | 42 | [View](round-30/pc-perf-r30-xmas-isolated-lookaway.jpg) |
| Friends Lane guest room, pet card | iPhone | 2.18 | 5.05 | 11 | 4,448 | 70 | 35 | [View](round-30/iphone-perf-guest17-living.jpg) |

The highest triangle sample was **Bus at Cozy Park, window view** with **504,792 triangles** and **298 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **25,670 triangles**. The camera frustum contained about **209,256 triangles** on shadow casters and **1** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

**Geometry candidates**

- **School.** Prior R25 A01 identified off-camera furniture in classroom batches. Preserve full-size props near desks. Partition static furniture by wall and desk group. Reduce small hidden radial parts only where close views agree.
- **Farm and stables.** Prior R20 A01 and R25 A03 cover whole-area farm and town batches. Keep near horse and student silhouettes, then partition distant animal instances and shade high-detail crops or fur with fewer segments at range.
- **Home and garden.** Check the rear joints of planters and low-detail wall backs before removing faces. Reuse geometries for copies and keep shadows and plant silhouettes.
- **Winter square.** Keep bulbs and snow caps. Use fewer segments for small bows and bulb cores, and split out-of-view background chunks before trimming nearby decorations.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Park Apartments floor 3 · 4,980 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. Largest estimated groups were apt3 (4,920 triangles), player body (60 triangles). [Screenshot](round-30/pc-perf-r30-apartments-3-pc.jpg)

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
<summary>Velvet Room · 44,454 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 8 glow or transparent meshes and 12,896 triangles on visible shadow casters. Largest estimated groups were mafia (37,092 triangles), mafia items (7,290 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-velvet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | -4.22, 1.03, 0.80 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | -3.55, 1.10, -2.60 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet Clinic floor 2 · 17,656 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:08. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,692 triangles on visible shadow casters. Largest estimated groups were vet (9,128 triangles), Group (8,468 triangles), player body (60 triangles). [Screenshot](round-30/pc-perf-r30-vet-pc.jpg)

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
<summary>Pet Shop floor 2 · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.24)` at 12:10. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. Largest estimated groups were pets (41,664 triangles), Group (24,060 triangles), player body (200 triangles). [Screenshot](round-30/pc-perf-r30-petshop-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.55, 4.08, -3.05 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.40, 4.09, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop floor 3 · 42,096 triangles in the ranked frame</summary>

View `pets (5.96, -0.24)` at 12:16. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. Largest estimated groups were pets (41,504 triangles), Group (392 triangles), player body (200 triangles). [Screenshot](round-30/pc-perf-r30-petshop-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.26 × 0.26 × 0.26 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.86, 7.90, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.08, 7.89, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.84, 8.05, -0.33 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 2 · 3,436 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. Largest estimated groups were home (3,376 triangles), player body (60 triangles). [Screenshot](round-30/pc-perf-r30-home-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 39.74 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.01 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.01 | 12 | 1 | 12 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Home floor 6 · 2,800 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. Largest estimated groups were home (2,728 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-home-6-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 200.27 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 199.73 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.00 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.01 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>History classroom · 3,714 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:07. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,650 triangles on visible shadow casters. Largest estimated groups were cl_history (3,654 triangles), player body (60 triangles). [Screenshot](round-30/pc-perf-r30-history-pc.jpg)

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
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.26, 1.34, 3.55 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.01, 1.33, 3.53 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Park Apartments floor 3 · 4,942 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were apt3 (4,894 triangles), player body (48 triangles). [Screenshot](round-30/ipad-perf-r30-apartments-3-ipad.jpg)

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
<summary>Velvet Room · 40,286 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 6 glow or transparent meshes and 12,336 triangles on visible shadow casters. Largest estimated groups were mafia (34,772 triangles), mafia items (5,466 triangles), player body (48 triangles). [Screenshot](round-30/ipad-perf-r30-velvet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | -4.22, 1.03, 0.80 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet Clinic floor 2 · 17,644 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,680 triangles on visible shadow casters. Largest estimated groups were vet (9,128 triangles), Group (8,468 triangles), player body (48 triangles). [Screenshot](round-30/ipad-perf-r30-vet-ipad.jpg)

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
<summary>Pet Shop floor 2 · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.16)` at 12:12. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. Largest estimated groups were pets (41,664 triangles), Group (24,060 triangles), player body (200 triangles). [Screenshot](round-30/ipad-perf-r30-petshop-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.51, 4.09, -3.11 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.34, 4.08, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop floor 3 · 41,704 triangles in the ranked frame</summary>

View `pets (5.96, -0.18)` at 12:22. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. Largest estimated groups were pets (41,504 triangles), player body (200 triangles). [Screenshot](round-30/ipad-perf-r30-petshop-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.85, 7.90, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.07, 7.90, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.82, 8.05, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 6.05, 8.02, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 5.96, 8.11, -0.05 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 2 · 3,424 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were home (3,376 triangles), player body (48 triangles). [Screenshot](round-30/ipad-perf-r30-home-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.08 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.47, 39.85 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 39.99 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 39.98 | 12 | 1 | 12 | Already low polygon. |
| 9 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 40.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Home floor 6 · 2,776 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were home (2,728 triangles), player body (48 triangles). [Screenshot](round-30/ipad-perf-r30-home-6-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.08 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.85 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 199.99 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 199.99 | 12 | 1 | 12 | Already low polygon. |
| 9 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 200.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>History classroom · 3,702 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:06. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,638 triangles on visible shadow casters. Largest estimated groups were cl_history (3,654 triangles), player body (48 triangles). [Screenshot](round-30/ipad-perf-r30-history-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.00, 1.33, 3.53 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.00, 1.54, 3.53 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Park, Easy finish · 108,097 triangles in the ranked frame</summary>

View `city (124.40, -37.52)` at 12:06. Sources include `js/09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,152 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (37,927 triangles), Tree Park (18,134 triangles). [Screenshot](round-30/pc-perf-r30-treepark-finish.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 0.00, 0.00, 0.00 | 2,886 | 1 | 2,886 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pizzeria pavement · 213,325 triangles in the ranked frame</summary>

View `city (59.85, -31.00)` at 12:06. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 71,911 triangles on visible shadow casters. Largest estimated groups were city (140,485 triangles), hills and far trees (53,356 triangles), Tree Park (18,788 triangles). [Screenshot](round-30/pc-perf-r30-pizza-street.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 0.00, 0.00, 0.00 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 0.00, 0.00, 0.00 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bus at Cozy Park, window view · 504,792 triangles in the ranked frame</summary>

View `city (-17.75, 2.78)` at 08:14. Sources include `js/02-world.js buildBus / buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 1 glow or transparent meshes and 209,256 triangles on visible shadow casters. Largest estimated groups were city (412,314 triangles), hills and far trees (54,028 triangles), Tree Park (18,788 triangles). [Screenshot](round-30/pc-perf-r30-bus-park-seat.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Home ground floor · 2,896 triangles in the ranked frame</summary>

View `home (0.00, 2.30)` at 12:12. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 536 triangles on visible shadow casters. Largest estimated groups were home (2,020 triangles), home items (804 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-home-ground.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | rug / buildFurn · Cylinder outline | 2.24 × 0.06 × 2.24 | 0.00, 0.01, -0.50 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | rug / buildFurn · Cylinder | 2.20 × 0.03 × 2.20 | 0.00, 0.01, -0.50 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | rug / buildFurn · Cylinder | 1.44 × 0.03 × 1.44 | 0.00, 0.01, -0.50 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.90, 1.44, -4.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.90, 0.03, -4.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | -2.90, 0.03, -4.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | -2.90, 1.44, -4.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | houseFloors, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School hallway · 6,806 triangles in the ranked frame</summary>

View `school (0.10, 2.85)` at 12:12. Sources include `js/02-world.js buildSchool`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,408 triangles on visible shadow casters. Largest estimated groups were school (4,474 triangles), Group (2,260 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-school-hall.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 0.00, 0.00, 0.00 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 0.00, 0.00, 0.00 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 5.25, 1.10, -3.50 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | -5.25, 1.10, -3.50 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 0.00, 0.00, 0.00 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 5.25, 1.10, -3.50 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 5.25, 0.00, -3.50 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | -5.25, 1.10, -3.50 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Math classroom · 4,110 triangles in the ranked frame</summary>

View `cl_math (0.00, 2.10)` at 12:12. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,308 triangles on visible shadow casters. Largest estimated groups were cl_math (4,038 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-classroom-math.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 0.00, 0.00, 0.00 | 2,236 | 1 | 2,236 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 0.00, 0.00, 0.00 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.47, 2.02 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 2.02 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 2.25 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.28, 1.32, 2.25 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>English classroom · 5,140 triangles in the ranked frame</summary>

View `cl_english (0.00, 2.20)` at 12:12. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,232 triangles on visible shadow casters. Largest estimated groups were cl_english (5,068 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-classroom-english.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 0.00, 0.00, 0.00 | 2,160 | 1 | 2,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 0.00, 0.00, 0.00 | 1,988 | 1 | 1,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 2.12 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 2.12 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 2.35 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 2.35 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>History classroom · 3,714 triangles in the ranked frame</summary>

View `cl_history (0.00, 2.35)` at 12:12. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,662 triangles on visible shadow casters. Largest estimated groups were cl_history (3,642 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-classroom-history.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.13, 1.48, 2.27 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.10, 1.45, 2.27 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.26, 1.34, 2.50 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.28, 1.32, 2.50 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Christmas Square, front of tree, daylight · 428,799 triangles in the ranked frame</summary>

View `city (-19.35, -8.40)` at 12:07. Sources include `js/09-mainloop.js holBuild / buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 194,935 triangles on visible shadow casters. Largest estimated groups were city (321,955 triangles), hills and far trees (56,380 triangles), farm static (28,730 triangles). [Screenshot](round-30/pc-perf-r30-xmas-12-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Christmas Square, across the bench, daylight · 475,702 triangles in the ranked frame</summary>

View `city (-14.20, -10.70)` at 12:07. Sources include `js/09-mainloop.js holBuild / buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 201,185 triangles on visible shadow casters. Largest estimated groups were city (367,939 triangles), hills and far trees (55,036 triangles), farm static (28,730 triangles). [Screenshot](round-30/pc-perf-r30-xmas-12-4.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Christmas Square, front of tree, snowfall · 431,923 triangles in the ranked frame</summary>

View `city (-19.35, -8.40)` at 21:18. Sources include `js/09-mainloop.js holBuild / buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 194,319 triangles on visible shadow casters. Largest estimated groups were city (325,157 triangles), hills and far trees (57,220 triangles), farm static (28,730 triangles). [Screenshot](round-30/pc-perf-r30-xmas-21-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Christmas Square, across the bench, snowfall · 473,474 triangles in the ranked frame</summary>

View `city (-14.20, -10.70)` at 21:20. Sources include `js/09-mainloop.js holBuild / buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 198,253 triangles on visible shadow casters. Largest estimated groups were city (370,899 triangles), hills and far trees (55,036 triangles), farm static (28,730 triangles). [Screenshot](round-30/pc-perf-r30-xmas-21-4.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Christmas Square, same angle out of season · 416,163 triangles in the ranked frame</summary>

View `city (-19.35, -8.40)` at 21:18. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 184,169 triangles on visible shadow casters. Largest estimated groups were city (324,915 triangles), hills and far trees (56,380 triangles), farm static (28,730 triangles). [Screenshot](round-30/pc-perf-r30-xmas-off-control.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home exterior, garden entrance · 255,997 triangles in the ranked frame</summary>

View `city (-111.00, -8.00)` at 12:08. Sources include `js/03-game.js laneHouse / buildYard`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 85,068 triangles on visible shadow casters. Largest estimated groups were city (172,311 triangles), hills and far trees (54,196 triangles), farm static (28,730 triangles). [Screenshot](round-30/ipad-perf-r30-garden-house.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 0.00, 0.00, 0.00 | 7,664 | 1 | 7,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.56 × 7.34 × 33.10 | 0.00, 0.00, 0.00 | 7,268 | 1 | 7,268 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home garden, ripe crops · 226,945 triangles in the ranked frame</summary>

View `city (-112.30, -19.58)` at 12:09. Sources include `js/03-game.js updGarden / buildYard`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 66,336 triangles on visible shadow casters. Largest estimated groups were city (145,867 triangles), hills and far trees (51,340 triangles), farm static (28,726 triangles). [Screenshot](round-30/ipad-perf-r30-garden-ripe.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | -115.00, 0.17, -20.90 | 6,800 | 1 | 6,800 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | garden crop / buildWinterCrop · baked mesh outline | 1.48 × 0.19 × 1.06 | -115.00, 0.17, -20.90 | 6,512 | 1 | 6,512 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home interior, after placing harvest · 7,068 triangles in the ranked frame</summary>

View `home (0.00, 2.45)` at 12:09. Sources include `js/03-game.js houseFloors / addHomeItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,124 triangles on visible shadow casters. Largest estimated groups were home items (3,648 triangles), home (3,220 triangles), player body (200 triangles). [Screenshot](round-30/ipad-perf-r30-garden-home-furnished.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / addHomeItem, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 0.00, 0.00, 0.00 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / addHomeItem, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 0.00, 0.00, 0.00 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / addHomeItem, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 0.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | snowdrops / buildFurn · Sphere outline | 0.11 × 0.12 × 0.12 | 1.46, 0.70, -1.65 | 108 | 9 | 108 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | snowdrops / buildFurn · Sphere outline | 0.11 × 0.12 × 0.12 | 1.43, 0.70, -1.67 | 108 | 9 | 108 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | snowdrops / buildFurn · Sphere outline | 0.11 × 0.12 × 0.12 | 1.46, 0.70, -1.68 | 108 | 9 | 108 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | snowdrops / buildFurn · Sphere outline | 0.11 × 0.12 × 0.12 | 1.61, 0.64, -1.63 | 108 | 9 | 108 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | snowdrops / buildFurn · Sphere outline | 0.11 × 0.12 × 0.12 | 1.64, 0.64, -1.63 | 108 | 9 | 108 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | snowdrops / buildFurn · Sphere outline | 0.11 × 0.12 × 0.12 | 1.62, 0.64, -1.66 | 108 | 9 | 108 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | snowdrops / buildFurn · Sphere outline | 0.11 × 0.12 × 0.12 | 1.65, 0.75, -1.82 | 108 | 9 | 108 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm, approach to the stables · 137,331 triangles in the ranked frame</summary>

View `city (-111.96, -107.30)` at 12:12. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 25,458 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (50,357 triangles), farm static (23,592 triangles). [Screenshot](round-30/pc-perf-r30-farm-stables.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 0.00, 0.00, 0.00 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm, cow and sheep field · 145,471 triangles in the ranked frame</summary>

View `city (-142.00, -104.00)` at 12:12. Sources include `js/02-world.js buildFarm / farmLiveAll`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 32,172 triangles on visible shadow casters. Largest estimated groups were city (57,277 triangles), hills and far trees (51,340 triangles), farm static (24,816 triangles). [Screenshot](round-30/pc-perf-r30-farm-cow.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm, jump field toward west · 112,517 triangles in the ranked frame</summary>

View `city (-178.00, -103.00)` at 12:12. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 5,194 triangles on visible shadow casters. Largest estimated groups were city (55,359 triangles), hills and far trees (51,340 triangles), farm static (5,134 triangles). [Screenshot](round-30/pc-perf-r30-farm-jump.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Farm, paddock at night in the snow · 167,909 triangles in the ranked frame</summary>

View `city (-109.90, -104.20)` at 21:18. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 40,224 triangles on visible shadow casters. Largest estimated groups were city (60,237 triangles), hills and far trees (51,340 triangles), farm static (28,726 triangles). [Screenshot](round-30/pc-perf-r30-farm-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach shoreline in daylight · 43,912 triangles in the ranked frame</summary>

View `beach (-11.40, 8.00)` at 12:29. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 14,400 triangles on visible shadow casters. Largest estimated groups were beach (43,216 triangles), Mesh (624 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-beach-day.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 172.75 × 48.37 × 476.87 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 171.84 × 47.47 × 475.09 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach shoreline at night in snow · 34,854 triangles in the ranked frame</summary>

View `beach (2.45, 7.50)` at 21:18. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 12,836 triangles on visible shadow casters. Largest estimated groups were beach (34,182 triangles), Mesh (624 triangles), player body (48 triangles). [Screenshot](round-30/ipad-perf-r30-beach-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 170.53 × 48.54 × 483.83 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 169.61 × 47.64 × 482.05 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop ground floor · 85,576 triangles in the ranked frame</summary>

View `pets (0.00, 3.75)` at 12:12. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 29,524 triangles on visible shadow casters. Largest estimated groups were Group (43,840 triangles), pets (41,664 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-petshop-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.39, 3.94, -2.97 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.57, 4.08, -3.00 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.45, 4.09, -3.14 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.38, -3.28 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Velvet Room darts room · 20,948 triangles in the ranked frame</summary>

View `mafia (8.80, -6.80)` at 21:18. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,452 triangles on visible shadow casters. Largest estimated groups were mafia (20,898 triangles), player body (48 triangles), mafia items (2 triangles). [Screenshot](round-30/pc-perf-r30-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.89, 1.45, -6.88 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 8.66, 1.48, -6.88 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 8.80, 1.33, -6.67 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 8.81, 1.54, -6.67 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Velvet Room Back Bar · 38,874 triangles in the ranked frame</summary>

View `mafia (8.39, 1.51)` at 21:18. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 3 glow or transparent meshes and 15,028 triangles on visible shadow casters. Largest estimated groups were mafia (35,156 triangles), mafia items (3,646 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-club-backbar.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 11.23, 0.00, 3.30 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 10.38, 1.10, -0.53 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, -1.95 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.28, -1.46 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 13.12, 1.28, -0.97 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 13.12, 1.28, -0.48 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, 0.01 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.28, 0.50 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Christmas Square, controlled PC rerun · 435,057 triangles in the ranked frame</summary>

View `city (-19.35, -8.40)` at 21:19. Sources include `js/09-mainloop.js holBuild / buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 196,355 triangles on visible shadow casters. Largest estimated groups were city (325,157 triangles), hills and far trees (56,380 triangles), farm static (28,730 triangles). [Screenshot](round-30/pc-perf-r30-xmas-isolated-on.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Christmas Square, controlled PC out of season · 413,023 triangles in the ranked frame</summary>

View `city (-19.35, -8.40)` at 21:19. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 181,909 triangles on visible shadow casters. Largest estimated groups were city (325,157 triangles), hills and far trees (57,220 triangles), farm static (28,730 triangles). [Screenshot](round-30/pc-perf-r30-xmas-isolated-off.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables, controlled PC rerun · 136,551 triangles in the ranked frame</summary>

View `city (-112.77, -107.02)` at 12:05. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 25,786 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (48,677 triangles), farm static (23,592 triangles). [Screenshot](round-30/pc-perf-r30-farm-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 0.00, 0.00, 0.00 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School hallway, controlled PC rerun · 6,806 triangles in the ranked frame</summary>

View `school (0.10, 2.85)` at 12:05. Sources include `js/02-world.js buildSchool`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,408 triangles on visible shadow casters. Largest estimated groups were school (4,474 triangles), Group (2,260 triangles), player body (72 triangles). [Screenshot](round-30/pc-perf-r30-school-isolated.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 0.00, 0.00, 0.00 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 0.00, 0.00, 0.00 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 5.25, 1.10, -3.50 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | -5.25, 1.10, -3.50 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 0.00, 0.00, 0.00 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 5.25, 1.10, -3.50 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 5.25, 0.00, -3.50 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | -5.25, 1.10, -3.50 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Christmas Square, controlled PC camera turned away · 470,364 triangles in the ranked frame</summary>

View `city (-19.35, -8.40)` at 21:19. Sources include `js/09-mainloop.js holBuild / buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 26 glow or transparent meshes and 188,141 triangles on visible shadow casters. Largest estimated groups were city (404,673 triangles), hills and far trees (54,196 triangles), holiday decorations and Santa (7,331 triangles). [Screenshot](round-30/pc-perf-r30-xmas-isolated-lookaway.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane guest room, pet card · 4,448 triangles in the ranked frame</summary>

View `visit (1.85, 1.55)` at 21:18. Sources include `js/03-game.js visFill and js/01-models.js makePet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 1,228 triangles on visible shadow casters. Largest estimated groups were visit (2,020 triangles), Group (1,824 triangles), visit items (468 triangles). [Screenshot](round-30/iphone-perf-guest17-living.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | visFill / makePet, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | visFill / makePet, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Biscuit / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.00, 1.10, 0.30 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.92, 0.62, 0.36 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.08, 0.62, 0.24 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.92, 0.62, 0.36 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -1.08, 0.62, 0.24 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Waffles / remote dog · baked mesh | 0.51 × 0.32 × 0.41 | -0.20, 0.38, 1.11 | 108 | 1 | 108 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Biscuit / peer avatar · baked mesh outline | 0.70 × 0.87 × 0.60 | -1.00, 1.10, 0.30 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mochi / remote cat · baked mesh | 0.31 × 0.35 × 0.26 | 0.54, 0.36, 1.41 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>
