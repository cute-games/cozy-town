# Cozy Town bug hunt · Round 58

Played **origin/main** at **`56f1302e840bc7b167c3bc6b9ee00bb296a99605`**, build **2026120703**, served locally. Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Coverage includes light and dark themes, day and winter snow at night. Independent saves and one local presence relay drove the six clients. QA fixtures set initial cash, dates and job eligibility and staged cameras and repeatable traffic positions. Player actions used native controls.

**New findings** · 1 lag · 1 scuff · 4 not working.

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C04 | Not working | 2 | Phone → Vet, then Vet Clinic floor 2 · Dr. Rūta’s exam table near (−3.45, −0.25) | The Vet app says “50 a visit” while it lists two sick pets. The doctor treats both in one visit and the Bank records a single 100-coin Vet debit. The app does not state the per-pet price or show the total up front. | [Sideways iPhone](round-58/iphone-r58-vet-price-quote-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-price-confirm-exam-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-price-charged-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-price-bank-dark.jpg) · [iPad](round-58/ipad-r58-vet-price-quote-light.jpg) · [iPad](round-58/ipad-r58-vet-price-confirm-exam-light.jpg) · [iPad](round-58/ipad-r58-vet-price-charged-light.jpg) · [iPad](round-58/ipad-r58-vet-price-bank-light.jpg) |
| C01 | Not working | 1 | Sideways iPhone · phone home screen, School crossing (−5.30, −55.15) | Leave the phone home screen open when the weather changes. The visible badge keeps saying “Sunny” while snow and then rain are falling. Closing and reopening shows the current weather. | [Sideways iPhone](round-58/iphone-r58-weather-open-before-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-weather-open-snow-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-weather-open-rain-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-weather-open-before-light.jpg) · [Sideways iPhone](round-58/iphone-r58-weather-open-snow-light.jpg) · [Sideways iPhone](round-58/iphone-r58-weather-open-rain-light.jpg) · [Sideways iPhone](round-58/iphone-r58-weather-reopen-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-weather-reopen-light.jpg) · [PC](round-58/pc-r58-weather-open-snow-light.jpg) |
| B01 | Scuff | 2 | Town · centre junction’s south zebra crossing, lane centre near (−2.00, 5.50) | A friend walking across a clear lane can appear inside a stopped car on the watcher’s screen. Their name tag stays above the roof as their body crosses the cabin. The walking player sees a clear zebra crossing in the same moment. | [iPad](round-58/ipad-r58-traffic-zebra-0-0-watcher.jpg) · [PC](round-58/pc-r58-traffic-zebra-0-0-player.jpg) · [iPad](round-58/ipad-r58-traffic-zebra-0-6-watcher.jpg) · [PC](round-58/pc-r58-traffic-zebra-0-6-player.jpg) · [Sideways iPhone](round-58/iphone-r58-traffic-zebra-1-0-watcher.jpg) · [iPad](round-58/ipad-r58-traffic-zebra-1-0-player.jpg) · [Sideways iPhone](round-58/iphone-r58-traffic-zebra-1-4-watcher.jpg) · [iPad](round-58/ipad-r58-traffic-zebra-1-4-player.jpg) |
| C02 | Not working | 1 | PC and iPad · phone home screen, School crossing (−5.30, −55.15) | The step widget keeps yesterday’s 1,534 steps after the open phone switches to the new weekday at midnight. Reopening the phone resets the displayed count to zero. | [PC](round-58/pc-r58-home-steps-before-light.jpg) · [PC](round-58/pc-r58-home-steps-after-midnight-light.jpg) · [PC](round-58/pc-r58-home-steps-after-reopen-light.jpg) · [iPad](round-58/ipad-r58-home-steps-before-dark.jpg) · [iPad](round-58/ipad-r58-home-steps-after-midnight-dark.jpg) · [iPad](round-58/ipad-r58-home-steps-after-reopen-dark.jpg) |
| C03 | Not working | 1 | Vet Clinic · downstairs waiting benches centered at (−2.60, −3.25) and (−2.60, 2.50) | The two waiting benches have seats and collision, but neither offers Sit down. A player waiting for the doctor has to stand. The same seating interaction works on a chair at the Bakery. | [PC](round-58/pc-r58-vet-waiting-bench-0-light.jpg) · [PC](round-58/pc-r58-vet-waiting-bench-1-light.jpg) · [PC](round-58/pc-r58-vet-waiting-seat-bakery-control-light.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-waiting-bench-proof-0-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-waiting-bench-proof-1-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-seat-bakery-control-dark.jpg) · [iPad](round-58/ipad-r58-vet-waiting-bench-proof-0-light.jpg) · [iPad](round-58/ipad-r58-vet-waiting-bench-proof-1-light.jpg) · [iPad](round-58/ipad-r58-vet-seat-bakery-control-light.jpg) |
| A01 | Lag | 1 | Town crossings around (−5.80, −6.80), (−37.60, −53.45) and (−4.90, 22.00) | The signal bulbs use separate material draws. A test-page batch of the bulbs already in view cut the most improved sample from 305 to 278 draws with exactly the same triangles and framebuffer pixels. | [PC](round-58/pc-r58-signal-draw-nearly-central-light.jpg) · [PC](round-58/pc-r58-signal-draw-north-corridor-light.jpg) · [PC](round-58/pc-r58-signal-draw-long-approach-light.jpg) · [Sideways iPhone](round-58/iphone-r58-signal-draw-nearly-central-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-signal-draw-north-corridor-dark.jpg) · [Sideways iPhone](round-58/iphone-r58-signal-draw-long-approach-dark.jpg) |

## Suggested fix order

