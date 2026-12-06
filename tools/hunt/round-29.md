# Cozy Town bug hunt · Round 29

Played `9779aee86` from `origin/claude/hunt-fixes`, build **2026120608** from PR #97. The first fetch found `d80b5aa` on `origin/main` (2026120516). The fetch immediately before the rechecks selected **2026120608**. An earlier 2026120607 pass was used as a baseline only. The last fetch found the Batch 5 merge on the fixes branch and main still at 2026120516.

The release handoff accepts nine batch 4 items and identifies R2 A02, R9 A01 and R9 A02 as already taken in batch 3. It also marks the photographer occlusion fix and the duplicate salon portrait finding R28 A02. [Fix handoff](https://github.com/cute-games/cozy-town/blob/9779aee86865b0f2a63e219ad33a70a5992be30a/tools/hunt/HANDLED.md)

Chromium ran PC **1366×768**, iPad **1180×820** with touch, and sideways iPhone **844×390** with touch. Captures include light and dark themes, winter daylight and night. Multiplayer used isolated saves, two independent sets of three players in one room, and a local presence relay. Fixtures, the shared game clock and game helpers staged repeatable cases. Actions used the normal controls, and animation staging is noted where relevant. Severity **1** affects limited feedback, visuals or resource use, **2** disrupts an ordinary activity or outcome, and **3** blocks play or causes lasting loss. Interior and beach positions are local x,z. Outdoor town positions use town coordinates.

## Rechecks

| Earlier ID | Result | What was verified | Evidence |
| --- | --- | --- | --- |
| R28 C01 · Friend blocking the centre client and photo badges | Pass | 9/9 shots went from 5 stars with a clear client to 4 stars with one blocked client. The name badge on the same visible friend was hidden inside the JPEG capture and was visible in the live view. Repeated at the fountain and school door with both themes. | [PC clear](round-29/pc-r29-photo-intersection-0-clear.jpg), [PC saved JPEG](round-29/pc-r29-photo-intersection-0-result.jpg), [iPhone saved JPEG](round-29/iphone-r29-photo-intersection-1-result.jpg), [iPad saved JPEG](round-29/ipad-r29-photo-intersection-1-result.jpg), [iPad watcher](round-29/ipad-r29-photo-intersection-1-watcher.jpg) |
| R27 B01 · Move an occupied guest sofa | Pass | The guest stood in 2/2 occupied-sofa moves. Both screens showed the new placement and the host saw the guest standing at the old location. | [Guest after movement](round-29/iphone-r29-home-guest-after-move-0.jpg) |
| R18 B02 · Put away an occupied guest sofa | Pass | Put away removed the sofa from the guest’s room, added it to the host’s inventory, and cleared the guest’s seated state. | [Guest after Put away](round-29/iphone-r29-home-guest-after-put-away.jpg) |
| R27 B02 · Cow, pig and hen feeding | Pass | 6/6 feeder/watcher pairs received the same feeding event and all measured animals of the selected species had identical x,z at the same game time. | [Cow](round-29/ipad-r29-shared-feed-cow-1-watcher.jpg), [Pig](round-29/ipad-r29-shared-feed-pig-1-watcher.jpg), [Hen](round-29/ipad-r29-shared-feed-chicken-1-watcher.jpg) |
| R2 A02 · Homework papers | Pass | 12/12 paper geometries disposed across 2 lessons through the grading summary. | [English homework](round-29/iphone-school-1-homework.jpg), [Math summary](round-29/iphone-r29-class-cleanup-2.jpg) |
| R10 A01 · Classroom warning pictures | Pass | 23/23 textures and 23/23 materials disposed when student warning bubbles cleared. | [English warning](round-29/iphone-school-1-goof.jpg), [Math warning](round-29/iphone-school-2-goof.jpg) |
| R3 A05 · Photographer client labels | Pass | 27/27 retired label textures and materials released after the clients walked away. | [After departure](round-29/pc-r29-photo-intersection-2-clients-left.jpg) |
| R4 A01 · Dry and ripe garden badges | Pass | 6/6 textures disposed across three kale planting, watering and harvest cycles. | [Dry](round-29/pc-garden-icon-3-dry.jpg), [Ripe](round-29/pc-garden-icon-3-ripe.jpg), [Harvested](round-29/pc-r29-garden-badges-freed.jpg) |
| R7 A02 · VIP delivery labels and door plates | Pass | Flat 23 paid out a regular and 2 VIP deliveries. 2/2 VIP textures and 3/3 plate textures disposed on Bye. | [VIP](round-29/ipad-job-pizza-texture-active-2.jpg), [After the door closed](round-29/ipad-job-pizza-texture-after-3.jpg) |
| R10 A02 / R28 A02 · Salon wish portraits | Pass | 101/101 transient portrait geometries disposed across 2 customers. Checked the first wish image in each booking. | [First client](round-29/iphone-r29-salon-wish-cleanup-0.jpg), [Second client](round-29/iphone-r29-salon-wish-cleanup-1.jpg) |
| R11 A01 · Picked-up and retired town litter | Pass | 24/24 litter mesh geometries and 3/3 sparkle textures released across one pickup and two overnight removals. | [Pickup](round-29/pc-litter11-picked-before-dawn.jpg), [After dawn](round-29/pc-litter11-next-day-3.jpg) |
| R9 A01 · Designer selection markers | Pass | Looking between the lamp and floor allocated 5 markers. Exit left 0 active. Disposals were 5/5 geometries and 5/5 materials. | [Marker](round-29/iphone-flat-marker-gaze-0.jpg), [Exited flat](round-29/iphone-flat-marker-leave-control.jpg) |
| R9 A02 · Designer reviewer model | Pass | Two completed decorating bookings released 44/44 and 49/49 tracked reviewer geometries after Bye. | [First client](round-29/pc-design-1-after.jpg), [Second client](round-29/pc-design-2-after.jpg) |
| R8 A02 · Practice dancer on Done | Pass | Completed a solo and pet practice round on sideways iPhone. Done released 14/14 private avatar geometries after each round, 28/28 total. | [First exit](round-29/iphone-dance-cleared-1.jpg), [Second exit](round-29/iphone-dance-cleared-2.jpg) |

## Batch 5 rechecks

Batch 5 merged while this pass was running. These checks use the merged tip **546729c** at the same build stamp, **2026120608**. The first section, multiplayer patrol, geometry rankings and new findings use the original **9779aee** snapshot. [Batch 5 proof and handoff](https://github.com/cute-games/cozy-town/blob/546729cb1be05ee6024b0a3245fee5739d83734b/tools/hunt/fixes/batch-05.md)

| Earlier ID | Result | What was verified | Evidence |
| --- | --- | --- | --- |
| R12 A01 · Crop changes and own house shell | Pass | The owner’s house nodes retained their identity through planting, watering and harvest. Checked pc light. | [pc light](round-29/pc-r29-batch5-r12-a01-light.jpg) |
| R11 A02 · Retired furniture | Pass | Put away stored the chair and freed 10/10 retired geometries. Checked pc light. | [pc light](round-29/pc-r29-batch5-r11-a02-light.jpg) |
| R11 A03 · Old decorating grids | Pass | A second-to-third storey rebuild released both old grids’ geometries and materials. Checked pc light. | [pc light](round-29/pc-r29-batch5-r11-a03-light.jpg) |
| R14 C05 · Horse after rider disconnect | Pass | Rider disappeared, the mounted peer model detached, and the horse returned or became available again. Checked ipad dark. | [ipad dark](round-29/ipad-r29-batch5-r14-c05-dark.jpg) |
| R12 B02 · Pet waiting outdoors | Pass | Bruno was waiting outside the Market and hidden on the indoor watcher’s page. Checked ipad dark. | [ipad dark](round-29/ipad-r29-batch5-r12-b02-dark.jpg) |
| R1 B01 · Sticky shop Close | Pass | Scrolled 729 px. Close remained visible and closed the shop. Checked iphone light. | [iphone light](round-29/iphone-r29-batch5-r01-b01-sticky-light.jpg), [iphone light](round-29/iphone-r29-batch5-r01-b01-sticky-light.jpg) |
| R1 B03 · Sideways notification | Pass | Notification used 340 × 98 px and fit on screen. Checked iphone light. | [iphone light](round-29/iphone-r29-batch5-r01-b03-light.jpg), [iphone light](round-29/iphone-r29-batch5-r01-b03-light.jpg) |
| R2 B03 · School results | Pass | The earned coins came before student rows. OK remained reachable after scrolling. Checked ipad dark, iphone light, pc light. | [ipad dark](round-29/ipad-r29-batch5-r02-b03-dark.jpg), [iphone light](round-29/iphone-r29-batch5-r02-b03-light.jpg), [pc light](round-29/pc-r29-batch5-r02-b03-light.jpg) |
| R6 B04 · Phone send reminder | Pass | Throttle reminder stayed inside the phone and preserved the typed draft. Checked ipad dark, iphone light, pc light. | [iphone light](round-29/iphone-r29-batch5-r06-b04-light.jpg), [pc light](round-29/pc-r29-batch5-r06-b04-light.jpg), [ipad dark](round-29/ipad-r29-batch5-r06-b04-dark.jpg) |
| R7 B01 · Back Bar confirmation | Pass | Purchase confirmation was inside the menu at the bottom and fully visible. Checked ipad dark, iphone light, pc light. | [iphone light](round-29/iphone-r29-batch5-r07-b01-light.jpg), [pc light](round-29/pc-r29-batch5-r07-b01-light.jpg), [ipad dark](round-29/ipad-r29-batch5-r07-b01-dark.jpg) |
| R7 C03 · Flat delivery chat timer | Pass | Flat delivery clock was 75.0 → 75.0 s with the pizza chat open and 69.0 s after closing. Checked ipad dark, iphone light, pc light. | [iphone light](round-29/iphone-r29-batch5-r07-c03-light.jpg), [pc light](round-29/pc-r29-batch5-r07-c03-light.jpg), [ipad dark](round-29/ipad-r29-batch5-r07-c03-dark.jpg) |
| R8 B01 · Just me dance lane | Pass | Just me drew calls for lane [0]. Checked iphone dark. | [iphone dark](round-29/iphone-r29-batch5-r08-b01-dark.jpg) |
| R13 B01 · Retained photo attachments | Pass | The merge also carries this older change. After six completed bookings and a reload, 6 images were stored and 6 attachments remained in the Photos thread. | [Reloaded chat](round-29/ipad-r29-photo-chat-reload.jpg) |

## Six-player patrol and owner’s checklist

- **Teams.** All six clients saw all five other profiles. Team A used PC photographer, sideways iPhone player and iPad watcher. Team B used one iPad and two sideways iPhones. Both teams shared the same local room.
- **Mafia game 1.** Mafia won. 9 recorded touch selections hit a character mesh with the game canvas or touch layer on top. Fern as Mafia, Pip as Town, Ash as Mafia. 👻 Round 1, night: Lucky Lucia was caught · 🗳️ Round 1, vote: Gina Gelato voted out (not Mafia) · 🩺 Round 2, night: the Doctor saved someone · 👻 Round 3, night: Big Sal was caught. [ipad body](round-29/ipad-team-b-Fern-r29-newest-g1-vote-2-Fern-body.jpg), [ipad result](round-29/ipad-team-b-Fern-r29-newest-g1-result.jpg), [iphone body](round-29/iphone-team-b-Pip-r29-newest-g1-vote-2-Pip-body.jpg), [iphone result](round-29/iphone-team-b-Pip-r29-newest-g1-result.jpg)
- **Mafia game 2.** Mafia won. 7 recorded touch selections hit a character mesh with the game canvas or touch layer on top. Fern as Detective, Pip as Town, Ash as Mafia. 👻 Round 1, night: Mama Mozzare… was caught · 🗳️ Round 1, vote: Nonna Rosa voted out (not Mafia) · 👻 Round 2, night: Fern was caught. [ipad body](round-29/ipad-team-b-Fern-r29-newest-g2-vote-1-Fern-body.jpg), [ipad result](round-29/ipad-team-b-Fern-r29-newest-g2-result.jpg), [iphone body](round-29/iphone-team-b-Pip-r29-newest-g2-vote-1-Pip-body.jpg), [iphone result](round-29/iphone-team-b-Pip-r29-newest-g2-result.jpg)
- **Mafia controls.** Body selections checked the role or vote record immediately after each touch. Compared first night lids, living and ghost views, dawn, vote and results. The old ghost Vote time prompt, if captured below, remains R26 B04. [Closed eyes](round-29/iphone-team-b-Pip-r29-newest-g2-night-2-Pip-eyes.jpg)
- **Detective.** A separate seeded role run followed the private clue from the touch pick into dawn. [Detective view](round-29/iphone-team-b-Clover-r29-detective-night.jpg), [Private clue](round-29/iphone-team-b-Clover-r29-detective-result.jpg)
- **Photographer.** 56 fresh views in daylight and in snowy weather after dark. [pets 12:00](round-29/pc-r29-patrol-12-pets-0.jpg), [apt1 12:00](round-29/pc-r29-patrol-12-apt1-1.jpg), [apt2 12:00](round-29/pc-r29-patrol-12-apt2-2.jpg), [apt3 12:00](round-29/pc-r29-patrol-12-apt3-0.jpg), [city 12:00](round-29/pc-r29-patrol-12-city-0.jpg), [city 12:00](round-29/pc-r29-patrol-12-city-3.jpg), [city 12:00](round-29/pc-r29-patrol-12-city-7.jpg), [beach 12:00](round-29/pc-r29-patrol-12-beach-2.jpg), [pets 21:00](round-29/pc-r29-patrol-21-pets-0.jpg), [apt1 21:00](round-29/pc-r29-patrol-21-apt1-1.jpg), [apt2 21:00](round-29/pc-r29-patrol-21-apt2-2.jpg), [apt3 21:00](round-29/pc-r29-patrol-21-apt3-0.jpg), [city 21:00](round-29/pc-r29-patrol-21-city-0.jpg), [city 21:00](round-29/pc-r29-patrol-21-city-3.jpg), [city 21:00](round-29/pc-r29-patrol-21-city-7.jpg), [beach 21:00](round-29/pc-r29-patrol-21-beach-2.jpg)
- **Back Bar.** [Purchase receipt](round-29/pc-r29-club-bar-purchase.jpg)
- **Pet food purchase.** [Player](round-29/iphone-r29-town-pet-food-player.jpg), [Watcher](round-29/ipad-r29-town-pet-food-watcher.jpg)
- **Player fed Waffles.** [View](round-29/iphone-r29-town-fed-pet.jpg)
- **Duck Dock shore action.** [Player](round-29/iphone-r29-town-duck-feed-1-player.jpg), [Watcher](round-29/ipad-r29-town-duck-feed-1-watcher.jpg)
- **Zip line underway and landed.** [Player](round-29/iphone-r29-town-zip-in-motion-player.jpg), [Watcher](round-29/ipad-r29-town-zip-in-motion-watcher.jpg)
- **Phone Quests.** [Player](round-29/iphone-r29-town-phone-quests-player.jpg), [Watcher](round-29/ipad-r29-town-phone-quests-watcher.jpg)
- **Three darts · 62 points.** [Player](round-29/iphone-r29-town-dart-3-player.jpg), [Watcher](round-29/ipad-r29-town-dart-3-watcher.jpg)
- **Pizza handoff.** [Player](round-29/iphone-r29-town-pizza-paid-player.jpg), [Watcher](round-29/ipad-r29-town-pizza-paid-watcher.jpg)
- **Dance practice.** [Result](round-29/iphone-r29-newest-dance-practice-done.jpg), [Observer](round-29/ipad-r29-newest-dance-practice-observer.jpg)
- **Park to beach and back.** Two profiles boarded both ordinary paid legs. Getting off before departure refunded 20 coins, reboarding cost 20, and both reached each destination. The beach was inspected in daylight and in snow after dark. [Beach arrival](round-29/pc-r29-bus-park-arrive.jpg), [Park return](round-29/pc-r29-bus-beach-arrive.jpg), [Daylight shoreline](round-29/pc-perf-r29-beach-day.jpg), [Snowy shoreline](round-29/ipad-perf-r29-beach-night.jpg)
- **Duck Dock.** The pier-tip control reached all three ducks on both pages in 2/2 passes. Two visits to the shoreline prompt reproduced the existing R15 C02. [Shore action](round-29/pc-r29-duck-test-0-after.jpg), [Pier action](round-29/ipad-r29-duck-test-3-after.jpg), [Pier watcher](round-29/pc-r29-duck-test-3-watcher.jpg)
- **Tree Park.** Completed Easy and rode the zip line. [Start](round-29/pc-easy-retry-start.jpg), [Finish](round-29/pc-perf-easy-finish.jpg), [Zip line](round-29/pc-easy-zip-mid.jpg), [Landing](round-29/pc-easy-zip-land.jpg)
- **Pet Show.** Tapped three trick timing prompts and reached the paid results. Ranking [[None, 15], [None, 20], [None, 25], [None, 21]]. The license was checked through its award and the Settings card. [Picker](round-29/ipad-show17-picker-normal.jpg), [Trick](round-29/ipad-license-trick-2.jpg), [Result](round-29/ipad-show17-paid-normal.jpg), [License](round-29/ipad-show17-license-after.jpg)
- **Apartments by the park.** Walked shared entrance halls and used numbered door actions. Door 31 on floor 3 opened the Velvet Room. The three public halls are connected by stairs. The halls have no usable lift. Individual flat access depends on an active decorating or delivery task. [Ground-floor door](round-29/pc-r29-apt-door-11-knock.jpg), [Second-floor door](round-29/pc-r29-apt-door-21-knock.jpg), [Flat 24](round-29/pc-r29-apt-park-flat24.jpg), [Door 31](round-29/pc-r29-apartment-door-31.jpg)

### Owner’s stair and walk checks

The captures are at the player camera during the last steps and after arrival. Park Apartments represents the three buildings’ shared stairs. The school opens its classrooms from one hallway and the club opens from Apartments floor 3. Pet Shop uses continuous walking physics. Home, Vet and Apartments use stair transitions.

| Flight | PC player’s eyes | iPad player’s eyes |
| --- | --- | --- |
| Apartments 2 | [last steps](round-29/pc-r29-stairs-apartments-2-last-steps.jpg), [top](round-29/pc-r29-stairs-apartments-2-top.jpg), [arrival](round-29/pc-r29-stairs-apartments-2-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-apartments-2-last-steps.jpg), [top](round-29/ipad-r29-stairs-apartments-2-top.jpg), [arrival](round-29/ipad-r29-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | [last steps](round-29/pc-r29-stairs-apartments-3-last-steps.jpg), [top](round-29/pc-r29-stairs-apartments-3-top.jpg), [arrival](round-29/pc-r29-stairs-apartments-3-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-apartments-3-last-steps.jpg), [top](round-29/ipad-r29-stairs-apartments-3-top.jpg), [arrival](round-29/ipad-r29-stairs-apartments-3-arrival.jpg) |
| Vet 2 | [last steps](round-29/pc-r29-stairs-vet-2-last-steps.jpg), [top](round-29/pc-r29-stairs-vet-2-top.jpg), [arrival](round-29/pc-r29-stairs-vet-2-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-vet-2-last-steps.jpg), [top](round-29/ipad-r29-stairs-vet-2-top.jpg), [arrival](round-29/ipad-r29-stairs-vet-2-arrival.jpg) |
| Pet Shop 2 | [last steps](round-29/pc-r29-stairs-pet-shop-2-last-steps.jpg), [top](round-29/pc-r29-stairs-pet-shop-2-top.jpg), [arrival](round-29/pc-r29-stairs-pet-shop-2-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-pet-shop-2-last-steps.jpg), [top](round-29/ipad-r29-stairs-pet-shop-2-top.jpg), [arrival](round-29/ipad-r29-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | [last steps](round-29/pc-r29-stairs-pet-shop-3-last-steps.jpg), [top](round-29/pc-r29-stairs-pet-shop-3-top.jpg), [arrival](round-29/pc-r29-stairs-pet-shop-3-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-pet-shop-3-last-steps.jpg), [top](round-29/ipad-r29-stairs-pet-shop-3-top.jpg), [arrival](round-29/ipad-r29-stairs-pet-shop-3-arrival.jpg) |
| Home 2 | [last steps](round-29/pc-r29-stairs-home-2-last-steps.jpg), [top](round-29/pc-r29-stairs-home-2-top.jpg), [arrival](round-29/pc-r29-stairs-home-2-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-home-2-last-steps.jpg), [top](round-29/ipad-r29-stairs-home-2-top.jpg), [arrival](round-29/ipad-r29-stairs-home-2-arrival.jpg) |
| Home 3 | [last steps](round-29/pc-r29-stairs-home-3-last-steps.jpg), [top](round-29/pc-r29-stairs-home-3-top.jpg), [arrival](round-29/pc-r29-stairs-home-3-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-home-3-last-steps.jpg), [top](round-29/ipad-r29-stairs-home-3-top.jpg), [arrival](round-29/ipad-r29-stairs-home-3-arrival.jpg) |
| Home 4 | [last steps](round-29/pc-r29-stairs-home-4-last-steps.jpg), [top](round-29/pc-r29-stairs-home-4-top.jpg), [arrival](round-29/pc-r29-stairs-home-4-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-home-4-last-steps.jpg), [top](round-29/ipad-r29-stairs-home-4-top.jpg), [arrival](round-29/ipad-r29-stairs-home-4-arrival.jpg) |
| Home 5 | [last steps](round-29/pc-r29-stairs-home-5-last-steps.jpg), [top](round-29/pc-r29-stairs-home-5-top.jpg), [arrival](round-29/pc-r29-stairs-home-5-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-home-5-last-steps.jpg), [top](round-29/ipad-r29-stairs-home-5-top.jpg), [arrival](round-29/ipad-r29-stairs-home-5-arrival.jpg) |
| Home 6 | [last steps](round-29/pc-r29-stairs-home-6-last-steps.jpg), [top](round-29/pc-r29-stairs-home-6-top.jpg), [arrival](round-29/pc-r29-stairs-home-6-arrival.jpg) | [last steps](round-29/ipad-r29-stairs-home-6-last-steps.jpg), [top](round-29/ipad-r29-stairs-home-6-top.jpg), [arrival](round-29/ipad-r29-stairs-home-6-arrival.jpg) |

The watcher tracked the moving player side-on. Left leg swing ranged -31° to 31°, left arm swing -25° to 25°, and the body bounced 3.5 cm. The rig turned 80° in the walk-and-turn capture. [Walk and turn film](round-29/gait-close-W.webm), [Side-on frame](round-29/ipad-r29-gait-close-W-08.jpg)

Club regular had leg swing from -31° to 29°, arm swing from -23° to 25°, and 3.2 cm of body bob in the captured stride. [Walk film](round-29/side-club-regular.webm), [Side-on frame](round-29/pc-r29-side-club-regular-08.jpg)

Town friend had leg swing from -31° to 31°, arm swing from -25° to 25°, and 3.4 cm of body bob in the captured stride. [Walk film](round-29/side-town-friend.webm), [Side-on frame](round-29/pc-r29-side-town-friend-08.jpg)

Town pedestrian had leg swing from -31° to 31°, arm swing from -25° to 25°, and 3.3 cm of body bob in the captured stride. [Walk film](round-29/side-townsfolk.webm), [Side-on frame](round-29/pc-r29-side-townsfolk-08.jpg)

Market Street townsfolk had leg swing from -32° to 31°, arm swing from -25° to 25°, and 3.5 cm of body bob in the captured stride. [Walk film](round-29/side-townsfolk-market.webm), [Side-on frame](round-29/pc-r29-side-townsfolk-market-08.jpg)

Pet Shop shows the next storey before the last tread. Park Apartments, the houses and the Vet show a short landing before the fade. Looking straight ahead, the window on the far edge of the landing remains in view until the destination hallway appears. This is the same recessed-landing transition seen in round 28.

## Confirmed new findings

**1 lag · 1 visual · 2 gameplay.**

| ID | Severity | Where | What and repeat | Evidence |
| --- | --- | --- | --- | --- |
| C01 | 2 | Park bus seat **(-16.65, 1.42)** and Beach bus seat **(-36.18, 2.40)** | Two passengers who have the same default seat can board during the same presence update. Both lose 20 coins and occupy the identical position. Each passenger’s first-person view then hides the overlapping friend. Reproduced on the Park departure and the beach return. With the same profiles boarding one at a time, the first stayed in seat 4 and the second got seat 0 on both legs. | [PC outbound](round-29/pc-r29-bus-park-same-seat.jpg), [iPad outbound](round-29/ipad-r29-bus-park-same-seat.jpg), [iPad return](round-29/ipad-r29-bus-beach-same-seat.jpg), [iPad staggered return](round-29/ipad-r29-bus-beach-different-seat.jpg) |
| C02 | 2 | Cozy Park Pet Show entrance **(-34.30, 22.85)** | Two friends can have the Pet Show picker open together. When they pick their own pets about three in-game seconds apart, each gets a separate locked countdown and starts a different event. Each stage contains its own pet and three town pets. Repeated on iPad/iPhone and iPhone/PC. | [iPad countdown](round-29/ipad-r29-showpair-0-dual-wait-a.jpg), [iPhone countdown](round-29/iphone-r29-showpair-0-dual-wait-b.jpg), [iPhone repeat stage](round-29/iphone-r29-showpair-1-dual-start-a.jpg), [PC repeat stage](round-29/pc-r29-showpair-1-dual-start-b.jpg) |
| B01 | 1 | Tree Park Easy log **(111.69, -39.13)** and Hard log **(112.49, -53.29)** | A player walking away from the crown of the log keeps the same footing height as the centre. The local and watcher positions agree. At ordinary footholds near the side, the player stands about 32 cm above the Easy log’s curved surface and 12 cm above the Hard log’s. The centre of each log is a working visual control. | [Easy edge](round-29/ipad-r29-park-log-easy-2-watcher.jpg), [Easy centre](round-29/ipad-r29-park-log-easy-0-watcher.jpg), [Hard edge](round-29/ipad-r29-park-log-hard-1-watcher.jpg), [Hard centre](round-29/ipad-r29-park-log-hard-0-watcher.jpg) |
| A01 | 1 | Shared Pet Show results and exit, Cozy Park **(-31.20, 17.20)** | Across two completed shared shows, leaving the results and license sequence removed each friend’s stage pet and disposed all 100 tracked mesh geometries. None of the four stage copies’ canvas name textures or sprite materials received a disposal event. The ordinary following pet remains separate. | [Daisy on stage](round-29/ipad-r29-showtags-0-a-live.jpg), [Ivy after exit](round-29/ipad-r29-showtags-0-a-done.jpg), [Waffles on stage](round-29/iphone-r29-showtags-0-b-live.jpg), [Elm after exit](round-29/iphone-r29-showtags-0-b-done.jpg), [Second host exit](round-29/iphone-r29-showtags-1-a-done.jpg), [Second guest exit](round-29/pc-r29-showtags-1-b-done.jpg) |

## Suggested fix order

1. **C02.** In js/07-designer.js, check psOpenGather when ACT.psgo consumes a picker selection. If a valid gather exists, offer to join it. Reconcile genuinely simultaneous hosts with the same stable ID ordering used for contestants.
2. **C01.** The busSeat and busBoard functions in js/02-world.js reserve a chair from the presently received peer positions. Sync a pending seat claim and resolve competing claims deterministically before settling the seated pose.
3. **A01.** Use mpFreeAv for the owned peer stage root in psEnd in js/07-designer.js. psRefresh already uses that cleanup for the town rivals. Keep the walking pet’s presentation intact.
4. **B01.** In js/09-mainloop.js, buildTreePark draws a round log. tpInside and tpTick give it a flat rectangular top. Give the rendered log a flat walkable crown of the same width, or fit the flat footprint to the visible upper surface. The easier jump timing can stay the same.

## Self-review

- Replayed the same-seat collision on both routes and controlled for the selected default seat by boarding the same passengers one at a time.
- Compared Duck Dock’s shoreline failures against working pier-tip interactions. R15 C02 already covers the shoreline failure and R22 B04 covers the old peer animation failure at the pier. Neither enters the new count.
- Checked that the late appearance of window and door geometry after a stair transition was measured at arrival, separately from the pre-fade frames.
- Read the earlier rounds for overlapping findings and counted the salon wish portrait once across R10 A02 and R28 A02.
- The Pet Show race reappeared with different devices as the host. A clean invitation put both pets into the same group. For the stage tag leak, checked that each temporary stage root had left the scene and that its mesh disposals fired. Compared the log footing near the edge against the centre on the Easy and Hard routes. Kept the slowest rendering times as local software-run measurements and left them out of the finding count by themselves.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. The lowest samples include windows with very few software-rendered frames. Frame rates on physical devices require separate measurements. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Frames | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Park Apartments floor 3 | PC | 48.48 | 5.03 | 244 | 4,980 | 101 | 42 | [View](round-29/pc-perf-r29-apartments-3-pc.jpg) |
| Velvet Room | PC | 51.23 | 5.02 | 257 | 43,030 | 303 | 51 | [View](round-29/pc-perf-r29-velvet-pc.jpg) |
| Vet Clinic floor 2 | PC | 56.41 | 5.02 | 283 | 17,668 | 47 | 74 | [View](round-29/pc-perf-r29-vet-pc.jpg) |
| Pet Shop floor 2 | PC | 54.62 | 5.02 | 274 | 65,924 | 61 | 74 | [View](round-29/pc-perf-r29-petshop-2-pc.jpg) |
| Pet Shop floor 3 | PC | 51.57 | 5.10 | 263 | 42,096 | 17 | 75 | [View](round-29/pc-perf-r29-petshop-3-pc.jpg) |
| Home floor 2 | PC | 58.41 | 5.02 | 293 | 3,448 | 12 | 30 | [View](round-29/pc-perf-r29-home-2-pc.jpg) |
| Home floor 6 | PC | 50.43 | 5.02 | 253 | 2,788 | 11 | 34 | [View](round-29/pc-perf-r29-home-6-pc.jpg) |
| History classroom | PC | 53.82 | 5.02 | 270 | 3,726 | 18 | 85 | [View](round-29/pc-perf-r29-history-pc.jpg) |
| Park Apartments floor 3 | iPad | 50.83 | 5.02 | 255 | 4,942 | 97 | 41 | [View](round-29/ipad-perf-r29-apartments-3-ipad.jpg) |
| Velvet Room | iPad | 51.63 | 5.02 | 259 | 41,546 | 261 | 48 | [View](round-29/ipad-perf-r29-velvet-ipad.jpg) |
| Vet Clinic floor 2 | iPad | 49.47 | 5.03 | 249 | 17,644 | 45 | 54 | [View](round-29/ipad-perf-r29-vet-ipad.jpg) |
| Pet Shop floor 2 | iPad | 56.21 | 5.02 | 282 | 65,924 | 61 | 54 | [View](round-29/ipad-perf-r29-petshop-2-ipad.jpg) |
| Pet Shop floor 3 | iPad | 57.21 | 5.02 | 287 | 41,692 | 14 | 55 | [View](round-29/ipad-perf-r29-petshop-3-ipad.jpg) |
| Home floor 2 | iPad | 56.81 | 5.02 | 285 | 3,424 | 10 | 30 | [View](round-29/ipad-perf-r29-home-2-ipad.jpg) |
| Home floor 6 | iPad | 53.22 | 5.02 | 267 | 2,776 | 10 | 34 | [View](round-29/ipad-perf-r29-home-6-ipad.jpg) |
| History classroom | iPad | 53.42 | 5.02 | 268 | 3,702 | 16 | 64 | [View](round-29/ipad-perf-r29-history-ipad.jpg) |
| Duck Dock pier | PC | 0.75 | 5.33 | 4 | 177,479 | 57 | 55 | [View](round-29/pc-perf-r29-dock-pier.jpg) |
| Duck Dock shore in winter darkness | iPad | 0.84 | 5.98 | 5 | 180,417 | 58 | 64 | [View](round-29/ipad-perf-r29-dock-shore-night.jpg) |
| Park Apartments floor 1 hall | PC | 0.78 | 5.10 | 4 | 2,576 | 89 | 34 | [View](round-29/pc-perf-r29-apt1-hall.jpg) |
| Park Apartments floor 2 hall | PC | 0.30 | 6.57 | 2 | 2,426 | 114 | 39 | [View](round-29/pc-perf-r29-apt2-hall.jpg) |
| Outbound bus at Park stop | iPad | 0.32 | 9.52 | 3 | 498,005 | 314 | 49 | [View](round-29/ipad-perf-r29-bus-park-seat.jpg) |
| Return bus at the beach stop | iPad | 0.73 | 5.45 | 4 | 41,670 | 38 | 55 | [View](round-29/ipad-perf-r29-bus-beach-seat.jpg) |
| Beach shoreline in daylight | PC | 0.81 | 7.42 | 6 | 43,344 | 62 | 56 | [View](round-29/pc-perf-r29-beach-day.jpg) |
| Beach shoreline at night in snow | iPad | 1.27 | 5.53 | 7 | 34,570 | 48 | 52 | [View](round-29/ipad-perf-r29-beach-night.jpg) |
| Tree Park lower trail | PC | 0.87 | 5.77 | 5 | 117,448 | 44 | 31 | [View](round-29/pc-perf-r29-treepark-east.jpg) |
| Tree Park near the finish decks | PC | 0.15 | 12.97 | 2 | 856,237 | 618 | 72 | [View](round-29/pc-perf-r29-treepark-west.jpg) |
| Pet Shop ground floor | PC | 12.16 | 5.02 | 61 | 17,656 | 46 | 74 | [View](round-29/pc-perf-r29-petshop-1.jpg) |
| Velvet Room darts room | PC | 22.53 | 5.02 | 113 | 30,722 | 56 | 69 | [View](round-29/pc-perf-r29-club-darts.jpg) |
| Velvet Room Back Bar | PC | 44.06 | 5.02 | 221 | 43,030 | 303 | 53 | [View](round-29/pc-perf-r29-club-backbar.jpg) |
| Farm trough | iPad | 1.09 | 5.50 | 6 | 145,691 | 167 | 28 | [View](round-29/ipad-perf-r29-feed-cow.jpg) |
| Farm pig pen | iPad | 0.43 | 9.33 | 4 | 273,093 | 320 | 29 | [View](round-29/ipad-perf-r29-feed-pig.jpg) |
| Farm hen pen | iPad | 0.79 | 5.08 | 4 | 136,749 | 65 | 28 | [View](round-29/ipad-perf-r29-feed-chicken.jpg) |
| Pet Show, park approach | iPad | 0.27 | 7.52 | 2 | 404,922 | 346 | 38 | [View](round-29/ipad-perf-show17-stage.jpg) |
| Tree Park Easy finish | PC | 1.07 | 5.62 | 6 | 107,787 | 27 | 31 | [View](round-29/pc-perf-easy-finish.jpg) |
| Home disco / solo practice | iPhone | 1.32 | 5.30 | 7 | 5,818 | 84 | 34 | [View](round-29/iphone-perf-dance-in-play-practice-1.jpg) |
| Friends Lane guest room | iPhone | 1.79 | 5.02 | 9 | 4,816 | 32 | 41 | [View](round-29/iphone-perf-r29-friends-home.jpg) |
| Cozy Park after litter pickup | PC | 0.51 | 7.83 | 4 | 339,040 | 174 | 39 | [View](round-29/pc-perf-litter11-park.jpg) |
| Designer client 1 · empty | PC | 1.88 | 5.32 | 10 | 1,118 | 18 | 39 | [View](round-29/pc-perf-design-1-empty.jpg) |
| Designer client 1 · filled | PC | 1.75 | 5.13 | 9 | 2,314 | 78 | 40 | [View](round-29/pc-perf-design-1-filled.jpg) |
| Designer client 2 · empty | PC | 2.52 | 5.15 | 13 | 1,118 | 18 | 52 | [View](round-29/pc-perf-design-2-empty.jpg) |
| Designer client 2 · filled | PC | 2.38 | 5.05 | 12 | 2,910 | 38 | 53 | [View](round-29/pc-perf-design-2-filled.jpg) |

The highest triangle sample was **Tree Park near the finish decks** with **856,237 triangles** and **618 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **25,670 triangles**. The camera frustum contained about **383,441 triangles** on shadow casters and **23** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

At the Tree Park west camera, repeat samples with the usual settings, directional shadows disabled and additive glows disabled submitted about 858k main-camera triangles. The runs collected one or two SwiftShader frames each under shared load, so they give no reliable light or glow timing comparison. [regular-a](round-29/pc-r29-tree-pass-regular-a.jpg), [no-shadows](round-29/pc-r29-tree-pass-no-shadows.jpg), [no-glows](round-29/pc-r29-tree-pass-no-glows.jpg), [regular-b](round-29/pc-r29-tree-pass-regular-b.jpg)

**Geometry candidates**

- **Tree Park and Duck Dock.** Separate scenery by trail and shoreline sections. Preserve close silhouette and reduce segments on far tree crowns and small round hardware. Inspect covered joints under stump platforms and deck ends.
- **Pet Shop and Apartments.** Use floor-sized culling groups for opaque props and separate the atrium and stair openings. Check faces behind shelves and between trim and walls. Keep the peers, doors, signs and near silhouettes.
- **Bus and Beach.** Use whole-route scenery in outside views. Inside the parked bus, limit large scenery batches to pieces the doors and windows can show. Keep seat and character meshes. Use fewer radial segments on small handles, lamps and buoy rings.
- **Pet Show and club.** Keep faces, eyes, tags and current performers. Merge static details on each movable character only where joints can still move. Review repeated decorative lamps and hidden fixture backs, keeping shadows and glow where they define the scene.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Park Apartments floor 3 · 4,980 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. Largest estimated groups were apt3 (4,920 triangles), player body (60 triangles). [Screenshot](round-29/pc-perf-r29-apartments-3-pc.jpg)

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
<summary>Velvet Room · 43,030 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 8 glow or transparent meshes and 12,096 triangles on visible shadow casters. Largest estimated groups were mafia (35,680 triangles), mafia items (7,290 triangles), player body (60 triangles). [Screenshot](round-29/pc-perf-r29-velvet-pc.jpg)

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
<summary>Vet Clinic floor 2 · 17,668 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:07. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,704 triangles on visible shadow casters. Largest estimated groups were vet (9,128 triangles), Group (8,468 triangles), player body (72 triangles). [Screenshot](round-29/pc-perf-r29-vet-pc.jpg)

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

View `pets (-5.96, -0.24)` at 12:10. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. Largest estimated groups were pets (41,664 triangles), Group (24,060 triangles), player body (200 triangles). [Screenshot](round-29/pc-perf-r29-petshop-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.54, 4.09, -3.07 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 4.08, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop floor 3 · 42,096 triangles in the ranked frame</summary>

View `pets (5.96, -0.24)` at 12:16. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. Largest estimated groups were pets (41,504 triangles), Group (392 triangles), player body (200 triangles). [Screenshot](round-29/pc-perf-r29-petshop-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | seal / buildActors · Sphere outline | 0.26 × 0.26 × 0.26 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 1.52, 6.94, -3.39 | 196 | 1 | 196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.07, 7.91, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.85, 7.91, -0.34 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.81, 8.06, -0.33 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 2 · 3,448 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. Largest estimated groups were home (3,376 triangles), player body (72 triangles). [Screenshot](round-29/pc-perf-r29-home-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.09 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.86 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 40.27 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 39.73 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.00 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 6 · 2,788 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. Largest estimated groups were home (2,728 triangles), player body (60 triangles). [Screenshot](round-29/pc-perf-r29-home-6-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 199.74 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.01 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.01 | 12 | 1 | 12 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>History classroom · 3,726 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:08. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,662 triangles on visible shadow casters. Largest estimated groups were cl_history (3,654 triangles), player body (72 triangles). [Screenshot](round-29/pc-perf-r29-history-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.48, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 3.55 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 3.55 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Park Apartments floor 3 · 4,942 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were apt3 (4,894 triangles), player body (48 triangles). [Screenshot](round-29/ipad-perf-r29-apartments-3-ipad.jpg)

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
<summary>Velvet Room · 41,546 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 6 glow or transparent meshes and 12,872 triangles on visible shadow casters. Largest estimated groups were mafia (36,032 triangles), mafia items (5,466 triangles), player body (48 triangles). [Screenshot](round-29/ipad-perf-r29-velvet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | -1.59, 1.12, -2.18 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 2.05, 1.10, -2.60 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet Clinic floor 2 · 17,644 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:08. Sources include `js/02-world.js buildVet`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,680 triangles on visible shadow casters. Largest estimated groups were vet (9,128 triangles), Group (8,468 triangles), player body (48 triangles). [Screenshot](round-29/ipad-perf-r29-vet-ipad.jpg)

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

View `pets (-5.96, -0.16)` at 12:12. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. Largest estimated groups were pets (41,664 triangles), Group (24,060 triangles), player body (200 triangles). [Screenshot](round-29/ipad-perf-r29-petshop-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.51, 4.09, -3.10 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.34, 4.08, -3.16 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Shop floor 3 · 41,692 triangles in the ranked frame</summary>

View `pets (5.96, -0.18)` at 12:22. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,870 triangles on visible shadow casters. Largest estimated groups were pets (41,504 triangles), player body (188 triangles). [Screenshot](round-29/ipad-perf-r29-petshop-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.86, 7.91, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.08, 7.91, -0.27 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.83, 8.06, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 6.06, 8.03, -0.26 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 5.97, 8.12, -0.05 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home floor 2 · 3,424 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:07. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were home (3,376 triangles), player body (48 triangles). [Screenshot](round-29/ipad-perf-r29-home-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.09 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.86 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.00 | 12 | 1 | 12 | Already low polygon. |
| 9 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 40.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Home floor 6 · 2,776 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:10. Sources include `js/02-world.js houseFloors`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. Largest estimated groups were home (2,728 triangles), player body (48 triangles). [Screenshot](round-29/ipad-perf-r29-home-6-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | houseFloors, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.10 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.87 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.00 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.01 | 12 | 1 | 12 | Already low polygon. |
| 9 | houseFloors, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | houseFloors, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 200.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>History classroom · 3,702 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:07. Sources include `js/02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,638 triangles on visible shadow casters. Largest estimated groups were cl_history (3,654 triangles), player body (48 triangles). [Screenshot](round-29/ipad-perf-r29-history-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.47, 3.31 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.01, 1.33, 3.53 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.02, 1.54, 3.53 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Duck Dock pier · 177,479 triangles in the ranked frame</summary>

View `city (64.10, 64.10)` at 13:13. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 46,564 triangles on visible shadow casters. Largest estimated groups were city (123,417 triangles), hills and far trees (52,012 triangles), Group (1,354 triangles). [Screenshot](round-29/pc-perf-r29-dock-pier.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 0.00, 0.00, 0.00 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 0.00, 0.00, 0.00 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 0.00, 0.00, 0.00 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 0.00, 0.00, 0.00 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Dock shore in winter darkness · 180,417 triangles in the ranked frame</summary>

View `city (61.40, 62.25)` at 21:18. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 46,540 triangles on visible shadow casters. Largest estimated groups were city (126,379 triangles), hills and far trees (52,012 triangles), Group (1,354 triangles). [Screenshot](round-29/ipad-perf-r29-dock-shore-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 0.00, 0.00, 0.00 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 0.00, 0.00, 0.00 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 0.00, 0.00, 0.00 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 0.00, 0.00, 0.00 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Park Apartments floor 1 hall · 2,576 triangles in the ranked frame</summary>

View `apt1 (-3.85, 0.05)` at 12:05. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. Largest estimated groups were apt1 (2,516 triangles), player body (60 triangles). [Screenshot](round-29/pc-perf-r29-apt1-hall.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 2.92, 1.10, -2.10 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 2.92, 1.10, -2.10 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.32 | 9.10, 6.04, -1.48 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · baked mesh | 1.75 × 3.24 × 2.65 | 0.00, 0.00, 0.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | -2.00, 2.92, 0.00 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 2.50, 2.92, 0.00 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Cylinder | 0.84 × 0.16 × 0.84 | 2.50, 2.92, 0.00 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Park Apartments floor 2 hall · 2,426 triangles in the ranked frame</summary>

View `apt2 (0.00, 0.05)` at 12:06. Sources include `js/02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. Largest estimated groups were apt2 (2,366 triangles), player body (60 triangles). [Screenshot](round-29/pc-perf-r29-apt2-hall.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 2.92, 1.10, -2.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 2.92, 1.10, -2.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.32 | 9.10, 6.04, -1.48 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · baked mesh | 1.75 × 3.24 × 2.65 | 0.00, 0.00, 0.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · baked mesh | 1.75 × 3.04 × 2.65 | 0.00, 0.00, 0.00 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Cylinder outline | 0.90 × 0.22 × 0.90 | 2.50, 2.92, 0.00 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Cylinder | 0.84 × 0.16 × 0.84 | 2.50, 2.92, 0.00 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Cylinder outline | 0.64 × 0.18 × 0.66 | 9.10, 6.14, -1.48 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Cylinder | 0.58 × 0.12 × 0.60 | 9.10, 6.14, -1.48 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Outbound bus at Park stop · 498,005 triangles in the ranked frame</summary>

View `city (-16.65, 1.42)` at 11:04. Sources include `js/02-world.js buildBus / buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 1 glow or transparent meshes and 212,239 triangles on visible shadow casters. Largest estimated groups were city (388,892 triangles), hills and far trees (54,028 triangles), Tree Park (18,788 triangles). [Screenshot](round-29/ipad-perf-r29-bus-park-seat.jpg)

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
<summary>Return bus at the beach stop · 41,670 triangles in the ranked frame</summary>

View `beach (-36.18, 2.40)` at 19:34. Sources include `js/02-world.js buildBus / buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 3 glow or transparent meshes and 18,788 triangles on visible shadow casters. Largest estimated groups were beach (29,472 triangles), Group (11,574 triangles), Mesh (624 triangles). [Screenshot](round-29/ipad-perf-r29-bus-beach-seat.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / buildBeach, batch 4 · baked mesh outline | 168.31 × 49.16 × 477.29 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / buildBeach, batch 4 · baked mesh | 167.39 × 48.26 × 475.52 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBus / buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | bus · baked mesh | 5.86 × 2.86 × 2.81 | -35.50, 0.00, 2.25 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | -35.50, 0.00, 2.25 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBus / buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBus / buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBus / buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | bus · baked mesh | 0.66 × 1.19 × 1.10 | -36.12, 0.30, -0.17 | 1,224 | 1 | 1,224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBus / buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach shoreline in daylight · 43,344 triangles in the ranked frame</summary>

View `beach (-11.40, 8.00)` at 12:29. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 14,554 triangles on visible shadow casters. Largest estimated groups were beach (42,648 triangles), Mesh (624 triangles), player body (72 triangles). [Screenshot](round-29/pc-perf-r29-beach-day.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 170.71 × 49.36 × 470.96 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 169.80 × 48.46 × 469.18 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Beach shoreline at night in snow · 34,558 triangles in the ranked frame</summary>

View `beach (2.45, 7.50)` at 21:18. Sources include `js/02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 12,504 triangles on visible shadow casters. Largest estimated groups were beach (33,886 triangles), Mesh (624 triangles), player body (48 triangles). [Screenshot](round-29/ipad-perf-r29-beach-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 168.31 × 49.16 × 477.29 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 167.39 × 48.26 × 475.52 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Tree Park lower trail · 117,448 triangles in the ranked frame</summary>

View `city (93.00, -38.20)` at 12:05. Sources include `js/09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,938 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (46,636 triangles), Tree Park (18,788 triangles). [Screenshot](round-29/pc-perf-r29-treepark-east.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Tree Park near the finish decks · 856,237 triangles in the ranked frame</summary>

View `city (130.50, -35.30)` at 09:26. Sources include `js/09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 23 glow or transparent meshes and 383,441 triangles on visible shadow casters. Largest estimated groups were city (707,176 triangles), hills and far trees (59,236 triangles), farm static (28,730 triangles). [Screenshot](round-29/pc-perf-r29-treepark-west.jpg)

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
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Shop ground floor · 85,168 triangles in the ranked frame</summary>

View `pets (0.00, 3.75)` at 12:06. Sources include `js/02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,684 triangles on visible shadow casters. Largest estimated groups were pets (41,664 triangles), Group (784 triangles). [Screenshot](round-29/pc-perf-r29-petshop-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.43, 3.94, -2.95 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.61, 4.08, -2.99 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.48, 4.09, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.69, 3.38, -3.12 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.69, 3.53, -3.13 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.43, 3.38, -3.25 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Velvet Room darts room · 20,948 triangles in the ranked frame</summary>

View `mafia (8.80, -6.80)` at 21:20. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,404 triangles on visible shadow casters. Largest estimated groups were mafia (20,898 triangles), mafia items (2 triangles). [Screenshot](round-29/pc-perf-r29-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.88, 1.45, -6.88 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 8.65, 1.48, -6.88 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 8.80, 1.33, -6.67 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 8.79, 1.54, -6.67 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Velvet Room Back Bar · 36,370 triangles in the ranked frame</summary>

View `mafia (8.39, 1.51)` at 21:20. Sources include `js/09-mainloop.js buildMafia`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 3 glow or transparent meshes and 13,620 triangles on visible shadow casters. Largest estimated groups were mafia (32,604 triangles), mafia items (3,646 triangles). [Screenshot](round-29/pc-perf-r29-club-backbar.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 11.23, 0.00, 3.30 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, -1.95 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.28, -1.46 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 13.12, 1.28, -0.97 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 13.12, 1.28, -0.48 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, 0.01 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.28, 0.50 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 13.12, 1.28, 0.99 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Farm trough · 145,691 triangles in the ranked frame</summary>

View `city (-137.35, -100.70)` at 12:12. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 31,852 triangles on visible shadow casters. Largest estimated groups were city (55,501 triangles), hills and far trees (51,340 triangles), farm static (28,012 triangles). [Screenshot](round-29/ipad-perf-r29-feed-cow.jpg)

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
<summary>Farm pig pen · 273,093 triangles in the ranked frame</summary>

View `city (-107.72, -90.14)` at 12:12. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 101,884 triangles on visible shadow casters. Largest estimated groups were farm animals and riders (140,558 triangles), hills and far trees (51,340 triangles), city (50,291 triangles). [Screenshot](round-29/ipad-perf-r29-feed-pig.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -131.80, 0.00, -98.10 | 11,460 | 1 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 5 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -129.87, 0.00, -101.91 | 11,460 | 1 | 11,460 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 6 | fa.sheep.baby.0 / farmFar · baked mesh outline | 0.95 × 1.12 × 1.46 | -131.80, 0.00, -98.10 | 10,224 | 1 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 7 | fa.sheep.adult.1 / farmFar · baked mesh outline | 0.90 × 1.12 × 1.54 | -129.87, 0.00, -101.91 | 10,224 | 1 | 10,224 | Use lower-poly fleece and smaller outline sections for distant sheep. Keep the near model. |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | fa.sheep.baby.0 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | -128.00, -0.04, -97.90 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | -124.16, 0.04, -100.10 | 6,000 | 3 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm hen pen · 136,749 triangles in the ranked frame</summary>

View `city (-79.07, -104.82)` at 12:12. Sources include `js/02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 25,104 triangles on visible shadow casters. Largest estimated groups were city (51,947 triangles), hills and far trees (51,340 triangles), farm static (23,592 triangles). [Screenshot](round-29/ipad-perf-r29-feed-chicken.jpg)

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
| 10 | buildCity, batch 42 · baked mesh | 98.79 × 8.32 × 49.75 | 0.00, 0.00, 0.00 | 3,404 | 1 | 3,404 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Show, park approach · 404,922 triangles in the ranked frame</summary>

View `city (-32.45, 22.00)` at 12:06. Sources include `js/07-designer.js buildPetShow and js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 151,775 triangles on visible shadow casters. Largest estimated groups were city (304,927 triangles), hills and far trees (55,876 triangles), farm static (24,816 triangles). [Screenshot](round-29/ipad-perf-show17-stage.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Park Easy finish · 107,787 triangles in the ranked frame</summary>

View `city (124.77, -36.93)` at 09:20. Sources include `js/09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 11,844 triangles on visible shadow casters. Largest estimated groups were hills and far trees (51,340 triangles), city (37,925 triangles), Tree Park (17,698 triangles). [Screenshot](round-29/pc-perf-easy-finish.jpg)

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
<summary>Home disco / solo practice · 5,818 triangles in the ranked frame</summary>

View `home (0.00, 1.38)` at 22:20. Sources include `js/04-furniture.js and js/09-mainloop.js`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 2,278 triangles on visible shadow casters. Largest estimated groups were home items (2,062 triangles), home (2,020 triangles), dance player (1,352 triangles). [Screenshot](round-29/iphone-perf-dance-in-play-practice-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFurn / dnPrepare, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFurn / dnPrepare, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.77, 1.11, -0.35 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.88, 0.62, -0.33 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.66, 0.62, -0.33 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.88, 0.62, -0.33 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.66, 0.62, -0.33 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance floor FX · Circle | 2.00 × 2.00 × 0.00 | 0.00, 0.00, -0.35 | 12 | 22 (11 instanced here) | 132 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Friends Lane guest room · 4,816 triangles in the ranked frame</summary>

View `visit (-2.55, -1.70)` at 21:21. Sources include `js/03-game.js visFill`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 988 triangles on visible shadow casters. Largest estimated groups were visit (3,226 triangles), Group (1,354 triangles), visit items (164 triangles). [Screenshot](round-29/iphone-perf-r29-friends-home.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | visFill, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 0.00, 0.00, 0.00 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | visFill, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 0.00, 0.00, 0.00 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Biscuit / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -2.50, 1.10, -0.35 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -2.60, 0.62, -0.35 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -2.39, 0.62, -0.35 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -2.60, 0.62, -0.35 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -2.39, 0.62, -0.35 | 180 | 2 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | visFill, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 0.00 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Biscuit / peer avatar · baked mesh outline | 0.70 × 0.87 × 0.60 | -2.50, 1.10, -0.35 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | visFill, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 0.00 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Cozy Park after litter pickup · 339,040 triangles in the ranked frame</summary>

View `city (-22.00, 26.00)` at 12:15. Sources include `js/02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 128,645 triangles on visible shadow casters. Largest estimated groups were city (277,389 triangles), hills and far trees (54,196 triangles), townspeople (4,920 triangles). [Screenshot](round-29/pc-perf-litter11-park.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Designer client 1 · empty · 1,118 triangles in the ranked frame</summary>

View `client (0.00, 1.80)` at 12:14. Sources include `js/02-world.js buildClientRoom and js/07-designer.js addClItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. Largest estimated groups were client (918 triangles), player body (200 triangles). [Screenshot](round-29/pc-perf-design-1-empty.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 0.00, 0.00, 0.00 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 0.00, 0.00, 0.00 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.10, 1.33, 1.71 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.12, 1.33, 1.71 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.48, 1.72 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 1.72 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.01, 1.54, 1.93 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.26, 1.34, 1.95 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Designer client 1 · filled · 2,248 triangles in the ranked frame</summary>

View `client (0.00, 2.25)` at 12:16. Sources include `js/02-world.js buildClientRoom and js/07-designer.js addClItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 1 glow or transparent meshes and 788 triangles on visible shadow casters. Largest estimated groups were client items (1,256 triangles), client (918 triangles), player body (72 triangles). [Screenshot](round-29/pc-perf-design-1-filled.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 0.00, 0.00, 0.00 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 0.00, 0.00, 0.00 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | client furniture · Cylinder outline | 2.24 × 0.06 × 2.24 | -2.48, 0.01, -1.75 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | client furniture · Cylinder | 2.20 × 0.03 × 2.20 | -2.48, 0.01, -1.75 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | client furniture · Cylinder | 1.44 × 0.03 × 1.44 | -2.48, 0.01, -1.75 | 128 | 1 | 128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | client furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 0.00, 1.44, -2.73 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | client furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 0.00, 0.03, -2.73 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | client furniture · Cylinder | 0.43 × 0.05 × 0.44 | 0.00, 0.03, -2.73 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | client furniture · Cylinder | 0.53 × 0.32 × 0.54 | 0.00, 1.44, -2.73 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Designer client 2 · empty · 1,118 triangles in the ranked frame</summary>

View `client (0.00, 1.80)` at 13:39. Sources include `js/02-world.js buildClientRoom and js/07-designer.js addClItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. Largest estimated groups were client (918 triangles), player body (200 triangles). [Screenshot](round-29/pc-perf-design-2-empty.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 0.00, 0.00, 0.00 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 0.00, 0.00, 0.00 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, 1.71 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.11, 1.33, 1.71 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.48, 1.72 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 1.72 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.01, 1.54, 1.93 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 1.95 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Designer client 2 · filled · 2,910 triangles in the ranked frame</summary>

View `client (0.00, 2.25)` at 13:39. Sources include `js/02-world.js buildClientRoom and js/07-designer.js addClItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,032 triangles on visible shadow casters. Largest estimated groups were client items (1,920 triangles), client (918 triangles), player body (72 triangles). [Screenshot](round-29/pc-perf-design-2-filled.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object | Candidate |
| ---: | --- | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 0.00, 0.00, 0.00 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 0.00, 0.00, 0.00 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | client furniture · Sphere outline | 0.69 × 0.70 × 0.69 | -3.23, 0.62, -2.50 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | client furniture · Sphere | 0.63 × 0.64 × 0.63 | -3.23, 0.62, -2.50 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | client furniture · Sphere outline | 0.16 × 0.16 × 0.16 | -3.27, 0.78, -2.24 | 80 | 9 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | client furniture · Sphere outline | 0.16 × 0.16 × 0.16 | -3.34, 0.87, -2.36 | 80 | 9 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | client furniture · Sphere outline | 0.16 × 0.16 × 0.16 | -3.19, 0.91, -2.39 | 80 | 9 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | client furniture · Sphere outline | 0.16 × 0.16 × 0.16 | -3.00, 0.79, -2.38 | 80 | 9 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | client furniture · Sphere outline | 0.16 × 0.16 × 0.16 | -3.43, 0.84, -2.42 | 80 | 9 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | client furniture · Sphere outline | 0.16 × 0.16 × 0.16 | -3.28, 0.90, -2.61 | 80 | 9 | 80 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>
