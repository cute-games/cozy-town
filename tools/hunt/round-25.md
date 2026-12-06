# Cozy Town bug hunt · Round 25

The six-client and route passes used `claude/hunt-fixes` at [`beb35fe`](https://github.com/cute-games/cozy-town/commit/beb35fe65511afc7adb39ca88b92cd06fef56a2d), build **2026120602**. The fetched `main` advertised **2026120516**. Both branches were fetched immediately before the initial game run. Playwright Chromium loaded the detached game checkout over Python HTTP.

The campsite and duet rechecks used the later `claude/hunt-fixes` tip [`7e30a39`](https://github.com/cute-games/cozy-town/commit/7e30a39c7fb41e6ee2a620ea295a783bdfc5c49a), build **2026120603**, fetched before those tests.

PC was **1366×768** with keyboard and mouse, iPad **1180×820** with touch and landscape iPhone **844×390** with touch. Captures include light and dark themes, winter daylight and snowy night. The six scripted players used independent game profiles on an isolated local relay. Position, clock and save fixtures prepared the routes, school booking, horse loan and Welcome Bus schedule. Game actions used keyboard, mouse or touch. Severity **1** is minor, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss.

## Rechecks

| Earlier ID | Result | What I checked | Evidence |
| --- | --- | --- | --- |
| R23 B01 · Home and vet stair doors | Pass for door removal | At the last steps and top on PC and iPad, the stair doorway now opens into a recessed landing. The window is roughly 2.55 m from the camera at the top. The transition places the player inside the next floor. The front-on landing still ends at a window, as noted in the staircase checklist below. | [PC home last steps](round-25/pc-r25-stairs-home-2-last-steps.jpg), [iPad home top](round-25/ipad-r25-stairs-home-2-top.jpg), [PC vet top](round-25/pc-r25-stairs-vet-2-top.jpg), [iPad vet arrival](round-25/ipad-r25-stairs-vet-2-arrival.jpg) |
| R23 B02 · Black wedge on home floors 3–6 | Pass | The last-step, top and arrival photos showed clear stairs on both profiles. In the previous wedge position, the stair camera tracks at z = −0.425 m from each source floor’s centre and the wedge is absent. | [PC floor 3](round-25/pc-r25-stairs-home-3-last-steps.jpg), [PC floor 4](round-25/pc-r25-stairs-home-4-last-steps.jpg), [PC floor 5](round-25/pc-r25-stairs-home-5-last-steps.jpg), [PC floor 6](round-25/pc-r25-stairs-home-6-last-steps.jpg), [iPad floor 6](round-25/ipad-r25-stairs-home-6-top.jpg) |
| R23 B03 · Apartment stair cap | Pass for door removal | Took both flights in the Park Apartments on PC and iPad. From the top, the centre ray now reaches the back of the landing at about 2.45 m. The window recess is dim at night and the next corridor loads on arrival. | [PC last steps](round-25/pc-r25-stairs-apartments-2-last-steps.jpg), [iPad floor 2 top](round-25/ipad-r25-stairs-apartments-2-top.jpg), [PC floor 3 top](round-25/pc-r25-stairs-apartments-3-top.jpg), [iPad floor 3 arrival](round-25/ipad-r25-stairs-apartments-3-arrival.jpg) |
| R24 C01 · Awake friend’s campsite | Pass | The guest previously crossed an unbuilt footprint to z = 5.90 m. While the owner was awake after building, guest tent and camp collider were visible and active. The guest reached z = 7.45 m on the same first approach (owner z = 7.45 m). After sleeping and waking, the guest collider was active and its second approach stopped at x = -26.95 m. The iPad guest also sees the fire while the owner is awake and can toast a marshmallow (+4 hunger). | [Guest awake](round-25/ipad-r25-fixed-camp-guest-awake-visibility.jpg), [Tent approach](round-25/ipad-r25-fixed-camp-guest-awake-collision.jpg), [Owner sleeping](round-25/ipad-r25-fixed-camp-guest-owner-sleeping.jpg), [Owner awake again](round-25/ipad-r25-fixed-camp-guest-owner-woke.jpg), [Tent and fire](round-25/ipad-r25-fixed-camp-guest-fire-awake.jpg), [Marshmallow](round-25/ipad-r25-fixed-camp-guest-fire-used.jpg) |
| R24 B01 · Landscape duet score note | Still reproduces | On the 844×390 score screen, match 1 has the note top at y=81 and buttons end at y=382, match 2 has the note top at y=81 and buttons end at y=382. The note moved beneath the winner banner, above the bottom action buttons. In `dnEnd()` the note follows the actions in the DOM, while the result layout positions those actions at the bottom. | [iphone match 1](round-25/iphone-r25-fixed-duet-1-result-Poppy.jpg), [iphone match 2](round-25/iphone-r25-fixed-duet-2-result-Poppy.jpg) |
| R24 B02 · Same stars for each dancer | Partial | Matching each dancer across the two scorecards gives, in points / own stars / friend’s stars order, 75 / 1 / 1, 5 / 1 / 1, 105 / 1 / blank, 10 / 1 / 1. The visible ratings match. In the rematch, the iPhone left Biscuit’s rating blank at 105 points while Biscuit saw one star on PC. In 2 further matches both ratings were visible and matched after seven seconds on the results screen. | [pc match 1](round-25/pc-r25-fixed-duet-1-result-Biscuit.jpg), [iphone match 1](round-25/iphone-r25-fixed-duet-1-result-Poppy.jpg), [pc match 2](round-25/pc-r25-fixed-duet-2-result-Biscuit.jpg), [iphone match 2](round-25/iphone-r25-fixed-duet-2-result-Poppy.jpg), [Held PC result](round-25/pc-r25-stable-duet-2-result-held-Biscuit.jpg), [Held iPhone result](round-25/iphone-r25-stable-duet-2-result-held-Poppy.jpg) |

## Six players and route coverage

- **Team A.** The PC photographer captured fresh daytime and snowy-night angles of the school and classrooms, playground, obby, jump field and Beach gate. The iPhone player purchased market bread, threw three darts for **24**, checked the Pet Shop counter, rode the swing and opened Quests. The iPad watcher followed the same peer from market to the club, Pet Shop and the playground. [Market watcher](round-25/ipad-r25-town-observer-market.jpg), [dart score](round-25/iphone-r25-town-player-dart-3.jpg), [watcher by the dart line](round-25/ipad-r25-town-observer-dart-3.jpg), [Quests](round-25/iphone-r25-town-player-phone-quests.jpg).
- **Team B.** All six clients saw the other five on the same relay. Fern on iPad and Pip and Ash on landscape iPhones entered the Velvet Room through **Park Apartments door 31**. Both games ran through roles, three nights, dawn, day, votes and final results with the regulars. Each game registered **12** input checks on character bodies. The tap ray intersected the torso and the top screen element was the world touch surface. [iPad night pick](round-25/ipad-team-b-Fern-r25-g1-night-1-Fern-body.jpg), [iPhone vote](round-25/iphone-team-b-Pip-r25-g1-vote-1-Pip-body.jpg), [iPhone Detective](round-25/iphone-team-b-Ash-r25-g2-night-2-Ash-body.jpg).
- **Mafia outcomes.** Game 1 caught Lucky Lucia, Mama Mozzarella and Big Sal at dawn. The votes tied and the Mafia won. Game 2 began with a Doctor save. The vote then removed Big Sal and the next two nights caught Gina Gelato and Lucky Lucia. The Mafia won again. Inactive Townsfolk saw closed eyes during the night. The Detective’s check targeted the tapped regular. The saved target was withheld from the public dawn banner. Both games reached the result on all three pages. The Doctor was a regular in those two games. The known R22 tied night choice is excluded from new counts. [Game 1 eyes](round-25/iphone-team-b-Ash-r25-g1-night-2-Ash-eyes.jpg), [Game 1 result](round-25/ipad-team-b-Fern-r25-g1-result.jpg), [Game 2 verdict](round-25/ipad-team-b-Fern-r25-g2-verdict-1-transition.jpg), [Game 2 result](round-25/iphone-team-b-Pip-r25-g2-result.jpg).
- **School.** Walked the hall and used each classroom door during the day and after dark. Checked Fun Facts, sat at the History teacher’s desk, used body taps and graded all six homework sheets. The final card paid **210 coins**. [Hall](round-25/pc-r25-school-hall-12-1.jpg), [Math](round-25/pc-r25-school-math-12-angle-0.jpg), [English at night](round-25/pc-r25-school-english-21-angle-1.jpg), [History](round-25/pc-r25-school-history-12-angle-1.jpg), [Homework](round-25/pc-r25-school-history-paper-5.jpg), [Pay](round-25/pc-r25-school-history-pay.jpg).
- **Obby and playground.** Cleared Easy with movement and jump inputs, reached both checkpoints, earned **20 coins** and rode the zipline to the end. Staged views of the Medium and Hard starts and fifth platforms added night coverage. At the playground, also rode the slide and checked the swing from both player and watcher views. The already reported missing remote swing/slide pose is excluded. [Easy finish](round-25/pc-r25-obby-easy-finish-result.jpg), [Zipline in flight](round-25/pc-r25-obby-easy-zip-riding.jpg), [Zipline landing](round-25/pc-r25-obby-easy-zip-landing.jpg), [Medium night](round-25/pc-r25-obby-night-medium-0.jpg), [Hard night](round-25/pc-r25-obby-night-hard-5.jpg), [Slide](round-25/pc-r25-playground-slide.jpg).
- **Horse trail and buses.** Mounted via the stable’s **Ride** action, walked and ran the trail waypoints and rode the jump field with an iPad watcher. Checked Park and Beach stop views by day and night. Boarded two actual Welcome Bus round trips through the in-game action, with zero fare on each return. [Rider](round-25/pc-r25-horse-mounted.jpg), [Observer ride](round-25/ipad-r25-horse-watcher-rail-1-1-across.jpg), [Park night](round-25/iphone-r25-bus-stop-21-0.jpg), [Beach night](round-25/iphone-r25-bus-stop-21-2.jpg), [Welcome return](round-25/iphone-r25-welcome-2-return-seat.jpg).
- **Additional six-client pass.** Sage used the human Doctor’s body picks on iPhone. The third night displayed a Doctor save. The fourth night caught Sage, and the Mafia won as the result named Sage among the ghosts. Team A also paid for dog food and fed it, then played a complete practice dance while the iPad watcher visited. Its end-of-shift call appeared during practice. [Doctor body pick](round-25/iphone-team-b-Sage-r25-extra-g1-night-1-Sage-body.jpg), [Doctor result](round-25/iphone-team-b-Sage-r25-extra-g1-result.jpg), [Pet feeding](round-25/iphone-r25-pet-food-fed.jpg), [Dance watcher](round-25/ipad-r25-dance-practice-observer.jpg).
- **Latest-build rerun.** All six clients joined again on 2026120603 and both Mafia games ended (game 1 mafia win with 5 verified body taps, game 2 mafia win with 8 verified body taps). Team A repeated the shop, darts, pet counter, swing and Quests. In the first match Fern was caught at dawn and Ash was voted out. The following night the eliminated players’ eyes stayed open and their pages showed the spectator prompt. [First iPad result](round-25/ipad-team-b-Fern-r25-latest-g1-result.jpg), [Second iPhone result](round-25/iphone-team-b-Pip-r25-latest-g2-result.jpg).

## Staircase and gait checklist

Captured last steps, the top, and arrival from the player’s eyes on PC and iPad. The home, vet and apartment flights use scripted stair walks. The Pet Shop flights were walked with ordinary movement. The home, vet and apartment stairs now show a doorway into a recessed landing. Straight ahead the player still faces the recess’s window before the transition. The Pet Shop reaches visible upper-floor rooms on both flights. The school’s three classroom doors and Velvet Room door 31 are corridor transitions. Checked the stairs on the Park Apartments route to door 31 and the single-storey entrances along the shop route.

| Flight | PC last steps and arrival | iPad last steps and arrival |
| --- | --- | --- |
| Home → floor 2 | [Last steps](round-25/pc-r25-stairs-home-2-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-home-2-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-home-2-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-home-2-arrival.jpg) |
| Home → floor 3 | [Last steps](round-25/pc-r25-stairs-home-3-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-home-3-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-home-3-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-home-3-arrival.jpg) |
| Home → floor 4 | [Last steps](round-25/pc-r25-stairs-home-4-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-home-4-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-home-4-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-home-4-arrival.jpg) |
| Home → floor 5 | [Last steps](round-25/pc-r25-stairs-home-5-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-home-5-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-home-5-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-home-5-arrival.jpg) |
| Home → floor 6 | [Last steps](round-25/pc-r25-stairs-home-6-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-home-6-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-home-6-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-home-6-arrival.jpg) |
| Park Apartments → floor 2 | [Last steps](round-25/pc-r25-stairs-apartments-2-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-apartments-2-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-apartments-2-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-apartments-2-arrival.jpg) |
| Park Apartments → floor 3 | [Last steps](round-25/pc-r25-stairs-apartments-3-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-apartments-3-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-apartments-3-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-apartments-3-arrival.jpg) |
| Vet → floor 2 | [Last steps](round-25/pc-r25-stairs-vet-2-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-vet-2-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-vet-2-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-vet-2-arrival.jpg) |
| Pet Shop → floor 2 | [Last steps](round-25/pc-r25-stairs-pet-shop-2-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-pet-shop-2-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-pet-shop-2-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop → floor 3 | [Last steps](round-25/pc-r25-stairs-pet-shop-3-last-steps.jpg), [Arrival](round-25/pc-r25-stairs-pet-shop-3-arrival.jpg) | [Last steps](round-25/ipad-r25-stairs-pet-shop-3-last-steps.jpg), [Arrival](round-25/ipad-r25-stairs-pet-shop-3-arrival.jpg) |

**Side-on player.** The iPad peer saw alternating arm pitches of **-0.44 to 0.43 rad** and leg pitches of **-0.53 to 0.55 rad** in forward walking, with **3.3 cm** of body bob. The fresh sidestep and sprint films are controls for the known R23 B05 and B06. [Forward walk](round-25/gait-close-W.webm), [Sidestep](round-25/gait-close-D.webm), [Sprint](round-25/gait-close-run.webm).

**Club regular.** Observed arm swing -0.44 to 0.44 rad, leg swing -0.55 to 0.55 rad and 3.4 cm of body bob. Heading varied by 5.68 rad in this captured stretch. [Side-on film](round-25/side-club-regular.webm).

**Townsfolk.** Observed arm swing -0.44 to 0.44 rad, leg swing -0.55 to 0.55 rad and 3.3 cm of body bob. Heading varied by 0.00 rad in this captured stretch. [Side-on film](round-25/side-townsfolk.webm).

**Town friend.** Observed arm swing -0.44 to 0.44 rad, leg swing -0.55 to 0.55 rad and 3.4 cm of body bob. Heading varied by 0.02 rad in this captured stretch. [Side-on film](round-25/side-town-friend.webm).

## Confirmed new findings

| ID | Severity | Where, local x,z unless noted | Reproduction and repeat check | Screenshot |
| --- | --- | --- | --- | --- |
| C01 | 2 | Park bus shelter `(-16.20, 8.85)` and Beach shelter `(-26.20, -2.35)` | An extra Welcome Bus can be the fourth service day in a week. Both timetable cards list the first three days and omit Saturday’s scheduled trip. In the two fixture weeks, Saturday had outbound service at **11:10** and **09:30**, respectively. The Beach card also omitted the scheduled Saturday returns. | [Week 1 park](round-25/iphone-r25-welcome-1-park-timetable.jpg), [Week 1 beach](round-25/iphone-r25-welcome-1-beach-timetable.jpg), [Week 2 park](round-25/iphone-r25-welcome-2-park-timetable.jpg), [Week 2 beach](round-25/iphone-r25-welcome-2-beach-timetable.jpg) |
| C02 | 2 | Beach arrival `(-25.50, 0.00)` and Beach stop `(-26.20, -2.35)` | Driver Dot tells new arrivals the free return ends at **12:00**, while the HUD and actual schedule say **14:10** on iPhone and **17:30** on iPad. Both players boarded after noon and returned with all **8,000 coins**. | [iPhone contradiction](round-25/iphone-r25-welcome-1-incorrect-arrival.jpg), [iPad contradiction](round-25/ipad-r25-welcome-2-incorrect-arrival.jpg), [Free after noon](round-25/iphone-r25-welcome-1-late-return-complete.jpg), [Later return time](round-25/ipad-r25-welcome-2-actual-return.jpg) |
| A01 | 1 | School, each classroom exit view `(0, 3.55)` and window view `(3.35, -1.50)` | The renderer submits both interior-furniture batches even while every triangle in those batches is outside the camera frustum. Math submits **3,120** such triangles per view, English **4,148** and History **2,724**. The English exit frame used **4,940 triangles** overall. The window views repeated the same batch counts. | [Math exit](round-25/pc-r25-school-frustum-math-0.jpg), [English exit](round-25/pc-r25-school-frustum-english-0.jpg), [English window](round-25/pc-r25-school-frustum-english-1.jpg), [History window](round-25/pc-r25-school-frustum-history-1.jpg) |
| B01 | 1 | Farm jump field `(-182.45, -76.81)` and `(-180.86, -109.37)` | A mounted walk straight through the middle of a cross-rail and a two-bar vertical jump stays at ground height. The iPad watcher sees the rails through the horse. Repeated from the reverse approach. The rider stayed in the walking gait at the rail plane. | [Rail 0--1-within](round-25/ipad-r25-horse-watcher-rail-0--1-within.jpg), [Rail 0-1-within](round-25/ipad-r25-horse-watcher-rail-0-1-within.jpg), [Rail 1--1-within](round-25/ipad-r25-horse-watcher-rail-1--1-within.jpg), [Rail 1-1-within](round-25/ipad-r25-horse-watcher-rail-1-1-within.jpg) |
| A02 | 1 | Farm jump field, rail bases near `(-182.45, -76.81)` and `(-180.86, -109.37)` | All 12 jumping props include exact duplicate base triangles. The model inspection found 24 redundant triangles per cross-rail or vertical, and 48 for each ring. The final baked meshes retain **336** same-position, same-normal and same-colour duplicates across the field. Both camera passes returned the same per-prop counts. | [Cross-rail](round-25/pc-r25-rail-duplicate-0.jpg), [Vertical](round-25/pc-r25-rail-duplicate-1.jpg) |
| A03 | 2 | Farm jump field `(-180.00, -104.00)`, facing east toward town | At the same position, the east view submitted **1,078,937 triangles / 812 draws** in daylight and **1,079,053 / 786** at night. Turning west gave **134,761 / 28** and **139,481 / 77**. The east frustum estimates place about **728–731k triangles** in city meshes and **180k** in farm actors. This is a more expensive view than the road in R06 A02, which reached 895k. The single-page SwiftShader run repeated the east result. After the far-tree reduction on **2026120603**, the result was still **1,043,453 / 794** by day and **1,045,347 / 768** at night facing east, compared with about **114k–115k** triangles facing west. | [Day east](round-25/pc-perf-r25-jump-day-east.jpg), [Day west](round-25/pc-perf-r25-jump-day-west.jpg), [Night east](round-25/pc-perf-r25-jump-night-east.jpg), [Night west](round-25/pc-perf-r25-jump-night-west.jpg), [0603 east](round-25/pc-perf-r25-fresh-jump-day-east.jpg), [0603 west](round-25/pc-perf-r25-fresh-jump-night-west.jpg) |
| C03 | 2 | Home disco floor, dancer near `(0.00, 1.25)`, at 21:00 on a workday | Start a practice dance with an open Pizza shift near 21:00. Chef Blaze’s **Ciao!** card opens over the rhythm controls while the song and misses continue. On **2026120603**, the card or its overlay took all four touch targets on landscape iPhone and iPad. Three more misses accumulated in the iPhone sample before dismissal. The arrows accepted input again after closing. | [iPhone blocked](round-25/iphone-r25-chef-dance-blocking.jpg), [iPad blocked](round-25/ipad-r25-chef-dance-blocking.jpg), [After dismissal](round-25/iphone-r25-chef-dance-closed-and-playing.jpg) |

## Suggested fix order

| Order | ID | Likely cause and scope |
| --- | --- | --- |
| 1 | C03 | `js/07-designer.js` · `jobTick()` and `js/06-jobs.js` · `dlAfter()` / `dlShut()`. Defer the call through song play and the result card, using the same busy checks for both ways the call can start. |
| 2 | C02 | `js/02-world.js` · `busArrive()` hard-codes 12:00 in the Welcome greeting. Render the active return session’s cutoff, using the same clock source as the HUD. |
| 3 | C01 | `js/02-world.js` · `busTabRows()` calls `busDays()` with a three-day cap for a seven-day view. Enumerate the service days inside the full calendar week. |
| 4 | A03 | `js/02-world.js` · `buildCity()` and `buildFarm()` static batches, plus `js/03-game.js` · `farmLiveAll()` / `farmFar()`. Profile the city and the distant farm actor batches separately. Tighten distant visibility and simplify remote meshes where the detail is invisible from the jump field. |
| 5 | B01 | `js/02-world.js` · `buildFarm()` / `FARM_SOLID` and `js/03-game.js` · `farmRide()`. Give the horizontal rails height-aware collisions so they block a ground-level mounted approach and clear on a jump. |
| 6 | A02 | `js/01-models.js` · `PACKM.o[course.*]`, loaded by `packBuild()` into `js/02-world.js` · `buildFarm()`. Keep one base mesh per exact transform and material. |
| 7 | A01 | `js/02-world.js` · `buildClassrooms()` and `bake()`. Split the interior furniture by aisle or bay, then compare the draw-call trade-off against the culling win. |

## Self-review

Repeated the weekly timetable case with two different weekly schedules and both stops, and verified the second bus text against an actual return. Repeated the classroom geometry check from an exit and a side-window angle in every classroom. A rider-camera staging error lowered the player’s eyes into the horse. Those captures were dropped. The side-on watcher repeated each rail crossing in both directions. The pizza closing call was replayed on two touch profiles, checking which element received each arrow tap. The jump-field geometry comparison used the same camera position and turned east and west in daylight and after dark. The commit contains the report and capture files.

Known reports for the remote swing/slide pose, horse coat, Mafia night ties and beach-transition rendering stay with their original rounds. Console listeners saw no game errors in the completed team, classroom, obby or bus passes. Performance numbers reflect this Chromium SwiftShader setup.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. The lowest samples include windows with very few software-rendered frames. Frame rates on physical devices require separate measurements. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Home floor 2 arrival | PC | 59.20 | 5.02 | 3,448 | 12 | 30 | [View](round-25/pc-perf-r25-home-2-pc.jpg) |
| Home floor 2 arrival | iPad | 59.01 | 5.02 | 3,424 | 10 | 30 | [View](round-25/ipad-perf-r25-home-2-ipad.jpg) |
| Home floor 6 arrival | PC | 59.80 | 5.02 | 2,788 | 11 | 34 | [View](round-25/pc-perf-r25-home-6-pc.jpg) |
| Home floor 6 arrival | iPad | 58.41 | 5.02 | 2,776 | 10 | 34 | [View](round-25/ipad-perf-r25-home-6-ipad.jpg) |
| Apartment floor 3 arrival | PC | 55.62 | 5.02 | 4,992 | 102 | 42 | [View](round-25/pc-perf-r25-apartments-3-pc.jpg) |
| Apartment floor 3 arrival | iPad | 54.42 | 5.02 | 4,942 | 97 | 40 | [View](round-25/ipad-perf-r25-apartments-3-ipad.jpg) |
| Velvet Room door 31 arrival | PC | 60.00 | 5.02 | 43,090 | 306 | 51 | [View](round-25/pc-perf-r25-velvet-pc.jpg) |
| Velvet Room door 31 arrival | iPad | 44.70 | 5.03 | 40,134 | 247 | 47 | [View](round-25/ipad-perf-r25-velvet-ipad.jpg) |
| Vet Clinic upstairs arrival | PC | 58.41 | 5.02 | 17,668 | 47 | 58 | [View](round-25/pc-perf-r25-vet-pc.jpg) |
| Vet Clinic upstairs arrival | iPad | 47.64 | 5.02 | 17,644 | 45 | 53 | [View](round-25/ipad-perf-r25-vet-ipad.jpg) |
| Pet Shop floor 2 arrival | PC | 55.22 | 5.02 | 65,924 | 61 | 58 | [View](round-25/pc-perf-r25-petshop-2-pc.jpg) |
| Pet Shop floor 2 arrival | iPad | 51.03 | 5.02 | 65,924 | 61 | 53 | [View](round-25/ipad-perf-r25-petshop-2-ipad.jpg) |
| Pet Shop floor 3 arrival | PC | 57.61 | 5.02 | 42,096 | 17 | 59 | [View](round-25/pc-perf-r25-petshop-3-pc.jpg) |
| Pet Shop floor 3 arrival | iPad | 55.82 | 5.02 | 41,704 | 15 | 54 | [View](round-25/ipad-perf-r25-petshop-3-ipad.jpg) |
| School History classroom | PC | 59.60 | 5.02 | 3,714 | 17 | 69 | [View](round-25/pc-perf-r25-history-pc.jpg) |
| School History classroom | iPad | 51.86 | 5.03 | 3,702 | 16 | 63 | [View](round-25/ipad-perf-r25-history-ipad.jpg) |
| School hall | PC | 2.47 | 5.27 | 6,806 | 44 | 35 | [View](round-25/pc-perf-r25-school-hall.jpg) |
| Math classroom | PC | 1.45 | 6.20 | 4,120 | 17 | 43 | [View](round-25/pc-perf-r25-school-math.jpg) |
| English classroom | PC | 1.54 | 5.83 | 5,148 | 17 | 48 | [View](round-25/pc-perf-r25-school-english.jpg) |
| History classroom | PC | 1.95 | 5.63 | 12,718 | 96 | 59 | [View](round-25/pc-perf-r25-school-history.jpg) |
| History live lesson | PC | 2.34 | 5.13 | 12,850 | 100 | 59 | [View](round-25/pc-perf-r25-school-history-live.jpg) |
| Tree Park medium start, snow | PC | 1.35 | 5.20 | 144,634 | 47 | 31 | [View](round-25/pc-perf-r25-obby-medium.jpg) |
| Tree Park hard start, snow | PC | 1.15 | 6.07 | 145,474 | 48 | 31 | [View](round-25/pc-perf-r25-obby-hard.jpg) |
| Playground | PC | 0.74 | 5.42 | 505,936 | 253 | 54 | [View](round-25/pc-perf-r25-playground.jpg) |
| Riding trail | PC | 0.41 | 9.87 | 580,092 | 234 | 69 | [View](round-25/pc-perf-r25-riding-trail.jpg) |
| Jump field | PC | 1.94 | 5.17 | 127,443 | 78 | 70 | [View](round-25/pc-perf-r25-jump-field.jpg) |
| Jump field, restored rider height | PC | 3.59 | 5.02 | 127,115 | 70 | 28 | [View](round-25/pc-perf-r25-jump-field-recheck.jpg) |
| Welcome Bus arrival at Beach gate | iPhone | 4.81 | 5.20 | 51,558 | 83 | 56 | [View](round-25/iphone-perf-r25-welcome-bus-seat.jpg) |
| Beach bus stop | iPhone | 3.64 | 5.22 | 39,820 | 34 | 57 | [View](round-25/iphone-perf-r25-beach-stop.jpg) |
| Park bus stop | iPhone | 0.54 | 5.57 | 580,514 | 340 | 94 | [View](round-25/iphone-perf-r25-park-stop.jpg) |
| Home dance-off during song | PC | 1.30 | 5.38 | 7,172 | 97 | 48 | [View](round-25/pc-perf-r25-duet.jpg) |
| School hall, single page | PC | 4.54 | 5.07 | 6,818 | 45 | 35 | [View](round-25/pc-perf-r25-iso-school-hall.jpg) |
| English classroom exit, single page | PC | 3.29 | 5.17 | 5,260 | 17 | 36 | [View](round-25/pc-perf-r25-iso-english.jpg) |
| Playground, single page | PC | 1.32 | 5.32 | 515,904 | 270 | 45 | [View](round-25/pc-perf-r25-iso-playground.jpg) |
| Riding trail, single page | PC | 1.48 | 5.42 | 362,665 | 272 | 48 | [View](round-25/pc-perf-r25-iso-trail.jpg) |
| Jump field looking east toward town, single page | PC | 1.05 | 5.73 | 1,079,105 | 815 | 86 | [View](round-25/pc-perf-r25-iso-jump-field.jpg) |
| Tree Park medium start, single page | PC | 2.12 | 5.65 | 150,716 | 62 | 86 | [View](round-25/pc-perf-r25-iso-obby.jpg) |
| Park bus stop, single page | PC | 1.20 | 5.82 | 543,725 | 304 | 87 | [View](round-25/pc-perf-r25-iso-park-stop.jpg) |
| Beach bus stop, single page | PC | 2.85 | 5.27 | 53,126 | 86 | 91 | [View](round-25/pc-perf-r25-iso-beach-stop.jpg) |
| Jump field looking east, day · 0602 | PC | 0.99 | 5.05 | 1,078,937 | 812 | 78 | [View](round-25/pc-perf-r25-jump-day-east.jpg) |
| Jump field looking east, day · 0603 | PC | 0.14 | 14.43 | 1,043,453 | 794 | 73 | [View](round-25/pc-perf-r25-fresh-jump-day-east.jpg) |
| Jump field looking west, day · 0602 | PC | 3.39 | 5.02 | 134,761 | 28 | 78 | [View](round-25/pc-perf-r25-jump-day-west.jpg) |
| Jump field looking west, day · 0603 | PC | 1.13 | 6.22 | 113,589 | 76 | 74 | [View](round-25/pc-perf-r25-fresh-jump-day-west.jpg) |
| Jump field looking east, night · 0602 | PC | 1.03 | 5.80 | 1,079,053 | 786 | 79 | [View](round-25/pc-perf-r25-jump-night-east.jpg) |
| Jump field looking east, night · 0603 | PC | 0.50 | 8.00 | 1,045,347 | 768 | 76 | [View](round-25/pc-perf-r25-fresh-jump-night-east.jpg) |
| Jump field looking west, night · 0602 | PC | 3.18 | 5.03 | 139,481 | 77 | 80 | [View](round-25/pc-perf-r25-jump-night-west.jpg) |
| Jump field looking west, night · 0603 | PC | 1.92 | 5.20 | 115,289 | 29 | 76 | [View](round-25/pc-perf-r25-fresh-jump-night-west.jpg) |
| Regular bus, seated at Park · 0603 | PC | 0.47 | 8.48 | 515,341 | 324 | 87 | [View](round-25/pc-perf-r25-fresh-regular-bus-seat.jpg) |
| Home dance-off during song · 0603 rerun | PC | 1.25 | 5.58 | 7,174 | 98 | 47 | [View](round-25/pc-perf-r25-new-duet.jpg) |
| Regular bus, seated at Park | PC | 1.18 | 5.93 | 536,469 | 324 | 90 | [View](round-25/pc-perf-r25-regular-bus-seat.jpg) |

The highest triangle sample was **Jump field looking east toward town, single page** with **1,079,105 triangles** and **815 draws**. Its largest single submission was buildSky, distant hills and trees · baked mesh outline at **36,618 triangles**. The camera frustum contained about **498,495 triangles** on shadow casters and **23** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

Isolated PC effects check, with a baseline window on either side of the toggles. Each column is software-rendered FPS. The glow toggle hid additive meshes. It leaves other transparency unchanged.

| Scene | First baseline | Sun shadow off | Additive glow off | Final baseline |
| --- | ---: | ---: | ---: | ---: | ---: |
| Playground | 1.03 | 1.26 | 1.25 | 1.26 |
| Jump field | 0.96 | 1.01 | 0.97 | 0.97 |
| Obby | 2.52 | 2.89 | 2.16 | 2.32 |

The two east-facing jump-field baseline windows were 0.96–0.97 FPS. The isolated shadow and additive-glow toggles changed that to 1.01 and 0.97 FPS respectively. Main-camera draw and triangle counts stayed near 815 and 1.08 million. The directional comparison attributes the largest geometry load to the east-facing view.

**Geometry candidates**

- **School.** Bake desks and chairs by aisle or bay so the exit-facing camera can omit groups behind it. Remove hidden mating faces inside overlapping wooden desks and reduce segments on small decorations. Keep student joints separate for animation and tap hit tests.
- **Tree Park and playground.** Keep deck edges, rails, checkpoint silhouettes and walking paths readable. Split static geometry by route and cull the distant scenery by chunk. Retain the moving platforms and zip handles as separate objects.
- **Farm trail and jump field.** Trim triangles on distant tree crowns, rails and field props. Split the broad vegetation batches by position. Instancing reduces draw calls but each submitted copy still adds triangles. Preserve the horse and rider joints and the jump rail profiles.
- **Bus stops.** Keep sign text and the shelter silhouette. Remove covered interior faces on static frames. Treat the bus, seats, doors and nearby road fixtures as distinct groups so outside views can cull what they cannot see.
- **Stairs and dance.** Preserve stair treads and openings and cull other floors. Reuse projector geometry where the room state allows it, with each dancer and scoring surface independently transformable.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Home floor 2 arrival · 3,448 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:08. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-home-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.09 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.86 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 40.27 | 12 | 2 | 12 |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.33, 39.73 | 12 | 2 | 12 |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.00 | 12 | 1 | 12 |

</details>

<details>
<summary>Home floor 2 arrival · 3,424 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:08. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-25/ipad-perf-r25-home-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 0.00, 0.00, 40.00 | 1,704 | 1 | 1,704 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 0.00, 0.00, 40.00 | 1,248 | 1 | 1,248 |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 0.00, 0.00, 40.00 | 300 | 1 | 300 |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.10 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.87 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.00 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.01 | 12 | 1 | 12 |
| 9 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 40.00 | 2 | 1 | 2 |
| 10 | homeShell, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 40.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Home floor 6 arrival · 2,788 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:11. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 60 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-home-6-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.08 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.85 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 200.26 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.00 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 199.99 | 12 | 1 | 12 |
| 10 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Home floor 6 arrival · 2,776 triangles in the ranked frame</summary>

View `home (-3.40, 200.00)` at 12:11. Sources include `02-world.js homeShell, houseFloors and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-25/ipad-perf-r25-home-6-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | homeShell, batch 6 · baked mesh | 17.84 × 6.54 × 10.08 | 0.00, 0.00, 200.00 | 1,416 | 1 | 1,416 |
| 2 | homeShell, batch 6 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 200.00 | 1,008 | 1 | 1,008 |
| 3 | homeShell, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 0.00, 0.00, 200.00 | 180 | 1 | 180 |
| 4 | homeShell, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 200.00 | 120 | 1 | 120 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 200.09 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 199.86 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 200.00 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 200.00 | 12 | 1 | 12 |
| 9 | homeShell, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 0.00, 0.00, 200.00 | 2 | 1 | 2 |
| 10 | homeShell, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 0.00, 3.20, 200.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Apartment floor 3 arrival · 4,992 triangles in the ranked frame</summary>

View `apt3 (5.00, 1.40)` at 21:20. Sources include `02-world.js buildAptFloor and shaftAt`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-apartments-3-pc.jpg)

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

View `apt3 (5.00, 1.40)` at 21:20. Sources include `02-world.js buildAptFloor and shaftAt`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 48 triangles on visible shadow casters. [Screenshot](round-25/ipad-perf-r25-apartments-3-ipad.jpg)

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
<summary>Velvet Room door 31 arrival · 43,090 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 8 glow or transparent meshes and 12,132 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-velvet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 7 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, -0.10 | 400 | 4 | 400 |
| 8 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -4.79, 1.72, -0.10 | 400 | 4 | 400 |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |

</details>

<details>
<summary>Velvet Room door 31 arrival · 40,134 triangles in the ranked frame</summary>

View `mafia (-0.90, 2.70)` at 21:20. Sources include `09-mainloop.js buildMafia and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 6 glow or transparent meshes and 12,084 triangles on visible shadow casters. [Screenshot](round-25/ipad-perf-r25-velvet-ipad.jpg)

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
<summary>Vet Clinic upstairs arrival · 17,668 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:09. Sources include `02-world.js buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,704 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-vet-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 |
| 7 | buildVet, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 0.00, 0.00, 40.00 | 956 | 1 | 956 |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 492 | 1 | 492 |

</details>

<details>
<summary>Vet Clinic upstairs arrival · 17,644 triangles in the ranked frame</summary>

View `vet (-2.90, 40.00)` at 13:09. Sources include `02-world.js buildVet and stairsIn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,680 triangles on visible shadow casters. [Screenshot](round-25/ipad-perf-r25-vet-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 |
| 7 | buildVet, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 0.00, 0.00, 40.00 | 956 | 1 | 956 |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 |
| 10 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 492 | 1 | 492 |

</details>

<details>
<summary>Pet Shop floor 2 arrival · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.24)` at 12:10. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-petshop-2-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.52, 4.09, -3.10 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.34, 4.08, -3.16 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |

</details>

<details>
<summary>Pet Shop floor 2 arrival · 65,924 triangles in the ranked frame</summary>

View `pets (-5.96, -0.16)` at 12:12. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,884 triangles on visible shadow casters. [Screenshot](round-25/ipad-perf-r25-petshop-2-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.38, 3.94, -2.98 | 660 | 12 | 660 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.52, 4.09, -3.10 | 660 | 12 | 660 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.34, 4.08, -3.16 | 660 | 12 | 660 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.66, 3.53, -3.13 | 660 | 12 | 660 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.65, 3.38, -3.12 | 660 | 12 | 660 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | -4.42, 3.53, -3.29 | 660 | 12 | 660 |

</details>

<details>
<summary>Pet Shop floor 3 arrival · 42,096 triangles in the ranked frame</summary>

View `pets (5.96, -0.24)` at 12:16. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-petshop-3-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | seal / buildActors · Sphere outline | 0.26 × 0.26 × 0.26 | 1.52, 6.94, -3.39 | 196 | 1 | 196 |
| 6 | seal / buildActors · Sphere | 0.24 × 0.24 × 0.23 | 1.52, 6.94, -3.39 | 196 | 1 | 196 |
| 7 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.06, 7.89, -0.34 | 64 | 2 | 64 |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.84, 7.88, -0.34 | 64 | 2 | 64 |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.81, 8.03, -0.33 | 12 | 1 | 12 |

</details>

<details>
<summary>Pet Shop floor 3 arrival · 41,704 triangles in the ranked frame</summary>

View `pets (5.96, -0.18)` at 12:22. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,882 triangles on visible shadow casters. [Screenshot](round-25/ipad-perf-r25-petshop-3-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.85, 7.91, -0.27 | 64 | 2 | 64 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.07, 7.91, -0.27 | 64 | 2 | 64 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 5.83, 8.06, -0.26 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 6.06, 8.03, -0.26 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 5.97, 8.12, -0.05 | 12 | 1 | 12 |

</details>

<details>
<summary>School History classroom · 3,714 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:08. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,650 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-history-pc.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.08, 1.45, 3.31 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.48, 3.31 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.34, 3.55 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.00, 1.33, 3.53 | 12 | 1 | 12 |

</details>

<details>
<summary>School History classroom · 3,702 triangles in the ranked frame</summary>

View `cl_history (0.00, 3.40)` at 12:07. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,638 triangles on visible shadow casters. [Screenshot](round-25/ipad-perf-r25-history-ipad.jpg)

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
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -0.00, 1.33, 3.53 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.00, 1.54, 3.53 | 12 | 1 | 12 |

</details>

<details>
<summary>School hall · 6,806 triangles in the ranked frame</summary>

View `school (0.00, 3.20)` at 12:06. Sources include `02-world.js buildSchool`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,408 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-school-hall.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 0.00, 0.00, 0.00 | 1,716 | 1 | 1,716 |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,196 | 1 | 1,196 |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 0.00, 0.00, 0.00 | 912 | 1 | 912 |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 5.25, 1.10, -3.50 | 804 | 1 | 804 |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | -5.25, 1.10, -3.50 | 552 | 1 | 552 |
| 6 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 0.00, 0.00, 0.00 | 468 | 1 | 468 |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 5.25, 1.10, -3.50 | 312 | 1 | 312 |
| 8 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 9 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | -5.25, 1.10, -3.50 | 60 | 1 | 60 |
| 10 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 5.25, 0.00, -3.50 | 60 | 1 | 60 |

</details>

<details>
<summary>Math classroom · 4,120 triangles in the ranked frame</summary>

View `cl_math (0.30, -3.20)` at 12:08. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,308 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-school-math.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 0.00, 0.00, 0.00 | 2,236 | 1 | 2,236 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 0.00, 0.00, 0.00 | 884 | 1 | 884 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.45, 1.47, -3.11 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.22, 1.45, -3.12 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.05, 1.34, -3.36 | 12 | 2 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.59, 1.32, -3.34 | 12 | 2 | 12 |

</details>

<details>
<summary>English classroom · 5,148 triangles in the ranked frame</summary>

View `cl_english (0.30, -3.20)` at 12:16. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,232 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-school-english.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 0.00, 0.00, 0.00 | 2,160 | 1 | 2,160 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 0.00, 0.00, 0.00 | 1,988 | 1 | 1,988 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.43, 1.48, -3.11 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.20, 1.45, -3.12 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.57, 1.33, -3.34 | 12 | 2 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.04, 1.33, -3.36 | 12 | 2 | 12 |

</details>

<details>
<summary>History classroom · 12,718 triangles in the ranked frame</summary>

View `cl_history (0.30, -3.20)` at 12:20. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 7,126 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-school-history.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 13 · baked mesh | 0.66 × 0.63 × 0.60 | 1.30, 0.84, 1.50 | 1,696 | 1 | 1,696 |
| 2 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 |
| 3 | buildClassrooms, batch 13 · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.30, 0.84, 1.50 | 1,180 | 1 | 1,180 |
| 4 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 |
| 5 | buildClassrooms, batch 10 · baked mesh | 0.62 × 0.56 × 0.71 | 1.30, 0.84, -0.05 | 840 | 1 | 840 |
| 6 | buildClassrooms, batch 9 · baked mesh | 0.62 × 0.73 × 0.54 | 0.00, 0.84, -0.05 | 656 | 1 | 656 |
| 7 | buildClassrooms, batch 12 · baked mesh | 0.62 × 0.56 × 0.71 | 0.00, 0.84, 1.50 | 632 | 1 | 632 |
| 8 | buildClassrooms, batch 11 · baked mesh | 0.64 × 0.81 × 0.55 | -1.30, 0.84, 1.50 | 612 | 1 | 612 |
| 9 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 10 | buildClassrooms, batch 8 · baked mesh | 0.62 × 0.51 × 0.54 | -1.30, 0.84, -0.05 | 380 | 1 | 380 |

</details>

<details>
<summary>History live lesson · 12,850 triangles in the ranked frame</summary>

View `cl_history (0.00, -3.75)` at 12:53. Sources include `07-designer.js tcSpawn and tcDesk`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 7,254 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-school-history-live.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | Ryan / tcSpawn · baked mesh | 0.66 × 0.63 × 0.60 | 1.30, 0.84, 1.50 | 1,696 | 1 | 1,696 |
| 2 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 |
| 3 | Ryan / tcSpawn · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.30, 0.84, 1.50 | 1,180 | 1 | 1,180 |
| 4 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 |
| 5 | Pia / tcSpawn · baked mesh | 0.62 × 0.56 × 0.71 | 1.30, 0.84, -0.05 | 840 | 1 | 840 |
| 6 | Lucy / tcSpawn · baked mesh | 0.62 × 0.73 × 0.54 | 0.00, 0.84, -0.05 | 656 | 1 | 656 |
| 7 | Isla / tcSpawn · baked mesh | 0.62 × 0.56 × 0.71 | 0.00, 0.84, 1.50 | 632 | 1 | 632 |
| 8 | Daniel / tcSpawn · baked mesh | 0.64 × 0.81 × 0.55 | -1.30, 0.84, 1.50 | 612 | 1 | 612 |
| 9 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 10 | Grace / tcSpawn · baked mesh | 0.62 × 0.51 × 0.54 | -1.30, 0.84, -0.05 | 380 | 1 | 380 |

</details>

<details>
<summary>Tree Park medium start, snow · 144,634 triangles in the ranked frame</summary>

View `city (94.00, -45.40)` at 21:18. Sources include `02-world.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,950 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-obby-medium.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |

</details>

<details>
<summary>Tree Park hard start, snow · 145,474 triangles in the ranked frame</summary>

View `city (94.00, -53.60)` at 21:18. Sources include `02-world.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,950 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-obby-hard.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |

</details>

<details>
<summary>Playground · 505,936 triangles in the ranked frame</summary>

View `city (-31.80, 39.00)` at 12:05. Sources include `02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 206,225 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-playground.jpg)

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
<summary>Riding trail · 580,092 triangles in the ranked frame</summary>

View `city (-65.22, -100.80)` at 12:13. Sources include `02-world.js buildFarm and 03-game.js farmRide`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 246,346 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-riding-trail.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 |

</details>

<details>
<summary>Jump field · 127,443 triangles in the ranked frame</summary>

View `city (-181.19, -110.43)` at 12:18. Sources include `02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 7,307 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-jump-field.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 0.00, 0.00, 0.00 | 68 | 36 (36 instanced here) | 2,448 |

</details>

<details>
<summary>Jump field, restored rider height · 127,115 triangles in the ranked frame</summary>

View `city (-181.29, -110.76)` at 12:10. Sources include `02-world.js buildFarm and 03-game.js farmRide`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 7,143 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-jump-field-recheck.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 0.00, 0.00, 0.00 | 68 | 36 (36 instanced here) | 2,448 |

</details>

<details>
<summary>Welcome Bus arrival at Beach gate · 51,558 triangles in the ranked frame</summary>

View `beach (-25.50, 0.00)` at 10:14. Sources include `02-world.js buildBus and busBoard`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 19,026 triangles on visible shadow casters. [Screenshot](round-25/iphone-perf-r25-welcome-bus-seat.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 177.89 × 49.32 × 472.45 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 176.98 × 48.42 × 470.68 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 10 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 |

</details>

<details>
<summary>Beach bus stop · 39,756 triangles in the ranked frame</summary>

View `beach (-26.20, -2.35)` at 10:16. Sources include `02-world.js busStopBeach and busShelter`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 14,326 triangles on visible shadow casters. [Screenshot](round-25/iphone-perf-r25-beach-stop.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 177.89 × 49.32 × 472.45 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 176.98 × 48.42 × 470.68 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |
| 10 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 0.00, 0.00, 0.00 | 1,024 | 1 | 1,024 |

</details>

<details>
<summary>Park bus stop · 580,514 triangles in the ranked frame</summary>

View `city (-16.20, 8.85)` at 21:18. Sources include `02-world.js busStopCity and busShelter`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 7 glow or transparent meshes and 264,796 triangles on visible shadow casters. [Screenshot](round-25/iphone-perf-r25-park-stop.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |

</details>

<details>
<summary>Home dance-off during song · 7,172 triangles in the ranked frame</summary>

View `home (0.00, 1.66)` at 22:01. Sources include `09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.86, 1.10, -0.35 | 416 | 2 | 416 |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.94, 1.10, -0.35 | 416 | 2 | 416 |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.97, 0.62, -0.34 | 180 | 4 | 180 |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.75, 0.62, -0.34 | 180 | 4 | 180 |
| 9 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 1.04, 0.62, -0.35 | 180 | 4 | 180 |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.83, 0.62, -0.35 | 180 | 4 | 180 |

</details>

<details>
<summary>School hall, single page · 6,818 triangles in the ranked frame</summary>

View `school (0.00, 3.80)` at 12:06. Sources include `02-world.js buildSchool`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,408 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-iso-school-hall.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 0.00, 0.00, 0.00 | 1,716 | 1 | 1,716 |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,196 | 1 | 1,196 |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 0.00, 0.00, 0.00 | 912 | 1 | 912 |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 5.25, 1.10, -3.50 | 804 | 1 | 804 |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | -5.25, 1.10, -3.50 | 552 | 1 | 552 |
| 6 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 0.00, 0.00, 0.00 | 468 | 1 | 468 |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 5.25, 1.10, -3.50 | 312 | 1 | 312 |
| 8 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 9 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | -5.25, 1.10, -3.50 | 60 | 1 | 60 |
| 10 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 5.25, 0.00, -3.50 | 60 | 1 | 60 |

</details>

<details>
<summary>English classroom exit, single page · 5,260 triangles in the ranked frame</summary>

View `cl_english (0.00, 3.55)` at 12:06. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,540 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-iso-english.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 0.00, 0.00, 0.00 | 2,160 | 1 | 2,160 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 0.00, 0.00, 0.00 | 1,988 | 1 | 1,988 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 0.00, 1.22, 3.64 | 168 | 1 | 168 |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.11, 1.33, 3.64 | 64 | 2 | 64 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.11, 1.33, 3.64 | 64 | 2 | 64 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.15, 1.48, 3.63 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.08, 1.45, 3.63 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.44 × 0.50 × 0.26 | 0.00, 0.85, 3.42 | 12 | 1 | 12 |

</details>

<details>
<summary>Playground, single page · 515,916 triangles in the ranked frame</summary>

View `city (-27.00, 36.10)` at 12:06. Sources include `02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 207,309 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-iso-playground.jpg)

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
<summary>Riding trail, single page · 362,665 triangles in the ranked frame</summary>

View `city (-94.10, -106.50)` at 12:06. Sources include `02-world.js buildFarm`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 127,060 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-iso-trail.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -124.42, 0.00, -99.84 | 11,460 | 4 | 11,460 |
| 5 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -127.18, 0.00, -95.55 | 11,460 | 4 | 11,460 |
| 6 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -126.78, 0.00, -101.13 | 11,460 | 4 | 11,460 |
| 7 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -128.71, 0.00, -97.85 | 11,460 | 3 | 11,460 |
| 8 | fa.sheep.adult.1 / farmFar · baked mesh | 0.87 × 1.11 × 1.54 | -131.03, 0.00, -100.87 | 11,460 | 4 | 11,460 |
| 9 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -132.43, 0.00, -93.51 | 11,460 | 3 | 11,460 |
| 10 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -132.36, 0.00, -98.07 | 11,460 | 3 | 11,460 |

</details>

<details>
<summary>Jump field looking east toward town, single page · 1,079,105 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 12:06. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 23 glow or transparent meshes and 498,495 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-iso-jump-field.jpg)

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
| 10 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -132.92, 0.00, -98.18 | 11,460 | 3 | 11,460 |

</details>

<details>
<summary>Tree Park medium start, single page · 150,716 triangles in the ranked frame</summary>

View `city (94.00, -45.40)` at 12:06. Sources include `02-world.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 19,100 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-iso-obby.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 145.44, 0.00, 0.00 | 4,442 | 1 | 4,442 |
| 10 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |

</details>

<details>
<summary>Park bus stop, single page · 543,637 triangles in the ranked frame</summary>

View `city (-18.70, 9.00)` at 12:06. Sources include `02-world.js busStopCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 226,781 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-iso-park-stop.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |

</details>

<details>
<summary>Beach bus stop, single page · 53,126 triangles in the ranked frame</summary>

View `beach (-29.10, -4.00)` at 12:06. Sources include `02-world.js busStopBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 18,886 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-iso-beach-stop.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 169.29 × 48.90 × 483.02 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 168.38 × 48.00 × 481.25 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 10 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 |

</details>

<details>
<summary>Jump field looking east, day · 0602 · 1,079,049 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 12:06. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 22 glow or transparent meshes and 498,495 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-jump-day-east.jpg)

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
| 10 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -132.18, 0.00, -98.03 | 11,460 | 3 | 11,460 |

</details>

<details>
<summary>Jump field looking east, day · 0603 · 1,043,453 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 12:06. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 17 glow or transparent meshes and 492,345 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-fresh-jump-day-east.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 10 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -132.80, 0.00, -93.54 | 11,460 | 3 | 11,460 |

</details>

<details>
<summary>Jump field looking west, day · 0602 · 134,761 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 12:06. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 5,542 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-jump-day-west.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |

</details>

<details>
<summary>Jump field looking west, day · 0603 · 113,589 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 12:06. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 6,747 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-fresh-jump-day-west.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |

</details>

<details>
<summary>Jump field looking east, night · 0602 · 1,079,053 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 21:18. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 28 glow or transparent meshes and 496,683 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-jump-night-east.jpg)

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
| 10 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -133.39, 0.00, -97.87 | 11,460 | 3 | 11,460 |

