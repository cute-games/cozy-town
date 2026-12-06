# Cozy Town bug hunt · Round 31

Tested `claude/hunt-fixes` at `2eb8cc16e69bb94507ab1267b2d4e6252805eaef`, build **2026120611**. Six independent Chromium profiles shared one local presence relay and the build’s own multiplayer receiver. The relay covers in-game state exchange and does not measure production Firebase latency. Same game assets and game logic as the pinned build. Test fixtures supplied bookings, balances and furnishings where needed. Controls used keyboard, mouse or browser touch input. Stepped game time staged specific checks. Mafia phase timers ran on real elapsed time.

Viewports were PC **1366×768**, iPad **1180×820** with touch, and sideways iPhone **844×390** with touch. Captures include light and dark UI themes, daylight, winter night and snow. Positions inside rooms and at the beach are local x,z. Outdoor town positions use town coordinates. Severity **1** affects visuals, feedback or resource use, **2** disrupts a normal activity, and **3** blocks play or causes lasting loss.

## Fix rechecks, run first

| Original | Result | Observation | Evidence |
| --- | --- | --- | --- |
| R29 B01 · Tree Park log footing | **Pass** | On both paths, the observed heights followed the round log rather than its crown. At the exact tested edges the Easy log supported the player at 1.048 m against a 1.350 m crown and the Hard log at 1.696 m against a 1.850 m crown. The peer heights matched within a centimetre after presence rounding. In-place jumps still left the supported surface. The control deliberately stepped off an edge and fell normally. | [Hard log watcher](round-31/ipad-r31-park-log-hard-2-watcher.jpg), [Easy exact edge](round-31/iphone-r31-exact-log-easy-1.jpg), [Hard exact edge](round-31/iphone-r31-exact-log-hard-1.jpg) |
| R16 C03 · Booked class before school hours | **Pass** | Math and English each kept the booking and refused to start at about 21:30. The same desk actions started the lessons the next morning after 08:00. PC, iPad and sideways iPhone all passed. | [Closed Math, iPhone](round-31/iphone-r31-school-closed-math.jpg), [Open Math, iPhone](round-31/iphone-r31-school-open-math.jpg), [Closed English, PC](round-31/pc-r31-school-closed-english.jpg), [Open English, PC](round-31/pc-r31-school-open-english.jpg) |
| R19 B02 · Third Hard checkpoint flag | **Pass** | The raised flag no longer fills the look-ahead view from the landing. The checkpoint was lit and the flag mesh remained in place above that sightline. | [PC landing](round-31/pc-r31-flag-forward-12.jpg), [PC looking up at the flag](round-31/pc-r31-flag-look-up-12.jpg), [iPad landing](round-31/ipad-r31-flag-forward-12.jpg), [iPhone landing](round-31/iphone-r31-flag-forward-21.jpg) |
| R05 B02 · Wrong homework mark counted once | **Pass** | Across Math and English on PC, iPad and sideways iPhone, the starting count of 0 advanced to 1, 1, 1, 2, 2. Three wrong taps on the first row counted once. Two wrong taps on the next row added one. | [Math repeated marks](round-31/iphone-r31-school-mark-repeat-math.jpg), [English repeated marks](round-31/pc-r31-school-mark-repeat-english.jpg), [iPad English control](round-31/ipad-r31-school-mark-repeat-english.jpg) |
| R11 B02 · Overlapping rugs | **Partial** | The guest’s current layout had levels 0.0004 and 0.0008 m. Putting away an earlier unrelated rug and placing another over the surviving one put both at 0.0008 m on the host. The rug flickered in both layouts tested. See B01. | [PC host](round-31/pc-r31-rugs-after-host-1.jpg), [iPhone host](round-31/iphone-r31-rugs-after-host-1.jpg), [iPad guest](round-31/ipad-r31-rugs-after-guest-1.jpg), [Fresh overlap control](round-31/pc-r31-rugs-initial-overlap.jpg) |
| R23 B05 · Sidestep on the watcher | **Pass** | A real D-key sidestep on PC showed alternating sideways leg roll from −0.55 to +0.54 rad on the iPad. The forward walk had zero sideways leg roll. | [Sidestep video](round-31/gait-close-D.webm), [Forward walk video](round-31/gait-close-W.webm) |
| R23 B06 · Sprint on the watcher | **Pass** | The watcher received the sprint flag and advanced the animation 1.50× faster than on the ordinary walk over identical frame intervals. | [Sprint video](round-31/gait-close-run.webm), [Walk control](round-31/gait-close-W.webm) |
| R28 B02 · Salon customer walks out | **Pass** | Tom and Finn both stood after payment and walked from the chair toward the door. The worker and watcher saw each customer in the aisle. The first job paid 60 coins. | [Tom seated](round-31/ipad-r31-salon-customer-gone-0-before.jpg), [Tom in aisle](round-31/ipad-r31-salon-customer-gone-0-watcher.jpg), [Finn in aisle](round-31/ipad-r31-salon-customer-gone-1-watcher.jpg) |
| R07 B05 · Friend’s zip-line handle and arms | **Pass for visibility · B02 remains** | Both riders’ arms pitched up to −3.10 rad and the watcher drew the handle. The bar still looks disconnected from the overhead cable. See B02. | [iPad watcher](round-31/ipad-r31-park-zip-observer-mid-1.jpg), [PC watcher](round-31/pc-r31-park-zip-observer-mid-2.jpg) |
| R01 B02 · Shelf boards | **Pass** | In the shared 3 m shelf model, each of the three board ends was 90 mm inboard of the outer end of the cabinet. The Market and Pet Shop use the same shelf builder. | [iPad Market](round-31/ipad-r31-shelf-market-day.jpg), [iPhone Pet Shop](round-31/iphone-r31-shelf-pet-shop-day.jpg) |
| R30 A02 · Friend plants and picks without rebuilding the house | **Pass** | Two complete plant, ripen and harvest cycles caused six observer crop updates, zero calls to rebuild the friend’s house shell, and no leaks in the replaced geometry set. All eight old crop geometries emitted disposal. House child IDs remained unchanged throughout. | [First planting](round-31/ipad-r31-guest-garden-planted-0.jpg), [PC observer after second harvest](round-31/pc-r31-guest-garden-observer-after-1.jpg) |

## Six-client playthrough

All six clients were online in the same room. Each logged five peers on the tested build. Team A was Camera (PC light), Player (iPhone dark), and Watcher (iPad light). Team B was Fern (iPad light), Pip (iPhone dark), and Ash (iPhone light). Team A remained present while Team B used apartment door 31 and played at the table. Both teams’ presence and shared Mafia IDs were recorded at phase changes.

