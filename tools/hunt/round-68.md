# Cozy Town Bug Hunt · Round 68

Tested **2026120714**, `claude/hunt-fixes` at `14bd053e`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 1 scuff · 0 not working.

## VERIFY

### r67 B01 · Claw retry after spending the last 10 coins

The replay started with 10 coins. Native Stop and Drop applied the entry fee. Both a toy win and a miss reached a zero balance. This is the existing r67 row.

| Profile | Result | Zero-balance win | Zero-balance miss | Evidence |
| --- | --- | --- | --- | --- |
| PC · light | Still present | 2 toy wins left Play again disabled without the balance explanation. | 1 losing result showed “Not enough coins for another try.” | [PC](round-68/pc-r68-claw-r68-last-coin-light-win-0.jpg) · [PC](round-68/pc-r68-claw-r68-last-coin-light-win-1.jpg) · [PC](round-68/pc-r68-claw-r68-last-coin-light-miss-2.jpg) |
| Sideways iPhone · dark | Still present | 2 toy wins left Play again disabled without the balance explanation. | 1 losing result showed “Not enough coins for another try.” | [Sideways iPhone](round-68/iphone-r68-claw-r68-last-coin-dark-win-0.jpg) · [Sideways iPhone](round-68/iphone-r68-claw-r68-last-coin-dark-win-1.jpg) · [Sideways iPhone](round-68/iphone-r68-claw-r68-last-coin-dark-miss-2.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 3. 10/10 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 👻 Round 2, night: Big Sal was caught · 🗳️ Round 2, vote: Ash voted out (Mafia!) · 👻 Round 3, night: Vinny Cannoli was caught · 🗳️ Round 3, vote: Gina Gelato voted out (not Mafia). The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-68/iphone-r68-mafia-1-Fern-result.jpg) · [iPad](round-68/ipad-r68-mafia-1-Pip-result.jpg) · [iPad](round-68/ipad-r68-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Detective, Ash as Doctor. Mafia won in round 3. 11/11 logged body taps selected their targets. 👻 Round 1, night: Gina Gelato was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (Mafia!) · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Nonna Rosa voted out (not Mafia) · 👻 Round 3, night: Ash was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-68/iphone-r68-mafia-2-Fern-result.jpg) · [iPad](round-68/ipad-r68-mafia-2-Pip-result.jpg) · [iPad](round-68/ipad-r68-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [Sideways iPhone](round-68/iphone-r68-mafia-2-Fern-eyes.jpg) · [iPad](round-68/ipad-r68-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-68/ipad-r68-mafia-1-Pip-ghost-vote.jpg) · [Sideways iPhone](round-68/iphone-r68-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-68/ipad-r68-mafia-1-Ash-night-body.jpg) · [iPad](round-68/ipad-r68-mafia-1-Ash-vote-body.jpg) · [iPad](round-68/ipad-r68-mafia-2-Ash-night-body.jpg) · [iPad](round-68/ipad-r68-mafia-2-Ash-vote-body.jpg) · [iPad](round-68/ipad-r68-mafia-2-Pip-night-body.jpg) · [iPad](round-68/ipad-r68-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-68/iphone-r68-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-68/iphone-r68-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-68/iphone-r68-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-68/iphone-r68-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.


The players used the door 31 action at the Apartments by the park before sitting at the Mafia table. [Sideways iPhone](round-68/iphone-r68-door31-player.jpg)

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Farm | Collected eggs, milked a cow, tapped the trough and feeder actions for the cows and sheep, hens and pigs. Compared the watcher’s view and checked the feeding and collection feedback. | [iPad](round-68/ipad-r68-farm-native-chicken-watcher.jpg) · [iPad](round-68/ipad-r68-farm-native-cow-watcher.jpg) · [iPad](round-68/ipad-r68-farm-native-eggs-watcher.jpg) · [iPad](round-68/ipad-r68-farm-native-milk-watcher.jpg) · [iPad](round-68/ipad-r68-farm-native-pig-watcher.jpg) · [Sideways iPhone](round-68/iphone-r68-farm-native-chicken.jpg) · [Sideways iPhone](round-68/iphone-r68-farm-native-cow.jpg) · [Sideways iPhone](round-68/iphone-r68-farm-native-eggs.jpg) · [Sideways iPhone](round-68/iphone-r68-farm-native-milk.jpg) · [Sideways iPhone](round-68/iphone-r68-farm-native-pig.jpg) · [Sideways iPhone](round-68/iphone-r68-farm-collect-eggs.jpg) · [Sideways iPhone](round-68/iphone-r68-farm-milk-a-cow.jpg) |
| Stables and lesson | Paid Stan, mounted, rode to the two flags, made the jump and passed the lesson by stopping at Stan. | [Sideways iPhone](round-68/iphone-r68-lesson-offer.jpg) · [Sideways iPhone](round-68/iphone-r68-lesson-paid.jpg) · [Sideways iPhone](round-68/iphone-r68-lesson-mount.jpg) · [Sideways iPhone](round-68/iphone-r68-lesson-blue.jpg) · [Sideways iPhone](round-68/iphone-r68-lesson-red.jpg) · [Sideways iPhone](round-68/iphone-r68-lesson-jump-1.jpg) · [Sideways iPhone](round-68/iphone-r68-lesson-jump-prompt-1.jpg) · [Sideways iPhone](round-68/iphone-r68-lesson-finish.jpg) · [iPad](round-68/ipad-r68-lesson-watcher-end.jpg) |
| Riding with a watcher | Mounted a paddock horse, rode successive trail legs, jumped, and dismounted with the watcher nearby. | [iPad](round-68/ipad-r68-trail-mount-watch.jpg) · [iPad](round-68/ipad-r68-trail-watch-0.jpg) · [iPad](round-68/ipad-r68-trail-watch-1.jpg) · [iPad](round-68/ipad-r68-trail-watch-2.jpg) · [iPad](round-68/ipad-r68-trail-watch-3.jpg) · [iPad](round-68/ipad-r68-trail-watch-4.jpg) · [iPad](round-68/ipad-r68-trail-jump-watch.jpg) · [Sideways iPhone](round-68/iphone-r68-trail-jump-player.jpg) · [Sideways iPhone](round-68/iphone-r68-trail-dismount.jpg) |
| Vet Clinic | Checked with Nurse Penny, walked the stairs to Dr. Rūta, and completed a charged exam. The watcher framed the exam table. | [Sideways iPhone](round-68/iphone-r68-vet-nurse-waiting.jpg) · [Sideways iPhone](round-68/iphone-r68-vet-stairs-mid-climb.jpg) · [Sideways iPhone](round-68/iphone-r68-vet-stairs-arrival-visit.jpg) · [iPad](round-68/ipad-r68-vet-paid-exam-watcher.jpg) · [Sideways iPhone](round-68/iphone-r68-vet-paid-exam-player.jpg) · [Sideways iPhone](round-68/iphone-r68-vet-paid-exam-result.jpg) |
| Hair Salon | Read the client request, used the comb, cut and dye controls that the request needed, finished the service, and observed the payout and exit. | [Sideways iPhone](round-68/iphone-r68-salon-first-customer.jpg) · [iPad](round-68/ipad-r68-salon-cut-dyed-watcher.jpg) · [Sideways iPhone](round-68/iphone-r68-salon-cut-dyed.jpg) · [Sideways iPhone](round-68/iphone-r68-salon-review-paid.jpg) |
| House stairs | Took the stairs into the second-floor landing on PC and sideways iPhone. Opened Seats upstairs and rode the stairs back down on the iPhone. | [Sideways iPhone](round-68/iphone-r68-home-upstairs-arrival.jpg) · [Sideways iPhone](round-68/iphone-r68-home-upstairs-last-step.jpg) · [PC](round-68/pc-r68-home-upstairs-arrival.jpg) · [PC](round-68/pc-r68-home-upstairs-last-step.jpg) · [Sideways iPhone](round-68/iphone-r68-home-two-magazine-seats.jpg) · [PC](round-68/pc-r68-home-two-magazine-seats.jpg) · [Sideways iPhone](round-68/iphone-r68-home-downstairs-arrival.jpg) · [PC](round-68/pc-r68-walk-home-floor2-last-step-view-day.jpg) |
| Furniture magazine | Checked cover and contents, page navigation, the quiz, My stuff and the sale confirmation. | [Sideways iPhone](round-68/iphone-r68-mag-cover-walk.jpg) · [PC](round-68/pc-r68-mag-cover-native.jpg) · [PC](round-68/pc-r68-mag-index-icons-native.jpg) · [PC](round-68/pc-r68-mag-index-next-page-native.jpg) · [PC](round-68/pc-r68-mag-index-table-native.jpg) · [PC](round-68/pc-r68-mag-quiz-open-native.jpg) · [PC](round-68/pc-r68-mag-quiz-six-rows-native.jpg) · [PC](round-68/pc-r68-mag-quiz-three-results-native.jpg) · [PC](round-68/pc-r68-mag-stuff-list-lock-native.jpg) · [PC](round-68/pc-r68-mag-stuff-lock-detail-native.jpg) · [PC](round-68/pc-r68-mag-stuff-sale-native.jpg) |
| Second-floor furniture | Used the placement preview, Turn, Cancel, Place, Move, Colour, Sell and Put away controls. | [iPad](round-68/ipad-r68-bar-placed-ipad-f2.jpg) · [PC](round-68/pc-r68-bar-placed-pc-f2.jpg) · [iPad](round-68/ipad-r68-bar-cancelled-ipad-f2.jpg) · [PC](round-68/pc-r68-bar-cancelled-pc-f2.jpg) · [iPad](round-68/ipad-r68-bar-move-restored-ipad-f2.jpg) · [PC](round-68/pc-r68-bar-move-restored-pc-f2.jpg) · [iPad](round-68/ipad-r68-bar-colour-ipad-f2.jpg) · [PC](round-68/pc-r68-bar-colour-pc-f2.jpg) · [iPad](round-68/ipad-r68-bar-sold-ipad-f2.jpg) · [PC](round-68/pc-r68-bar-sold-pc-f2.jpg) · [iPad](round-68/ipad-r68-bar-stored-ipad-f2.jpg) · [PC](round-68/pc-r68-bar-stored-pc-f2.jpg) |
| Magazine room plan and puzzle | Compared numbered floor-plan markers with the legend. Tapped the actual changed objects in Spot the difference and compared the target controls. | [iPad](round-68/ipad-r68-magazine-plan-12-floor1-light.jpg) · [iPad](round-68/ipad-r68-magazine-plan-legend-full-light.jpg) · [Sideways iPhone](round-68/iphone-r68-magazine-plan-12-floor1-dark.jpg) · [Sideways iPhone](round-68/iphone-r68-magazine-plan-legend-full-dark.jpg) · [PC](round-68/pc-r68-magazine-plan-12-floor1-light.jpg) · [PC](round-68/pc-r68-magazine-plan-14-floor1-light.jpg) · [PC](round-68/pc-r68-magazine-plan-14-floor2-light.jpg) · [PC](round-68/pc-r68-magazine-plan-legend-full-light.jpg) · [iPad](round-68/ipad-r68-magazine-spot-open-light.jpg) · [Sideways iPhone](round-68/iphone-r68-magazine-spot-open-dark.jpg) · [PC](round-68/pc-r68-magazine-spot-open-light.jpg) · [iPad](round-68/ipad-r68-magazine-spot-tap-ted-light.jpg) · [Sideways iPhone](round-68/iphone-r68-magazine-spot-tap-ted-dark.jpg) · [PC](round-68/pc-r68-magazine-spot-tap-ted-light.jpg) |
| Velvet Room and Back Bar | Checked which dance actions are offered in the club, used the bar menu and played darts with the watcher. | [Sideways iPhone](round-68/iphone-r68-velvet-dance-availability.jpg) · [Sideways iPhone](round-68/iphone-r68-bar-menu47.jpg) · [Sideways iPhone](round-68/iphone-r68-bar-order47.jpg) · [iPad](round-68/ipad-r68-bar-serve-watcher47.jpg) · [Sideways iPhone](round-68/iphone-r68-darts-coolmath-finish.jpg) · [iPad](round-68/ipad-r68-darts-coolmath-watcher.jpg) |

This build offers the Dance! interaction on a home disco floor. The Velvet Room visit covered the Mafia table, bar and darts. [js/09-mainloop.js](https://github.com/cute-games/cozy-town/blob/14bd053e2f57ffae8aa16fa5af2b8f7bcf330e84/js/09-mainloop.js#L751)
| Pets, phone and dance | Played with the dog and opened Map, Contacts, Messages and Vet. The watcher saw the phone-use pose and phone badge. Played the home duet to the results on both profiles. | [Sideways iPhone](round-68/iphone-r68-pet-care-action.jpg) · [iPad](round-68/ipad-r68-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-68/iphone-r68-phone-map-iphone.jpg) · [iPad](round-68/ipad-r68-dance-duet-active.jpg) · [iPad](round-68/ipad-r68-dance-duet-result.jpg) · [Sideways iPhone](round-68/iphone-r68-dance-duet-active.jpg) · [Sideways iPhone](round-68/iphone-r68-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 29.8 m. The watcher saw alternating arm and leg swing with peaks of 0.43 and 0.54 radians, and 3.1 cm of body-height travel. The avatar turned with the player and kept swinging its arms and legs after the turn. [View](round-68/r68-side-player-iphone.webm) · [iPad](round-68/ipad-r68-r38-side-player-iphone-00.jpg) · [iPad](round-68/ipad-r68-r38-side-player-iphone-04.jpg) · [iPad](round-68/ipad-r68-r38-side-player-iphone-08.jpg) · [iPad](round-68/ipad-r68-r38-side-player-iphone-12.jpg) · [iPad](round-68/ipad-r68-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Own home, ground floor near (0.00, 2.40) · Cozy Home → My room plan | With 12 furniture types, the final legend row is clipped by the footer on PC and iPad. With 14 types on the ground floor, the plan prints markers 13 and 14 with no matching legend rows. Ten types fit. The sideways iPhone shows all 12 available rows. | [PC](round-68/pc-r68-magazine-stable-plan-10-light.jpg) · [PC](round-68/pc-r68-magazine-stable-plan-12-light.jpg) · [iPad](round-68/ipad-r68-magazine-plan-12-floor1-light.jpg) · [PC](round-68/pc-r68-magazine-plan-legend-full-light.jpg) · [Sideways iPhone](round-68/iphone-r68-magazine-plan-legend-full-dark.jpg) · [Sideways iPhone](round-68/iphone-r68-magazine-plan-12-floor1-dark.jpg) |

## Suggested fix order

1. **B01.** Give the legend a two-column layout where one column clips. Page or scroll the remaining entries so every numbered marker has a label. [css/style-1.css](https://github.com/cute-games/cozy-town/blob/14bd053e2f57ffae8aa16fa5af2b8f7bcf330e84/css/style-1.css#L2388) · [js/04-panels.js](https://github.com/cute-games/cozy-town/blob/14bd053e2f57ffae8aa16fa5af2b8f7bcf330e84/js/04-panels.js#L524)

## Self-review

- Six isolated profiles used the game’s normal presence receiver with a local relay. Mafia cameras drew on demand so the six clients could share the host. The game timers used elapsed time. The lag pass used a separate continuously rendered client.
- Follow-up local replays checked interactions when the initial scripted route selected the wrong target or missed a control. The magazine replay waited for page turns and allowed for the book remembering its previous page.
- The six-client run captured no browser console errors.
- The room-plan check used 10, 12 and 14 distinct furniture types placed on the ground floor. The PC replay waited for the page turn to finish. The floor-selection limitation is already tracked in r62 B01. [Round 62](round-62.md)
- The first PC puzzle check tried to select a contents tile during the page turn. After the page settled, the same contents tile opened the puzzle and tapping the window, sofa and teddy registered all three differences.
- The initial approach to the hen pen picked up the nearby seating and food truck actions. The follow-up approached the feeder from the outside and confirmed that the native Feed the hens action dispensed grain.
- The already-reported farm yard and Vet rendering hotspots were measured again. The performance section records their current costs. [Round 1](round-01.md) · [Round 27](round-27.md) · [Round 34](round-34.md)

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Home Floor 2 Magazine Open | Sideways iPhone | 2.75 | 5.10 | 14 | 3,768 | 15 | 31 | [View](round-68/iphone-perf-r68-home-floor2-magazine-open-day.jpg) |
| Farm Hen Yard, South Side | PC | 0.37 | 5.38 | 2 | 177,462 | 244 | 31 | [View](round-68/pc-perf-r68-farm-hen-door-south-day.jpg) |
| Farm Cow Side Through Rail | PC | 0.87 | 5.75 | 5 | 53,158 | 65 | 31 | [View](round-68/pc-perf-r68-farm-cow-side-through-rail-day.jpg) |
| Stables Paddock Toward Barn | PC | 0.62 | 6.47 | 4 | 67,541 | 351 | 31 | [View](round-68/pc-perf-r68-stables-paddock-toward-barn-day.jpg) |
| Stables Lesson Offer Trail | PC | 1.58 | 5.07 | 8 | 49,484 | 73 | 32 | [View](round-68/pc-perf-r68-stables-lesson-offer-trail-day.jpg) |
| Vet Front Dusk Approach | PC | 0.73 | 6.85 | 5 | 136,507 | 63 | 38 | [View](round-68/pc-perf-r68-vet-front-dusk-approach-day.jpg) |
| Vet Nurse Counter Reverse | PC | 0.9 | 5.53 | 5 | 3,656 | 15 | 39 | [View](round-68/pc-perf-r68-vet-nurse-counter-reverse-day.jpg) |
| Vet Upper Checkup From Aisle | PC | 1.06 | 5.67 | 6 | 15,204 | 52 | 45 | [View](round-68/pc-perf-r68-vet-upper-checkup-from-aisle-day.jpg) |
| Salon Pink Chair Floor Level | PC | 1.39 | 5.05 | 7 | 4,306 | 18 | 47 | [View](round-68/pc-perf-r68-salon-pink-chair-floor-level-day.jpg) |
| Club Velvet Room Entrance | PC | 0.69 | 5.77 | 4 | 27,309 | 225 | 54 | [View](round-68/pc-perf-r68-club-velvet-entrance-to-dance-day.jpg) |
| Home Magazine Rack Low | PC | 0.44 | 6.88 | 3 | 3,714 | 14 | 55 | [View](round-68/pc-perf-r68-home-magazine-rack-low-day.jpg) |
| Home Floor 2 Last Step View | PC | 0.05 | 19.25 | 1 | 3,640 | 12 | 55 | [View](round-68/pc-perf-r68-home-floor2-last-step-view-day.jpg) |
| Farm Piglet Fence Reverse | iPad | 0.45 | 6.68 | 3 | 39,890 | 22 | 28 | [View](round-68/ipad-perf-r68-farm-piglet-fence-reverse-night.jpg) |
| Farm Sheep Wool Edge | iPad | 1.33 | 6.00 | 8 | 51,012 | 97 | 29 | [View](round-68/ipad-perf-r68-farm-sheep-wool-edge-night.jpg) |
| Stables Lesson Jump Field | iPad | 1.76 | 5.10 | 9 | 39,674 | 19 | 29 | [View](round-68/ipad-perf-r68-stables-lesson-jump-field-night.jpg) |
| Vet Ground Waiting Legs | iPad | 1.37 | 5.12 | 7 | 3,794 | 17 | 31 | [View](round-68/ipad-perf-r68-vet-ground-waiting-legs-night.jpg) |
| Vet Upper Large Pet Rail | iPad | 1.13 | 5.30 | 6 | 3,866 | 23 | 34 | [View](round-68/ipad-perf-r68-vet-upper-large-pet-rail-night.jpg) |
| Vet Upper Stairs Turn | iPad | 0.35 | 5.78 | 2 | 5,462 | 27 | 37 | [View](round-68/ipad-perf-r68-vet-upper-stairs-turn-night.jpg) |
| Salon Blue Chair Aisle | iPad | 1.57 | 5.08 | 8 | 3,002 | 17 | 39 | [View](round-68/ipad-perf-r68-salon-blue-chair-aisle-night.jpg) |
| Salon Mirror Across Window | iPad | 1.86 | 5.37 | 10 | 4,066 | 13 | 39 | [View](round-68/ipad-perf-r68-salon-mirror-across-window-night.jpg) |
| Club Back Bar Room Through Door | iPad | 0.69 | 5.77 | 4 | 39,038 | 133 | 56 | [View](round-68/ipad-perf-r68-club-back-bar-room-through-door-night.jpg) |
| Home Disco Floor Boards | iPad | 0.25 | 11.87 | 3 | 4,626 | 62 | 57 | [View](round-68/ipad-perf-r68-home-disco-floor-boards-night.jpg) |
| Home Floor 2 Window Side | iPad | 0.93 | 5.40 | 5 | 3,768 | 14 | 57 | [View](round-68/ipad-perf-r68-home-floor2-window-side-night.jpg) |
| Farm Milking Shed Approach | Sideways iPhone | 0.55 | 5.48 | 3 | 63,892 | 135 | 29 | [View](round-68/iphone-perf-r68-farm-milking-shed-approach-night.jpg) |
| Farm Path Stable Return | Sideways iPhone | 0.29 | 6.93 | 2 | 218,770 | 519 | 31 | [View](round-68/iphone-perf-r68-farm-path-stable-return-night.jpg) |
| Stables Lesson Open Gate | Sideways iPhone | 1.21 | 5.78 | 7 | 47,904 | 22 | 31 | [View](round-68/iphone-perf-r68-stables-lesson-open-gate-night.jpg) |
| Vet Downstairs Ceiling Low | Sideways iPhone | 1.81 | 5.53 | 10 | 12,438 | 31 | 35 | [View](round-68/iphone-perf-r68-vet-downstairs-ceiling-low-night.jpg) |
| Salon Waiting End On | Sideways iPhone | 2.88 | 5.20 | 15 | 1,632 | 27 | 38 | [View](round-68/iphone-perf-r68-salon-salon-waiting-end-on-night.jpg) |
| Salon Counter Back | Sideways iPhone | 2.57 | 5.07 | 13 | 3,738 | 17 | 39 | [View](round-68/iphone-perf-r68-salon-salon-counter-back-night.jpg) |
| Club Velvet Table From Booth | Sideways iPhone | 0.35 | 5.73 | 2 | 88,031 | 691 | 78 | [View](round-68/iphone-perf-r68-club-velvet-table-from-booth-night.jpg) |
| Club Darts Left Of Lane | Sideways iPhone | 1.94 | 5.17 | 10 | 3,000 | 29 | 78 | [View](round-68/iphone-perf-r68-club-darts-left-of-lane-night.jpg) |
| Home Floor 2 Wall Across | Sideways iPhone | 3.05 | 5.25 | 16 | 3,664 | 20 | 83 | [View](round-68/iphone-perf-r68-home-floor2-wall-across-night.jpg) |
| Home Magazine Rack Low | Sideways iPhone | 2.14 | 5.15 | 11 | 3,714 | 14 | 83 | [View](round-68/iphone-perf-r68-home-magazine-rack-low-night.jpg) |

The largest camera sample was **Farm Path Stable Return** on Sideways iPhone, with **218,770 triangles and 519 draws**. [Heaviest view](round-68/iphone-perf-r68-farm-path-stable-return-night.jpg)

The three slowest software-rendered samples were Home Floor 2 Last Step View (PC, 0.05 FPS), Home Disco Floor Boards (iPad, 0.25 FPS), Farm Path Stable Return (Sideways iPhone, 0.29 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 127,654 from farm animals and riders, 63,219 from city, 42,268 from hills and far trees, 28,726 from farm static. The main frustum included about 92,668 shadow-caster triangles. Its 1 glow or transparent meshes contributed about 536 triangles.

### Geometry candidates

- **Farm and stables.** Try smaller instance bounds for far fences and stable scenery. Trim the ends hidden inside adjacent fence segments. Compare jumps, riding silhouettes and horse shadows before changing any visible profile.
- **Vet clinic.** Compare lower segment counts on tabletop bowls, labels and rounded exam platform fittings. Match the upper and lower floor shadows before splitting shared static shell spans.
- **Salon.** Merge static salon backdrop faces by aisle. Remove covered joins behind the mirror and product shelf. Keep the stylist, customer, hair meshes and mirrored views independent.
- **House and club.** Trim faces hidden inside wall and floor joins. Compare low-segment small furniture parts in the magazine and in the room. Keep book previews, dancers, the Mafia table players and moving darts independent from the shell.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh only. Matching rows can refer to the same set of copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Home Floor 2 Magazine Open · Sideways iPhone · 3,768 triangles</summary>

View `home` (0.00, 42.40) at 09:34. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/iphone-perf-r68-home-floor2-magazine-open-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Farm Hen Yard, South Side · PC · 177,462 triangles</summary>

View `city` (-139.65, -103.45) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 87,151 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-farm-hen-door-south-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,130 | 1 | 11,130 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,130 | 1 | 11,130 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 1 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 1 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 5,668 | 1 | 5,668 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,568 | 1 | 5,568 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 5,462 | 1 | 5,462 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 5,458 | 1 | 5,458 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Cow Side Through Rail · PC · 53,158 triangles</summary>

View `city` (-121.80, -111.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 27,280 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-farm-cow-side-through-rail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 3,060 | 1 | 3,060 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 1,960 | 1 | 1,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Paddock Toward Barn · PC · 67,541 triangles</summary>

View `city` (-113.66, -103.58) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 26,834 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-stables-paddock-toward-barn-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,504 | 1 | 5,504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 5,440 | 1 | 5,440 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,280 | 1 | 2,280 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Lesson Offer Trail · PC · 49,484 triangles</summary>

View `city` (-165.70, -96.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,554 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-stables-lesson-offer-trail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,966 | 1 | 3,966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,072 | 1 | 3,072 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 2,998 | 1 | 2,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 43 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Front Dusk Approach · PC · 136,507 triangles</summary>

View `city` (10.10, -74.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 68,301 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-vet-front-dusk-approach-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 12,659 | 1 | 12,659 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 12,659 | 1 | 12,659 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 18.00 × 5.42 × 15.77 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 6,730 | 1 | 6,730 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 36.53 × 9.84 × 30.04 | 6,186 | 1 | 6,186 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Nurse Counter Reverse · PC · 3,656 triangles</summary>

View `vet` (3.65, 1.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,734 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-vet-nurse-counter-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / shelfUnit, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / shelfUnit, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / shelfUnit, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 888 | 1 | 888 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / shelfUnit, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / shelfUnit, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Checkup From Aisle · PC · 15,204 triangles</summary>

View `vet` (-0.89, 41.68) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,512 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-vet-upper-checkup-from-aisle-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / shelfUnit, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,316 | 1 | 2,316 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / shelfUnit, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / shelfUnit, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Pink Chair Floor Level · PC · 4,306 triangles</summary>

View `salon` (-1.60, 0.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,936 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-salon-pink-chair-floor-level-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / buildActors, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,472 | 1 | 1,472 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / buildActors, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,400 | 1 | 1,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / buildActors, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / buildActors, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSalon / buildActors, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Velvet Room Entrance · PC · 27,309 triangles</summary>

View `mafia` (0.51, 2.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,144 shadow-caster triangles. 7 transparent or glow meshes with 60 triangles. [Screenshot](round-68/pc-perf-r68-club-velvet-entrance-to-dance-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 4,128 | 1 | 4,128 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 3,372 | 1 | 3,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Home Magazine Rack Low · PC · 3,714 triangles</summary>

View `home` (1.72, 2.15) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-home-magazine-rack-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Floor 2 Last Step View · PC · 3,640 triangles</summary>

View `home` (-3.30, 40.24) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/pc-perf-r68-home-floor2-last-step-view-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Farm Piglet Fence Reverse · iPad · 39,890 triangles</summary>

View `city` (-149.60, -126.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/ipad-perf-r68-farm-piglet-fence-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 1,458 | 1 | 1,458 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 1,458 | 1 | 1,458 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Farm Sheep Wool Edge · iPad · 51,012 triangles</summary>

View `city` (-151.02, -101.48) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 8,934 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-68/ipad-perf-r68-farm-sheep-wool-edge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 2,816 | 1 | 2,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 1,086 | 1 | 1,086 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Lesson Jump Field · iPad · 39,674 triangles</summary>

View `city` (-179.40, -102.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/ipad-perf-r68-stables-lesson-jump-field-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 1,942 | 1 | 1,942 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 43 · baked mesh | 87.61 × 21.26 × 32.51 | 1,702 | 1 | 1,702 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 38.19 × 11.67 × 28.64 | 1,332 | 1 | 1,332 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Ground Waiting Legs · iPad · 3,794 triangles</summary>

View `vet` (-0.95, 2.74) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,902 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/ipad-perf-r68-vet-ground-waiting-legs-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / shelfUnit, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / shelfUnit, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / shelfUnit, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / shelfUnit, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / shelfUnit, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Large Pet Rail · iPad · 3,866 triangles</summary>

View `vet` (2.45, 41.38) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,972 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/ipad-perf-r68-vet-upper-large-pet-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / shelfUnit, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / shelfUnit, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 1,016 | 1 | 1,016 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / shelfUnit, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / shelfUnit, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / shelfUnit, batch 0 · baked mesh | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / shelfUnit, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Tomas / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 10 | Dr. Tomas / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Stairs Turn · iPad · 5,462 triangles</summary>

View `vet` (-3.41, 40.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 5,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/ipad-perf-r68-vet-upper-stairs-turn-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / shelfUnit, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 1,052 | 1 | 1,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / shelfUnit, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 1,028 | 1 | 1,028 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / shelfUnit, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 556 | 1 | 556 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / shelfUnit, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / shelfUnit, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Blue Chair Aisle · iPad · 3,002 triangles</summary>

View `salon` (2.20, -0.18) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/ipad-perf-r68-salon-blue-chair-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / buildActors, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 900 | 1 | 900 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / buildActors, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 836 | 1 | 836 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / buildActors, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / buildActors, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / buildActors, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Mirror Across Window · iPad · 4,066 triangles</summary>

View `salon` (0.65, 1.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/ipad-perf-r68-salon-mirror-across-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / buildActors, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,472 | 1 | 1,472 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / buildActors, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,400 | 1 | 1,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / buildActors, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 400 | 1 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / buildActors, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / buildActors, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar Room Through Door · iPad · 39,038 triangles</summary>

View `mafia` (7.00, -1.77) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 15,972 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-68/ipad-perf-r68-club-back-bar-room-through-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 10,640 | 1 | 10,640 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,284 | 1 | 8,284 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Home Disco Floor Boards · iPad · 4,626 triangles</summary>

View `home` (1.08, 1.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 960 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-68/ipad-perf-r68-home-disco-floor-boards-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | homeShell / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Floor 2 Window Side · iPad · 3,768 triangles</summary>

View `home` (1.65, 42.71) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/ipad-perf-r68-home-floor2-window-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Farm Milking Shed Approach · Sideways iPhone · 63,892 triangles</summary>

View `city` (-114.95, -116.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 29,288 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-68/iphone-perf-r68-farm-milking-shed-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 3,060 | 1 | 3,060 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 2,310 | 1 | 2,310 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 1,960 | 1 | 1,960 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Path Stable Return · Sideways iPhone · 218,770 triangles</summary>

View `city` (-109.60, -105.72) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 92,668 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-68/iphone-perf-r68-farm-path-stable-return-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | fa.sheep.adult.1 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | fa.sheep.baby.0 / farmModel · baked mesh outline | 0.90 × 0.70 × 1.23 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | fa.sheep.adult.1 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | fa.sheep.baby.0 / farmModel · baked mesh | 0.87 × 0.68 × 1.21 | 6,000 | 4 | 6,000 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Lesson Open Gate · Sideways iPhone · 47,904 triangles</summary>

View `city` (-171.00, -96.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,206 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/iphone-perf-r68-stables-lesson-open-gate-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 3,774 | 1 | 3,774 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 43 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 45.88 × 11.38 × 52.13 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Downstairs Ceiling Low · Sideways iPhone · 12,438 triangles</summary>

View `vet` (0.59, 2.19) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,106 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/iphone-perf-r68-vet-downstairs-ceiling-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / shelfUnit, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 4,576 | 1 | 4,576 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / shelfUnit, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 3,184 | 1 | 3,184 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / shelfUnit, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,100 | 1 | 1,100 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / shelfUnit, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildVet / shelfUnit, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Waiting End On · Sideways iPhone · 1,632 triangles</summary>

View `salon` (3.05, 2.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,356 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/iphone-perf-r68-salon-salon-waiting-end-on-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / buildActors, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Sphere outline | 0.34 × 0.34 × 0.34 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Sphere outline | 0.34 × 0.34 × 0.34 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / buildActors, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSalon / buildActors, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildSalon / buildActors, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Salon Counter Back · Sideways iPhone · 3,738 triangles</summary>

View `salon` (2.58, -1.05) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/iphone-perf-r68-salon-salon-counter-back-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / buildActors, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,256 | 1 | 1,256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / buildActors, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 896 | 1 | 896 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / buildActors, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / buildActors, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / buildActors, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / buildActors, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Velvet Table From Booth · Sideways iPhone · 88,031 triangles</summary>

View `mafia` (-4.10, 2.48) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 21,824 shadow-caster triangles. 18 transparent or glow meshes with 107 triangles. [Screenshot](round-68/iphone-perf-r68-club-velvet-table-from-booth-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts Left Of Lane · Sideways iPhone · 3,000 triangles</summary>

View `mafia` (8.02, -6.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-68/iphone-perf-r68-club-darts-left-of-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildMafia / mfBuildRooms, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Cylinder outline | 1.00 × 0.15 × 1.00 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Cylinder | 0.94 × 0.09 × 0.94 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Floor 2 Wall Across · Sideways iPhone · 3,664 triangles</summary>

View `home` (3.64, 41.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/iphone-perf-r68-home-floor2-wall-across-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Magazine Rack Low · Sideways iPhone · 3,714 triangles</summary>

View `home` (1.72, 2.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-68/iphone-perf-r68-home-magazine-rack-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | homeShell / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | homeShell / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

## Photographer’s patrol

32 day views and 32 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Club Back Bar Room Through Door | [Day](round-68/pc-r68-walk-club-back-bar-room-through-door-day.jpg) | [Night](round-68/pc-r68-walk-club-back-bar-room-through-door-night.jpg) |
| Club Darts Left Of Lane | [Day](round-68/pc-r68-walk-club-darts-left-of-lane-day.jpg) | [Night](round-68/pc-r68-walk-club-darts-left-of-lane-night.jpg) |
| Club Velvet Room Entrance | [Day](round-68/pc-r68-walk-club-velvet-entrance-to-dance-day.jpg) | [Night](round-68/pc-r68-walk-club-velvet-entrance-to-dance-night.jpg) |
| Club Velvet Table From Booth | [Day](round-68/pc-r68-walk-club-velvet-table-from-booth-day.jpg) | [Night](round-68/pc-r68-walk-club-velvet-table-from-booth-night.jpg) |
| Farm Cow Side Through Rail | [Day](round-68/pc-r68-walk-farm-cow-side-through-rail-day.jpg) | [Night](round-68/pc-r68-walk-farm-cow-side-through-rail-night.jpg) |
| Farm Hen Yard, South Side | [Day](round-68/pc-r68-walk-farm-hen-door-south-day.jpg) | [Night](round-68/pc-r68-walk-farm-hen-door-south-night.jpg) |
| Farm Milking Shed Approach | [Day](round-68/pc-r68-walk-farm-milking-shed-approach-day.jpg) | [Night](round-68/pc-r68-walk-farm-milking-shed-approach-night.jpg) |
| Farm Path Stable Return | [Day](round-68/pc-r68-walk-farm-path-stable-return-day.jpg) | [Night](round-68/pc-r68-walk-farm-path-stable-return-night.jpg) |
| Farm Piglet Fence Reverse | [Day](round-68/pc-r68-walk-farm-piglet-fence-reverse-day.jpg) | [Night](round-68/pc-r68-walk-farm-piglet-fence-reverse-night.jpg) |
| Farm Sheep Wool Edge | [Day](round-68/pc-r68-walk-farm-sheep-wool-edge-day.jpg) | [Night](round-68/pc-r68-walk-farm-sheep-wool-edge-night.jpg) |
| Home Disco Floor Boards | [Day](round-68/pc-r68-walk-home-disco-floor-boards-day.jpg) | [Night](round-68/pc-r68-walk-home-disco-floor-boards-night.jpg) |
| Home Floor 2 Last Step View | [Day](round-68/pc-r68-walk-home-floor2-last-step-view-day.jpg) | [Night](round-68/pc-r68-walk-home-floor2-last-step-view-night.jpg) |
| Home Floor 2 Wall Across | [Day](round-68/pc-r68-walk-home-floor2-wall-across-day.jpg) | [Night](round-68/pc-r68-walk-home-floor2-wall-across-night.jpg) |
| Home Floor 2 Window Side | [Day](round-68/pc-r68-walk-home-floor2-window-side-day.jpg) | [Night](round-68/pc-r68-walk-home-floor2-window-side-night.jpg) |
| Home Magazine Rack Low | [Day](round-68/pc-r68-walk-home-magazine-rack-low-day.jpg) | [Night](round-68/pc-r68-walk-home-magazine-rack-low-night.jpg) |
| Salon Blue Chair Aisle | [Day](round-68/pc-r68-walk-salon-blue-chair-aisle-day.jpg) | [Night](round-68/pc-r68-walk-salon-blue-chair-aisle-night.jpg) |
| Salon Mirror Across Window | [Day](round-68/pc-r68-walk-salon-mirror-across-window-day.jpg) | [Night](round-68/pc-r68-walk-salon-mirror-across-window-night.jpg) |
| Salon Pink Chair Floor Level | [Day](round-68/pc-r68-walk-salon-pink-chair-floor-level-day.jpg) | [Night](round-68/pc-r68-walk-salon-pink-chair-floor-level-night.jpg) |
| Salon Counter Back | [Day](round-68/pc-r68-walk-salon-salon-counter-back-day.jpg) | [Night](round-68/pc-r68-walk-salon-salon-counter-back-night.jpg) |
| Salon Waiting End On | [Day](round-68/pc-r68-walk-salon-salon-waiting-end-on-day.jpg) | [Night](round-68/pc-r68-walk-salon-salon-waiting-end-on-night.jpg) |
| Stables Chicken Path Turn | [Day](round-68/pc-r68-walk-stables-chicken-path-turn-day.jpg) | [Night](round-68/pc-r68-walk-stables-chicken-path-turn-night.jpg) |
| Stables Lesson Jump Field | [Day](round-68/pc-r68-walk-stables-lesson-jump-field-day.jpg) | [Night](round-68/pc-r68-walk-stables-lesson-jump-field-night.jpg) |
| Stables Lesson Offer Trail | [Day](round-68/pc-r68-walk-stables-lesson-offer-trail-day.jpg) | [Night](round-68/pc-r68-walk-stables-lesson-offer-trail-night.jpg) |
| Stables Lesson Open Gate | [Day](round-68/pc-r68-walk-stables-lesson-open-gate-day.jpg) | [Night](round-68/pc-r68-walk-stables-lesson-open-gate-night.jpg) |
| Stables Paddock Toward Barn | [Day](round-68/pc-r68-walk-stables-paddock-toward-barn-day.jpg) | [Night](round-68/pc-r68-walk-stables-paddock-toward-barn-night.jpg) |
| Vet Downstairs Ceiling Low | [Day](round-68/pc-r68-walk-vet-downstairs-ceiling-low-day.jpg) | [Night](round-68/pc-r68-walk-vet-downstairs-ceiling-low-night.jpg) |
| Vet Front Dusk Approach | [Day](round-68/pc-r68-walk-vet-front-dusk-approach-day.jpg) | [Night](round-68/pc-r68-walk-vet-front-dusk-approach-night.jpg) |
| Vet Ground Waiting Legs | [Day](round-68/pc-r68-walk-vet-ground-waiting-legs-day.jpg) | [Night](round-68/pc-r68-walk-vet-ground-waiting-legs-night.jpg) |
| Vet Nurse Counter Reverse | [Day](round-68/pc-r68-walk-vet-nurse-counter-reverse-day.jpg) | [Night](round-68/pc-r68-walk-vet-nurse-counter-reverse-night.jpg) |
| Vet Upper Checkup From Aisle | [Day](round-68/pc-r68-walk-vet-upper-checkup-from-aisle-day.jpg) | [Night](round-68/pc-r68-walk-vet-upper-checkup-from-aisle-night.jpg) |
| Vet Upper Large Pet Rail | [Day](round-68/pc-r68-walk-vet-upper-large-pet-rail-day.jpg) | [Night](round-68/pc-r68-walk-vet-upper-large-pet-rail-night.jpg) |
| Vet Upper Stairs Turn | [Day](round-68/pc-r68-walk-vet-upper-stairs-turn-day.jpg) | [Night](round-68/pc-r68-walk-vet-upper-stairs-turn-night.jpg) |