1. **C04.** Update the price copy in `vetPhone` in `js/03-game.js` and the sideways Vet header in `uiphLeft2` in `js/08-hud.js` to say 50 per pet. Show the total for the eligible pets when starting the exam. Keep the existing per-pet calculation in `vetCure`.
2. **C01.** In `phClock` in `js/05-map.js`, update the visible `.uiwid .uiwx` badge as well as the separate weather widget. The landscape CSS in `css/style-1.css` shows the first badge and hides the widget.
3. **B01.** In `updateCars` and `solids` in `js/03-game.js`, use one traffic state for nearby players or make the visible car response agree with the peer’s crossing. Keep the player’s local collision and the peer position consistent.
4. **A01.** Share the red, yellow and green materials in `trafficLight` in `js/01-models.js` and batch bulbs within existing town chunks. Keep local bounds. The distant round bulb meshes can also use fewer segments after near/far pixel comparisons.
5. **C02.** Refresh the visible step widget from `uiphStepCard` when the game day changes. The phone refresh in `phClock` updates the weekday and clock but leaves the step count and ring from the original render.
6. **C03.** In `buildVet` in `js/02-world.js`, add facing seat actions for the bench slots, using the existing occupied-seat rule and giving each seat stable coordinates.

## Self-review

- **C04.** Completed the full two-pet exam on both touch sizes. The wallet went from 8,000 to 7,900, both pets were healthy, and the Bank recorded one 100-coin debit. A single-pet visit had a matching 50-coin charge.
- **C01.** Repeated the weather transitions on two sideways iPhone profiles with opposite themes. The hidden weather widget updated to the right state. The visible PC widget updated in place and the reopened phone badge was correct.
- **B01.** Used native keyboard and touch movement with two independent player–watcher pairs. Set each client to a plausible position on the built-in car route, then let the ordinary movement and presence logic run. The same marked lane was checked before, during and after the crossing.
- **C02.** Kept the phone open across midnight on two profiles with a seeded prior-day count. The time and weekday changed and the display preserved the count. The reopen control showed zero. The sideways phone hides this widget.
- **C03.** Faced both benches from the aisle in two touch layouts and checked the available actions. The Bakery control on both layouts seated the player normally.
- **A01.** Repeated frozen camera pairs across two profiles. Each pair kept the same original vertices, lights and shadows and matched every pixel in a 540 × 304 render. Only the submitted bulbs were combined for the diagnostic.