- **Photographer.** 68 fresh patrol shots cover multiple clockwise and reverse views of the Flower Shop, beach, club, Pet Shop and their town approaches. Daylight and snowy night views use the same local coordinates. [Flower Shop, day](round-31/pc-r31-patrol-12-flowers-0.jpg), [Flower Shop, night](round-31/pc-r31-patrol-21-flowers-6.jpg), [Beach kiosk, day](round-31/pc-r31-patrol-12-beach-2.jpg), [Pier approaching from shore](round-31/pc-r31-patrol-12-beach-4.jpg), [Night sea](round-31/pc-r31-patrol-21-beach-7.jpg), [Velvet Room](round-31/pc-r31-patrol-12-mafia-0.jpg), [Jukebox corner](round-31/pc-r31-patrol-12-mafia-4.jpg), [Back Bar stools and counter](round-31/pc-r31-patrol-21-mafia-6.jpg), [Town approach](round-31/pc-r31-patrol-21-city-0.jpg).

- **Flower Shop.** A tulip pot cost 45 coins, added 1 Gardening XP and entered My stuff. The 22:06 purchase was inside the shop’s 07:00–23:00 hours. An open card at 23:10 showed the closed notice, refused the purchase and kept the balance and inventory. [pc 1](round-31/pc-r31-flower-buy-tulips.jpg), [iphone 2](round-31/iphone-r31-town-flower-shop-player.jpg), [pc 3](round-31/pc-r31-flower-after-closing.jpg).

- **Beach.** Checked the pier’s **Look out to sea** action, the kiosk and the snow off the coast. Ordinary walking stopped at x=11.30 on the beach near z=−7.00 and z=25.15. Two paired tennis rallies verified the spectator issue. [iphone 1](round-31/iphone-r31-town-pier-player.jpg), [iphone 2](round-31/iphone-r31-beach-coast-stops.jpg), [iphone 3](round-31/iphone-r31-town-beach-kiosk-player.jpg).

- **Velvet Room dance area.** Checked the floor by the jukebox and the Back Bar booth aisle. The jukebox is decorative in this build. The home dance floor supplies the played dance practice. [pc 1](round-31/pc-r31-patrol-12-mafia-4.jpg), [pc 2](round-31/pc-r31-patrol-21-mafia-7.jpg).

- **Back Bar.** Opened the menu, ordered lemonade and tested both sequential and simultaneous stool actions. [iphone 1](round-31/iphone-r31-town-bar-menu-player.jpg), [pc 2](round-31/pc-r31-bar-actual-receipt.jpg), [ipad 3](round-31/ipad-r31-club-sequential-taken.jpg).

- **Zoo coverage.** The runtime location list and the map exposed no separate Zoo. I inspected the Pet Shop exhibits on two levels and the farm enclosures for the animal views. [pc 1](round-31/pc-r31-petshop-exhibits-ground.jpg), [pc 2](round-31/pc-r31-petshop-exhibits-upper.jpg), [pc 3](round-31/pc-perf-r31-farm-paddock.jpg).

- **Pet care.** The player bought food and fed Waffles at home. The player avatar remained visible in the Pet Shop on the observer page. [iphone 1](round-31/iphone-r31-town-pet-food-player.jpg), [ipad 2](round-31/ipad-r31-town-pet-food-watcher.jpg), [iphone 3](round-31/iphone-r31-town-fed-pet.jpg).

- **Phone.** Opened Quests. The player’s location and name tag remained visible on the watcher’s screen. [iphone 1](round-31/iphone-r31-town-phone-quests-player.jpg), [ipad 2](round-31/ipad-r31-town-phone-quests-watcher.jpg).

- **Zip line.** The watcher tracked the in-motion rider and their landed pose. [iphone 1](round-31/iphone-r31-town-zip-in-motion-player.jpg), [ipad 2](round-31/ipad-r31-town-zip-in-motion-watcher.jpg), [ipad 3](round-31/ipad-r31-town-zip-arrival-watcher.jpg).

- **Darts.** The Team A player scored 47 across three throws. The observer checked the side view at the line. [Player’s result](round-31/iphone-r31-town-dart-3-player.jpg), [Watcher](round-31/ipad-r31-town-dart-3-watcher.jpg)

- **Dance.** The home-disco practice reached the result, with the other client watching. [iphone-r31-newest-dance-practice-done](round-31/iphone-r31-newest-dance-practice-done.jpg).

- **Job.** The delivery route completed one handoff and paid 40 coins. [Player at handoff](round-31/iphone-r31-town-pizza-paid-player.jpg), [Observer](round-31/ipad-r31-town-pizza-paid-watcher.jpg).

### Mafia at the table

- **Match 1 · Mafia won.** Fern as Doctor, Pip as Detective, Ash as Mafia. 5 verified body taps. 👻 Round 1, night: Gina Gelato was caught · 🗳️ Round 1, vote: Tony Meatball voted out (not Mafia) · 👻 Round 2, night: Pip was caught. [ipad-team-b-Fern-r31-newest-g1-result](round-31/ipad-team-b-Fern-r31-newest-g1-result.jpg), [iphone-team-b-Ash-r31-newest-g1-result](round-31/iphone-team-b-Ash-r31-newest-g1-result.jpg), [iphone-team-b-Pip-r31-newest-g1-result](round-31/iphone-team-b-Pip-r31-newest-g1-result.jpg).

- **Match 2 · Mafia won.** Fern as Townsfolk, Pip as Townsfolk, Ash as Doctor. 3 verified body taps. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Ash voted out (not Mafia) · 👻 Round 2, night: Fern was caught. [ipad-team-b-Fern-r31-newest-g2-result](round-31/ipad-team-b-Fern-r31-newest-g2-result.jpg), [iphone-team-b-Ash-r31-newest-g2-result](round-31/iphone-team-b-Ash-r31-newest-g2-result.jpg), [iphone-team-b-Pip-r31-newest-g2-result](round-31/iphone-team-b-Pip-r31-newest-g2-result.jpg).