</details>

<details>
<summary>Jump field looking east, night · 0603 · 1,045,347 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 21:18. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 25 glow or transparent meshes and 490,533 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-fresh-jump-night-east.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 10 | fa.sheep.baby.0 / farmFar · baked mesh | 0.92 × 1.10 × 1.47 | -132.70, 0.00, -93.52 | 11,460 | 3 | 11,460 |

</details>

<details>
<summary>Jump field looking west, night · 0602 · 139,481 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 21:18. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 6,615 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-jump-night-west.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 |

</details>

<details>
<summary>Jump field looking west, night · 0603 · 115,289 triangles in the ranked frame</summary>

View `city (-180.00, -104.00)` at 21:18. Sources include `02-world.js buildFarm and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 5,542 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-fresh-jump-night-west.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 |

</details>

<details>
<summary>Regular bus, seated at Park · 0603 · 515,341 triangles in the ranked frame</summary>

View `city (-17.75, 2.78)` at 11:14. Sources include `02-world.js buildBus and busBoard`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 1 glow or transparent meshes and 220,271 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-fresh-regular-bus-seat.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 25,670 | 1 | 25,670 |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |

</details>

<details>
<summary>Home dance-off during song · 0603 rerun · 7,256 triangles in the ranked frame</summary>

View `home (0.00, 1.66)` at 21:55. Sources include `09-mainloop.js dnBegin and dnDiscoOn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 8 glow or transparent meshes and 3,114 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-new-duet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.86, 1.10, -0.35 | 416 | 2 | 416 |
| 6 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.93, 1.07, -0.35 | 416 | 2 | 416 |
| 7 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 1.02, 0.62, -0.29 | 180 | 4 | 180 |
| 8 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 0.81, 0.62, -0.29 | 180 | 4 | 180 |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.97, 0.62, -0.32 | 180 | 4 | 180 |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.75, 0.62, -0.32 | 180 | 4 | 180 |

</details>

<details>
<summary>Regular bus, seated at Park · 536,037 triangles in the ranked frame</summary>

View `city (-17.75, 2.78)` at 11:14. Sources include `02-world.js buildBus and busBoard`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 1 glow or transparent meshes and 219,623 triangles on visible shadow casters. [Screenshot](round-25/pc-perf-r25-regular-bus-seat.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |

</details>
