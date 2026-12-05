# Cozy Town bug hunt · Round 23

Tested **2026120601** from `claude/hunt-fixes`, with the game changes at [`225d582`](https://github.com/cute-games/cozy-town/commit/225d582af0a42a6353f1714b6a70f9e360add199) in [PR 97](https://github.com/cute-games/cozy-town/pull/97). The fetched branch advanced to [`81ab6fc`](https://github.com/cute-games/cozy-town/commit/81ab6fc090401a12cb22a139efc21dc473c280f8) during testing with only hunt bookkeeping changes. Served a detached checkout over Python HTTP. Used Chromium through Playwright with PC **1366×768** mouse and keyboard, iPad **1180×820** touch, and landscape iPhone **844×390** touch, in light and dark themes during winter day and night.

Six independent browser profiles shared an isolated local relay. Position and clock controls prepared the tests. The recorded stair and shop actions used the game controls. Severity **1** means low impact or visual, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss. Requested rechecks are separate from new findings.

## Rechecks

| Earlier find | Result | Reproduction and control | Screenshots |
| --- | --- | --- | --- |
| R22 C03 · Pet Shop Friends → Go | Fixed | The guest’s PC arrived on floor 2 at **3.34 m** and floor 3 at **6.54 m**. The guest could see the friend at the correct height on each visit. The ground-floor control arrived with both players at y = 0. | [Floor 2](round-23/pc-r23-friends-go-2-result.jpg), [floor 3](round-23/pc-r23-friends-go-3-result.jpg), [ground floor](round-23/pc-r23-friends-go-1-result.jpg) |
| R22 A01 · Claw capsules after Done | Fixed | Won two prizes and tapped **Done** on the sideways iPhone. The sampled detached capsule geometries and materials each dispatched a disposal event in both sessions. The iPad observer also received the updated capsule state. | [First result](round-23/iphone-r22-Player23-claw-result-1.jpg), [first Done](round-23/iphone-r22-Player23-claw-freed-1.jpg), [repeat Done](round-23/iphone-r22-Player23-claw-freed-4.jpg) |
| R19 C03 · Empty sand patch | Fixed | Crossed the flat patch on two axes at stage 0 after taking the bus. At stage 5 the castle blocked the centre while the side route stayed open. A wave cleared the castle and restored the centre crossing. | [Crossing 1](round-23/pc-sand22-empty-block-1.jpg), [crossing 2](round-23/pc-sand22-empty-block-2.jpg), [built](round-23/pc-sand22-built-block.jpg), [reset](round-23/pc-sand22-reset-block.jpg) |
| R22 B02 · Second-floor card wording | Fixed | The iPad upgrade card describes that things in the way of the new stairs go to **My stuff**. The follow-up capture checks the example chair after the upgrade. | [Upgrade card](round-23/ipad-r22-house-upgrade-copy-repeat.jpg), [My stuff](round-23/ipad-r22-house-item-moved-repeat.jpg) |
| Capybara geometry and appearance | Pass | Compared with build at `7633eec`. Per-model geometry, including outline hulls, dropped from **44,460 to 24,060** triangles for the bath model and **44,460 to 24,060** for the owned pet (**46% fewer** each). The head, ears, back and legs keep their read at ordinary viewing distance. The close frames expose the coarser segmentation around some rounded surfaces. | [Bath before](round-23/pc-perf-r23-capy-bath-before.jpg), [after](round-23/pc-perf-r23-capy-bath-after.jpg), [pet before](round-23/pc-perf-r23-capy-own-before.jpg), [after](round-23/pc-perf-r23-capy-own-after.jpg) |

## Confirmed new findings

| ID | Severity | Room and local x,z | What happens and how I rechecked it | Screenshots |
| --- | ---: | --- | --- | --- |
| A01 | 1 | Market PC near exit `(0, 3.80)` and east aisle `(3.10, -0.80)` | Both views submit the same **31,808 shelf and display triangles** as two store-wide meshes. All **31,808** are outside the camera frustum in the exit view and **31,736** are outside it in the east-facing view. I compared the actual main-camera submissions with a conservative triangle-by-triangle clip-plane test at both spots. | [Facing exit](round-23/pc-r23-frustum-market-0.jpg), [Facing east](round-23/pc-r23-frustum-market-1.jpg) |
| A02 | 1 | Town crossings `(-20.40, 8.00)` and `(2.55, 11.80)`, winter night | Two distant-scenery meshes submit **73,236 triangles** together. At least **53,409** and **49,189** triangles respectively were fully outside the view. Four bounds planes plus the near and far planes were checked for each submitted triangle, including the outline hull. | [First crossing](round-23/pc-r23-frustum-city-0.jpg), [Second crossing](round-23/pc-r23-frustum-city-1.jpg) |
| B01 | 2 | Home to floor 2 `(-9.29, 0)` and Vet to floor 2 `(-8.79, 0)` | The last tread faces a closed green door with an opaque blue panel filling the centre of the frame. The floor only becomes visible after the fade. Reproduced on both stairs on PC and iPad. The Pet Shop provides a working visual control. | [PC](round-23/pc-r23-stairs-home-2-top.jpg), [iPad](round-23/ipad-r23-stairs-vet-2-top.jpg), [Vet arrival](round-23/pc-r23-stairs-vet-2-arrival.jpg) |
| B02 | 2 | Home flights to floors 3–6. Top `x=-9.29`, `z=40, 80, 120, 160` in home-local coordinates | Where the up and down runs share a shaft, a black surface fills almost half the camera before arrival. All four flights do it on PC and iPad. Arrival reaches the correct floor. | [PC](round-23/pc-r23-stairs-home-3-top.jpg), [iPad](round-23/ipad-r23-stairs-home-6-top.jpg), [Floor 6 arrival](round-23/pc-r23-stairs-home-6-arrival.jpg) |
| B03 | 2 | Apartments by the park, flights to floors 2 and 3. Top near `(8.69, -1.48)` | The stairs end at a blank wall at arm’s length and the hall appears only after the fade. Repeated on both flights and both profiles. The centre ray hit the wall roughly 0.85 m ahead before the transition. | [PC](round-23/pc-r23-stairs-apartments-2-top.jpg), [iPad](round-23/ipad-r23-stairs-apartments-3-top.jpg), [Hall arrival](round-23/pc-r23-stairs-apartments-3-arrival.jpg) |
| B04 | 1 | Christmas Square, gifts at `(-18.25, -10.80)` and `(-19.63, -14.85)` | The player walks into protruding solid-looking presents. The side-on observer sees the wrapping intersect the player’s shins. Reproduced at two gift boxes in daylight and night. The nearby tree trunk still blocks entry. | [Blue gift](round-23/ipad-r23-tree-gift-1-inside.jpg), [Gold gift](round-23/ipad-r23-tree-gift-7-inside.jpg) |
| B05 | 1 | Town sidewalk near `(-26, -4.75)` | Holding D on PC sends the character sideways, but the iPad observer sees the same forward gait, with arms and legs swinging across the direction of travel. Both D trials showed a ~90° body-to-travel difference. The W control faces the route. | [Forward control](round-23/gait-close-W.webm), [Sidestep close-up](round-23/gait-close-D.webm), [Repeat sidestep](round-23/ipad-r23-gait-strafe-repeat-03.jpg) |
| B06 | 1 | Town sidewalk near `(-26, -4.75)`, PC sprint seen by iPad | The remote avatar moves at sprint speed with the walking step rate. In both Shift+W passes the local animation phase advanced **1.5×** faster than the peer phase over matched frame intervals. In the W-only control the two phases advanced at the same rate. The observer sees long gliding strides. | [Walk control](round-23/gait-close-W.webm), [Sprint](round-23/gait-close-run.webm), [Repeat sprint](round-23/gait-close-run-repeat.webm) |

## Stair checklist

Last steps and arrival show the player’s eye view. The separately linked top frames in the findings occur before the fade. Some first-arrival images include the tail of the fade. The owner’s house was exercised through all six levels, using the upstairs action from the current floor. The Park Apartments route continued through door 31 to the Velvet Room. Both Pet Shop flights were walked with movement controls. Vet reaches the upper clinic through the same guided climb as home.

| Flight | PC last steps | PC arrival | iPad last steps | iPad arrival | Result |
| --- | --- | --- | --- | --- | --- |
| Home → floor 2 | [View](round-23/pc-r23-stairs-home-2-last-steps.jpg) | [View](round-23/pc-r23-stairs-home-2-arrival.jpg) | [View](round-23/ipad-r23-stairs-home-2-last-steps.jpg) | [View](round-23/ipad-r23-stairs-home-2-arrival.jpg) | B01 |
| Home → floor 3 | [View](round-23/pc-r23-stairs-home-3-last-steps.jpg) | [View](round-23/pc-r23-stairs-home-3-arrival.jpg) | [View](round-23/ipad-r23-stairs-home-3-last-steps.jpg) | [View](round-23/ipad-r23-stairs-home-3-arrival.jpg) | B02 |
| Home → floor 4 | [View](round-23/pc-r23-stairs-home-4-last-steps.jpg) | [View](round-23/pc-r23-stairs-home-4-arrival.jpg) | [View](round-23/ipad-r23-stairs-home-4-last-steps.jpg) | [View](round-23/ipad-r23-stairs-home-4-arrival.jpg) | B02 |
| Home → floor 5 | [View](round-23/pc-r23-stairs-home-5-last-steps.jpg) | [View](round-23/pc-r23-stairs-home-5-arrival.jpg) | [View](round-23/ipad-r23-stairs-home-5-last-steps.jpg) | [View](round-23/ipad-r23-stairs-home-5-arrival.jpg) | B02 |
| Home → floor 6 | [View](round-23/pc-r23-stairs-home-6-last-steps.jpg) | [View](round-23/pc-r23-stairs-home-6-arrival.jpg) | [View](round-23/ipad-r23-stairs-home-6-last-steps.jpg) | [View](round-23/ipad-r23-stairs-home-6-arrival.jpg) | B02 |
| Park Apartments → floor 2 | [View](round-23/pc-r23-stairs-apartments-2-last-steps.jpg) | [View](round-23/pc-r23-stairs-apartments-2-arrival.jpg) | [View](round-23/ipad-r23-stairs-apartments-2-last-steps.jpg) | [View](round-23/ipad-r23-stairs-apartments-2-arrival.jpg) | B03 |
| Park Apartments → floor 3 | [View](round-23/pc-r23-stairs-apartments-3-last-steps.jpg) | [View](round-23/pc-r23-stairs-apartments-3-arrival.jpg) | [View](round-23/ipad-r23-stairs-apartments-3-last-steps.jpg) | [View](round-23/ipad-r23-stairs-apartments-3-arrival.jpg) | B03 |
| Pet Shop → floor 2 | [View](round-23/pc-r23-stairs-pet-shop-2-last-steps.jpg) | [View](round-23/pc-r23-stairs-pet-shop-2-arrival.jpg) | [View](round-23/ipad-r23-stairs-pet-shop-2-last-steps.jpg) | [View](round-23/ipad-r23-stairs-pet-shop-2-arrival.jpg) | Landing in view |
| Pet Shop → floor 3 | [View](round-23/pc-r23-stairs-pet-shop-3-last-steps.jpg) | [View](round-23/pc-r23-stairs-pet-shop-3-arrival.jpg) | [View](round-23/ipad-r23-stairs-pet-shop-3-last-steps.jpg) | [View](round-23/ipad-r23-stairs-pet-shop-3-arrival.jpg) | Landing in view |
| Vet → floor 2 | [View](round-23/pc-r23-stairs-vet-2-last-steps.jpg) | [View](round-23/pc-r23-stairs-vet-2-arrival.jpg) | [View](round-23/ipad-r23-stairs-vet-2-last-steps.jpg) | [View](round-23/ipad-r23-stairs-vet-2-arrival.jpg) | B01 |

The school hall and History classroom were on one playable level. The Market, Toy Store, Library, Flower Shop, Clothes Shop, Salon, Café, Pizzeria, Bakery and Ice Cream shop had no upstairs action. The Fire Station pole was a separate interaction. Within the Velvet Room the route stays level. [School hall](round-23/pc-r23-stairs-school-hall.jpg), [History](round-23/ipad-r23-stairs-school-history.jpg), [Door 31](round-23/pc-r23-apartment-door-31.jpg), [Velvet Room arrival](round-23/ipad-r23-velvet-door-31-arrival.jpg), [Pet Shop floor 3](round-23/ipad-r23-stairs-pet-shop-3-arrival.jpg)

## Side-on walk checklist

Bot 3 watched the town player on iPad. A supplemental PC keyboard pass compared forward walking and sidestepping. Additional tracking mounts put townsfolk, an NPC companion and club regulars in profile. The WebM clips use sequential screenshots of the running game. Rotation and bob values are sampled from the characters’ actual poses.

| Actor | Leg swing and arm counter-swing (peak) | Body bob range | Turn and gait | Film |
| --- | --- | --- | --- | --- |
| Player seen by a friend | 19° / 15° | 0.014 m | Normal forward movement has an alternating stride. Standing brings the limbs back in. Recorded heading change reached 90°. | [Clip](round-23/side-player-day.webm), [Still](round-23/ipad-r23-side-player-day-03.jpg) |
| Same player, winter night | 31° / 25° | 0.014 m | The stride survives the snow and nighttime view. The observer retains the avatar and name. Recorded heading change reached 90°. | [Clip](round-23/side-player-winter-night.webm), [Still](round-23/ipad-r23-side-player-winter-night-03.jpg) |
| Town walker | 31° / 25° | 0.029 m | The walker gradually changes heading on the path. Its arms move opposite the legs. Recorded heading change reached 100°. | [Clip](round-23/side-townsfolk.webm), [Still](round-23/pc-r23-side-townsfolk-03.jpg) |
| NPC companion | 32° / 25° | 0.034 m | The companion settles into the player-facing route, with arm swing and alternating feet. Recorded heading change reached 0°. | [Clip](round-23/side-town-friend.webm), [Still](round-23/pc-r23-side-town-friend-03.jpg) |
| Velvet Room regular | 31° / 25° | 0.034 m | The legs and arms alternate during the walk to the table. Paulie counter-swings his arms on the approach to a chair. Recorded heading change reached 89°. | [Clip](round-23/side-club-regular.webm), [Still](round-23/pc-r23-side-club-regular-03.jpg) |

The current forward gait is visibly articulated in the sampled roles. The side-on comparison for B05 uses the same character and outfit as the forward-walk control.

## Shared room and Mafia

All six browser profiles in the isolated relay saw five other participants. The first town pass filmed in daylight and winter night. Town photographer, player and watcher covered the Market, Toy Store, shops and gameplay in parallel with the Mafia pass.

| Game | Roles in team | Outcome and eliminations | Body taps registered | Result views |
| --- | --- | --- | --- | --- |
| 1 | June2 (Doctor), Sol2 (Townsfolk), Nell2 (Mafia) | **Mafia wins.** 👻 Round 1, night: June2 was caught / 👻 Round 2, night: Paulie Pasta was caught / 👻 Round 3, night: Sol2 was caught | 7/7. iPad 1, iPhone 6 | [iPad](round-23/ipad-team-b-June2-r23-g1-result.jpg), [iPhone](round-23/iphone-team-b-Sol2-r23-g1-result.jpg) |
| 2 | June2 (Townsfolk), Sol2 (Townsfolk), Nell2 (Mafia) | **Town wins.** 👻 Round 1, night: June2 was caught / 👻 Round 2, night: Sol2 was caught / 🩺 Round 3, night: the Doctor saved someone / 🗳️ Round 3, vote: Nell2 voted out (Mafia!) / 👻 Round 4, night: Vinny Cannoli was caught / 🗳️ Round 4, vote: Nonna Rosa voted out (Mafia!) | 7/7. iPad 0, iPhone 7 | [iPad](round-23/ipad-team-b-June2-r23-g2-result.jpg), [iPhone](round-23/iphone-team-b-Sol2-r23-g2-result.jpg) |

The test harness chose a body ray hit on the unobstructed canvas or touch surface before tapping. The ray hit the torso between 0.65 m and 1.23 m in world height and the name badge stayed outside the event target. Night taps checked the role pick and voting taps checked the chosen seat. Game phase timers used wall time.
 In a separate staged vote, two iPad body taps also reached the host’s live tally. [iPad vote 1](round-23/ipad-r23-mafia-ipad-body-vote-1.jpg), [iPad vote 2](round-23/ipad-r23-mafia-ipad-body-vote-2.jpg).

[Doctor body pick](round-23/ipad-team-b-June2-r23-g1-night-1-June2-body.jpg), [Sleeping Townsfolk](round-23/iphone-team-b-Sol2-r23-g1-night-2-Sol2-eyes.jpg), [iPhone body vote](round-23/iphone-team-b-Sol2-r23-g1-vote-1-Sol2-body.jpg), [Mafia body pick](round-23/iphone-team-b-Nell2-r23-g1-night-3-Nell2-body.jpg), [Dawn elimination](round-23/ipad-team-b-June2-r23-g1-dawn-3-transition.jpg). Images adjacent to a timer boundary can show the phase just after the recorded action. The trace identifies the phase when the tap registered.

The roster trace showed the Townsfolk sleep overlay at night, active roles keeping a view, and eliminated players returning as awake ghosts in later phases. The tied night target is already tracked in R22 C04.

**Town team evidence**

| Route | Player | Observer or photographer |
| --- | --- | --- |
| Market purchase | [View](round-23/iphone-r23-repeat-player-market.jpg) | [View](round-23/ipad-r23-repeat-watcher-market.jpg) |
| Toy Store claw | [View](round-23/iphone-r23-repeat-player-toys.jpg) | [View](round-23/ipad-r23-repeat-watcher-toys.jpg) |
| Pizzeria order | [View](round-23/iphone-r23-repeat-player-pizza.jpg) | [View](round-23/ipad-r23-repeat-watcher-pizza.jpg) |
| Duck Dock feeding | [View](round-23/iphone-r23-repeat-player-dock.jpg) | [View](round-23/ipad-r23-repeat-watcher-dock.jpg) |
| Pet Shop supplies | [View](round-23/iphone-r23-repeat-player-pets.jpg) | [View](round-23/ipad-r23-repeat-watcher-pets.jpg) |
| Velvet Room darts | [View](round-23/iphone-r23-repeat-player-darts.jpg) | [View](round-23/ipad-r23-repeat-watcher-darts.jpg) |

Additional play covered the phone Quest view, pet feeding, a pet dance practice song and a full delivery that paid 40 coins. [Quests](round-23/pc-r23-market-phone-quests.jpg), [Feeding](round-23/iphone-r23-pet-care-result.jpg), [Dance result](round-23/iphone-r23-dance-result.jpg), [Delivery payout](round-23/pc-r23-pizza-shift-paid.jpg).

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. The lowest samples include windows with very few software-rendered frames. Frame rates on physical devices require separate measurements. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Home floor 2 arrival | PC | 55.22 | 5.02 | 3,400 | 12 | 31 | [View](round-23/pc-perf-r23-home-2-pc.jpg) |
| Home floor 2 arrival | iPad | 55.62 | 5.02 | 3,376 | 10 | 31 | [View](round-23/ipad-perf-r23-home-2-ipad.jpg) |
| Home floor 6 arrival | PC | 55.42 | 5.02 | 2,764 | 11 | 35 | [View](round-23/pc-perf-r23-home-6-pc.jpg) |
| Home floor 6 arrival | iPad | 52.03 | 5.02 | 2,752 | 10 | 35 | [View](round-23/ipad-perf-r23-home-6-ipad.jpg) |
| Apartment floor 3 arrival | PC | 53.03 | 5.02 | 4,980 | 101 | 44 | [View](round-23/pc-perf-r23-apartments-3-pc.jpg) |
| Apartment floor 3 arrival | iPad | 58.21 | 5.02 | 4,942 | 97 | 43 | [View](round-23/ipad-perf-r23-apartments-3-ipad.jpg) |
| Velvet Room door 31 arrival | PC | 56.41 | 5.02 | 43,246 | 303 | 53 | [View](round-23/pc-perf-r23-velvet-pc.jpg) |
| Velvet Room door 31 arrival | iPad | 52.83 | 5.02 | 39,186 | 235 | 50 | [View](round-23/ipad-perf-r23-velvet-ipad.jpg) |
| Vet Clinic upstairs arrival | PC | 53.42 | 5.02 | 17,644 | 47 | 60 | [View](round-23/pc-perf-r23-vet-pc.jpg) |
| Vet Clinic upstairs arrival | iPad | 46.58 | 5.07 | 17,620 | 45 | 56 | [View](round-23/ipad-perf-r23-vet-ipad.jpg) |
| Pet Shop floor 2 arrival | PC | 55.82 | 5.02 | 65,860 | 60 | 60 | [View](round-23/pc-perf-r23-petshop-2-pc.jpg) |
| Pet Shop floor 2 arrival | iPad | 47.64 | 5.02 | 65,924 | 61 | 56 | [View](round-23/ipad-perf-r23-petshop-2-ipad.jpg) |
| Pet Shop floor 3 arrival | PC | 56.22 | 5.02 | 42,096 | 17 | 61 | [View](round-23/pc-perf-r23-petshop-3-pc.jpg) |
| Pet Shop floor 3 arrival | iPad | 49.64 | 5.02 | 41,704 | 15 | 57 | [View](round-23/ipad-perf-r23-petshop-3-ipad.jpg) |
| School History classroom | PC | 55.42 | 5.02 | 3,714 | 17 | 71 | [View](round-23/pc-perf-r23-history-pc.jpg) |
| School History classroom | iPad | 50.46 | 5.03 | 3,702 | 16 | 66 | [View](round-23/ipad-perf-r23-history-ipad.jpg) |
| Market, day | PC | 0.82 | 7.30 | 35,878 | 49 | 34 | [View](round-23/pc-perf-r23-market-12.jpg) |
| Toy Store train corner, day | PC | 1.33 | 6.00 | 17,316 | 35 | 39 | [View](round-23/pc-perf-r23-toy-train-12.jpg) |
| Toy Store castle display, day | PC | 1.31 | 6.10 | 19,366 | 27 | 39 | [View](round-23/pc-perf-r23-toy-castle-12.jpg) |
| Town crossroads, day | PC | 0.31 | 9.80 | 510,348 | 292 | 72 | [View](round-23/pc-perf-r23-crossroads-12.jpg) |
| Town crossroads, night | PC | 0.38 | 10.63 | 504,816 | 245 | 91 | [View](round-23/pc-perf-r23-crossroads-21.jpg) |
| Christmas tree square, day | PC | 0.30 | 10.10 | 468,216 | 325 | 87 | [View](round-23/pc-perf-r23-christmas-tree-12.jpg) |
| Christmas tree square, night | PC | 0.42 | 9.62 | 462,582 | 279 | 91 | [View](round-23/pc-perf-r23-christmas-tree-21.jpg) |
| Farm produce route, day | PC | 0.92 | 5.45 | 170,899 | 152 | 90 | [View](round-23/pc-perf-r23-farm-shop-12.jpg) |
| Capybara bath, before segment change | PC | 0.63 | 6.37 | 86,322 | 60 | 28 | [View](round-23/pc-perf-r23-capy-bath-before.jpg) |
| Capybara bath, after segment change | PC | 1.28 | 5.47 | 65,922 | 60 | 28 | [View](round-23/pc-perf-r23-capy-bath-after.jpg) |
| Capybara own, before segment change | PC | 1.05 | 6.68 | 46,938 | 62 | 30 | [View](round-23/pc-perf-r23-capy-own-before.jpg) |
| Capybara own, after segment change | PC | 2.29 | 5.25 | 26,538 | 62 | 30 | [View](round-23/pc-perf-r23-capy-own-after.jpg) |
| Home dance practice | iPhone | 2.93 | 5.12 | 6,182 | 116 | 35 | [View](round-23/iphone-perf-r23-home-dance.jpg) |
| School hall | iPhone | 3.55 | 5.35 | 5,206 | 29 | 36 | [View](round-23/iphone-perf-r23-controls-school.jpg) |
| Library | iPhone | 1.86 | 5.38 | 25,394 | 34 | 38 | [View](round-23/iphone-perf-r23-controls-library.jpg) |
| Flower Shop | iPhone | 0.34 | 5.95 | 49,214 | 28 | 41 | [View](round-23/iphone-perf-r23-controls-flowers.jpg) |
| Clothes Shop | iPhone | 3.62 | 5.25 | 15,484 | 41 | 42 | [View](round-23/iphone-perf-r23-controls-clothes.jpg) |
| Salon | iPhone | 5.18 | 5.22 | 5,278 | 17 | 44 | [View](round-23/iphone-perf-r23-controls-salon.jpg) |
| Café | iPhone | 1.88 | 5.32 | 17,056 | 53 | 47 | [View](round-23/iphone-perf-r23-controls-cafe.jpg) |
| Pizzeria | iPhone | 3.37 | 5.05 | 6,034 | 31 | 51 | [View](round-23/iphone-perf-r23-controls-pizza.jpg) |
| Bakery | iPhone | 2.56 | 5.08 | 8,428 | 43 | 54 | [View](round-23/iphone-perf-r23-controls-bakery.jpg) |
| Ice Cream shop | iPhone | 3.59 | 5.02 | 6,456 | 53 | 57 | [View](round-23/iphone-perf-r23-controls-icecream.jpg) |
| Fire Station | iPhone | 4.34 | 5.07 | 4,224 | 30 | 59 | [View](round-23/iphone-perf-r23-controls-fire.jpg) |
| Duck Dock | iPhone | 0.15 | 6.52 | 847,276 | 604 | 91 | [View](round-23/iphone-perf-r23-controls-dock.jpg) |
| Beach sand patch | iPhone | 3.79 | 5.02 | 44,030 | 57 | 91 | [View](round-23/iphone-perf-r23-controls-beach.jpg) |
| Duck Dock, facing town, repeat | PC | 0.53 | 7.50 | 844,684 | 793 | 64 | [View](round-23/pc-perf-r23-dock-town.jpg) |
| Duck Dock, facing lake, control | PC | 1.45 | 5.50 | 195,671 | 44 | 65 | [View](round-23/pc-perf-r23-dock-lake.jpg) |

The highest triangle sample was **Duck Dock** with **847,276 triangles** and **604 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **36,618 triangles**. The camera frustum contained about **365,429 triangles** on shadow casters and **22** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

The PC comparison at the same Duck Dock position reproduced the town-facing load at **844,684 triangles** and **793 draws**. Turning in place toward the lake measured **195,671 triangles** and **44 draws**. The shadow-caster estimates and the mesh ranks below identify the geometry in each direction.

**Geometry candidates**

- **Home, apartments, clinic and school.** Cull room batches across opaque doors or by floor. Remove cap faces buried across abutting stair blocks. Split the shaft from far hallway fixtures so a top-step view only draws its approach and landing. Keep stair profiles, rails and room signs readable.
- **Pet Shop.** Split shell and displays by floor while preserving the open atrium and sightlines between ramps. Keep the capybara segment reduction. Hidden display undersides and small rounded trim are low-risk reductions.
- **Market and Toy Store.** Batch displays by shelf bay, trim concealed shelf intersections and reduce segments on far-corner bottles, tiny toys and clothing rack hardware. Keep moving train cars and the claw independently transformable.
- **Town, farm and Christmas square.** Divide distant trees and farm objects into smaller batches or tiles. Remove hidden caps and reduce segments on small rounded props at distance. Keep ornament silhouettes and profile their transparency separately from shadows. Instancing preserves the triangle cost of every submitted copy.
- **Velvet Room.** Cull each room through its doorway and remove faces fully concealed behind booth backs, wall trim and furniture. Keep the separate body parts used by pose and touch selection.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Home floor 2 arrival · 3,400 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-home-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 16.26 × 8.50 × 10.08 | 0.00, 0.00, 40.00 | 1,752 | 1 | 1,752 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 8.53 × 10.10 | 0.00, 0.00, 40.00 | 1,296 | 1 | 1,296 |
| 3 | homeShell, batch 6 · baked mesh | 16.80 × 6.40 × 10.60 | 0.00, 0.00, 40.00 | 156 | 1 | 156 |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.09 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.86 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 40.27 | 12 | 2 | 12 |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 39.73 | 12 | 2 | 12 |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.00 | 12 | 1 | 12 |

</details>

<details>
<summary>Home floor 2 arrival · 3,376 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:08. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-23/ipad-perf-r23-home-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 16.26 × 8.50 × 10.08 | 0.00, 0.00, 40.00 | 1,752 | 1 | 1,752 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 8.53 × 10.10 | 0.00, 0.00, 40.00 | 1,296 | 1 | 1,296 |
| 3 | homeShell, batch 6 · baked mesh | 16.80 × 6.40 × 10.60 | 0.00, 0.00, 40.00 | 156 | 1 | 156 |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.10 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.87 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.01 | 12 | 1 | 12 |
| 9 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 |
| 10 | homeShell, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 40.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Home floor 6 arrival · 2,764 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-home-6-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 200.00 | 1,440 | 1 | 1,440 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,032 | 1 | 1,032 |
| 3 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 |
| 4 | homeShell, batch 6 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 200.00 | 108 | 1 | 108 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.10 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.87 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 199.74 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.01 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.01 | 12 | 1 | 12 |
| 10 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Home floor 6 arrival · 2,752 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:11. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-23/ipad-perf-r23-home-6-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 200.00 | 1,440 | 1 | 1,440 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,032 | 1 | 1,032 |
| 3 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 |
| 4 | homeShell, batch 6 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 200.00 | 108 | 1 | 108 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.09 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.86 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.00 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.00 | 12 | 1 | 12 |
| 9 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 |
| 10 | homeShell, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 200.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Apartment floor 3 arrival · 4,980 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `02-world.js buildAptFloor and shaftAt`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-apartments-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 4 | 252 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 4 | 252 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -4.67, 1.10, 2.10 | 252 | 4 | 252 |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -6.08, 1.10, -2.10 | 252 | 4 | 252 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 4 | 252 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 4 | 252 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -4.67, 1.10, 2.10 | 252 | 4 | 252 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -6.08, 1.10, -2.10 | 252 | 4 | 252 |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 3 | 168 |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 3 | 168 |

</details>

<details>
<summary>Apartment floor 3 arrival · 4,942 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `02-world.js buildAptFloor and shaftAt`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-23/ipad-perf-r23-apartments-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 4 | 252 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 4 | 252 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -4.67, 1.10, 2.10 | 252 | 4 | 252 |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -6.08, 1.10, -2.10 | 252 | 4 | 252 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 4 | 252 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 4 | 252 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -4.67, 1.10, 2.10 | 252 | 4 | 252 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -6.08, 1.10, -2.10 | 252 | 4 | 252 |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 3 | 168 |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 3 | 168 |

</details>

<details>
<summary>Velvet Room door 31 arrival · 43,246 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 8 glow or transparent meshes and 12,132 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-velvet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 3.15, 1.10, -2.55 | 404 | 1 | 404 |
| 8 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 4 | 400 |
| 9 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 4 | 400 |
| 10 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |

</details>

<details>
<summary>Velvet Room door 31 arrival · 39,186 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 6 glow or transparent meshes and 11,632 triangles on visible shadow casters. [Screenshot](round-23/ipad-perf-r23-velvet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 7 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 3 | 400 |
| 8 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 3 | 400 |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 3 | 400 |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 3 | 400 |

</details>

<details>
<summary>Vet Clinic upstairs arrival · 17,644 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `02-world.js buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,704 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-vet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 |
| 7 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 516 | 1 | 516 |

</details>

<details>
<summary>Vet Clinic upstairs arrival · 17,620 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `02-world.js buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,680 triangles on visible shadow casters. [Screenshot](round-23/ipad-perf-r23-vet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 |
| 7 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 516 | 1 | 516 |

</details>

<details>
<summary>Pet Shop floor 2 arrival · 65,860 triangles in the ranked frame</summary>

View `pets (-5.96, -0.24)` at 12:10. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,820 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-petshop-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.54, 4.09, -3.07 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 4.08, -3.16 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |

</details>

<details>
<summary>Pet Shop floor 2 arrival · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.16)` at 12:12. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. [Screenshot](round-23/ipad-perf-r23-petshop-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.53, 4.09, -3.09 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.36, 4.08, -3.16 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |

</details>

<details>
<summary>Pet Shop floor 3 arrival · 42,096 triangles in the ranked frame</summary>

View `pets (5.96, -0.24)` at 12:16. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-petshop-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | seal / buildActors · Sphere outline | 0.26 × 0.26 × 0.26 | 1.52, 6.94, -3.39 | 196 | 1 | 196 |
| 6 | seal / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 1.52, 6.94, -3.39 | 196 | 1 | 196 |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.06, 7.88, -0.34 | 64 | 2 | 64 |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.84, 7.87, -0.34 | 64 | 2 | 64 |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.81, 8.02, -0.33 | 12 | 1 | 12 |

</details>

<details>
<summary>Pet Shop floor 3 arrival · 41,704 triangles in the ranked frame</summary>

View `pets (5.96, -0.18)` at 12:22. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-23/ipad-perf-r23-petshop-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.85, 7.91, -0.27 | 64 | 2 | 64 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.07, 7.91, -0.27 | 64 | 2 | 64 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.82, 8.06, -0.26 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 6.05, 8.03, -0.26 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 5.96, 8.12, -0.05 | 12 | 1 | 12 |

</details>

<details>
<summary>School History classroom · 3,714 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:07. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,650 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-history-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.31 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.47, 3.31 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 3.55 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 3.53 | 12 | 1 | 12 |

</details>

<details>
<summary>School History classroom · 3,702 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:07. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,638 triangles on visible shadow casters. [Screenshot](round-23/ipad-perf-r23-history-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 3.31 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 3.31 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 0.00, 1.33, 3.53 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.00, 1.54, 3.53 | 12 | 1 | 12 |

</details>

<details>
<summary>Market, day · 35,878 triangles in the ranked frame</summary>

View `market (0.00, 3.80)` at 12:13. Sources include `02-world.js buildMarket and shelfUnit`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 21,116 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-market-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 |
| 3 | buildMarket scene group · baked mesh | 0.96 × 0.51 × 0.54 | -4.26, 1.28, -2.41 | 1,164 | 1 | 1,164 |
| 4 | buildMarket scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -4.26, 1.28, -2.41 | 1,068 | 1 | 1,068 |
| 5 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 |
| 6 | buildMarket, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 8 | buildMarket scene group · baked mesh | 0.60 × 0.51 × 0.54 | 0.10, 1.22, 2.91 | 156 | 2 | 156 |
| 9 | buildMarket scene group · baked mesh | 0.60 × 0.51 × 0.54 | 0.36, 1.06, -3.30 | 156 | 2 | 156 |
| 10 | buildMarket scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 0.10, 1.22, 2.91 | 60 | 2 | 60 |

</details>

<details>
<summary>Toy Store train corner, day · 17,268 triangles in the ranked frame</summary>

View `toys (1.68, 3.60)` at 12:14. Sources include `02-world.js buildToyStore and 09-mainloop.js frame (toy train update)`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,310 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-toy-train-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildToyStore scene group · baked mesh | 0.64 × 0.81 × 0.55 | 1.49, 1.18, 1.15 | 192 | 1 | 192 |
| 5 | buildToyStore scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 1.49, 1.18, 1.15 | 96 | 1 | 96 |
| 6 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.70, 1.33, 3.46 | 64 | 2 | 64 |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.83, 1.33, 3.64 | 64 | 2 | 64 |
| 9 | buildToyStore scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 1.53, 1.12, 1.45 | 24 | 1 | 24 |
| 10 | buildToyStore scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 1.50, 0.67, 1.26 | 24 | 2 | 24 |

</details>

<details>
<summary>Toy Store castle display, day · 19,366 triangles in the ranked frame</summary>

View `toys (1.00, 1.15)` at 12:16. Sources include `02-world.js buildToyStore and 01-models.js buildFurn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,418 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-toy-castle-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 |
| 3 | buildToyStore scene group · baked mesh | 0.66 × 0.63 × 0.60 | -3.53, 1.25, -3.30 | 1,276 | 1 | 1,276 |
| 4 | buildToyStore scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | -3.53, 1.25, -3.30 | 1,180 | 1 | 1,180 |
| 5 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 6 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.89, 1.33, 1.06 | 64 | 2 | 64 |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.11, 1.33, 1.06 | 64 | 2 | 64 |
| 9 | buildToyStore scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -3.86, 1.20, -3.30 | 24 | 2 | 24 |
| 10 | buildToyStore scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -3.20, 1.20, -3.30 | 24 | 2 | 24 |

</details>

<details>
<summary>Town crossroads, day · 510,348 triangles in the ranked frame</summary>

View `city (-21.40, 3.25)` at 12:17. Sources include `02-world.js buildCity and 03-game.js Walker`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 212,218 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-crossroads-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 |

</details>

<details>
<summary>Town crossroads, night · 504,828 triangles in the ranked frame</summary>

View `city (-21.40, 3.25)` at 21:26. Sources include `02-world.js buildCity and 03-game.js Walker`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 207,258 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-crossroads-21.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 |

</details>

<details>
<summary>Christmas tree square, day · 467,612 triangles in the ranked frame</summary>

View `city (-22.90, -10.65)` at 12:19. Sources include `09-mainloop.js HOL_SPOT and holAnim`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 187,858 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-christmas-tree-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 |

</details>

<details>
<summary>Christmas tree square, night · 462,582 triangles in the ranked frame</summary>

View `city (-22.90, -10.65)` at 21:28. Sources include `09-mainloop.js HOL_SPOT and holAnim`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 183,582 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-christmas-tree-21.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 |

</details>

<details>
<summary>Farm produce route, day · 170,899 triangles in the ranked frame</summary>

View `city (-134.52, -102.40)` at 12:20. Sources include `02-world.js buildFarm and 03-game.js farmTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 32,508 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-farm-shop-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 |

</details>

<details>
<summary>Capybara bath, before segment change · 86,322 triangles in the ranked frame</summary>

View `pets (-3.82, -1.87)` at 12:06. Sources include `01-models.js packBuild, packPet and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-capy-bath-before.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.56, 4.08, -3.02 | 1,260 | 12 | 1,260 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.43, 4.09, -3.16 | 1,260 | 12 | 1,260 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.66, 3.53, -3.13 | 1,260 | 12 | 1,260 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.42, 3.53, -3.29 | 1,260 | 12 | 1,260 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.65, 3.38, -3.12 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Capybara bath, after segment change · 65,922 triangles in the ranked frame</summary>

View `pets (-3.82, -1.87)` at 12:06. Sources include `01-models.js packBuild, packPet and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-capy-bath-after.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.56, 4.08, -3.01 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.45, 4.09, -3.15 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 |

</details>

<details>
<summary>Capybara own, before segment change · 46,938 triangles in the ranked frame</summary>

View `home (0.00, 2.40)` at 12:07. Sources include `01-models.js packBuild, packPet and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 0 glow or transparent meshes and 328 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-capy-own-before.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.43, 0.62, 2.44 | 1,260 | 12 | 1,260 |
| 2 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.56, 0.77, 2.31 | 1,260 | 12 | 1,260 |
| 3 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.61, 0.77, 2.49 | 1,260 | 12 | 1,260 |
| 4 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.71, 0.20, 2.60 | 1,260 | 12 | 1,260 |
| 5 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.70, 0.05, 2.60 | 1,260 | 12 | 1,260 |
| 6 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.71, 0.20, 2.30 | 1,260 | 12 | 1,260 |
| 7 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 1.70, 0.05, 2.30 | 1,260 | 12 | 1,260 |
| 8 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 2.05, 0.49, 2.46 | 1,260 | 12 | 1,260 |
| 9 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 2.38, 0.22, 2.63 | 1,260 | 12 | 1,260 |
| 10 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.99 | 2.37, 0.05, 2.63 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Capybara own, after segment change · 26,538 triangles in the ranked frame</summary>

View `home (0.00, 2.40)` at 12:07. Sources include `01-models.js packBuild, packPet and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 0 glow or transparent meshes and 328 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-capy-own-after.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.43, 0.62, 2.44 | 660 | 12 | 660 |
| 4 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.56, 0.77, 2.31 | 660 | 12 | 660 |
| 5 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.61, 0.77, 2.49 | 660 | 12 | 660 |
| 6 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.71, 0.20, 2.60 | 660 | 12 | 660 |
| 7 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.70, 0.05, 2.60 | 660 | 12 | 660 |
| 8 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.71, 0.20, 2.30 | 660 | 12 | 660 |
| 9 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 1.70, 0.05, 2.30 | 660 | 12 | 660 |
| 10 | Capy / makePet(capybara) · Sphere outline | 2.00 × 2.00 × 1.98 | 2.05, 0.49, 2.46 | 660 | 12 | 660 |

</details>

<details>
<summary>Home dance practice · 6,260 triangles in the ranked frame</summary>

View `home (0.00, 1.38)` at 12:23. Sources include `02-world.js buildHome and 09-mainloop.js dnTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 8 glow or transparent meshes and 2,314 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-home-dance.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.93, 1.12, -0.35 | 416 | 1 | 416 |
| 6 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.01, 0.61, -0.34 | 180 | 2 | 180 |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.80, 0.62, -0.34 | 180 | 2 | 180 |
| 8 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -1.01, 0.61, -0.34 | 180 | 2 | 180 |
| 9 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.80, 0.62, -0.34 | 180 | 2 | 180 |
| 10 | dance floor FX · Circle | 2.00 × 2.00 × 0.00 | 0.00, 0.00, -0.35 | 12 | 22 (11 instanced here) | 132 |

</details>

<details>
<summary>School hall · 5,206 triangles in the ranked frame</summary>

View `school (0.00, 2.40)` at 12:05. Sources include `02-world.js buildSchool`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,448 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-school.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 0.00, 0.00, 0.00 | 1,716 | 1 | 1,716 |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,196 | 1 | 1,196 |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 0.00, 0.00, 0.00 | 912 | 1 | 912 |
| 4 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | -5.25, 1.10, -3.50 | 552 | 1 | 552 |
| 5 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 0.00, 0.00, 0.00 | 468 | 1 | 468 |
| 6 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | -5.25, 1.10, -3.50 | 60 | 1 | 60 |
| 7 | Mr. Owl / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | -5.00, 1.05, -3.64 | 24 | 2 | 24 |
| 8 | Mr. Owl / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | -5.16, 0.62, -3.55 | 24 | 2 | 24 |
| 9 | Mr. Owl / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | -5.34, 0.62, -3.45 | 24 | 2 | 24 |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | -5.50, 1.05, -3.36 | 24 | 2 | 24 |

</details>

<details>
<summary>Library · 25,394 triangles in the ranked frame</summary>

View `library (0.00, 3.34)` at 12:05. Sources include `02-world.js buildLibrary`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 12,796 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-library.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 0.00, 0.00, 0.00 | 11,212 | 1 | 11,212 |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 0.00, 0.00, 0.00 | 10,700 | 1 | 10,700 |
| 3 | buildLibrary scene group · baked mesh | 0.96 × 0.51 × 0.54 | -4.27, 1.22, -1.74 | 1,164 | 1 | 1,164 |
| 4 | buildLibrary scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -4.27, 1.22, -1.74 | 1,068 | 1 | 1,068 |
| 5 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 6 | buildLibrary scene group · baked mesh | 0.64 × 0.81 × 0.55 | 4.80, 1.00, -1.50 | 192 | 1 | 192 |
| 7 | buildLibrary, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildLibrary scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 4.80, 1.00, -1.50 | 96 | 1 | 96 |
| 9 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 10 | buildLibrary scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 4.80, 0.56, -1.60 | 24 | 3 | 24 |

</details>

<details>
<summary>Flower Shop · 49,214 triangles in the ranked frame</summary>

View `flowers (0.00, 3.34)` at 12:05. Sources include `02-world.js buildFlowerShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 24,308 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-flowers.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 23,720 | 1 | 23,720 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 23,560 | 1 | 23,560 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop scene group · baked mesh | 0.62 × 0.73 × 0.54 | 3.60, 1.28, -2.65 | 408 | 1 | 408 |
| 5 | buildFlowerShop scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 3.60, 1.28, -2.65 | 312 | 1 | 312 |
| 6 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 7 | buildFlowerShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildFlowerShop scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 3.94, 1.22, -2.68 | 24 | 2 | 24 |
| 9 | buildFlowerShop scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 3.72, 0.72, -2.66 | 24 | 2 | 24 |
| 10 | buildFlowerShop scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 3.48, 0.72, -2.64 | 24 | 2 | 24 |

</details>

<details>
<summary>Clothes Shop · 15,484 triangles in the ranked frame</summary>

View `clothes (0.00, 3.34)` at 12:05. Sources include `02-world.js buildClothesShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,112 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-clothes.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClothesShop scene group · baked mesh | 0.65 × 0.14 × 0.63 | -4.60, 1.12, 0.60 | 4,984 | 1 | 4,984 |
| 2 | buildClothesShop scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | -4.60, 1.12, 0.60 | 4,200 | 1 | 4,200 |
| 3 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,376 | 1 | 1,376 |
| 4 | buildClothesShop scene group · baked mesh | 0.96 × 0.51 × 0.54 | -2.58, 1.25, 0.13 | 1,164 | 1 | 1,164 |
| 5 | buildClothesShop scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -2.58, 1.25, 0.13 | 1,068 | 1 | 1,068 |
| 6 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 804 | 1 | 804 |
| 7 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 0.00, 0.00, 0.00 | 456 | 1 | 456 |
| 8 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 9 | buildClothesShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 10 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | -4.60, 1.10, 0.60 | 156 | 1 | 156 |

</details>

<details>
<summary>Salon · 5,278 triangles in the ranked frame</summary>

View `salon (0.00, 3.34)` at 12:05. Sources include `02-world.js buildSalon`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,640 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-salon.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildSalon, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 3.29 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.23 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.21, 1.34, 3.55 | 12 | 2 | 12 |

</details>

<details>
<summary>Café · 17,056 triangles in the ranked frame</summary>

View `cafe (0.00, 3.34)` at 12:05. Sources include `02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,894 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-cafe.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 |
| 3 | buildCafe scene group · baked mesh | 0.96 × 0.51 × 0.54 | -0.70, 1.24, -2.15 | 1,164 | 1 | 1,164 |
| 4 | buildCafe scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -0.70, 1.24, -2.15 | 1,068 | 1 | 1,068 |
| 5 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 6 | buildCafe scene group · baked mesh | 0.62 × 0.56 × 0.71 | -0.91, 1.20, 2.71 | 420 | 1 | 420 |
| 7 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 8 | buildCafe scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | -0.91, 1.20, 2.71 | 324 | 1 | 324 |
| 9 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 10 | buildCafe, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |

</details>

<details>
<summary>Pizzeria · 6,034 triangles in the ranked frame</summary>

View `pizza (0.00, 3.34)` at 12:05. Sources include `02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,324 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-pizza.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,728 | 1 | 2,728 |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,456 | 1 | 1,456 |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 7 | buildPizzeria, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.28, 1.05, -3.89 | 24 | 2 | 24 |

</details>

<details>
<summary>Bakery · 8,428 triangles in the ranked frame</summary>

View `bakery (0.00, 3.34)` at 12:05. Sources include `02-world.js buildBakery`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 4,368 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-bakery.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 2.00, 1.30, -4.20 | 408 | 1 | 408 |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 2.00, 1.30, -4.20 | 312 | 1 | 312 |
| 5 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.37, -4.20 | 252 | 1 | 252 |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.37, -4.20 | 252 | 1 | 252 |
| 8 | buildBakery scene group · baked mesh | 0.62 × 0.51 × 0.54 | 0.00, 1.21, -2.05 | 168 | 1 | 168 |
| 9 | buildBakery, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 10 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |

</details>

<details>
<summary>Ice Cream shop · 6,456 triangles in the ranked frame</summary>

View `icecream (0.00, 3.34)` at 12:05. Sources include `02-world.js buildIceCream`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,710 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-icecream.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 0.00, 0.00, 0.00 | 2,822 | 1 | 2,822 |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 0.00, 0.00, 0.00 | 1,650 | 1 | 1,650 |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildIceCream scene group · baked mesh | 0.62 × 0.51 × 0.54 | -3.92, 1.18, -2.60 | 168 | 1 | 168 |
| 5 | buildIceCream, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildIceCream scene group · baked mesh | 0.60 × 0.51 × 0.54 | 2.04, 1.21, -2.51 | 156 | 2 | 156 |
| 7 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.10, 1.30, -4.20 | 156 | 2 | 156 |
| 8 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 9 | buildIceCream scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.04, 1.21, -2.51 | 60 | 2 | 60 |
| 10 | buildIceCream scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | -3.92, 1.18, -2.60 | 60 | 1 | 60 |

</details>

<details>
<summary>Fire Station · 4,224 triangles in the ranked frame</summary>

View `fire (0.00, 3.34)` at 12:05. Sources include `02-world.js buildFireStation`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,896 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-fire.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFireStation, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 0.00, 0.00, 0.00 | 1,560 | 1 | 1,560 |
| 2 | buildFireStation, batch 1 · baked mesh outline | 9.71 × 3.34 × 6.22 | 0.00, 0.00, 0.00 | 1,152 | 1 | 1,152 |
| 3 | buildFireStation, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.54 × 0.75 | 1.40, 1.17, 1.00 | 220 | 1 | 220 |
| 5 | Chief Sparky / buildActors · baked mesh | 0.63 × 0.51 × 0.72 | 1.40, 1.17, 1.00 | 220 | 1 | 220 |
| 6 | buildFireStation, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | Chief Sparky / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 1.40, 1.10, 1.00 | 156 | 1 | 156 |
| 8 | buildFireStation, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 9 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 1.40, 1.10, 1.00 | 60 | 1 | 60 |
| 10 | Chief Sparky / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 1.66, 1.05, 1.12 | 24 | 2 | 24 |

</details>

<details>
<summary>Duck Dock · 847,276 triangles in the ranked frame</summary>

View `city (61.45, 62.00)` at 12:05. Sources include `02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 22 glow or transparent meshes and 365,429 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-dock.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 |

</details>

<details>
<summary>Beach sand patch · 44,238 triangles in the ranked frame</summary>

View `beach (-4.10, 5.25)` at 12:05. Sources include `02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 15,380 triangles on visible shadow casters. [Screenshot](round-23/iphone-perf-r23-controls-beach.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 165.69 × 46.85 × 477.44 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 164.78 × 45.95 × 475.66 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 10 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |

</details>

<details>
<summary>Duck Dock, facing town, repeat · 844,684 triangles in the ranked frame</summary>

View `city (61.45, 62.00)` at 12:05. Sources include `02-world.js buildCity and buildSky`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 19 glow or transparent meshes and 345,423 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-dock-town.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 |

</details>

<details>
<summary>Duck Dock, facing lake, control · 195,671 triangles in the ranked frame</summary>

View `city (61.45, 62.00)` at 12:05. Sources include `02-world.js buildCity and buildSky`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 45,728 triangles on visible shadow casters. [Screenshot](round-23/pc-perf-r23-dock-lake.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 0.00, 0.00, 0.00 | 7,768 | 1 | 7,768 |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 0.00, 0.00, 0.00 | 7,676 | 1 | 7,676 |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 0.00, 0.00, 0.00 | 7,448 | 1 | 7,448 |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 0.00, 0.00, 0.00 | 5,900 | 1 | 5,900 |

</details>

## Routes and self-review

The farm route collected one egg and one milk, sold both to Mr. Bun for **20 coins**, then spent **8 coins** on bread. The Market showed the expected **8,012 coins** after these operations from a starting **8,000**. Farm Shop coverage used the farm collection points and the Market’s farm-goods sale. The Castle route covered the Toy Store castle and operating model train, with the school History room as a separate castle-themed stop. The checked map and interaction list had no standalone farm shop or walk-in Castle. [Eggs](round-23/pc-r23-harvest-farm-eggs.jpg), [Milk](round-23/pc-r23-harvest-farm-milk.jpg), [Farm sale](round-23/pc-r23-market-farm-post-sale.jpg), [Bread](round-23/pc-r23-market-bread-purchase.jpg), [Castle](round-23/pc-r23-toy-castle-12-1.jpg), [Train](round-23/pc-r23-toy-train-12-1.jpg)

Owner checklist findings were repeated by a second device, flight or viewing angle as shown in the findings. The Pet Shop’s visible upper landing served as the stair control. Known train-car interpenetration, lamp glows and floating tree lights are excluded. The winter-gift finding concerns collision and is separate from the ornament placement. I excluded screenshots taken inside props by camera positioning alone, and treated the software-renderer frame rates as workload measurements rather than physical device benchmarks.

## Suggested fix order

| Priority | Find | Likely cause and change to try |
| ---: | --- | --- |
| 1 | B02 | `js/02-world.js` · `hclimb`, `stairsIn`. Centre the climb camera on the actual up flight at `-UPG/2` on shared landings. Align the last tread and look direction on both PC and touch. |
| 2 | B03 | `js/02-world.js` · `buildAptFloor`, `shaftAt`. Give the end of the shaft a visible landing tied to the destination hall. Check the last step on both flights and at door 31. |
| 3 | B01 | `js/02-world.js` · `stairsIn`, `hclimb`, `buildVet`. Show a piece of the destination landing from the last tread. Replace the opaque door panel in the climb sightline with a visible opening. |
| 4 | B04 | `js/09-mainloop.js` · `holBuild`. Register conservative colliders for the low presents that protrude beyond the tree circle. Keep the Santa route clear. |
| 5 | B05 | `js/03-game.js` · `updatePlayer`, `mpTick`, `mpPose`. Use travel heading or a matching strafe animation for the remote body while retaining the player’s view heading for look direction. |
| 6 | A01 | `js/02-world.js` · `buildMarket`, `shelfUnit`. Bake each wall bay and the centre display in separate groups so the existing frustum culler can skip distant shelves. |
| 7 | B06 | `js/03-game.js` · `mpTick`, `mpPose`, `updateCamera`. Share the sprint state or infer cadence from travel speed so peers can use the appropriate stride rate. |
| 8 | A02 | `js/02-world.js` · `buildSky`, `js/00-core.js` · `bake`. Chunk the distant scenery and its outlines together, then measure the triangle savings against the extra draws. |

The six shared browser sessions and the route controls logged no game console errors. The commit contains the report and its evidence. Browser-side diagnostic hooks and synthetic profiles stayed in the inspection session.

A, B and C count only repeated new findings. **A: 2**, **B: 6**, **C: 0**. Evidence folder contains **539 screenshots** and **14 clips**.