The review excluded the already-reported Vet floor visibility, classroom cleanup, town scenery and open Round 55–57 rows. A staged park camera intersected a moving bus and was dropped. The first automated Vet stair wait timed out. A separate playthrough used the same stair action and completed the climb and the paid visit.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Big Sal voted out (not Mafia) · 👻 Round 2, night: Lucky Lucia was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-58/iphone-r58-mafia-1-Fern-result.jpg) · [iPad](round-58/ipad-r58-mafia-1-Pip-result.jpg) · [iPad](round-58/ipad-r58-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Detective, Ash as Doctor. Town won in round 3. 12/12 logged body taps selected their targets. 👻 Round 1, night: Mama Mozzare… was caught · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Vinny Cannoli voted out (Mafia!) · 👻 Round 3, night: Pip was caught · 🗳️ Round 3, vote: Paulie Pasta voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-58/iphone-r58-mafia-2-Fern-result.jpg) · [iPad](round-58/ipad-r58-mafia-2-Pip-result.jpg) · [iPad](round-58/ipad-r58-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🔍 Detective · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Night | Doctor | No | 🩺You are the Doctor!Each night, pick someone to protect (yourself too). |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-58/ipad-r58-mafia-1-Pip-eyes.jpg) · [Sideways iPhone](round-58/iphone-r58-mafia-2-Fern-eyes.jpg) · [iPad](round-58/ipad-r58-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-58/ipad-r58-mafia-2-Pip-ghost-vote.jpg) · [Sideways iPhone](round-58/iphone-r58-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-58/ipad-r58-mafia-1-Ash-night-body.jpg) · [iPad](round-58/ipad-r58-mafia-2-Ash-night-body.jpg) · [iPad](round-58/ipad-r58-mafia-2-Ash-vote-body.jpg) · [iPad](round-58/ipad-r58-mafia-2-Pip-night-body.jpg) · [iPad](round-58/ipad-r58-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-58/iphone-r58-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-58/iphone-r58-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-58/iphone-r58-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-58/iphone-r58-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

Across the touch profiles, 17/17 attempted body taps selected the aimed character. The role deals were seeded for coverage. Phase deadlines and outcomes ran through the game. An eliminated human remained at the table and switched to the ghost instructions.

## Scope and player actions

No fix rechecks were requested. The open Round 55–57 rows remain in their original reports. The mapped medical venue is the two-floor Vet Clinic. The location, door and navigation lists exposed no separate doctor’s office.

**Vet and stairs.** Used the nurse’s downstairs action, climbed the stairs, paid 50 coins for one dog’s upstairs exam and captured the other player’s view. [Sideways iPhone](round-58/iphone-r58-vet-nurse-waiting.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-stairs-mid-climb.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-stairs-arrival-visit.jpg) · [iPad](round-58/ipad-r58-vet-paid-exam-watcher.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-paid-exam-player.jpg) · [Sideways iPhone](round-58/iphone-r58-vet-paid-exam-result.jpg)

**School and homework.** Entered the English classroom from the hallway, caught 12 disruptions, marked six homework sheets and came back to the room after payment. The photography patrol also covered Math and History. [Sideways iPhone](round-58/iphone-r58-school-english-started.jpg) · [Sideways iPhone](round-58/iphone-r58-school-english-lesson-0.jpg) · [Sideways iPhone](round-58/iphone-r58-school-english-lesson-15.jpg) · [Sideways iPhone](round-58/iphone-r58-school-english-lesson-32.jpg) · [iPad](round-58/ipad-r58-school-english-outside-0.jpg) · [iPad](round-58/ipad-r58-school-english-outside-15.jpg) · [iPad](round-58/ipad-r58-school-english-outside-32.jpg) · [Sideways iPhone](round-58/iphone-r58-school-english-graded-0.jpg) · [Sideways iPhone](round-58/iphone-r58-school-english-graded-2.jpg) · [Sideways iPhone](round-58/iphone-r58-school-english-paid.jpg)

**Cozy Park.** Rode the playground slide and used Jump to pump the swing with a watcher nearby. [Sideways iPhone](round-58/iphone-r58-park-slide-rider.jpg) · [iPad](round-58/ipad-r58-park-slide-watcher.jpg) · [iPad](round-58/ipad-r58-park-swing-watcher.jpg) · [Sideways iPhone](round-58/iphone-perf-r58-park-swing-chain-night.jpg) · [Sideways iPhone](round-58/iphone-r58-park-swing-local.jpg)

**Roads and traffic.** Walked two crossings with keyboard input and inspected cars, signals, sidewalks and lamp glow on the School–Vet and Cozy Park corridors. [PC](round-58/pc-r58-walked-park-zebra-1.jpg) · [PC](round-58/pc-r58-walked-park-zebra-2.jpg) · [PC](round-58/pc-r58-walked-park-zebra-3.jpg) · [PC](round-58/pc-r58-walked-school-zebra-1.jpg) · [PC](round-58/pc-r58-walked-school-zebra-2.jpg) · [PC](round-58/pc-r58-walked-school-zebra-3.jpg) · [iPad](round-58/ipad-r58-traffic-lamp-northeast-day.jpg) · [iPad](round-58/ipad-r58-traffic-lamp-northeast-night.jpg) · [iPad](round-58/ipad-r58-traffic-lamp-southwest-day.jpg) · [iPad](round-58/ipad-r58-traffic-lamp-southwest-night.jpg) · [Sideways iPhone](round-58/iphone-r58-traffic-lamp-northeast-day.jpg) · [Sideways iPhone](round-58/iphone-r58-traffic-lamp-northeast-night.jpg) · [Sideways iPhone](round-58/iphone-r58-traffic-lamp-southwest-day.jpg) · [Sideways iPhone](round-58/iphone-r58-traffic-lamp-southwest-night.jpg)

**Darts.** Played the three rounds. Player and watcher both showed 85 points from rounds of 37, 16 and 32. [iPad](round-58/ipad-r58-darts-play-watch-end.jpg) · [iPad](round-58/ipad-r58-darts-play-watch-ready.jpg) · [iPad](round-58/ipad-r58-darts-play-watch-throw-0.jpg) · [iPad](round-58/ipad-r58-darts-play-watch-throw-3.jpg) · [iPad](round-58/ipad-r58-darts-play-watch-throw-6.jpg) · [Sideways iPhone](round-58/iphone-r58-darts-play-results.jpg)

**Home duet.** Both players joined the home-floor duet, voted for a song and reached its result. [iPad](round-58/ipad-r58-dance-duet-active.jpg) · [Sideways iPhone](round-58/iphone-r58-dance-duet-active.jpg) · [iPad](round-58/ipad-r58-dance-duet-result.jpg) · [Sideways iPhone](round-58/iphone-r58-dance-duet-result.jpg)

**Pet care.** Fed and cared for the dog. [Sideways iPhone](round-58/iphone-r58-pet-care-action.jpg)

**Shop.** Bought sweets at two shop counters while the other player watched. [Sideways iPhone](round-58/iphone-r58-bakery-shop-purchased.jpg) · [Sideways iPhone](round-58/iphone-r58-icecream-shop-purchased.jpg)

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 18.7 m. The watcher saw alternating arm and leg swing, peaks of 0.43 and 0.54 radians, 3.4 cm of body-height travel, and a 1.70-radian change in heading when turning. [View](round-58/r58-side-player-iphone.webm) · [iPad](round-58/ipad-r58-r38-side-player-iphone-00.jpg) · [iPad](round-58/ipad-r58-r38-side-player-iphone-04.jpg) · [iPad](round-58/ipad-r58-r38-side-player-iphone-08.jpg) · [iPad](round-58/ipad-r58-r38-side-player-iphone-12.jpg) · [iPad](round-58/ipad-r58-r38-side-player-iphone-16.jpg)

### Phone apps

| Home-screen app | Profile | Observed screen | Evidence |
| --- | --- | --- | --- |
| Bank | Sideways iPhone dark | Bank · COZY BANK · 8,210 | [Sideways iPhone](round-58/iphone-r58-phone-bank-iphone.jpg) |
| Shop | Sideways iPhone dark | Shop · Market · Bakery | [Sideways iPhone](round-58/iphone-r58-phone-shop-iphone.jpg) |
| Calendar | Sideways iPhone dark | Calendar · WEEK 50 · Mo | [Sideways iPhone](round-58/iphone-r58-phone-cal-iphone.jpg) |
| Pets | Sideways iPhone dark | Pets · Waffles · Puppy | [Sideways iPhone](round-58/iphone-r58-phone-pets-iphone.jpg) |
| Vet | Sideways iPhone dark | Vet · 7:00–23:00 · 50 a visit | [Sideways iPhone](round-58/iphone-r58-phone-vet-iphone.jpg) |
| Me | Sideways iPhone dark | Me · PHONE · Wallpaper | [Sideways iPhone](round-58/iphone-r58-phone-me-iphone.jpg) |
| Quests | Sideways iPhone dark | Quests · Daily · Hard | [Sideways iPhone](round-58/iphone-r58-phone-quest-iphone.jpg) |
| Job | Sideways iPhone dark | Job · Teacher · 1 / 2 | [Sideways iPhone](round-58/iphone-r58-phone-job-iphone.jpg) |
| Contacts | Sideways iPhone dark | Contacts · ONLINE · Fern | [Sideways iPhone](round-58/iphone-r58-phone-mp-iphone.jpg) |
| Messages | Sideways iPhone dark | Messages · Town chat · Rosie | [Sideways iPhone](round-58/iphone-r58-phone-msg-iphone.jpg) |
| Map | Sideways iPhone dark | Map · 📍 Me · + | [Sideways iPhone](round-58/iphone-r58-phone-map-iphone.jpg) |

Contacts and Messages use the two-pane layout on the sideways phone. Native apps shown on the home screen are listed here. Skills was opened through Quests. The phone-in-hands pose was captured from the second player. [Sideways iPhone](round-58/iphone-r58-phone-skills-iphone.jpg) · [iPad](round-58/ipad-r58-phone-held-watcher-iphone.jpg)

### Additional browser consoles

Focused runs logged 0 browser entries across 9 profile or pair runs.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws come from `renderer.info.render` in the ranked frame. Textures use the loaded count in `renderer.info.memory`. These emulated viewports shared the software-rendering host with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Phone samples distinguish the CSS card from the 3D world behind it. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Vet Exterior Entrance | PC | 0.8 | 6.22 | 5 | 271,844 | 79 | 35 | [View](round-58/pc-perf-r58-vet-exterior-entrance-day.jpg) |
| Vet Lobby Front Desk | PC | 2.36 | 5.08 | 12 | 16,008 | 30 | 37 | [View](round-58/pc-perf-r58-vet-lobby-front-desk-day.jpg) |
| Vet Up Side Exam | PC | 2.38 | 5.47 | 13 | 18,764 | 50 | 41 | [View](round-58/pc-perf-r58-vet-up-side-exam-day.jpg) |
| School Front | PC | 0.69 | 5.78 | 4 | 265,401 | 68 | 45 | [View](round-58/pc-perf-r58-school-front-day.jpg) |
| School Hall Doors | PC | 3.48 | 5.17 | 18 | 6,794 | 43 | 53 | [View](round-58/pc-perf-r58-school-hall-doors-day.jpg) |
| School Math Board | PC | 3.45 | 5.22 | 18 | 4,064 | 15 | 58 | [View](round-58/pc-perf-r58-school-math-board-day.jpg) |
| Cozy Park Central Path | PC | 0.51 | 5.93 | 3 | 435,892 | 438 | 72 | [View](round-58/pc-perf-r58-cozy-park-central-path-day.jpg) |
| Road Central West North | PC | 0.48 | 6.23 | 3 | 446,586 | 259 | 83 | [View](round-58/pc-perf-r58-road-central-west-north-day.jpg) |
| Road School Crossing | PC | 0.32 | 9.48 | 3 | 732,392 | 705 | 89 | [View](round-58/pc-perf-r58-road-school-crossing-day.jpg) |
| Club Round Table | PC | 0.91 | 5.50 | 5 | 52,828 | 435 | 105 | [View](round-58/pc-perf-r58-club-round-table-day.jpg) |
| Phone Msg City | PC | 0.27 | 14.92 | 4 | 447,190 | 261 | 105 | [View](round-58/pc-perf-r58-phone-msg-city-pc.jpg) |
| Vet Lobby Waiting | iPad | 1.25 | 5.62 | 7 | 13,402 | 19 | 32 | [View](round-58/ipad-perf-r58-vet-lobby-waiting-night.jpg) |
| Vet Up Scale Front | iPad | 1.26 | 5.55 | 7 | 9,170 | 17 | 33 | [View](round-58/ipad-perf-r58-vet-up-scale-front-night.jpg) |
| Vet Up Light | iPad | 3.34 | 5.08 | 17 | 11,480 | 18 | 36 | [View](round-58/ipad-perf-r58-vet-up-light-night.jpg) |
| School Hall Lockers | iPad | 0.83 | 6.02 | 5 | 4,496 | 14 | 37 | [View](round-58/ipad-perf-r58-school-hall-lockers-night.jpg) |
| School English Desk | iPad | 1.38 | 5.07 | 7 | 5,076 | 18 | 42 | [View](round-58/ipad-perf-r58-school-english-desk-night.jpg) |
| Park Slide Bottom | iPad | 0.18 | 5.63 | 1 | 666,437 | 390 | 73 | [View](round-58/ipad-perf-r58-park-slide-bottom-night.jpg) |
| Road Vet Approach | iPad | 0.15 | 20.47 | 3 | 705,740 | 450 | 80 | [View](round-58/ipad-perf-r58-road-vet-approach-night.jpg) |
| Road North Kerb and Zebra | iPad | 0.17 | 5.75 | 1 | 573,348 | 259 | 89 | [View](round-58/ipad-perf-r58-road-north-kerb-night.jpg) |
| Club Back Bar | iPad | 0.66 | 6.02 | 4 | 31,858 | 78 | 102 | [View](round-58/ipad-perf-r58-club-back-bar-night.jpg) |
| Phone Msg City | iPad | 0.19 | 20.77 | 4 | 441,064 | 190 | 102 | [View](round-58/ipad-perf-r58-phone-msg-city-ipad.jpg) |
| Vet Lobby Stairs | Sideways iPhone | 1.94 | 5.17 | 10 | 13,246 | 19 | 34 | [View](round-58/iphone-perf-r58-vet-lobby-stairs-night.jpg) |
| Vet Up Stair Top | Sideways iPhone | 2.47 | 5.27 | 13 | 18,704 | 51 | 40 | [View](round-58/iphone-perf-r58-vet-up-stair-top-night.jpg) |
| School Hall Trophies | Sideways iPhone | 4.52 | 5.08 | 23 | 4,510 | 16 | 42 | [View](round-58/iphone-perf-r58-school-hall-trophies-night.jpg) |
| School History Board | Sideways iPhone | 2.35 | 5.12 | 12 | 3,714 | 17 | 46 | [View](round-58/iphone-perf-r58-school-history-board-night.jpg) |
| Park Swing Chain | Sideways iPhone | 0.18 | 10.82 | 2 | 630,855 | 344 | 78 | [View](round-58/iphone-perf-r58-park-swing-chain-night.jpg) |
| Road Central East South | Sideways iPhone | 0.44 | 6.75 | 3 | 578,328 | 341 | 93 | [View](round-58/iphone-perf-r58-road-central-east-south-night.jpg) |
| Road Farm Junction | Sideways iPhone | 0.98 | 5.12 | 5 | 268,589 | 68 | 93 | [View](round-58/iphone-perf-r58-road-farm-junction-night.jpg) |
| Road Bus Stop | Sideways iPhone | 0.51 | 5.87 | 3 | 540,529 | 280 | 93 | [View](round-58/iphone-perf-r58-road-bus-stop-night.jpg) |
| Club Darts Lane | Sideways iPhone | 5.42 | 5.17 | 28 | 21,240 | 21 | 97 | [View](round-58/iphone-perf-r58-club-darts-lane-night.jpg) |
| Phone Map City | Sideways iPhone | 0.64 | 6.28 | 4 | 467,720 | 238 | 97 | [View](round-58/iphone-perf-r58-phone-map-city-iphone.jpg) |
| Phone Vet City | Sideways iPhone | 0.69 | 5.80 | 4 | 467,720 | 238 | 97 | [View](round-58/iphone-perf-r58-phone-vet-city-iphone.jpg) |

The largest camera sample was **Road School Crossing** on PC, with **732,392 triangles and 705 draws**. [Heaviest view](round-58/pc-perf-r58-road-school-crossing-day.jpg)

The three slowest software-rendered samples were Road Vet Approach (iPad, 0.15 FPS), Road North Kerb and Zebra (iPad, 0.17 FPS), Park Slide Bottom (iPad, 0.18 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Largest contributors.** The four largest sources in the heaviest view submitted 588,279 from city, 76,764 from hills and far trees, 38,050 from unnamed model groups, 25,219 from holiday decorations and Santa. The largest solid and outline meshes come from distant scenery. About 297,284 shadow-caster triangles were in the main frustum. The 21 glow or transparent meshes contributed about 888 triangles. Favor large scenery groups before reducing small lamp glows.

### Geometry candidates

- **Roads, crossings and playground.** Batch street furniture by blocks so a camera at the School can skip distant curb, lamp, stripe and tree geometry. Use fewer segments on distant caps and trees. Keep the road paint, readable signals, car silhouette, swing chains and their near shadows.
- **Vet Clinic.** Keep the two floors independent. Test fewer segments on the scale dial rim, tiny containers and caps. Remove shelf faces that are enclosed by walls. Preserve exam surfaces, pet shapes and the lighting difference between landings.
- **School.** Keep boards and readable paper. Consider room-local batches for desks, chairs and lockers and omit faces inside contiguous cabinet walls. Trophy bases and hardware can use fewer sides after checking them from the hall.
- **Phone and club.** The phone uses DOM/SVG. Reduce world submissions visible outside the card. Keep animated throws and Mafia eyes and hands independent of the static table trim.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Vet Exterior Entrance · PC · 271,844 triangles</summary>

View `city` (8.37, -77.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 77,097 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/pc-perf-r58-vet-exterior-entrance-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Lobby Front Desk · PC · 16,008 triangles</summary>

View `vet` (-1.60, -0.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,130 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/pc-perf-r58-vet-lobby-front-desk-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 0.18 × 0.18 × 0.18 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Up Side Exam · PC · 18,764 triangles</summary>

View `vet` (-1.02, 40.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,512 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/pc-perf-r58-vet-up-side-exam-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Front · PC · 265,401 triangles</summary>

View `city` (-24.80, -53.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 82,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/pc-perf-r58-school-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,852 | 1 | 8,852 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School Hall Doors · PC · 6,794 triangles</summary>

View `school` (0.00, 1.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,396 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/pc-perf-r58-school-hall-doors-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Math Board · PC · 4,064 triangles</summary>

View `cl_math` (2.40, 1.40) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,284 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/pc-perf-r58-school-math-board-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 2,236 | 1 | 2,236 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 884 | 1 | 884 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | cl_math root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Cozy Park Central Path · PC · 435,892 triangles</summary>

View `city` (-21.70, 10.05) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 150,477 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-58/pc-perf-r58-cozy-park-central-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Road Central West North · PC · 446,586 triangles</summary>

View `city` (-5.45, -6.80) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 174,900 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-58/pc-perf-r58-road-central-west-north-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Road School Crossing · PC · 732,392 triangles</summary>

View `city` (-5.55, -55.72) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 297,284 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-58/pc-perf-r58-road-school-crossing-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Club Round Table · PC · 52,828 triangles</summary>

View `mafia` (0.01, 2.27) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,336 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-58/pc-perf-r58-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Phone Msg City · PC · 447,190 triangles</summary>

View `city` (-5.45, -6.80) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 175,208 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-58/pc-perf-r58-phone-msg-city-pc.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Lobby Waiting · iPad · 13,402 triangles</summary>

View `vet` (3.00, 0.37) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,594 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/ipad-perf-r58-vet-lobby-waiting-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Up Scale Front · iPad · 9,170 triangles</summary>

View `vet` (2.60, 39.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,840 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/ipad-perf-r58-vet-up-scale-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Up Light · iPad · 11,480 triangles</summary>

View `vet` (2.43, 40.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 5,796 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/ipad-perf-r58-vet-up-light-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>School Hall Lockers · iPad · 4,496 triangles</summary>

View `school` (-3.85, -1.74) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,916 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/ipad-perf-r58-school-hall-lockers-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>School English Desk · iPad · 5,076 triangles</summary>

View `cl_english` (1.45, -1.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,360 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/ipad-perf-r58-school-english-desk-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,160 | 1 | 2,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,988 | 1 | 1,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Park Slide Bottom · iPad · 666,437 triangles</summary>

View `city` (-41.30, 34.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 279,565 shadow-caster triangles. 19 transparent or glow meshes with 1,714 triangles. [Screenshot](round-58/ipad-perf-r58-park-slide-bottom-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Road Vet Approach · iPad · 705,740 triangles</summary>

View `city` (4.72, -70.20) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 292,420 shadow-caster triangles. 23 transparent or glow meshes with 1,626 triangles. [Screenshot](round-58/ipad-perf-r58-road-vet-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Road North Kerb and Zebra · iPad · 573,348 triangles</summary>

View `city` (4.80, -56.60) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 236,003 shadow-caster triangles. 4 transparent or glow meshes with 850 triangles. [Screenshot](round-58/ipad-perf-r58-road-north-kerb-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Back Bar · iPad · 31,858 triangles</summary>

View `mafia` (8.55, 0.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,940 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-58/ipad-perf-r58-club-back-bar-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Phone Msg City · iPad · 441,064 triangles</summary>

View `city` (-5.45, -6.80) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 169,492 shadow-caster triangles. 6 transparent or glow meshes with 832 triangles. [Screenshot](round-58/ipad-perf-r58-phone-msg-city-ipad.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Lobby Stairs · Sideways iPhone · 13,246 triangles</summary>

View `vet` (0.15, 1.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/iphone-perf-r58-vet-lobby-stairs-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 6,534 | 1 | 6,534 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,944 | 1 | 4,944 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Up Stair Top · Sideways iPhone · 18,704 triangles</summary>

View `vet` (-4.01, 41.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,448 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/iphone-perf-r58-vet-up-stair-top-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 4,472 | 1 | 4,472 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 2,744 | 1 | 2,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Hall Trophies · Sideways iPhone · 4,510 triangles</summary>

View `school` (-3.15, 2.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,916 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/iphone-perf-r58-school-hall-trophies-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>School History Board · Sideways iPhone · 3,714 triangles</summary>

View `cl_history` (0.35, 2.35) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,662 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-58/iphone-perf-r58-school-history-board-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 1,134 | 1 | 1,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Park Swing Chain · Sideways iPhone · 630,855 triangles</summary>

View `city` (-32.05, 36.30) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 264,197 shadow-caster triangles. 24 transparent or glow meshes with 1,754 triangles. [Screenshot](round-58/iphone-perf-r58-park-swing-chain-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Road Central East South · Sideways iPhone · 578,328 triangles</summary>

View `city` (6.90, 5.55) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 233,801 shadow-caster triangles. 5 transparent or glow meshes with 862 triangles. [Screenshot](round-58/iphone-perf-r58-road-central-east-south-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Road Farm Junction · Sideways iPhone · 268,589 triangles</summary>

View `city` (-44.65, -55.30) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 82,244 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-58/iphone-perf-r58-road-farm-junction-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 7,664 | 1 | 7,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Road Bus Stop · Sideways iPhone · 540,529 triangles</summary>

View `city` (-16.00, 5.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 222,461 shadow-caster triangles. 8 transparent or glow meshes with 886 triangles. [Screenshot](round-58/iphone-perf-r58-road-bus-stop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 21,240 triangles</summary>

View `mafia` (8.80, -7.02) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-58/iphone-perf-r58-club-darts-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Phone Map City · Sideways iPhone · 467,720 triangles</summary>

View `city` (-5.45, -6.80) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 188,636 shadow-caster triangles. 9 transparent or glow meshes with 868 triangles. [Screenshot](round-58/iphone-perf-r58-phone-map-city-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Phone Vet City · Sideways iPhone · 467,720 triangles</summary>

View `city` (-5.45, -6.80) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 188,636 shadow-caster triangles. 9 transparent or glow meshes with 868 triangles. [Screenshot](round-58/iphone-perf-r58-phone-vet-city-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

## Photographer’s patrol

68 day views and 68 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Cozy Park Central Path | [Day](round-58/pc-r58-walk-cozy-park-central-path-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-central-path-night.jpg) |
| Cozy Park Entry | [Day](round-58/pc-r58-walk-cozy-park-entry-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-entry-night.jpg) |
| Cozy Park Fountain West | [Day](round-58/pc-r58-walk-cozy-park-fountain-west-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-fountain-west-night.jpg) |
| Cozy Park Path West | [Day](round-58/pc-r58-walk-cozy-park-path-west-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-path-west-night.jpg) |
| Cozy Park Slide Entry | [Day](round-58/pc-r58-walk-cozy-park-slide-entry-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-slide-entry-night.jpg) |
| Cozy Park Slide Foot | [Day](round-58/pc-r58-walk-cozy-park-slide-foot-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-slide-foot-night.jpg) |
| Cozy Park Stage Sidelong | [Day](round-58/pc-r58-walk-cozy-park-stage-sidelong-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-stage-sidelong-night.jpg) |
| Cozy Park Swing Front | [Day](round-58/pc-r58-walk-cozy-park-swing-front-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-swing-front-night.jpg) |
| Cozy Park Swing Side | [Day](round-58/pc-r58-walk-cozy-park-swing-side-day.jpg) | [Night](round-58/pc-r58-walk-cozy-park-swing-side-night.jpg) |
| Home Phone | [Day](round-58/pc-r58-walk-home-phone-day.jpg) | [Night](round-58/pc-r58-walk-home-phone-night.jpg) |
| Park Crosswalk | [Day](round-58/pc-r58-walk-park-crosswalk-day.jpg) | [Night](round-58/pc-r58-walk-park-crosswalk-night.jpg) |
| Park Green From Stage | [Day](round-58/pc-r58-walk-park-green-from-stage-day.jpg) | [Night](round-58/pc-r58-walk-park-green-from-stage-night.jpg) |
| Park Judges Side | [Day](round-58/pc-r58-walk-park-judges-side-day.jpg) | [Night](round-58/pc-r58-walk-park-judges-side-night.jpg) |
| Park Slide Bottom | [Day](round-58/pc-r58-walk-park-slide-bottom-day.jpg) | [Night](round-58/pc-r58-walk-park-slide-bottom-night.jpg) |
| Park Slide Side | [Day](round-58/pc-r58-walk-park-slide-side-day.jpg) | [Night](round-58/pc-r58-walk-park-slide-side-night.jpg) |
| Park Stage Sign Edge | [Day](round-58/pc-r58-walk-park-stage-sign-edge-day.jpg) | [Night](round-58/pc-r58-walk-park-stage-sign-edge-night.jpg) |
| Park Stage Under | [Day](round-58/pc-r58-walk-park-stage-under-day.jpg) | [Night](round-58/pc-r58-walk-park-stage-under-night.jpg) |
| Park Swing Chain | [Day](round-58/pc-r58-walk-park-swing-chain-day.jpg) | [Night](round-58/pc-r58-walk-park-swing-chain-night.jpg) |
| Park West Exit | [Day](round-58/pc-r58-walk-park-west-exit-day.jpg) | [Night](round-58/pc-r58-walk-park-west-exit-night.jpg) |
| Road Bakery Crossing | [Day](round-58/pc-r58-walk-road-bakery-crossing-day.jpg) | [Night](round-58/pc-r58-walk-road-bakery-crossing-night.jpg) |
| Road Bus Stop | [Day](round-58/pc-r58-walk-road-bus-stop-day.jpg) | [Night](round-58/pc-r58-walk-road-bus-stop-night.jpg) |
| Road Center Southeast | [Day](round-58/pc-r58-walk-road-center-southeast-day.jpg) | [Night](round-58/pc-r58-walk-road-center-southeast-night.jpg) |
| Road Central East South | [Day](round-58/pc-r58-walk-road-central-east-south-day.jpg) | [Night](round-58/pc-r58-walk-road-central-east-south-night.jpg) |
| Road Central West North | [Day](round-58/pc-r58-walk-road-central-west-north-day.jpg) | [Night](round-58/pc-r58-walk-road-central-west-north-night.jpg) |
| Road Central Zebra Close | [Day](round-58/pc-r58-walk-road-central-zebra-close-day.jpg) | [Night](round-58/pc-r58-walk-road-central-zebra-close-night.jpg) |
| Road Farm Junction | [Day](round-58/pc-r58-walk-road-farm-junction-day.jpg) | [Night](round-58/pc-r58-walk-road-farm-junction-night.jpg) |
| Road Near Playground | [Day](round-58/pc-r58-walk-road-near-playground-day.jpg) | [Night](round-58/pc-r58-walk-road-near-playground-night.jpg) |
| Road North Kerb and Zebra | [Day](round-58/pc-r58-walk-road-north-kerb-day.jpg) | [Night](round-58/pc-r58-walk-road-north-kerb-night.jpg) |
| Road Park Streetlamp | [Day](round-58/pc-r58-walk-road-park-streetlamp-day.jpg) | [Night](round-58/pc-r58-walk-road-park-streetlamp-night.jpg) |
| Road School Crossing | [Day](round-58/pc-r58-walk-road-school-crossing-day.jpg) | [Night](round-58/pc-r58-walk-road-school-crossing-night.jpg) |
| Road School Eastbound | [Day](round-58/pc-r58-walk-road-school-eastbound-day.jpg) | [Night](round-58/pc-r58-walk-road-school-eastbound-night.jpg) |
| Road Vet Approach | [Day](round-58/pc-r58-walk-road-vet-approach-day.jpg) | [Night](round-58/pc-r58-walk-road-vet-approach-night.jpg) |
| School English Board | [Day](round-58/pc-r58-walk-school-english-board-day.jpg) | [Night](round-58/pc-r58-walk-school-english-board-night.jpg) |
| School English Desk | [Day](round-58/pc-r58-walk-school-english-desk-day.jpg) | [Night](round-58/pc-r58-walk-school-english-desk-night.jpg) |
| School Front | [Day](round-58/pc-r58-walk-school-front-day.jpg) | [Night](round-58/pc-r58-walk-school-front-night.jpg) |
| School Hall Doors | [Day](round-58/pc-r58-walk-school-hall-doors-day.jpg) | [Night](round-58/pc-r58-walk-school-hall-doors-night.jpg) |
| School Hall Lockers | [Day](round-58/pc-r58-walk-school-hall-lockers-day.jpg) | [Night](round-58/pc-r58-walk-school-hall-lockers-night.jpg) |
| School Hall Reception | [Day](round-58/pc-r58-walk-school-hall-reception-day.jpg) | [Night](round-58/pc-r58-walk-school-hall-reception-night.jpg) |
| School Hall Trophies | [Day](round-58/pc-r58-walk-school-hall-trophies-day.jpg) | [Night](round-58/pc-r58-walk-school-hall-trophies-night.jpg) |
| School History Back | [Day](round-58/pc-r58-walk-school-history-back-day.jpg) | [Night](round-58/pc-r58-walk-school-history-back-night.jpg) |
| School History Board | [Day](round-58/pc-r58-walk-school-history-board-day.jpg) | [Night](round-58/pc-r58-walk-school-history-board-night.jpg) |
| School Math Aisle | [Day](round-58/pc-r58-walk-school-math-aisle-day.jpg) | [Night](round-58/pc-r58-walk-school-math-aisle-night.jpg) |
| School Math Board | [Day](round-58/pc-r58-walk-school-math-board-day.jpg) | [Night](round-58/pc-r58-walk-school-math-board-night.jpg) |
| School Street | [Day](round-58/pc-r58-walk-school-street-day.jpg) | [Night](round-58/pc-r58-walk-school-street-night.jpg) |
| Vet Exterior Entrance | [Day](round-58/pc-r58-walk-vet-exterior-entrance-day.jpg) | [Night](round-58/pc-r58-walk-vet-exterior-entrance-night.jpg) |
| Vet Exterior Side | [Day](round-58/pc-r58-walk-vet-exterior-side-day.jpg) | [Night](round-58/pc-r58-walk-vet-exterior-side-night.jpg) |
| Vet lobby | [Day](round-58/pc-r58-walk-vet-lobby-day.jpg) | [Night](round-58/pc-r58-walk-vet-lobby-night.jpg) |
| Vet Lobby Ceiling | [Day](round-58/pc-r58-walk-vet-lobby-ceiling-day.jpg) | [Night](round-58/pc-r58-walk-vet-lobby-ceiling-night.jpg) |
| Vet Lobby Front | [Day](round-58/pc-r58-walk-vet-lobby-front-day.jpg) | [Night](round-58/pc-r58-walk-vet-lobby-front-night.jpg) |
| Vet Lobby Front Desk | [Day](round-58/pc-r58-walk-vet-lobby-front-desk-day.jpg) | [Night](round-58/pc-r58-walk-vet-lobby-front-desk-night.jpg) |
| Vet Lobby Out | [Day](round-58/pc-r58-walk-vet-lobby-out-day.jpg) | [Night](round-58/pc-r58-walk-vet-lobby-out-night.jpg) |
| Vet Lobby Stairs | [Day](round-58/pc-r58-walk-vet-lobby-stairs-day.jpg) | [Night](round-58/pc-r58-walk-vet-lobby-stairs-night.jpg) |
| Vet Lobby Waiting | [Day](round-58/pc-r58-walk-vet-lobby-waiting-day.jpg) | [Night](round-58/pc-r58-walk-vet-lobby-waiting-night.jpg) |
| Vet Nurse Counter | [Day](round-58/pc-r58-walk-vet-nurse-counter-day.jpg) | [Night](round-58/pc-r58-walk-vet-nurse-counter-night.jpg) |
| Vet Stair Door | [Day](round-58/pc-r58-walk-vet-stair-door-day.jpg) | [Night](round-58/pc-r58-walk-vet-stair-door-night.jpg) |
| Vet Up Bear Back | [Day](round-58/pc-r58-walk-vet-up-bear-back-day.jpg) | [Night](round-58/pc-r58-walk-vet-up-bear-back-night.jpg) |
| Vet Up Equipment | [Day](round-58/pc-r58-walk-vet-up-equipment-day.jpg) | [Night](round-58/pc-r58-walk-vet-up-equipment-night.jpg) |
| Vet Up Exam Table | [Day](round-58/pc-r58-walk-vet-up-exam-table-day.jpg) | [Night](round-58/pc-r58-walk-vet-up-exam-table-night.jpg) |
| Vet Up Hallway | [Day](round-58/pc-r58-walk-vet-up-hallway-day.jpg) | [Night](round-58/pc-r58-walk-vet-up-hallway-night.jpg) |
| Vet Up Light | [Day](round-58/pc-r58-walk-vet-up-light-day.jpg) | [Night](round-58/pc-r58-walk-vet-up-light-night.jpg) |
| Vet Up Scale Front | [Day](round-58/pc-r58-walk-vet-up-scale-front-day.jpg) | [Night](round-58/pc-r58-walk-vet-up-scale-front-night.jpg) |
| Vet Up Side Exam | [Day](round-58/pc-r58-walk-vet-up-side-exam-day.jpg) | [Night](round-58/pc-r58-walk-vet-up-side-exam-night.jpg) |
| Vet Up Stair Top | [Day](round-58/pc-r58-walk-vet-up-stair-top-day.jpg) | [Night](round-58/pc-r58-walk-vet-up-stair-top-night.jpg) |
| Vet upstairs | [Day](round-58/pc-r58-walk-vet-upper-day.jpg) | [Night](round-58/pc-r58-walk-vet-upper-night.jpg) |
| Vet Upper Arrival | [Day](round-58/pc-r58-walk-vet-upper-arrival-day.jpg) | [Night](round-58/pc-r58-walk-vet-upper-arrival-night.jpg) |
| Vet Upper Bear | [Day](round-58/pc-r58-walk-vet-upper-bear-day.jpg) | [Night](round-58/pc-r58-walk-vet-upper-bear-night.jpg) |
| Vet Upper Ceiling | [Day](round-58/pc-r58-walk-vet-upper-ceiling-day.jpg) | [Night](round-58/pc-r58-walk-vet-upper-ceiling-night.jpg) |
| Vet Upper Small | [Day](round-58/pc-r58-walk-vet-upper-small-day.jpg) | [Night](round-58/pc-r58-walk-vet-upper-small-night.jpg) |
