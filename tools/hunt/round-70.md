# Cozy Town Bug Hunt · Round 70

Tested **2026120801**, `claude/hunt-fixes` at `a5435598`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, eligible job bookings, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 1 scuff · 0 not working.

## VERIFY

### r67 B01 · Claw win after spending the last 10 coins

Each setup started with 10 coins and used the native Play, Stop and Drop controls. The miss is the zero-balance control.

| Profile | Result | Zero-balance win | Zero-balance miss | Evidence |
| --- | --- | --- | --- | --- |
| PC · light | Pass | 2 results showed the note below the disabled control. | 1 result showed the note below the disabled control. | [PC](round-70/pc-r70-claw-last-coin-light-win-0.jpg) · [PC](round-70/pc-r70-claw-last-coin-light-win-1.jpg) · [PC](round-70/pc-r70-claw-last-coin-light-miss-2.jpg) |
| PC · dark | Pass | 2 results showed the note below the disabled control. | 1 result showed the note below the disabled control. | [PC](round-70/pc-r70-claw-last-coin-dark-win-0.jpg) · [PC](round-70/pc-r70-claw-last-coin-dark-win-1.jpg) · [PC](round-70/pc-r70-claw-last-coin-dark-miss-2.jpg) |
| iPad · light | Pass | 1 result showed the note below the disabled control. | 1 result showed the note below the disabled control. | [iPad](round-70/ipad-r70-claw-last-coin-light-win-0.jpg) · [iPad](round-70/ipad-r70-claw-last-coin-light-miss-2.jpg) |
| iPad · dark | Pass | 1 result showed the note below the disabled control. | 1 result showed the note below the disabled control. | [iPad](round-70/ipad-r70-claw-last-coin-dark-win-0.jpg) · [iPad](round-70/ipad-r70-claw-last-coin-dark-miss-2.jpg) |
| Sideways iPhone · light | Pass | 1 result showed the note below the disabled control. | 2 results showed the note below the disabled control. | [Sideways iPhone](round-70/iphone-r70-claw-last-coin-light-win-4.jpg) · [Sideways iPhone](round-70/iphone-r70-claw-last-coin-light-miss-1.jpg) |
| Sideways iPhone · dark | Pass | 1 result showed the note below the disabled control. | 1 result showed the note below the disabled control. | [Sideways iPhone](round-70/iphone-r70-claw-last-coin-dark-win-0.jpg) · [Sideways iPhone](round-70/iphone-r70-claw-last-coin-dark-miss-1.jpg) |

### r69 B01 · Prize cap across closing and the next morning

Each replay kept the first claw card open while the clock passed closing, midnight and opening. The initial save had ten wins on that game day.

| Profile | Result | At closing | At the next opening | Native Play control | Evidence |
| --- | --- | --- | --- | --- | --- |
| PC · light | Pass | The closed note appeared and Play was disabled. | Yesterday’s quota note cleared and Play turned on. | Started a try and charged 10 coins. | [PC](round-70/pc-r70-clawday-open-capped.jpg) · [PC](round-70/pc-r70-clawday-closed.jpg) · [PC](round-70/pc-r70-clawday-midnight.jpg) · [PC](round-70/pc-r70-clawday-at-opening.jpg) · [PC](round-70/pc-r70-clawday-morning-play.jpg) · [PC](round-70/pc-r70-clawday-morning-reopened.jpg) |
| iPad · dark | Pass | The closed note appeared and Play was disabled. | Yesterday’s quota note cleared and Play turned on. | Started a try and charged 10 coins. | [iPad](round-70/ipad-r70-clawday-open-capped.jpg) · [iPad](round-70/ipad-r70-clawday-closed.jpg) · [iPad](round-70/ipad-r70-clawday-midnight.jpg) · [iPad](round-70/ipad-r70-clawday-at-opening.jpg) · [iPad](round-70/ipad-r70-clawday-morning-play.jpg) · [iPad](round-70/ipad-r70-clawday-morning-reopened.jpg) |
| Sideways iPhone · dark | Pass | The closed note appeared and Play was disabled. | Yesterday’s quota note cleared and Play turned on. | Started a try and charged 10 coins. | [Sideways iPhone](round-70/iphone-r70-clawday-open-capped.jpg) · [Sideways iPhone](round-70/iphone-r70-clawday-closed.jpg) · [Sideways iPhone](round-70/iphone-r70-clawday-midnight.jpg) · [Sideways iPhone](round-70/iphone-r70-clawday-at-opening.jpg) · [Sideways iPhone](round-70/iphone-r70-clawday-morning-play.jpg) · [Sideways iPhone](round-70/iphone-r70-clawday-morning-reopened.jpg) |