The camera stayed locked at the seats during active phases. Doctor and Detective views stayed open when their actions were due. Ghosts remained in a watcher view after elimination. The living Townsfolk saw closed eyelids at night and the table returned at dawn. Body selections were hit-tested against chest and torso meshes with the canvas or touch layer on top. [ipad-team-b-Fern-r31-newest-g1-night-1-Fern-body](round-31/ipad-team-b-Fern-r31-newest-g1-night-1-Fern-body.jpg), [ipad-team-b-Fern-r31-newest-g1-night-2-Fern-body](round-31/ipad-team-b-Fern-r31-newest-g1-night-2-Fern-body.jpg) [ipad-team-b-Fern-r31-newest-g1-vote-1-Fern-body](round-31/ipad-team-b-Fern-r31-newest-g1-vote-1-Fern-body.jpg), [ipad-team-b-Fern-r31-newest-g2-vote-1-Fern-body](round-31/ipad-team-b-Fern-r31-newest-g2-vote-1-Fern-body.jpg) [ipad-team-b-Fern-r31-newest-g2-night-1-Fern-eyes](round-31/ipad-team-b-Fern-r31-newest-g2-night-1-Fern-eyes.jpg), [ipad-team-b-Fern-r31-newest-g2-night-2-Fern-eyes](round-31/ipad-team-b-Fern-r31-newest-g2-night-2-Fern-eyes.jpg).

A ghost was shown the existing vote banner without a vote control. This repeats R26 B04. [iphone-team-b-Pip-r31-newest-g2-vote-1-Pip-ghost-vote](round-31/iphone-team-b-Pip-r31-newest-g2-vote-1-Pip-ghost-vote.jpg).

**Console.** The six profiles reported no uncaught page errors or failed HTTP requests in this playthrough.

The two stock-display batches in the Flower Shop still submitted **47,280 triangles** facing the exit. At that angle all of those triangles were outside the main camera’s frustum. The smaller total than the 67,080 triangles in R17 A03 reflects the lower-detail stock meshes. This is a follow-up measurement of the existing issue. [PC exit-facing](round-31/pc-r31-geometry-cull-flowers-0.jpg), [iPhone repeat](round-31/iphone-r31-geometry-cull-flowers-0.jpg).

## Owner’s stair and side-on walking checks

Player-eye views cover the last steps, the top, and arrival. Apartments by the park uses the shared apartment stairs model. Door 31 enters the Velvet Room level with its hallway. The school hall and classroom doors are on one playable level.