The PC and sideways iPhone also replayed the boundary within one in-game minute after both 23:00 and 07:00. [PC](round-70/pc-r70-clawboundary-closed.jpg) · [PC](round-70/pc-r70-clawboundary-just-opened.jpg) · [PC](round-70/pc-r70-clawboundary-morning-play.jpg) · [Sideways iPhone](round-70/iphone-r70-clawboundary-closed.jpg) · [Sideways iPhone](round-70/iphone-r70-clawboundary-just-opened.jpg) · [Sideways iPhone](round-70/iphone-r70-clawboundary-morning-play.jpg)

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 6/6 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Big Sal voted out (not Mafia) · 👻 Round 2, night: Nonna Rosa was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-70/iphone-r70-mafia-1-Fern-result.jpg) · [iPad](round-70/ipad-r70-mafia-1-Pip-result.jpg) · [iPad](round-70/ipad-r70-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 9/9 logged body taps selected their targets. 👻 Round 1, night: Paulie Pasta was caught · 🗳️ Round 1, vote: Big Sal voted out (Mafia!) · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Nonna Rosa voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-70/iphone-r70-mafia-2-Fern-result.jpg) · [iPad](round-70/ipad-r70-mafia-2-Pip-result.jpg) · [iPad](round-70/ipad-r70-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Doctor | No | 🩺You are the Doctor!Each night, pick someone to protect (yourself too). |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-70/ipad-r70-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-70/iphone-r70-mafia-2-Fern-eyes.jpg) · [iPad](round-70/ipad-r70-mafia-1-Ash-ghost-vote.jpg) · [Sideways iPhone](round-70/iphone-r70-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-70/ipad-r70-mafia-1-Pip-night-body.jpg) · [iPad](round-70/ipad-r70-mafia-1-Pip-vote-body.jpg) · [iPad](round-70/ipad-r70-mafia-2-Ash-night-body.jpg) · [iPad](round-70/ipad-r70-mafia-2-Ash-vote-body.jpg) · [iPad](round-70/ipad-r70-mafia-2-Pip-night-body.jpg) · [iPad](round-70/ipad-r70-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-70/iphone-r70-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-70/iphone-r70-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-70/iphone-r70-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-70/iphone-r70-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The players used the door 31 action at the Apartments by the park before sitting at the Mafia table. [Sideways iPhone](round-70/iphone-r70-door31-player.jpg)

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Fire Station | Approached the truck, rang the bell, used the pretend fire-pole action and talked to Chief Sparky. Compared the watcher view. | [Sideways iPhone](round-70/iphone-r70-fire-native-engine.jpg) · [iPad](round-70/ipad-r70-fire-bell-watcher.jpg) · [Sideways iPhone](round-70/iphone-r70-fire-bell-player.jpg) · [Sideways iPhone](round-70/iphone-r70-fire-pole-feedback.jpg) · [iPad](round-70/ipad-r70-fire-pole-watcher.jpg) · [Sideways iPhone](round-70/iphone-r70-fire-chief-chat.jpg) |
| Pizzeria delivery | Took a booked order from Chef Blaze, looked up the destination on the phone and delivered a cheese pizza to flat 33 for 40 coins. | [Sideways iPhone](round-70/iphone-r70-pizza-picked-up.jpg) · [iPad](round-70/ipad-r70-pizza-held-watcher.jpg) · [Sideways iPhone](round-70/iphone-r70-pizza-job-phone.jpg) · [Sideways iPhone](round-70/iphone-job-pizza-r70-outside-door.jpg) · [Sideways iPhone](round-70/iphone-job-pizza-response-r70.jpg) · [Sideways iPhone](round-70/iphone-r70-pizza-wallet-after.jpg) |
| Daytime School | Started the math lesson at the teacher’s desk, checked pupil taps, graded all six papers and earned 210 coins. The watcher framed the teacher from the aisle. | [Sideways iPhone](round-70/iphone-r70-school-math-lesson-0.jpg) · [Sideways iPhone](round-70/iphone-r70-school-math-lesson-15.jpg) · [Sideways iPhone](round-70/iphone-r70-school-math-lesson-32.jpg) · [iPad](round-70/ipad-r70-school-math-outside-0.jpg) · [iPad](round-70/ipad-r70-school-math-outside-15.jpg) · [iPad](round-70/ipad-r70-school-math-outside-32.jpg) · [Sideways iPhone](round-70/iphone-r70-school-math-graded-0.jpg) · [Sideways iPhone](round-70/iphone-r70-school-math-graded-2.jpg) · [Sideways iPhone](round-70/iphone-r70-school-math-paid.jpg) |
| Beach bus | Seated both players on the bus and followed the outbound and return arrivals. | [iPad](round-70/ipad-r70-bus-beach-watches-board.jpg) · [iPad](round-70/ipad-r70-bus-park-watches-board.jpg) · [iPad](round-70/ipad-r70-bus-beach-window.jpg) · [iPad](round-70/ipad-r70-bus-park-window.jpg) · [Sideways iPhone](round-70/iphone-r70-bus-beach-window.jpg) · [Sideways iPhone](round-70/iphone-r70-bus-park-window.jpg) · [Sideways iPhone](round-70/iphone-r70-bus-beach-in-transit.jpg) · [Sideways iPhone](round-70/iphone-r70-bus-park-in-transit.jpg) · [iPad](round-70/ipad-r70-bus-beach-arrival.jpg) · [iPad](round-70/ipad-r70-bus-park-arrival.jpg) · [Sideways iPhone](round-70/iphone-r70-bus-beach-arrival.jpg) · [Sideways iPhone](round-70/iphone-r70-bus-park-arrival.jpg) |
| Beach camp | Built a campsite after dark in a fresh two-player replay, toasted a marshmallow and confirmed that the two sleepers took different berths. | [iPad](round-70/ipad-r70-camp-watches-built.jpg) · [iPad](round-70/ipad-r70-camp-marshmallow.jpg) · [iPad](round-70/ipad-r70-camp-berth-2.jpg) · [Sideways iPhone](round-70/iphone-r70-camp-berth-1.jpg) |
| Camp sunrise | Stayed in the tent into the next morning and checked both players’ wake-up state. | [iPad](round-70/ipad-r70-camp-sunrise-after-sleep.jpg) · [Sideways iPhone](round-70/iphone-r70-camp-sunrise-after-sleep.jpg) |
| Beach pier | Walked along the pier and used Look out to sea. | [iPad](round-70/ipad-r70-beach-pier-walker.jpg) · [Sideways iPhone](round-70/iphone-r70-beach-pier-look.jpg) |
| Velvet Room and Back Bar | Opened the bar menu and played the darts lanes with a watcher. | [Sideways iPhone](round-70/iphone-r70-velvet-dance-availability.jpg) · [Sideways iPhone](round-70/iphone-r70-bar-menu47.jpg) · [Sideways iPhone](round-70/iphone-r70-bar-order47.jpg) · [iPad](round-70/ipad-r70-bar-serve-watcher47.jpg) · [Sideways iPhone](round-70/iphone-r70-darts-coolmath-finish.jpg) · [iPad](round-70/ipad-r70-darts-coolmath-watcher.jpg) |

This build offers the Dance! interaction on a home disco floor and puts the claw machine in the Toy Store. The Velvet Room visit covered the Mafia table, bar and darts. [js/09-mainloop.js](https://github.com/cute-games/cozy-town/blob/a5435598ea341dd87b6e8b439195ac9773dfc584/js/09-mainloop.js#L751)
| Pets, phone and dance | Used pet care and opened Map, Contacts, Messages and Vet. The watcher saw the phone-use pose and phone badge. Played the home duet to the results on both profiles. | [Sideways iPhone](round-70/iphone-r70-pet-care-action.jpg) · [iPad](round-70/ipad-r70-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-70/iphone-r70-phone-map-iphone.jpg) · [iPad](round-70/ipad-r70-dance-duet-active.jpg) · [iPad](round-70/ipad-r70-dance-duet-result.jpg) · [Sideways iPhone](round-70/iphone-r70-dance-duet-active.jpg) · [Sideways iPhone](round-70/iphone-r70-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 4.7 m. The watcher saw alternating arm and leg swing with peaks of 0.40 and 0.50 radians, and 3.3 cm of body-height travel. The avatar turned with the player and kept swinging its arms and legs after the turn. [View](round-70/r70-side-player-iphone.webm) · [iPad](round-70/ipad-r70-r38-side-player-iphone-00.jpg) · [iPad](round-70/ipad-r70-r38-side-player-iphone-04.jpg) · [iPad](round-70/ipad-r70-r38-side-player-iphone-08.jpg) · [iPad](round-70/ipad-r70-r38-side-player-iphone-12.jpg) · [iPad](round-70/ipad-r70-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | School, Math and History homework at the teacher’s desk (0.00, −3.65) | Open Answer key while grading. The 15 px green answers on mint chips measure 3.25:1 contrast, below the 4.5:1 target for this text size. Math and History reproduced across both theme settings on sideways iPhone. The iPad Math replay measured the same colours. Marking controls stayed reachable. | [Sideways iPhone](round-70/iphone-r70-school-answer-key-math-dark.jpg) · [Sideways iPhone](round-70/iphone-r70-school-answer-key-history-light.jpg) · [iPad](round-70/ipad-r70-school-answer-key-math-light.jpg) |

## Suggested fix order

1. **B01.** Darken the answer text in .tkey and preserve the mint chip and key icon. The answer values come from tcPaper. [css/style-1.css](https://github.com/cute-games/cozy-town/blob/a5435598ea341dd87b6e8b439195ac9773dfc584/css/style-1.css#L434) · [js/07-designer.js](https://github.com/cute-games/cozy-town/blob/a5435598ea341dd87b6e8b439195ac9773dfc584/js/07-designer.js#L846)

## Self-review

- Six isolated profiles used the game’s normal presence receiver with a local relay. Mafia cameras drew on demand so the six clients could share the host. The game timers used elapsed time. The lag pass used a separate continuously rendered client.
- Follow-up local replays checked interactions when the initial scripted route selected the wrong target or missed a control. The evidence records which controls and views completed.
- Repeated three PC outdoor samples after the other browser clients closed. Pizzeria entrance 0.29 → 1.45 FPS, school approach 0.54 → 1.11 FPS, park stop 0.33 → 1.41 FPS. The change reflects contention on the software-rendering host. The triangle and draw tables record scene cost.
- The six-client run captured no browser console errors.
- The claw balance matrix used a zero-coin win and a zero-coin loss on every device and theme. The reason had to be below the disabled control and fully inside the viewport. The overnight replay kept the card open through both hours changes and used the newly enabled button to confirm the next try.
- The renderer section includes Fire Station and Pizzeria fixture measurements and beach scenery costs. Those areas already have separate culling findings. [Round 36](round-36.md) · [Round 24](round-24.md)
- Repeated the homework colour measurement after a fresh daytime lesson in a second subject and theme. Compared the rendered text and chip colours and tapped marking controls to check that this was a contrast issue. [Older homework result layout](round-02.md)
- Followed up the Fire Station ladder seam with side and oblique views. The outline sits against the truck silhouette in both profiles, so the small modelling seam stayed outside the count. [Side view](round-70/pc-r70-fire-truck-ladder-gap-side.jpg) · [Oblique view](round-70/ipad-r70-fire-truck-ladder-gap-oblique.jpg)
- The first beach route arrived while the photographer’s fixture campsite was shared at the beach. The action correctly offered Sleep rather than Build. A fresh pair confirmed no campsite at baseline, then used Build, Toast, both berths and the return bus. [Shared campsite](round-70/ipad-r70-camp-watches-built.jpg)
- The park stop and bus window were the largest outdoor samples, consistent with earlier park-stop measurements. [Round 40](round-40.md) · [Round 64](round-64.md)

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Fire Station Pavement To Bay | PC | 0.4 | 7.55 | 3 | 206,418 | 149 | 36 | [View](round-70/pc-perf-r70-fire-station-pavement-to-bay-day.jpg) |
| Fire Engine Window Front | PC | 0.8 | 6.27 | 5 | 3,844 | 29 | 38 | [View](round-70/pc-perf-r70-fire-engine-window-front-day.jpg) |
| Fire Station Bell Side | PC | 1.79 | 5.02 | 9 | 1,470 | 11 | 38 | [View](round-70/pc-perf-r70-fire-station-bell-side-day.jpg) |
| Pizzeria Doorway From West | PC | 0.29 | 6.95 | 2 | 112,324 | 50 | 43 | [View](round-70/pc-perf-r70-pizzeria-doorway-from-west-day.jpg) |
| Pizzeria Counter Reverse | PC | 2.14 | 5.13 | 11 | 3,176 | 28 | 46 | [View](round-70/pc-perf-r70-pizzeria-counter-reverse-day.jpg) |
| School Front West | PC | 0.54 | 5.52 | 3 | 254,964 | 135 | 55 | [View](round-70/pc-perf-r70-school-front-west-day.jpg) |
| School Hall Cross View | PC | 2.08 | 5.28 | 11 | 5,990 | 33 | 63 | [View](round-70/pc-perf-r70-school-hall-cross-view-day.jpg) |
| Classroom Math Last Seat | PC | 2.62 | 5.35 | 14 | 2,992 | 18 | 69 | [View](round-70/pc-perf-r70-classroom-math-last-seat-day.jpg) |
| Classroom English Low Desks | PC | 1.45 | 5.53 | 8 | 5,076 | 18 | 74 | [View](round-70/pc-perf-r70-classroom-english-low-desks-day.jpg) |
| Bus Park Stop Road View | PC | 0.33 | 9.12 | 3 | 335,493 | 282 | 80 | [View](round-70/pc-perf-r70-bus-park-stop-road-view-day.jpg) |
| Beach Camp Tent Front | PC | 1.88 | 5.32 | 10 | 23,770 | 31 | 82 | [View](round-70/pc-perf-r70-beach-camp-tent-front-day.jpg) |
| Beach Pier Boardwalk Start | PC | 2.87 | 5.23 | 15 | 17,888 | 43 | 82 | [View](round-70/pc-perf-r70-beach-pier-boardwalk-start-day.jpg) |
| Club Velvet Door Table | PC | 0.98 | 5.10 | 5 | 36,362 | 376 | 95 | [View](round-70/pc-perf-r70-club-velvet-door-table-day.jpg) |
| Fire Engine Low Corner | iPad | 1.97 | 5.07 | 10 | 2,570 | 16 | 28 | [View](round-70/ipad-perf-r70-fire-engine-low-corner-night.jpg) |
| Fire Station Pole And Lockers | iPad | 3.14 | 5.10 | 16 | 2,026 | 11 | 28 | [View](round-70/ipad-perf-r70-fire-station-pole-and-lockers-night.jpg) |
| Pizzeria Oven Low | iPad | 2.29 | 5.23 | 12 | 1,864 | 14 | 29 | [View](round-70/ipad-perf-r70-pizzeria-oven-low-night.jpg) |
| Pizzeria Table From Door | iPad | 3.21 | 5.30 | 17 | 3,330 | 15 | 30 | [View](round-70/ipad-perf-r70-pizzeria-table-from-door-night.jpg) |
| School Front East | iPad | 0.52 | 7.75 | 4 | 164,747 | 77 | 34 | [View](round-70/ipad-perf-r70-school-front-east-day.jpg) |
| School Hall Doors | iPad | 1.78 | 5.07 | 9 | 4,366 | 16 | 40 | [View](round-70/ipad-perf-r70-school-hall-doors-day.jpg) |
| Classroom Math Front Corner | iPad | 1.79 | 5.58 | 10 | 3,870 | 15 | 44 | [View](round-70/ipad-perf-r70-classroom-math-front-corner-day.jpg) |
| Classroom History Side Map | iPad | 1.74 | 5.18 | 9 | 2,456 | 13 | 48 | [View](round-70/ipad-perf-r70-classroom-history-side-map-day.jpg) |
| Bus Beach Shelter Back | iPad | 1.28 | 5.47 | 7 | 16,956 | 22 | 49 | [View](round-70/ipad-perf-r70-bus-beach-shelter-back-night.jpg) |
| Beach Camp Fire Side | iPad | 1.59 | 5.02 | 8 | 38,233 | 86 | 55 | [View](round-70/ipad-perf-r70-beach-camp-fire-side-night.jpg) |
| Beach Pier Low Rail | iPad | 1.5 | 5.98 | 9 | 16,238 | 45 | 55 | [View](round-70/ipad-perf-r70-beach-pier-low-rail-night.jpg) |
| Club Back Bar Aisle | iPad | 1.44 | 5.57 | 8 | 25,564 | 91 | 68 | [View](round-70/ipad-perf-r70-club-back-bar-aisle-night.jpg) |
| Fire Engine Side Down Aisle | Sideways iPhone | 4.16 | 5.05 | 21 | 2,402 | 15 | 29 | [View](round-70/iphone-perf-r70-fire-engine-side-down-aisle-night.jpg) |
| Fire Station Bay Door | Sideways iPhone | 6.6 | 5.30 | 35 | 468 | 11 | 29 | [View](round-70/iphone-perf-r70-fire-station-bay-door-night.jpg) |
| Pizzeria Low Door Exit | Sideways iPhone | 5.88 | 5.10 | 30 | 596 | 13 | 30 | [View](round-70/iphone-perf-r70-pizzeria-low-door-exit-night.jpg) |
| Pizzeria Props Through Window | Sideways iPhone | 4.22 | 5.22 | 22 | 4,192 | 14 | 30 | [View](round-70/iphone-perf-r70-pizzeria-props-through-window-night.jpg) |
| School Hall Low Trophies | Sideways iPhone | 3.68 | 5.17 | 19 | 5,928 | 28 | 33 | [View](round-70/iphone-perf-r70-school-hall-low-trophies-day.jpg) |
| Classroom English Board | Sideways iPhone | 4.89 | 5.12 | 25 | 1,420 | 16 | 38 | [View](round-70/iphone-perf-r70-classroom-english-board-day.jpg) |
| Classroom History Hall Door | Sideways iPhone | 4.19 | 5.02 | 21 | 2,592 | 14 | 40 | [View](round-70/iphone-perf-r70-classroom-history-hall-door-day.jpg) |
| Bus Park Pole Side | Sideways iPhone | 0.46 | 6.57 | 3 | 345,639 | 230 | 66 | [View](round-70/iphone-perf-r70-bus-park-pole-side-night.jpg) |
| Bus Beach Access Planks | Sideways iPhone | 3.37 | 5.05 | 17 | 24,066 | 38 | 68 | [View](round-70/iphone-perf-r70-bus-beach-access-planks-night.jpg) |
| Beach Camp Tent Flap Low | Sideways iPhone | 3.37 | 5.05 | 17 | 20,654 | 34 | 68 | [View](round-70/iphone-perf-r70-beach-camp-tent-flap-low-night.jpg) |
| Beach Camp From Return Path | Sideways iPhone | 3.33 | 5.10 | 17 | 28,160 | 50 | 72 | [View](round-70/iphone-perf-r70-beach-camp-from-return-path-night.jpg) |
| Beach Surf From Sand | Sideways iPhone | 4.65 | 5.17 | 24 | 17,872 | 40 | 72 | [View](round-70/iphone-perf-r70-beach-surf-from-sand-night.jpg) |
| Club Darts Near Return | Sideways iPhone | 2.14 | 5.13 | 11 | 4,610 | 43 | 77 | [View](round-70/iphone-perf-r70-club-darts-near-return-night.jpg) |
| Bus Window Before Leaving | Sideways iPhone | 0.32 | 9.43 | 3 | 309,993 | 275 | 74 | [View](round-70/iphone-perf-r70-bus-window-before-leaving-day.jpg) |
| Pizzeria Doorway From West Single Client | PC | 1.45 | 5.52 | 8 | 111,604 | 62 | 33 | [View](round-70/pc-perf-r70-pizzeria-doorway-from-west-single-client-day.jpg) |
| School Front West Single Client | PC | 1.11 | 5.40 | 6 | 253,184 | 145 | 42 | [View](round-70/pc-perf-r70-school-front-west-single-client-day.jpg) |
| Bus Park Stop Road View Single Client | PC | 1.41 | 5.68 | 8 | 333,245 | 272 | 49 | [View](round-70/pc-perf-r70-bus-park-stop-road-view-single-client-day.jpg) |
| Toys Claw Aisle | PC | 2.36 | 5.50 | 13 | 11,566 | 62 | 53 | [View](round-70/pc-perf-r70-toys-claw-aisle-day.jpg) |
| Toys Claw Aiming | PC | 2.72 | 5.15 | 14 | 12,214 | 62 | 53 | [View](round-70/pc-perf-r70-toys-claw-aiming-day.jpg) |
| Home Dance Floor | Sideways iPhone | 9.9 | 5.05 | 50 | 5,464 | 60 | 34 | [View](round-70/iphone-perf-r70-home-dance-floor-day.jpg) |

The largest camera sample was **Bus Park Pole Side** on Sideways iPhone, with **345,639 triangles and 230 draws**. [Heaviest view](round-70/iphone-perf-r70-bus-park-pole-side-night.jpg)

The three slowest software-rendered samples were Pizzeria Doorway From West (PC, 0.29 FPS), Bus Window Before Leaving (Sideways iPhone, 0.32 FPS), Bus Park Stop Road View (PC, 0.33 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 381,285 from city, 44,116 from hills and far trees, 18,788 from Tree Park, 12,133 from holiday decorations and Santa. The main frustum included about 209,414 shadow-caster triangles. Its 7 glow or transparent meshes contributed about 844 triangles.

The largest draw-call sample was Club Velvet Door Table on PC at 376 calls. Its active lights were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight, with about 12,620 main-frustum shadow-caster triangles. [Most draws](round-70/pc-perf-r70-club-velvet-door-table-day.jpg)

### Geometry candidates

- **Fire Station.** Compare lower segment counts on the small locker helmets, pole ring and concealed hubs. Trim overlapping inner window and cab pieces while keeping the truck outline and tyre profile.
- **Pizzeria.** Keep the oven opening and glaze. Merge trim behind counters and remove concealed contact faces. Candidates on distant display toppings and the small wheel caps should be compared at player height.
- **School.** Split static shell and desk geometry by classroom and row. Retain the desk height, pupil silhouettes and paper planes. Small repeated fixtures or faces hidden under desktops can be simplified independently.
- **Beach, bus and campsite.** Keep the parked bus canopy and silhouette. Test shorter subdivisions on far trees, tent pegs, wheel hubs and concealed joins between boardwalk sections. Preserve the fire and fading bus screens.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh only. Matching rows can refer to the same set of copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Fire Station Pavement To Bay · PC · 206,418 triangles</summary>

View `city` (-55.60, -28.95) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 101,508 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-70/pc-perf-r70-fire-station-pavement-to-bay-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 18,802 | 1 | 18,802 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 5,844 | 1 | 5,844 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.65 × 32.70 | 5,376 | 1 | 5,376 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.01 × 5.74 × 32.64 | 5,308 | 1 | 5,308 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Fire Engine Window Front · PC · 3,844 triangles</summary>

View `fire` (-2.95, 3.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,012 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-fire-engine-window-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,448 | 1 | 1,448 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 816 | 1 | 816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.54 × 0.75 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chief Sparky / buildActors · baked mesh | 0.63 × 0.51 × 0.72 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFireStation / fireTruck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Chief Sparky / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Fire Station Bell Side · PC · 1,470 triangles</summary>

View `fire` (0.75, -1.85) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,620 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-fire-station-bell-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 696 | 1 | 696 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 340 | 1 | 340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | fire root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pizzeria Doorway From West · PC · 112,324 triangles</summary>

View `city` (55.80, 7.36) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 87,589 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-pizzeria-doorway-from-west-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,111 | 1 | 18,111 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,111 | 1 | 18,111 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,776 | 1 | 7,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,660 | 1 | 7,660 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 7,572 | 1 | 7,572 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 6,742 | 1 | 6,742 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 6,718 | 1 | 6,718 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 43.60 × 7.28 × 32.05 | 5,693 | 1 | 5,693 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 30.03 × 7.35 × 32.01 | 5,431 | 1 | 5,431 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 92.30 × 8.33 × 84.33 | 5,402 | 1 | 5,402 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pizzeria Counter Reverse · PC · 3,176 triangles</summary>

View `pizza` (2.29, -1.02) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-pizzeria-counter-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,000 | 1 | 1,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>School Front West · PC · 254,964 triangles</summary>

View `city` (-28.60, -57.21) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 154,578 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-school-front-west-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School Hall Cross View · PC · 5,990 triangles</summary>

View `school` (-4.45, 1.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,748 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-school-hall-cross-view-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Maple / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Classroom Math Last Seat · PC · 2,992 triangles</summary>

View `cl_math` (-4.07, 2.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,308 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-classroom-math-last-seat-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 1,128 | 1 | 1,128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Classroom English Low Desks · PC · 5,076 triangles</summary>

View `cl_english` (-0.70, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,360 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-classroom-english-low-desks-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Bus Park Stop Road View · PC · 335,493 triangles</summary>

View `city` (-15.32, 4.73) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 213,665 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-bus-park-stop-road-view-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,082 | 1 | 12,082 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,808 | 1 | 8,808 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach Camp Tent Front · PC · 23,770 triangles</summary>

View `beach` (-24.12, 8.78) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,442 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-70/pc-perf-r70-beach-camp-tent-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 165.59 × 21.77 × 469.33 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 164.68 × 21.40 × 467.56 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / busStopBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / busStopBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / busStopBeach, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / busStopBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Boardwalk Start · PC · 17,888 triangles</summary>

View `beach` (10.20, -14.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-70/pc-perf-r70-beach-pier-boardwalk-start-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 165.59 × 21.77 × 469.33 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 164.68 × 21.40 × 467.56 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 940 | 1 | 940 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 7 · baked mesh | 38.35 × 11.93 × 18.52 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 6 · baked mesh | 33.99 × 12.34 × 17.44 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 9 · baked mesh | 33.04 × 11.43 × 18.29 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 5 · baked mesh | 25.34 × 10.60 × 16.89 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Velvet Door Table · PC · 36,362 triangles</summary>

View `mafia` (0.68, 2.32) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,620 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-70/pc-perf-r70-club-velvet-door-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Fire Engine Low Corner · iPad · 2,570 triangles</summary>

View `fire` (-1.10, 1.98) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,940 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/ipad-perf-r70-fire-engine-low-corner-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,244 | 1 | 1,244 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 572 | 1 | 572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Station Pole And Lockers · iPad · 2,026 triangles</summary>

View `fire` (2.45, 0.95) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,620 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/ipad-perf-r70-fire-station-pole-and-lockers-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 588 | 1 | 588 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | fire root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pizzeria Oven Low · iPad · 1,864 triangles</summary>

View `pizza` (3.24, -1.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/ipad-perf-r70-pizzeria-oven-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 940 | 1 | 940 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 340 | 1 | 340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizzeria Table From Door · iPad · 3,330 triangles</summary>

View `pizza` (-0.80, 2.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/ipad-perf-r70-pizzeria-table-from-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,816 | 1 | 1,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 928 | 1 | 928 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>School Front East · iPad · 164,747 triangles</summary>

View `city` (-21.87, -56.78) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 95,790 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/ipad-perf-r70-school-front-east-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Hall Doors · iPad · 4,366 triangles</summary>

View `school` (0.40, -0.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,776 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/ipad-perf-r70-school-hall-doors-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | school root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Classroom Math Front Corner · iPad · 3,870 triangles</summary>

View `cl_math` (3.24, -1.86) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,284 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/ipad-perf-r70-classroom-math-front-corner-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 2,116 | 1 | 2,116 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 800 | 1 | 800 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildClassrooms, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Classroom History Side Map · iPad · 2,456 triangles</summary>

View `cl_history` (0.48, 0.88) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,638 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/ipad-perf-r70-classroom-history-side-map-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 1,016 | 1 | 1,016 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 644 | 1 | 644 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | cl_history root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Bus Beach Shelter Back · iPad · 16,956 triangles</summary>

View `beach` (-24.65, -2.16) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,698 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-70/ipad-perf-r70-bus-beach-shelter-back-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busRideFx, batch 4 · baked mesh outline | 168.46 × 24.09 × 469.71 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busRideFx, batch 4 · baked mesh | 167.55 × 23.71 × 467.94 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBus / busRideFx, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,280 | 1 | 2,280 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBus / busRideFx, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,280 | 1 | 2,280 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBus / busRideFx, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBus / busRideFx, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBus / busRideFx, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBus / busRideFx, batch 13 · baked mesh | 4.21 × 0.28 × 1.77 | 98 | 1 | 98 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Camp Fire Side · iPad · 38,233 triangles</summary>

View `beach` (-23.55, 3.89) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 16,112 shadow-caster triangles. 5 transparent or glow meshes with 36 triangles. [Screenshot](round-70/ipad-perf-r70-beach-camp-fire-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 168.46 × 24.09 × 469.71 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 167.55 × 23.71 × 467.94 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 4,704 | 1 | 4,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / busStopBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 4,624 | 1 | 4,624 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / busStopBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,236 | 1 | 1,236 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / busStopBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,124 | 1 | 1,124 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 14.58 × 5.21 × 15.83 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Low Rail · iPad · 16,238 triangles</summary>

View `beach` (19.74, -15.08) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,354 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-70/ipad-perf-r70-beach-pier-low-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 168.46 × 24.09 × 469.71 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 167.55 × 23.71 × 467.94 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach, batch 10 · baked mesh | 39.25 × 10.33 × 17.47 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 9 · baked mesh | 31.04 × 10.75 × 17.28 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 8 · baked mesh | 24.38 × 9.90 × 16.73 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Back Bar Aisle · iPad · 25,564 triangles</summary>

View `mafia` (8.90, 0.88) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-70/ipad-perf-r70-club-back-bar-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 7,384 | 1 | 7,384 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 5,506 | 1 | 5,506 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Fire Engine Side Down Aisle · Sideways iPhone · 2,402 triangles</summary>

View `fire` (-0.72, -1.34) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/iphone-perf-r70-fire-engine-side-down-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,244 | 1 | 1,244 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 572 | 1 | 572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Station Bay Door · Sideways iPhone · 468 triangles</summary>

View `fire` (0.64, 1.84) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/iphone-perf-r70-fire-station-bay-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildFireStation / fireTruck, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 10 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pizzeria Low Door Exit · Sideways iPhone · 596 triangles</summary>

View `pizza` (1.18, 2.73) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/iphone-perf-r70-pizzeria-low-door-exit-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Pizzeria Props Through Window · Sideways iPhone · 4,192 triangles</summary>

View `pizza` (3.55, 3.03) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/iphone-perf-r70-pizzeria-props-through-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,284 | 1 | 2,284 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,324 | 1 | 1,324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>School Hall Low Trophies · Sideways iPhone · 5,928 triangles</summary>

View `school` (3.80, 0.66) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,876 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/iphone-perf-r70-school-hall-low-trophies-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Maple / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Classroom English Board · Sideways iPhone · 1,420 triangles</summary>

View `cl_english` (1.97, -1.58) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,232 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/iphone-perf-r70-classroom-english-board-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 284 | 1 | 284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Classroom History Hall Door · Sideways iPhone · 2,592 triangles</summary>

View `cl_history` (-1.08, -1.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,662 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/iphone-perf-r70-classroom-history-hall-door-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 998 | 1 | 998 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 766 | 1 | 766 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Bus Park Pole Side · Sideways iPhone · 345,639 triangles</summary>

View `city` (-18.47, 6.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 209,414 shadow-caster triangles. 7 transparent or glow meshes with 844 triangles. [Screenshot](round-70/iphone-perf-r70-bus-park-pole-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,000 | 1 | 11,000 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,532 | 1 | 10,532 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,782 | 1 | 9,782 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bus Beach Access Planks · Sideways iPhone · 24,066 triangles</summary>

View `beach` (-26.49, 1.49) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,596 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-70/iphone-perf-r70-bus-beach-access-planks-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busRideFx, batch 4 · baked mesh outline | 177.48 × 22.18 × 485.40 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busRideFx, batch 4 · baked mesh | 176.57 × 21.81 × 483.62 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBus / busRideFx, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBus / busRideFx, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBus / busRideFx, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBus / busRideFx, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBus / busRideFx, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 952 | 1 | 952 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBus / busRideFx, batch 6 · baked mesh | 33.06 × 10.73 × 15.42 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBus / busRideFx, batch 8 · baked mesh | 23.51 × 9.93 × 14.73 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Camp Tent Flap Low · Sideways iPhone · 20,654 triangles</summary>

View `beach` (-23.35, 6.43) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,534 shadow-caster triangles. 2 transparent or glow meshes with 6 triangles. [Screenshot](round-70/iphone-perf-r70-beach-camp-tent-flap-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 177.48 × 22.18 × 485.40 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 176.57 × 21.81 × 483.62 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / busStopBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 1,766 | 1 | 1,766 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 1,760 | 1 | 1,760 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / busStopBeach, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / busStopBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Camp From Return Path · Sideways iPhone · 28,160 triangles</summary>

View `beach` (-23.90, 2.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,306 shadow-caster triangles. 5 transparent or glow meshes with 36 triangles. [Screenshot](round-70/iphone-perf-r70-beach-camp-from-return-path-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 4,832 | 1 | 4,832 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 177.48 × 22.18 × 485.40 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 4 · baked mesh | 176.57 × 21.81 × 483.62 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / busStopBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 4,752 | 1 | 4,752 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 1,284 | 1 | 1,284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / busStopBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 1,280 | 1 | 1,280 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / busStopBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 1,172 | 1 | 1,172 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / busStopBeach, batch 19 · baked mesh | 0.62 × 0.56 × 0.71 | 702 | 1 | 702 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Beach Surf From Sand · Sideways iPhone · 17,872 triangles</summary>

View `beach` (1.88, -9.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,660 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-70/iphone-perf-r70-beach-surf-from-sand-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 177.48 × 22.18 × 485.40 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 176.57 × 21.81 × 483.62 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,300 | 1 | 1,300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 868 | 1 | 868 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 10 · baked mesh | 41.08 × 11.79 × 16.65 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach, batch 6 · baked mesh | 33.06 × 10.73 × 15.42 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach, batch 8 · baked mesh | 23.51 × 9.93 × 14.73 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts Near Return · Sideways iPhone · 4,610 triangles</summary>

View `mafia` (9.59, -5.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,952 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-70/iphone-perf-r70-club-darts-near-return-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 1 · Sphere | 0.84 × 0.42 × 0.84 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh outline | 0.63 × 0.28 × 0.63 | 248 | 1 | 248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.60 × 0.27 × 0.60 | 248 | 1 | 248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bus Window Before Leaving · Sideways iPhone · 309,993 triangles</summary>

View `city` (-17.75, 2.78) at 10:54. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 203,634 shadow-caster triangles. 18 transparent or glow meshes with 686 triangles. [Screenshot](round-70/iphone-perf-r70-bus-window-before-leaving-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,300 | 1 | 10,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pizzeria Doorway From West Single Client · PC · 111,604 triangles</summary>

View `city` (55.80, 7.36) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 88,117 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-pizzeria-doorway-from-west-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,111 | 1 | 18,111 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,111 | 1 | 18,111 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,776 | 1 | 7,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,660 | 1 | 7,660 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 7,572 | 1 | 7,572 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 6,742 | 1 | 6,742 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 6,718 | 1 | 6,718 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 43.60 × 7.28 × 32.05 | 5,693 | 1 | 5,693 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 30.03 × 7.35 × 32.01 | 5,431 | 1 | 5,431 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 92.30 × 8.33 × 84.33 | 5,402 | 1 | 5,402 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>School Front West Single Client · PC · 253,184 triangles</summary>

View `city` (-28.60, -57.21) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 154,570 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-school-front-west-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bus Park Stop Road View Single Client · PC · 333,245 triangles</summary>

View `city` (-15.32, 4.73) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 213,333 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-bus-park-stop-road-view-single-client-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,082 | 1 | 12,082 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,808 | 1 | 8,808 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Toys Claw Aisle · PC · 11,566 triangles</summary>

View `toys` (-3.59, -1.80) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,170 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-toys-claw-aisle-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Toys Claw Aiming · PC · 12,214 triangles</summary>

View `toys` (-3.45, -1.75) at 12:16. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,018 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-70/pc-perf-r70-toys-claw-aiming-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / clawAdd, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / clawAdd, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Home Dance Floor · Sideways iPhone · 5,464 triangles</summary>

View `home` (0.00, 1.45) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,330 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-70/iphone-perf-r70-home-dance-floor-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / dnLaneDraw, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / dnLaneDraw, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / dnLaneDraw, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / dnLaneDraw, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

38 day views and 38 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Beach Camp Fire Side | [Day](round-70/pc-r70-walk-beach-camp-fire-side-day.jpg) | [Night](round-70/pc-r70-walk-beach-camp-fire-side-night.jpg) |
| Beach Camp From Return Path | [Day](round-70/pc-r70-walk-beach-camp-from-return-path-day.jpg) | [Night](round-70/pc-r70-walk-beach-camp-from-return-path-night.jpg) |
| Beach Camp Tent Flap Low | [Day](round-70/pc-r70-walk-beach-camp-tent-flap-low-day.jpg) | [Night](round-70/pc-r70-walk-beach-camp-tent-flap-low-night.jpg) |
| Beach Camp Tent Front | [Day](round-70/pc-r70-walk-beach-camp-tent-front-day.jpg) | [Night](round-70/pc-r70-walk-beach-camp-tent-front-night.jpg) |
| Beach Pier Boardwalk Start | [Day](round-70/pc-r70-walk-beach-pier-boardwalk-start-day.jpg) | [Night](round-70/pc-r70-walk-beach-pier-boardwalk-start-night.jpg) |
| Beach Pier Low Rail | [Day](round-70/pc-r70-walk-beach-pier-low-rail-day.jpg) | [Night](round-70/pc-r70-walk-beach-pier-low-rail-night.jpg) |
| Beach Surf From Sand | [Day](round-70/pc-r70-walk-beach-surf-from-sand-day.jpg) | [Night](round-70/pc-r70-walk-beach-surf-from-sand-night.jpg) |
| Bus Beach Access Planks | [Day](round-70/pc-r70-walk-bus-beach-access-planks-day.jpg) | [Night](round-70/pc-r70-walk-bus-beach-access-planks-night.jpg) |
| Bus Beach Shelter Back | [Day](round-70/pc-r70-walk-bus-beach-shelter-back-day.jpg) | [Night](round-70/pc-r70-walk-bus-beach-shelter-back-night.jpg) |
| Bus Park Pole Side | [Day](round-70/pc-r70-walk-bus-park-pole-side-day.jpg) | [Night](round-70/pc-r70-walk-bus-park-pole-side-night.jpg) |
| Bus Park Stop Road View | [Day](round-70/pc-r70-walk-bus-park-stop-road-view-day.jpg) | [Night](round-70/pc-r70-walk-bus-park-stop-road-view-night.jpg) |
| Classroom English Board | [Day](round-70/pc-r70-walk-classroom-english-board-day.jpg) | [Night](round-70/pc-r70-walk-classroom-english-board-night.jpg) |
| Classroom English Low Desks | [Day](round-70/pc-r70-walk-classroom-english-low-desks-day.jpg) | [Night](round-70/pc-r70-walk-classroom-english-low-desks-night.jpg) |
| Classroom History Hall Door | [Day](round-70/pc-r70-walk-classroom-history-hall-door-day.jpg) | [Night](round-70/pc-r70-walk-classroom-history-hall-door-night.jpg) |
| Classroom History Side Map | [Day](round-70/pc-r70-walk-classroom-history-side-map-day.jpg) | [Night](round-70/pc-r70-walk-classroom-history-side-map-night.jpg) |
| Classroom Math Front Corner | [Day](round-70/pc-r70-walk-classroom-math-front-corner-day.jpg) | [Night](round-70/pc-r70-walk-classroom-math-front-corner-night.jpg) |
| Classroom Math Last Seat | [Day](round-70/pc-r70-walk-classroom-math-last-seat-day.jpg) | [Night](round-70/pc-r70-walk-classroom-math-last-seat-night.jpg) |
| Club Back Bar Aisle | [Day](round-70/pc-r70-walk-club-back-bar-aisle-day.jpg) | [Night](round-70/pc-r70-walk-club-back-bar-aisle-night.jpg) |
| Club Darts Near Return | [Day](round-70/pc-r70-walk-club-darts-near-return-day.jpg) | [Night](round-70/pc-r70-walk-club-darts-near-return-night.jpg) |
| Club Velvet Door Table | [Day](round-70/pc-r70-walk-club-velvet-door-table-day.jpg) | [Night](round-70/pc-r70-walk-club-velvet-door-table-night.jpg) |
| Fire Engine Low Corner | [Day](round-70/pc-r70-walk-fire-engine-low-corner-day.jpg) | [Night](round-70/pc-r70-walk-fire-engine-low-corner-night.jpg) |
| Fire Engine Side Down Aisle | [Day](round-70/pc-r70-walk-fire-engine-side-down-aisle-day.jpg) | [Night](round-70/pc-r70-walk-fire-engine-side-down-aisle-night.jpg) |
| Fire Engine Window Front | [Day](round-70/pc-r70-walk-fire-engine-window-front-day.jpg) | [Night](round-70/pc-r70-walk-fire-engine-window-front-night.jpg) |
| Fire Station Bay Door | [Day](round-70/pc-r70-walk-fire-station-bay-door-day.jpg) | [Night](round-70/pc-r70-walk-fire-station-bay-door-night.jpg) |
| Fire Station Bell Side | [Day](round-70/pc-r70-walk-fire-station-bell-side-day.jpg) | [Night](round-70/pc-r70-walk-fire-station-bell-side-night.jpg) |
| Fire Station Pavement To Bay | [Day](round-70/pc-r70-walk-fire-station-pavement-to-bay-day.jpg) | [Night](round-70/pc-r70-walk-fire-station-pavement-to-bay-night.jpg) |
| Fire Station Pole And Lockers | [Day](round-70/pc-r70-walk-fire-station-pole-and-lockers-day.jpg) | [Night](round-70/pc-r70-walk-fire-station-pole-and-lockers-night.jpg) |
| Pizzeria Counter Reverse | [Day](round-70/pc-r70-walk-pizzeria-counter-reverse-day.jpg) | [Night](round-70/pc-r70-walk-pizzeria-counter-reverse-night.jpg) |
| Pizzeria Doorway From West | [Day](round-70/pc-r70-walk-pizzeria-doorway-from-west-day.jpg) | [Night](round-70/pc-r70-walk-pizzeria-doorway-from-west-night.jpg) |
| Pizzeria Low Door Exit | [Day](round-70/pc-r70-walk-pizzeria-low-door-exit-day.jpg) | [Night](round-70/pc-r70-walk-pizzeria-low-door-exit-night.jpg) |
| Pizzeria Oven Low | [Day](round-70/pc-r70-walk-pizzeria-oven-low-day.jpg) | [Night](round-70/pc-r70-walk-pizzeria-oven-low-night.jpg) |
| Pizzeria Props Through Window | [Day](round-70/pc-r70-walk-pizzeria-props-through-window-day.jpg) | [Night](round-70/pc-r70-walk-pizzeria-props-through-window-night.jpg) |
| Pizzeria Table From Door | [Day](round-70/pc-r70-walk-pizzeria-table-from-door-day.jpg) | [Night](round-70/pc-r70-walk-pizzeria-table-from-door-night.jpg) |
| School Front East | [Day](round-70/pc-r70-walk-school-front-east-day.jpg) | [Night](round-70/pc-r70-walk-school-front-east-night.jpg) |
| School Front West | [Day](round-70/pc-r70-walk-school-front-west-day.jpg) | [Night](round-70/pc-r70-walk-school-front-west-night.jpg) |
| School Hall Cross View | [Day](round-70/pc-r70-walk-school-hall-cross-view-day.jpg) | [Night](round-70/pc-r70-walk-school-hall-cross-view-night.jpg) |
| School Hall Doors | [Day](round-70/pc-r70-walk-school-hall-doors-day.jpg) | [Night](round-70/pc-r70-walk-school-hall-doors-night.jpg) |
| School Hall Low Trophies | [Day](round-70/pc-r70-walk-school-hall-low-trophies-day.jpg) | [Night](round-70/pc-r70-walk-school-hall-low-trophies-night.jpg) |