| Stair flight | PC player’s eyes | iPad player’s eyes |
| --- | --- | --- |
| Home 2 | [last steps](round-31/pc-r31-stairs-home-2-last-steps.jpg), [top](round-31/pc-r31-stairs-home-2-top.jpg), [arrival](round-31/pc-r31-stairs-home-2-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-home-2-last-steps.jpg), [top](round-31/ipad-r31-stairs-home-2-top.jpg), [arrival](round-31/ipad-r31-stairs-home-2-arrival.jpg) |
| Home 3 | [last steps](round-31/pc-r31-stairs-home-3-last-steps.jpg), [top](round-31/pc-r31-stairs-home-3-top.jpg), [arrival](round-31/pc-r31-stairs-home-3-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-home-3-last-steps.jpg), [top](round-31/ipad-r31-stairs-home-3-top.jpg), [arrival](round-31/ipad-r31-stairs-home-3-arrival.jpg) |
| Home 4 | [last steps](round-31/pc-r31-stairs-home-4-last-steps.jpg), [top](round-31/pc-r31-stairs-home-4-top.jpg), [arrival](round-31/pc-r31-stairs-home-4-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-home-4-last-steps.jpg), [top](round-31/ipad-r31-stairs-home-4-top.jpg), [arrival](round-31/ipad-r31-stairs-home-4-arrival.jpg) |
| Home 5 | [last steps](round-31/pc-r31-stairs-home-5-last-steps.jpg), [top](round-31/pc-r31-stairs-home-5-top.jpg), [arrival](round-31/pc-r31-stairs-home-5-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-home-5-last-steps.jpg), [top](round-31/ipad-r31-stairs-home-5-top.jpg), [arrival](round-31/ipad-r31-stairs-home-5-arrival.jpg) |
| Home 6 | [last steps](round-31/pc-r31-stairs-home-6-last-steps.jpg), [top](round-31/pc-r31-stairs-home-6-top.jpg), [arrival](round-31/pc-r31-stairs-home-6-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-home-6-last-steps.jpg), [top](round-31/ipad-r31-stairs-home-6-top.jpg), [arrival](round-31/ipad-r31-stairs-home-6-arrival.jpg) |
| Friends Lane home 2 | [last steps](round-31/pc-r31-stairs-guest-home-2-last-steps.jpg), [top](round-31/pc-r31-stairs-guest-home-2-top.jpg), [arrival](round-31/pc-r31-stairs-guest-home-2-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-guest-home-2-last-steps.jpg), [top](round-31/ipad-r31-stairs-guest-home-2-top.jpg), [arrival](round-31/ipad-r31-stairs-guest-home-2-arrival.jpg) |
| Friends Lane home 3 | [last steps](round-31/pc-r31-stairs-guest-home-3-last-steps.jpg), [top](round-31/pc-r31-stairs-guest-home-3-top.jpg), [arrival](round-31/pc-r31-stairs-guest-home-3-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-guest-home-3-last-steps.jpg), [top](round-31/ipad-r31-stairs-guest-home-3-top.jpg), [arrival](round-31/ipad-r31-stairs-guest-home-3-arrival.jpg) |
| Park Apartments 2 | [last steps](round-31/pc-r31-stairs-apartments-2-last-steps.jpg), [top](round-31/pc-r31-stairs-apartments-2-top.jpg), [arrival](round-31/pc-r31-stairs-apartments-2-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-apartments-2-last-steps.jpg), [top](round-31/ipad-r31-stairs-apartments-2-top.jpg), [arrival](round-31/ipad-r31-stairs-apartments-2-arrival.jpg) |
| Park Apartments 3 | [last steps](round-31/pc-r31-stairs-apartments-3-last-steps.jpg), [top](round-31/pc-r31-stairs-apartments-3-top.jpg), [arrival](round-31/pc-r31-stairs-apartments-3-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-apartments-3-last-steps.jpg), [top](round-31/ipad-r31-stairs-apartments-3-top.jpg), [arrival](round-31/ipad-r31-stairs-apartments-3-arrival.jpg) |
| Vet 2 | [last steps](round-31/pc-r31-stairs-vet-2-last-steps.jpg), [top](round-31/pc-r31-stairs-vet-2-top.jpg), [arrival](round-31/pc-r31-stairs-vet-2-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-vet-2-last-steps.jpg), [top](round-31/ipad-r31-stairs-vet-2-top.jpg), [arrival](round-31/ipad-r31-stairs-vet-2-arrival.jpg) |
| Pet Shop 2 | [last steps](round-31/pc-r31-stairs-pet-shop-2-last-steps.jpg), [top](round-31/pc-r31-stairs-pet-shop-2-top.jpg), [arrival](round-31/pc-r31-stairs-pet-shop-2-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-pet-shop-2-last-steps.jpg), [top](round-31/ipad-r31-stairs-pet-shop-2-top.jpg), [arrival](round-31/ipad-r31-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | [last steps](round-31/pc-r31-stairs-pet-shop-3-last-steps.jpg), [top](round-31/pc-r31-stairs-pet-shop-3-top.jpg), [arrival](round-31/pc-r31-stairs-pet-shop-3-arrival.jpg) | [last steps](round-31/ipad-r31-stairs-pet-shop-3-last-steps.jpg), [top](round-31/ipad-r31-stairs-pet-shop-3-top.jpg), [arrival](round-31/ipad-r31-stairs-pet-shop-3-arrival.jpg) |

**Open at the top** on both Pet Shop stair flights, with the next storey visible before arrival. **Window and wall ahead before the fade** on home floors 2–6, the two Park Apartments flights, and the Vet and Friends Lane landings. Each destination is open after the fade. This repeats the owner’s existing R23 stair sightline issue. The old black wedge on home floors 3–6 was absent. The Flower Shop, Market, Toy Store, Library, Clothes Shop, Salon, Café, Pizzeria, Bakery and Ice Cream Shop had no upper-floor action. The Fire Station has a separate pole. [School hall](round-31/pc-r31-stairs-school-hall.jpg), [History classroom](round-31/ipad-r31-stairs-school-history.jpg), [Door 31](round-31/pc-r31-apartment-door-31.jpg), [Velvet Room arrival](round-31/ipad-r31-velvet-door-31-arrival.jpg), [Flower Shop control](round-31/ipad-r31-stairs-control-flowers.jpg), [Fire Station control](round-31/pc-r31-stairs-control-fire.jpg).

**Side-on walking.** The iPad watcher recorded alternating arm pitch of −0.42 to +0.44 rad, leg pitch of −0.55 to +0.53 rad, and torso bob of about 3.5 cm. Arms and legs swung in opposite pairs. When the player turned, the remote body followed by about 80° in the filmed samples. The sidestep used the sideways leg axis and the sprint advanced at 1.50× the walk cadence. [Player walk and turn](round-31/gait-close-W.webm), [Sidestep](round-31/gait-close-D.webm), [Sprint](round-31/gait-close-run.webm).

- **Club regular.** Partial stride samples show alternating arms and feet, with a small torso bob. [Side-on film](round-31/side-club-regular.webm).

- **Town pedestrian.** Partial stride samples show alternating arms and feet, with a small torso bob. [Side-on film](round-31/side-townsfolk.webm).

- **Town friend.** Partial stride samples show alternating arms and feet, with a small torso bob. [Side-on film](round-31/side-town-friend.webm).

## Confirmed findings

| ID | Severity | Where | Reproduction and recheck | Screenshot |
| --- | ---: | --- | --- | --- |
| A01 | 1 | Velvet Room darts lane `(8.77, −6.80)` facing the board | The club’s cross-room solid and outline batches submitted **20,392 triangles**. At least **18,176** lay fully outside the camera, with 18,168 clipped on the iPhone repeat. The other end of the darts room gave another mostly clipped sample. The dartboard itself remains in frame. | [PC darts view](round-31/pc-r31-geometry-cull-mafia-0.jpg), [iPhone repeat](round-31/iphone-r31-geometry-cull-mafia-0.jpg), [PC side angle](round-31/pc-r31-geometry-cull-mafia-1.jpg) |
| B01 | 2 | Own home, ground-floor rug overlap near `(0.12, −0.75)` | Put away an earlier rug across the room, then place a second rug 0.25 m over the surviving rug. The host sees large pink and yellow fragments across the overlap from two angles. The mesh levels are both 0.0008 m. The guest sees intact layers at 0.0004 and 0.0008 m. Reproduced on PC by day and sideways iPhone at night after letting the visit state settle. | [PC host](round-31/pc-r31-rugs-after-host-1.jpg), [PC host opposite angle](round-31/pc-r31-rugs-after-host-2.jpg), [iPad guest control](round-31/ipad-r31-rugs-after-guest-1.jpg), [iPhone host repeat](round-31/iphone-r31-rugs-after-host-1.jpg) |
| B02 | 1 | Tree Park zip line, near town `(132.5, −36.3)` | A friend’s raised hands and grip show up, but you can see an open vertical gap from the grip to the cable. The watcher’s model is just a horizontal bar. The rider’s view draws the crossbar and the two upright links. The missing links are about 0.5 m long. Repeated with the PC and iPad swapping roles. | [iPad watcher](round-31/ipad-r31-park-zip-observer-mid-1.jpg), [PC watcher repeat](round-31/pc-r31-park-zip-observer-mid-2.jpg), [Rider view](round-31/ipad-r31-park-zip-rider-mid-2.jpg) |
| B03 | 1 | Beach tennis, player baseline `(−19.4, 34.0)`, watcher near `(−16.5, 35.9)` | A friend can watch the player’s avatar return a shot, but the racket and ball are missing and Coach Sunny is standing off the court. The same player lost the swing pose and stood with empty hands on the watcher’s view. Swapped PC and iPad roles after dark and reproduced the presentation gap. Both players could play their own rallies. | [Player by day](round-31/pc-r31-tennis-rally-1-player.jpg), [iPad watcher by day](round-31/ipad-r31-tennis-rally-1-observer.jpg), [iPad player after dark](round-31/ipad-r31-tennis-rally-2-player.jpg), [PC watcher after dark](round-31/pc-r31-tennis-rally-2-observer.jpg) |
| B04 | 1 | Back Bar, facing Tony at `(12.70, 0.00)` | An order of lemonade charged 5 coins and added 12 hunger points. Tony changed to the serving pose on the buyer’s screen while the friend alongside still saw him wiping the counter. Only the buyer recorded a served event. Repeated with PC and iPad switching roles. | [PC buyer](round-31/pc-r31-bar-serve-1-player.jpg), [iPad watcher](round-31/ipad-r31-bar-serve-1-watcher.jpg), [iPad buyer](round-31/ipad-r31-bar-serve-2-player.jpg), [PC watcher](round-31/pc-r31-bar-serve-2-watcher.jpg) |
| B05 | 1 | Back Bar, stools at `(11.10, −1.80)` and `(11.10, 0.60)` | A single seated friend sinks into the high stool. The chair’s seat top was 0.77 m, while the friend’s hips in the watcher’s scene were about 0.55 m. The stool cuts above the seated legs. Standing up returned the friend to the aisle normally. This also happens when one player alone uses the stool. | [PC seat view](round-31/pc-r31-bar-stool-low-1.jpg), [iPhone seat repeat](round-31/iphone-r31-bar-stool-low-2.jpg), [Standing control](round-31/pc-r31-bar-stool-standing-1.jpg) |
| B06 | 1 | Beach shoreline, near `(11.30, −7.00)` | At the landward end of the surf loop, the white foam becomes a perfectly straight stripe inland on the wet sand with a 0.30 m bare strip before the water starts. At the seaward end it reconnects to the sea. Repeated two cycles at the same camera and on sideways iPhone. The movement boundaries worked. | [PC detached stripe](round-31/pc-r31-beach-surf-0-detached.jpg), [PC connected control](round-31/pc-r31-beach-surf-0-attached.jpg), [iPhone cycle repeat](round-31/iphone-r31-beach-surf-1-detached.jpg) |
| C01 | 2 | Velvet Room Back Bar stools `(11.10, −0.60)` and `(11.10, 0.60)` | Two friends approached the same stool and both saw Sit down. A simultaneous click and tap seated both at exactly the same x,z. The third player saw the bodies occupying the same stool. A later one-at-a-time control displayed Taken by and kept the second player standing. | [First contested stool](round-31/iphone-r31-club-same-stool-1-observer.jpg), [Second contested stool](round-31/iphone-r31-club-same-stool-2-observer.jpg), [Sequential control](round-31/ipad-r31-club-sequential-taken.jpg) |

## Suggested fix order

| Priority | ID | Likely cause and change |
| ---: | --- | --- |
| 1 | C01 | `js/09-mainloop.js` · `mfSitAndBar`, `mfSeatTaken`. Resolve a same-seat claim by a shared stable order and return the other player to the aisle, using the bus contention fix as a reference. |
| 2 | B01 | `js/03-game.js` · `addHomeItem`, `removeHomeItem`, `visFill`. Recompute host rug levels when room order changes, using the same stable order as the visitor layout. |
| 3 | A01 | `js/09-mainloop.js` · `buildMafia`, `mfBuildRooms`. Bake and cull the Velvet Room, Back Bar and darts room separately. Keep doorway trim in the adjoining room chunks. |
| 4 | B05 | `js/03-game.js` · `mpPose` and `js/09-mainloop.js` · `mfSitAndBar`. Apply the club stool’s sit-height offset to the peer model as well as the first-person camera. |
| 5 | B03 | `js/02-world.js` · `tnRacket`, `updTennis` with `js/03-game.js` · `mpTick`, `mpPose`. Share the active court and swing event for nearby spectators. Show a held racket and use the same coach/ball state from the active court. |
| 6 | B02 | `js/03-game.js` · `mpPose` zip branch, and `js/09-mainloop.js` · `buildTreePark`, `tpZip`. Use the same trolley and grip geometry for local and remote riders. |
| 7 | B04 | `js/09-mainloop.js` · `ACT.mfbuy`, `mfNpcs`. Include a short serving cue in club presence so nearby friends see the same barman gesture. |
| 8 | B06 | `js/02-world.js` · `buildBeach`, `updBeach`. Keep the seaward edge tied to the water plane and animate the inland edge or change its opacity across the wash. |

## Self-review

- Repeated the rug edit on two profiles and checked the same layout on the guest. The known single-layout rug issue is the control for B01.
- Rechecked the zip line in both rider directions. Raised arms and the grip were present in both. The missing trolley links are the visible gap described in B02.
- Used conservative clip-plane exclusion for the geometry findings. A triangle counts as fully excluded only if all three points are outside the same plane. Shader, overdraw and occlusion costs were outside this measurement.
- Kept earlier known issues in their own reports, including the darts watcher’s seated pose, the target-selection mistake on ineligible Mafia bodies, the sandcastle’s local state and the generic beach batch issue. Checking pictures and recorded state together screened out scripter framing and timing differences.

**Confirmed findings** A 1 · B 6 · C 1.

## Lag and geometry

Each window ran for at least 5 seconds and counted only `requestAnimationFrame` callbacks that drew the main camera. The renderer used SwiftShader at device-pixel ratio 1. Six-player and other test sessions shared this machine during PC captures, so the numbers describe the test machine rather than physical PC, iPad or iPhone speed. Triangles and draws below come from the ranked main-camera frame, and textures are loaded resources.

| Scene | Profile | FPS | Seconds | Frames | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Flower Shop, sunflower window at night | PC | 1.28 ✓ | 5.48 | 7 | 48,226 | 16 | 31 | [View](round-31/pc-perf-r31-flowers-window.jpg) |
| Flower Shop, main displays | PC | 0.71 ✓ | 7.08 | 5 | 48,730 | 28 | 31 | [View](round-31/pc-perf-r31-flowers-stands.jpg) |
| Flower Shop, main displays · sideways iPhone | iPhone | 0.94 ✓ | 5.30 | 5 | 48,226 | 16 | 33 | [View](round-31/iphone-perf-r31-flowers-stands-iphone.jpg) |
| Beach pier, from the tip back to shore | PC | 0.22 ✓ | 9.03 | 2 | 59,486 | 88 | 42 | [View](round-31/pc-perf-r31-beach-pier.jpg) |
| Beach pier, from the tip back to shore · sideways iPhone | iPhone | 0.69 ✓ | 5.78 | 4 | 61,824 | 92 | 44 | [View](round-31/iphone-perf-r31-beach-pier-iphone.jpg) |
| Beach pier, facing open sea | PC | 1.46 ✓ | 5.48 | 8 | 24,554 | 43 | 42 | [View](round-31/pc-perf-r31-beach-sea.jpg) |
| Beach kiosk and food counter | PC | 1.04 ✓ | 5.77 | 6 | 38,336 | 49 | 42 | [View](round-31/pc-perf-r31-beach-kiosk.jpg) |
| Beach tennis, player baseline | PC | 1.15 ✓ | 5.22 | 6 | 47,456 | 94 | 42 | [View](round-31/pc-perf-r31-beach-tennis.jpg) |
| Beach tennis, player baseline · iPad | iPad | 0.68 ✓ | 5.90 | 4 | 46,182 | 80 | 31 | [View](round-31/ipad-perf-r31-beach-tennis-ipad.jpg) |
| Pet Shop, ground-floor exhibits | PC | 0.58 ✓ | 6.87 | 4 | 86,600 | 366 | 42 | [View](round-31/pc-perf-r31-petshop-exhibits.jpg) |
| Pet Shop, large-animal exhibits · iPad | iPad | 0.92 ✓ | 5.45 | 5 | 43,372 | 81 | 32 | [View](round-31/ipad-perf-r31-petshop-upper-ipad.jpg) |
| Farm animal paddock, Zoo comparison | PC | 0.22 ✓ | 9.25 | 2 | 151,071 | 416 | 43 | [View](round-31/pc-perf-r31-farm-paddock.jpg) |
| Velvet Room, looking across the Mafia table | PC | 0.58 ✓ | 5.17 | 3 | 83,419 | 642 | 80 | [View](round-31/pc-perf-r31-club-velvet.jpg) |
| Velvet Room, looking across the Mafia table · iPad | iPad | 0.28 ✓ | 7.20 | 2 | 73,701 | 567 | 67 | [View](round-31/ipad-perf-r31-club-velvet-ipad.jpg) |
| Back Bar, standing by the jukebox | PC | 0.65 ✓ | 6.12 | 4 | 42,895 | 185 | 81 | [View](round-31/pc-perf-r31-club-jukebox.jpg) |
| Back Bar, facing the counter and stools | PC | 0.66 ✓ | 6.07 | 4 | 39,242 | 135 | 81 | [View](round-31/pc-perf-r31-club-backbar.jpg) |
| Back Bar, facing the counter and stools · sideways iPhone | iPhone | 0.92 ✓ | 5.43 | 5 | 40,470 | 138 | 61 | [View](round-31/iphone-perf-r31-club-backbar-iphone.jpg) |
| Velvet Room, looking down the darts lane | PC | 0.30 ✓ | 6.70 | 2 | 20,948 | 15 | 81 | [View](round-31/pc-perf-r31-club-darts.jpg) |
| Tree Park, third Hard checkpoint | PC | 0.09 ✓ | 10.73 | 1 | 340,434 | 124 | 90 | [View](round-31/pc-perf-r31-treepark-hard.jpg) |
| Math classroom | PC | 1.14 ✓ | 6.17 | 7 | 4,110 | 17 | 94 | [View](round-31/pc-perf-r31-screen-school.jpg) |
| Salon, public floor | PC | 0.57 ✓ | 7.02 | 4 | 5,266 | 16 | 96 | [View](round-31/pc-perf-r31-salon-floor.jpg) |
| Home, ground floor | PC | 0.68 ✓ | 5.88 | 4 | 3,192 | 38 | 97 | [View](round-31/pc-perf-r31-home-rugs.jpg) |
| Market, shelving | PC | 0.35 ✓ | 8.50 | 3 | 33,546 | 25 | 99 | [View](round-31/pc-perf-r31-market-shelf.jpg) |

The highest triangle sample was **Tree Park, third Hard checkpoint** with **340,434 triangles** and **124 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **25,670 triangles**. The camera frustum contained about **122,183 triangles** on shadow casters and **3** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

**Geometry candidates**

- **Flower Shop.** Leave nearby blossoms and leaf silhouettes intact. Separate the three stand bays and hanging baskets for culling. Check small petal and pot-outline segments at the aisle distance before reducing them.
- **Beach and sea.** Keep the two-triangle sea and foam planes. Inspect covered pier mating faces and distant palms and hill silhouettes for simplification. Group batches by the pier, kiosk, dunes and court so looking toward the sea can cull land props.
- **Club.** Partition the three rooms and their baked outlines at the connecting openings. The glows and lamps are room effects. Keep nearby furniture contours and simplify small repeated bottle shoulders and bases or hidden join faces if close-ups match.
- **Pet Shop and farm.** Keep near exhibits. Simplify round animal parts only at long distance and take covered faces out of merged furniture or baths where possible. Instancing can reduce draw calls for repeated parts without changing their triangle count.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Flower Shop, sunflower window at night · 48,226 triangles in the ranked frame</summary>

View `flowers (-4.45, 1.30)` at 21:18. Sources include `js/02-world.js buildFlowerShop / flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 23,920 triangles on visible shadow casters. Largest estimated groups were flowers (48,026 triangles), player body (200 triangles). [Screenshot](round-31/pc-perf-r31-flowers-window.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -4.39, 1.33, 1.17 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -4.60, 1.33, 1.26 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -4.63, 1.47, 1.28 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -4.41, 1.45, 1.19 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -4.41, 1.54, 1.43 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flower Shop, main displays · 48,730 triangles in the ranked frame</summary>

View `flowers (0.00, -1.69)` at 12:12. Sources include `js/02-world.js buildFlowerShop / flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 24,220 triangles on visible shadow casters. Largest estimated groups were flowers (48,026 triangles), Group (504 triangles), player body (200 triangles). [Screenshot](round-31/pc-perf-r31-flowers-stands.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand scene group · baked mesh | 0.64 × 0.81 × 0.55 | 0.00, 1.23, -2.65 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 0.00, 1.23, -2.65 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.10, 1.33, -1.78 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.12, 1.33, -1.78 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -0.32, 1.17, -2.65 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 0.32, 1.17, -2.65 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Shop, main displays · sideways iPhone · 48,226 triangles in the ranked frame</summary>

View `flowers (0.00, -1.69)` at 12:12. Sources include `js/02-world.js buildFlowerShop / flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 23,920 triangles on visible shadow casters. Largest estimated groups were flowers (48,026 triangles), player body (200 triangles). [Screenshot](round-31/iphone-perf-r31-flowers-stands-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.10, 1.33, -1.78 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.12, 1.33, -1.78 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.13, 1.48, -1.78 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.10, 1.45, -1.78 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.01, 1.54, -1.56 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach pier, from the tip back to shore · 59,486 triangles in the ranked frame</summary>

View `beach (23.55, -14.00)` at 21:18. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 7 glow or transparent meshes and 24,370 triangles on visible shadow casters. Largest estimated groups were beach (46,900 triangles), Group (11,890 triangles), Mesh (624 triangles). [Screenshot](round-31/pc-perf-r31-beach-pier.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 167.22 × 48.37 × 482.77 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 166.31 × 47.47 × 481.00 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bus · baked mesh | 5.86 × 2.86 × 2.81 | -35.50, 0.00, -54.95 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | -35.50, 0.00, -54.95 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 10 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |

</details>

<details>
<summary>Beach pier, from the tip back to shore · sideways iPhone · 61,824 triangles in the ranked frame</summary>

View `beach (23.55, -14.00)` at 21:18. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 7 glow or transparent meshes and 25,490 triangles on visible shadow casters. Largest estimated groups were beach (49,238 triangles), Group (11,890 triangles), Mesh (624 triangles). [Screenshot](round-31/iphone-perf-r31-beach-pier-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 172.26 × 46.52 × 474.55 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 171.34 × 45.62 × 472.78 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bus · baked mesh | 5.86 × 2.86 × 2.81 | -35.50, 0.00, -55.10 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | -35.50, 0.00, -55.10 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 10 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |

</details>

<details>
<summary>Beach pier, facing open sea · 24,554 triangles in the ranked frame</summary>

View `beach (16.65, -14.00)` at 12:12. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 6,214 triangles on visible shadow casters. Largest estimated groups were beach (23,870 triangles), Mesh (624 triangles), player body (60 triangles). [Screenshot](round-31/pc-perf-r31-beach-sea.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 167.22 × 48.37 × 482.77 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 166.31 × 47.47 × 481.00 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 7 · baked mesh | 36.59 × 11.36 × 18.54 | 184.95, 71.30, -160.68 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 10 · baked mesh | 38.10 × 10.53 × 16.59 | 231.96, 73.64, 37.15 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 6 · baked mesh | 32.35 × 10.53 × 18.73 | 284.73, 56.33, 11.42 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 16.65, 1.50, -14.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach kiosk and food counter · 38,336 triangles in the ranked frame</summary>

View `beach (-11.18, 10.50)` at 12:12. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 13,060 triangles on visible shadow casters. Largest estimated groups were beach (37,640 triangles), Mesh (624 triangles), player body (72 triangles). [Screenshot](round-31/pc-perf-r31-beach-kiosk.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 167.22 × 48.37 × 482.77 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 166.31 × 47.47 × 481.00 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 14.58 × 5.21 × 15.83 | 0.00, 0.00, 0.00 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach tennis, player baseline · 47,456 triangles in the ranked frame</summary>

View `beach (-19.37, 34.00)` at 12:12. Sources include `js/02-world.js buildCourt / buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 16,310 triangles on visible shadow casters. Largest estimated groups were beach (46,760 triangles), Mesh (624 triangles), player body (72 triangles). [Screenshot](round-31/pc-perf-r31-beach-tennis.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCourt / buildBeach, batch 4 · baked mesh outline | 167.22 × 48.37 × 482.77 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCourt / buildBeach, batch 4 · baked mesh | 166.31 × 47.47 × 481.00 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCourt / buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildCourt / buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildCourt / buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildCourt / buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildCourt / buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCourt / buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCourt / buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCourt / buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach tennis, player baseline · iPad · 46,182 triangles in the ranked frame</summary>

View `beach (-19.37, 34.00)` at 12:12. Sources include `js/02-world.js buildCourt / buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 14,990 triangles on visible shadow casters. Largest estimated groups were beach (45,510 triangles), Mesh (624 triangles), player body (48 triangles). [Screenshot](round-31/ipad-perf-r31-beach-tennis-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCourt / buildBeach, batch 4 · baked mesh outline | 172.03 × 48.48 × 478.19 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCourt / buildBeach, batch 4 · baked mesh | 171.12 × 47.58 × 476.42 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCourt / buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildCourt / buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildCourt / buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildCourt / buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildCourt / buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCourt / buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCourt / buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCourt / buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop, ground-floor exhibits · 86,600 triangles in the ranked frame</summary>

View `pets (0.00, 3.80)` at 12:12. Sources include `js/02-world.js buildPetShop / buildActors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 29,524 triangles on visible shadow casters. Largest estimated groups were Group (44,864 triangles), pets (41,676 triangles), player body (60 triangles). [Screenshot](round-31/pc-perf-r31-petshop-exhibits.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.39, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.57, 4.08, -3.01 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.44, 4.09, -3.15 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.38, -3.28 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop, large-animal exhibits · iPad · 43,372 triangles in the ranked frame</summary>

View `pets (2.55, -0.60)` at 12:12. Sources include `js/02-world.js buildPetShop / buildActors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,742 triangles on visible shadow casters. Largest estimated groups were pets (41,500 triangles), Group (1,812 triangles), player body (60 triangles). [Screenshot](round-31/ipad-perf-r31-petshop-upper-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildActors, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildActors, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildActors, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildActors, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 4.85, 3.77, -3.07 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 4.25, 3.77, -3.99 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | duck / buildActors · Sphere | 0.34 × 0.34 × 0.33 | 4.25, 3.77, -3.99 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | duck / buildActors · Sphere | 0.34 × 0.34 × 0.33 | 4.85, 3.77, -3.07 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPetShop / buildActors, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 2.54, 1.48, -0.75 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Farm animal paddock, Zoo comparison · 151,071 triangles in the ranked frame</summary>

View `city (-111.00, -103.00)` at 12:12. Sources include `js/02-world.js buildFarm / farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 35,836 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (50,099 triangles), farm static (28,726 triangles). [Screenshot](round-31/pc-perf-r31-farm-paddock.jpg)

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
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Velvet Room, looking across the Mafia table · 83,419 triangles in the ranked frame</summary>

View `mafia (-3.85, 2.65)` at 21:18. Sources include `js/09-mainloop.js buildMafia / mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 16 glow or transparent meshes and 21,800 triangles on visible shadow casters. Largest estimated groups were mafia (67,393 triangles), mafia items (15,966 triangles), player body (60 triangles). [Screenshot](round-31/pc-perf-r31-club-velvet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 7.52, 0.00, 3.30 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 8.88, 0.00, 3.30 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 9.87, 0.00, 3.30 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 11.23, 0.00, 3.30 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 6.20, 0.00, 3.41 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Velvet Room, looking across the Mafia table · iPad · 73,701 triangles in the ranked frame</summary>

View `mafia (-3.85, 2.65)` at 21:18. Sources include `js/09-mainloop.js buildMafia / mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 15 glow or transparent meshes and 21,788 triangles on visible shadow casters. Largest estimated groups were mafia (61,329 triangles), mafia items (12,324 triangles), player body (48 triangles). [Screenshot](round-31/ipad-perf-r31-club-velvet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 7.52, 0.00, 3.30 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 8.88, 0.00, 3.30 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 9.87, 0.00, 3.30 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 11.23, 0.00, 3.30 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 6.20, 0.00, 3.41 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 2.61, 1.12, 0.84 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 11.15, 1.03, 3.25 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfNpcs, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 6.20, 0.00, 3.94 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Back Bar, standing by the jukebox · 42,895 triangles in the ranked frame</summary>

View `mafia (8.50, 1.98)` at 21:18. Sources include `js/09-mainloop.js mfBuildRooms / mfMJukebox`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 7 glow or transparent meshes and 15,748 triangles on visible shadow casters. Largest estimated groups were mafia (33,713 triangles), mafia items (9,110 triangles), player body (72 triangles). [Screenshot](round-31/pc-perf-r31-club-jukebox.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfMJukebox, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfMJukebox, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfMJukebox, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 7.52, 0.00, 3.30 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfMJukebox, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 8.88, 0.00, 3.30 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfMJukebox, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfMJukebox, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfMJukebox, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 6.20, 0.00, 3.41 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 2.61, 1.12, 0.84 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfMJukebox, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 6.20, 0.00, 3.94 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfMJukebox, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 6.20, 0.00, 3.45 | 480 | 1 | 480 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Back Bar, facing the counter and stools · 39,242 triangles in the ranked frame</summary>

View `mafia (9.15, -1.57)` at 21:18. Sources include `js/09-mainloop.js mfBuildRooms / mfRoomSigns`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 2 glow or transparent meshes and 14,704 triangles on visible shadow casters. Largest estimated groups were mafia (35,538 triangles), mafia items (3,644 triangles), player body (60 triangles). [Screenshot](round-31/pc-perf-r31-club-backbar.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfRoomSigns, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfRoomSigns, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfRoomSigns, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 11.23, 0.00, 3.30 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 11.15, 1.03, 3.25 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, -1.95 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.28, -1.46 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 13.12, 1.28, -0.97 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 13.12, 1.28, -0.48 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, 0.01 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.28, 0.50 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Back Bar, facing the counter and stools · sideways iPhone · 40,470 triangles in the ranked frame</summary>

View `mafia (9.15, -1.57)` at 21:18. Sources include `js/09-mainloop.js mfBuildRooms / mfRoomSigns`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 2 glow or transparent meshes and 15,804 triangles on visible shadow casters. Largest estimated groups were mafia (36,754 triangles), mafia items (3,644 triangles), player body (72 triangles). [Screenshot](round-31/iphone-perf-r31-club-backbar-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfRoomSigns, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfRoomSigns, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfRoomSigns, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 9.87, 0.00, 3.30 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfRoomSigns, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 11.23, 0.00, 3.30 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 11.15, 1.03, 3.25 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, -1.95 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.28, -1.46 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 13.12, 1.28, -0.97 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 13.12, 1.28, -0.48 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfRoomSigns, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, 0.01 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Velvet Room, looking down the darts lane · 20,948 triangles in the ranked frame</summary>

View `mafia (8.80, -7.04)` at 21:18. Sources include `js/09-mainloop.js mfBuildRooms / mfMDart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,452 triangles on visible shadow casters. Largest estimated groups were mafia (20,898 triangles), player body (48 triangles), mafia items (2 triangles). [Screenshot](round-31/pc-perf-r31-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfMDart, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfMDart, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfMDart, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfMDart, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfMDart, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfMDart, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.90, 1.45, -7.13 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 8.67, 1.48, -7.13 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 8.81, 1.33, -6.91 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 8.81, 1.54, -6.91 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Park, third Hard checkpoint · 340,434 triangles in the ranked frame</summary>

View `city (134.53, -52.04)` at 12:12. Sources include `js/09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 122,183 triangles on visible shadow casters. Largest estimated groups were city (261,930 triangles), hills and far trees (54,028 triangles), Tree Park (18,352 triangles). [Screenshot](round-31/pc-perf-r31-treepark-hard.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Math classroom · 4,110 triangles in the ranked frame</summary>

View `cl_math (0.00, 2.30)` at 12:12. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,308 triangles on visible shadow casters. Largest estimated groups were cl_math (4,038 triangles), player body (72 triangles). [Screenshot](round-31/pc-perf-r31-screen-school.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 0.00, 0.00, 0.00 | 2,236 | 1 | 2,236 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 0.00, 0.00, 0.00 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.47, 2.21 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 2.21 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 2.45 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.28, 1.32, 2.45 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon, public floor · 5,266 triangles in the ranked frame</summary>

View `salon (0.00, 2.50)` at 12:12. Sources include `js/02-world.js buildSalon`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,640 triangles on visible shadow casters. Largest estimated groups were salon (5,194 triangles), player body (72 triangles). [Screenshot](round-31/pc-perf-r31-salon-floor.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.16, 1.48, 2.50 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.04, 1.45, 2.38 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.16, 1.33, 2.76 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home, ground floor · 3,192 triangles in the ranked frame</summary>

View `home (1.80, 1.80)` at 12:12. Sources include `js/03-game.js houseFloors / addHomeItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 832 triangles on visible shadow casters. Largest estimated groups were home (2,020 triangles), home items (804 triangles), player body (368 triangles). [Screenshot](round-31/pc-perf-r31-home-rugs.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / addHomeItem, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors / addHomeItem, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 1.75, 1.22, 1.72 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | rug / buildFurn · Cylinder outline | 2.24 × 0.06 × 2.24 | 0.00, 0.01, -0.50 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | rug / buildFurn · Cylinder | 2.20 × 0.03 × 2.20 | 0.00, 0.01, -0.50 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | rug / buildFurn · Cylinder | 1.44 × 0.03 × 1.44 | 0.00, 0.02, -0.50 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.66, 1.33, 1.78 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.84, 1.33, 1.66 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.90, 1.44, -4.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.90, 0.03, -4.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market, shelving · 33,546 triangles in the ranked frame</summary>

View `market (0.00, -2.80)` at 12:12. Sources include `js/02-world.js buildMarket / shelfUnit`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 19,984 triangles on visible shadow casters. Largest estimated groups were market (32,362 triangles), Group (984 triangles), player body (200 triangles). [Screenshot](round-31/pc-perf-r31-market-shelf.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit scene group · baked mesh | 0.62 × 0.73 × 0.54 | -0.09, 1.20, -3.30 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket / shelfUnit scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | -0.09, 1.20, -3.30 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, -2.89 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.11, 1.33, -2.89 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMarket / shelfUnit scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | -0.09, 0.00, -3.30 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMarket / shelfUnit scene group · baked mesh | 0.72 × 0.72 × 0.72 | -0.09, 0.00, -3.30 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>
