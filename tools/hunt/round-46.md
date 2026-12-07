# Cozy Town bug hunt · Round 46

Played **2026120631**, commit **`8f387d23`**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Replays use both themes, day, night and winter snow. Local relay clients joined with independent saves. Fixtures set time, starting resources and inspection cameras. The observed actions used game controls. Hunt-fixes tip ee10c0a9 carries the same game build.

**New findings** · 0 lag · 2 scuff · 2 not working.

## VERIFY · R45 B02

Three followers (dog, cat and bunny) entered with the owner. Native movement took them from the ground floor up both flights, along each side of the atrium and back down. Watcher cameras moved to the landings and railings so the outside view could be checked. The trace samples the render position after each ordinary peer update.

| Watcher | Completed waypoints | Upper atrium openings sampled | Pet samples over opening | Final watcher pet distances | Evidence |
| --- | --- | --- | --- | --- | --- |
| iPad | 37/37 | 2, 3 | 0/11,664 | Waffles 0.54 m · Mochi 1.30 m · Bun 2.02 m | [iPad](round-46/ipad-r46-verify-pet-path-west-rail-edge.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-east-rail-level2.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-upper-east-rail.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-upper-west-rail.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-ground-finish.jpg) |
| Sideways iPhone | 36/37 | 2, 3 | 0/18,954 | Waffles 1.43 m · Mochi 2.21 m · Bun 2.94 m | [Sideways iPhone](round-46/iphone-r46-verify-pet-path-west-rail-edge.jpg) · [Sideways iPhone](round-46/iphone-r46-verify-pet-path-east-rail-level2.jpg) · [Sideways iPhone](round-46/iphone-r46-verify-pet-path-upper-east-rail.jpg) · [Sideways iPhone](round-46/iphone-r46-verify-pet-path-upper-west-rail.jpg) · [Sideways iPhone](round-46/iphone-r46-verify-pet-path-ground-finish.jpg) |

Movement stopped short at one saved waypoint by 0.22 m. It stayed on the correct landing and continued along the same railing.

**Original opening.** Fixed in the sampled routes. Pets stayed out of the open central rectangle on both upper floors. Both watcher profiles saw the followers catch up at the end of the circuit. **Stair behaviour is partial.** The observer still sees followers lift off the landing while the owner climbs. See B01 and the stopped-on-the-stairs replay.

### Landings and return route

| Watcher | Phase | Owner local x, z | Owner height | Watcher support samples | Evidence |
| --- | --- | --- | --- | --- | --- |
| iPad | lower mid up | (-5.96, 2.14) | 1.80 m | Waffles none at render height · Mochi none at render height · Bun none at render height | [iPad](round-46/ipad-r46-verify-pet-path-lower-mid-up.jpg) |
| iPad | level 2 up | (-5.96, -0.13) | 3.34 m | Waffles 3.34 m · Mochi 3.34 m · Bun 3.34 m | [iPad](round-46/ipad-r46-verify-pet-path-level-2-up.jpg) |
| iPad | upper mid up | (5.96, 2.20) | 5.08 m | Waffles none at render height · Mochi none at render height · Bun none at render height | [iPad](round-46/ipad-r46-verify-pet-path-upper-mid-up.jpg) |
| iPad | level 3 up | (5.96, -0.30) | 6.54 m | Waffles 6.54 m · Mochi 6.54 m · Bun 6.54 m | [iPad](round-46/ipad-r46-verify-pet-path-level-3-up.jpg) |
| iPad | upper mid down | (5.96, 2.23) | 5.06 m | Waffles none at render height · Mochi none at render height · Bun none at render height | [iPad](round-46/ipad-r46-verify-pet-path-upper-mid-down.jpg) |
| iPad | lower mid down | (-5.96, 2.21) | 1.74 m | Waffles none at render height · Mochi none at render height · Bun none at render height | [iPad](round-46/ipad-r46-verify-pet-path-lower-mid-down.jpg) |
| iPad | ground finish | (-1.03, 3.69) | 0.00 m | Waffles 0.00 m · Mochi 0.00 m · Bun 0.00 m | [iPad](round-46/ipad-r46-verify-pet-path-ground-finish.jpg) |
| Sideways iPhone | lower mid up | (-5.96, 2.32) | 1.65 m | Waffles none at render height · Mochi none at render height · Bun none at render height | [Sideways iPhone](round-46/iphone-r46-verify-pet-path-lower-mid-up.jpg) |
| Sideways iPhone | level 2 up | (-5.96, -0.34) | 3.34 m | Waffles 3.34 m · Mochi 3.34 m · Bun 3.34 m | [Sideways iPhone](round-46/iphone-r46-verify-pet-path-level-2-up.jpg) |
| Sideways iPhone | upper mid up | (5.96, 2.23) | 5.07 m | Waffles none at render height · Mochi none at render height · Bun none at render height | [Sideways iPhone](round-46/iphone-r46-verify-pet-path-upper-mid-up.jpg) |
| Sideways iPhone | level 3 up | (5.96, -0.49) | 6.54 m | Waffles 6.54 m · Mochi 6.54 m · Bun 6.54 m | [Sideways iPhone](round-46/iphone-r46-verify-pet-path-level-3-up.jpg) |
| Sideways iPhone | upper mid down | (5.96, 2.31) | 5.00 m | Waffles none at render height · Mochi 5.30 m · Bun none at render height | [Sideways iPhone](round-46/iphone-r46-verify-pet-path-upper-mid-down.jpg) |
| Sideways iPhone | lower mid down | (-5.96, 2.18) | 1.77 m | Waffles none at render height · Mochi none at render height · Bun none at render height | [Sideways iPhone](round-46/iphone-r46-verify-pet-path-lower-mid-down.jpg) |
| Sideways iPhone | ground finish | (-1.14, 3.70) | 0.00 m | Waffles 0.00 m · Mochi 0.00 m · Bun 0.00 m | [Sideways iPhone](round-46/iphone-r46-verify-pet-path-ground-finish.jpg) |

### Arriving beside a stationary owner

These spot checks staged the owner and watcher beside each railing. The normal walking routes above are the controls for continuous movement.
| Watcher | Floor | Where the followers appeared | Evidence |
| --- | --- | --- | --- |
| iPad dark | 2 | Waffles (-4.84, 0.62) · Mochi (-5.64, 0.47) · Bun (-5.83, -0.54) | [iPad](round-46/ipad-r46-pet-fresh-rail-2-dark.jpg) |
| iPad dark | 3 | Waffles (-3.38, 1.47) · Mochi (-3.50, 1.82) · Bun (-3.22, 1.13) | [iPad](round-46/ipad-r46-pet-fresh-rail-3-dark.jpg) |
| Sideways iPhone light | 2 | Waffles (-4.83, 0.59) · Mochi (-5.61, 0.42) · Bun (-5.81, -0.61) | [Sideways iPhone](round-46/iphone-r46-pet-fresh-rail-2-light.jpg) |
| Sideways iPhone light | 3 | Waffles (-3.33, 1.48) · Mochi (-3.24, 1.83) · Bun (-3.36, 1.13) | [Sideways iPhone](round-46/iphone-r46-pet-fresh-rail-3-light.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 3. 11/11 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Big Sal voted out (not Mafia) · 👻 Round 2, night: Nonna Rosa was caught · 👻 Round 3, night: Paulie Pasta was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [iPad](round-46/ipad-r46-mafia-1-Fern-result.jpg) · [Sideways iPhone](round-46/iphone-r46-mafia-1-Pip-result.jpg) · [iPad](round-46/ipad-r46-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Doctor, Pip as Detective, Ash as Townsfolk. Town won in round 2. 10/10 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Lucky Lucia voted out (Mafia!) · 👻 Round 2, night: Nonna Rosa was caught · 🗳️ Round 2, vote: Paulie Pasta voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [iPad](round-46/ipad-r46-mafia-2-Fern-result.jpg) · [Sideways iPhone](round-46/iphone-r46-mafia-2-Pip-result.jpg) · [iPad](round-46/ipad-r46-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Voted |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Doctor | No | 🩺 Doctor · 👆 Tap who to vote out |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-46/ipad-r46-mafia-1-Ash-eyes.jpg) · [iPad](round-46/ipad-r46-mafia-2-Ash-eyes.jpg) · [iPad](round-46/ipad-r46-mafia-1-Ash-vote-body.jpg) · [iPad](round-46/ipad-r46-mafia-1-Fern-night-body.jpg) · [iPad](round-46/ipad-r46-mafia-1-Fern-vote-body.jpg) · [iPad](round-46/ipad-r46-mafia-2-Ash-vote-body.jpg) · [iPad](round-46/ipad-r46-mafia-2-Fern-night-body.jpg) · [iPad](round-46/ipad-r46-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-46/iphone-r46-mafia-1-Pip-night-body.jpg) · [Sideways iPhone](round-46/iphone-r46-mafia-1-Pip-vote-body.jpg) · [Sideways iPhone](round-46/iphone-r46-mafia-2-Pip-night-body.jpg) · [Sideways iPhone](round-46/iphone-r46-mafia-2-Pip-vote-body.jpg) · [iPad](round-46/ipad-r46-door31-player.jpg)

Eliminations in the completed games were regulars. The human clients did not enter the eliminated-player view.

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.


**Body-pick input by device.** 13/13 on iPad, 8/8 on Sideways iPhone.

## Team A · town routes and outside views

| Area or activity | Player or watcher evidence |
| --- | --- |
| Bus to beach and back | [iPad](round-46/ipad-r46-bus-beach-seat.jpg) · [iPad](round-46/ipad-r46-bus-park-seat.jpg) · [Sideways iPhone](round-46/iphone-r46-bus-beach-seat.jpg) · [Sideways iPhone](round-46/iphone-r46-bus-park-seat.jpg) |
| Beach pier approach, side-on and lookout | [iPad](round-46/ipad-r46-beach-native-pier-watcher-0.jpg) · [iPad](round-46/ipad-r46-beach-native-pier-watcher-1.jpg) · [iPad](round-46/ipad-r46-beach-native-pier-watcher-2.jpg) · [iPad](round-46/ipad-r46-beach-native-pier-watcher-3.jpg) · [Sideways iPhone](round-46/iphone-r46-beach-native-pier-lookout.jpg) · [Sideways iPhone](round-46/iphone-r46-beach-native-pier-owner.jpg) · [Sideways iPhone](round-46/iphone-r46-beach-pier-rail-stop.jpg) · [iPad](round-46/ipad-r46-beach-pier-tip-watcher.jpg) · [Sideways iPhone](round-46/iphone-r46-beach-pier-lookout.jpg) |
| Beach tennis from each side | [iPad](round-46/ipad-r46-tennis-rally-1-observer.jpg) · [iPad](round-46/ipad-r46-tennis-rally-2-player.jpg) · [Sideways iPhone](round-46/iphone-r46-tennis-rally-1-player.jpg) · [Sideways iPhone](round-46/iphone-r46-tennis-rally-2-observer.jpg) |
| School teaching, homework and result | [iPad](round-46/ipad-r46-school-english-outside-0.jpg) · [iPad](round-46/ipad-r46-school-english-outside-15.jpg) · [iPad](round-46/ipad-r46-school-english-outside-32.jpg) · [Sideways iPhone](round-46/iphone-r46-school-english-graded-0.jpg) · [Sideways iPhone](round-46/iphone-r46-school-english-graded-2.jpg) · [Sideways iPhone](round-46/iphone-r46-school-english-lesson-0.jpg) · [Sideways iPhone](round-46/iphone-r46-school-english-lesson-15.jpg) · [Sideways iPhone](round-46/iphone-r46-school-english-lesson-32.jpg) · [Sideways iPhone](round-46/iphone-r46-school-english-paid.jpg) · [Sideways iPhone](round-46/iphone-r46-school-english-paper-in.jpg) |
| Library reading aisles and seat | [iPad](round-46/ipad-perf-r46-library-entry.jpg) · [iPad](round-46/ipad-r46-library-friend-seat.jpg) · [Sideways iPhone](round-46/iphone-perf-r46-library-south-books.jpg) · [Sideways iPhone](round-46/iphone-r46-library-book-0.jpg) · [Sideways iPhone](round-46/iphone-r46-library-book-1.jpg) · [Sideways iPhone](round-46/iphone-r46-library-book-2.jpg) · [Sideways iPhone](round-46/iphone-r46-library-book-3.jpg) · [Sideways iPhone](round-46/iphone-r46-library-bookworm-ready.jpg) · [Sideways iPhone](round-46/iphone-r46-library-bookworm-reward.jpg) · [Sideways iPhone](round-46/iphone-r46-library-night-closed.jpg) · [PC](round-46/pc-perf-r46-library-east-shelves.jpg) · [PC](round-46/pc-perf-r46-library-west-table.jpg) |
| Toy Store · purchase and claw play | [iPad](round-46/ipad-r46-claw-lift-watcher.jpg) · [iPad](round-46/ipad-r46-claw-watches-done.jpg) · [Sideways iPhone](round-46/iphone-r46-claw-lift.jpg) · [Sideways iPhone](round-46/iphone-r46-claw-price.jpg) · [Sideways iPhone](round-46/iphone-r46-claw-result.jpg) · [PC](round-46/pc-r46-toys-castle-price.jpg) · [PC](round-46/pc-r46-toys-castle-purchase.jpg) |
| Salon job and outside view | [iPad](round-46/ipad-r46-salon-pair-0-restyled-watcher.jpg) · [iPad](round-46/ipad-r46-salon-pair-0-watcher.jpg) · [iPad](round-46/ipad-r46-salon-pair-1-restyled-watcher.jpg) · [iPad](round-46/ipad-r46-salon-pair-1-watcher.jpg) · [Sideways iPhone](round-46/iphone-r46-salon-pair-0-menu.jpg) · [Sideways iPhone](round-46/iphone-r46-salon-pair-0-paid.jpg) · [Sideways iPhone](round-46/iphone-r46-salon-pair-0-restyled.jpg) · [Sideways iPhone](round-46/iphone-r46-salon-pair-1-menu.jpg) · [Sideways iPhone](round-46/iphone-r46-salon-pair-1-paid.jpg) · [Sideways iPhone](round-46/iphone-r46-salon-pair-1-restyled.jpg) · [iPad](round-46/ipad-perf-r46-salon-mirror-ceiling.jpg) · [Sideways iPhone](round-46/iphone-perf-r46-salon-blue-chair.jpg) · [PC](round-46/pc-perf-r46-salon-pink-chair.jpg) |
| Fire Station cab, pole, bell and Chief | [iPad](round-46/ipad-perf-r46-fire-engine-side.jpg) · [iPad](round-46/ipad-r46-fire-pole-watcher.jpg) · [Sideways iPhone](round-46/iphone-perf-r46-fire-engine-bumper.jpg) · [Sideways iPhone](round-46/iphone-r46-fire-chief-chat.jpg) · [Sideways iPhone](round-46/iphone-r46-fire-engine-cab.jpg) · [Sideways iPhone](round-46/iphone-r46-fire-pole-feedback.jpg) · [PC](round-46/pc-perf-r46-fire-engine.jpg) · [PC](round-46/pc-perf-r46-fire-pole-up.jpg) · [PC](round-46/pc-r46-fire-bell-ring.jpg) |
| Pizzeria · collection, carrying, timer and delivery | [iPad](round-46/ipad-perf-r46-pizza-menu-wall.jpg) · [iPad](round-46/ipad-r46-pizza-held-watcher.jpg) · [Sideways iPhone](round-46/iphone-perf-r46-pizza-left-table-edge.jpg) · [Sideways iPhone](round-46/iphone-r46-pizza-job-phone.jpg) · [Sideways iPhone](round-46/iphone-r46-pizza-picked-up.jpg) · [Sideways iPhone](round-46/iphone-r46-pizza-wallet-after.jpg) · [PC](round-46/pc-perf-r46-pizza-counter.jpg) · [PC](round-46/pc-perf-r46-pizza-oven.jpg) |
| Back Bar, darts and duet | [iPad](round-46/ipad-r46-bar-serve-1-watcher.jpg) · [iPad](round-46/ipad-r46-bar-serve-2-player.jpg) · [Sideways iPhone](round-46/iphone-r46-bar-serve-1-player.jpg) · [Sideways iPhone](round-46/iphone-r46-bar-serve-2-watcher.jpg) · [iPad](round-46/ipad-r46-darts-coolmath-watcher.jpg) · [iPad](round-46/ipad-r46-darts-watch-0.jpg) · [iPad](round-46/ipad-r46-darts-watch-3.jpg) · [iPad](round-46/ipad-r46-darts-watch-6.jpg) · [Sideways iPhone](round-46/iphone-r46-darts-coolmath-finish.jpg) · [Sideways iPhone](round-46/iphone-r46-darts-horizontal-start.jpg) · [Sideways iPhone](round-46/iphone-r46-darts-throw-0.jpg) · [Sideways iPhone](round-46/iphone-r46-darts-throw-3.jpg) · [Sideways iPhone](round-46/iphone-r46-darts-throw-6.jpg) · [Sideways iPhone](round-46/iphone-r46-darts-tiny-pull-retry.jpg) · [iPad](round-46/ipad-r46-dance-duet-active.jpg) · [iPad](round-46/ipad-r46-dance-duet-result.jpg) · [iPad](round-46/ipad-r46-dance-invite.jpg) · [Sideways iPhone](round-46/iphone-r46-dance-duet-active.jpg) · [Sideways iPhone](round-46/iphone-r46-dance-duet-result.jpg) |
| Phone and pet care | [Sideways iPhone](round-46/iphone-r46-phone-cal.jpg) · [Sideways iPhone](round-46/iphone-r46-phone-job.jpg) · [Sideways iPhone](round-46/iphone-r46-phone-map.jpg) · [Sideways iPhone](round-46/iphone-r46-phone-msg.jpg) · [Sideways iPhone](round-46/iphone-r46-phone-pets.jpg) · [Sideways iPhone](round-46/iphone-r46-phone-quest.jpg) · [Sideways iPhone](round-46/iphone-r46-phone-skills.jpg) |

**Toy Store.** Buying the toy castle used 160 coins and added one castle to My stuff. [PC](round-46/pc-r46-toys-castle-price.jpg) · [PC](round-46/pc-r46-toys-castle-purchase.jpg)

**Fire Station.** The bell action showed the ringing feedback. The pole action showed the pretend slide message. [PC](round-46/pc-r46-fire-bell-ring.jpg) · [Sideways iPhone](round-46/iphone-r46-fire-pole-feedback.jpg)

**Two-player bus ride.** outbound arrival at the beach, return arrival in town. Both riders were present on the completed legs.

**Pier.** Movement input reached 4/4 checkpoints. The player used Look out to sea from the final stretch. The lateral walk stopped at the rail.

**School.** The teacher completed the English lesson and marked all six homework papers. [Sideways iPhone](round-46/iphone-r46-school-english-paid.jpg) · [iPad](round-46/ipad-r46-school-english-outside-0.jpg) · [iPad](round-46/ipad-r46-school-english-outside-15.jpg) · [iPad](round-46/ipad-r46-school-english-outside-32.jpg)

**Darts.** The player finished with 58 points across 3 rounds. [Sideways iPhone](round-46/iphone-r46-darts-coolmath-finish.jpg) · [iPad](round-46/ipad-r46-darts-coolmath-watcher.jpg)

**Duet.** Both clients finished the home dance and displayed the same 0–0 result after the test inputs. [Sideways iPhone](round-46/iphone-r46-dance-duet-result.jpg) · [iPad](round-46/ipad-r46-dance-duet-result.jpg)

**Side-on movement.** The player walked 4.70 m through the turn. The watcher recorded 18 visible frames, with 0.87 rad arm swing range, 1.09 rad leg swing range and 3.5 cm of torso bob. The visible turn covered 90°. [Watcher clip](round-46/r46-side-player-iphone.webm)

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 2 | Pet Shop lower and upper stairs · lower flight around (−5.96, 2.16) | When the owner stops midway on the staircase, the watcher sees followers lift to stair height while their x and z are still over the lower landing. The held lower-flight sample had unsupported pet positions up to 1.89 m above floor 1. The same effect appeared on both flights during the walk. | [iPad](round-46/ipad-r46-pet-stairs-wait-stairs-wait-dark.jpg) · [Sideways iPhone](round-46/iphone-r46-pet-stairs-wait-stairs-wait-light.jpg) · [iPad](round-46/ipad-r46-pet-stair-wide-base-dark.jpg) · [iPad](round-46/ipad-r46-pet-stair-wide-pause-dark.jpg) · [Sideways iPhone](round-46/iphone-r46-pet-stair-wide-base-light.jpg) · [Sideways iPhone](round-46/iphone-r46-pet-stair-wide-pause-light.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-lower-mid-up.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-upper-mid-up.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-upper-mid-down.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-lower-mid-down.jpg) · [Sideways iPhone](round-46/iphone-r46-verify-pet-path-lower-mid-up.jpg) · [Sideways iPhone](round-46/iphone-r46-verify-pet-path-upper-mid-up.jpg) · [Sideways iPhone](round-46/iphone-r46-verify-pet-path-upper-mid-down.jpg) · [Sideways iPhone](round-46/iphone-r46-verify-pet-path-lower-mid-down.jpg) |
| B02 | Scuff | 1 | Beach return gate boardwalk near (−24.30, 0.32) and (−26.40, −0.31) | A watcher sees the player’s soles sunk into the raised planks after stepping from the sand. The planks are 7.5 cm above the player’s unchanged ground height. The sea pier uses its raised deck height. | [iPad](round-46/ipad-r46-beach-footing-return-boardwalk-dark.jpg) · [iPad](round-46/ipad-r46-beach-footing-return-boardwalk-2-dark.jpg) · [Sideways iPhone](round-46/iphone-r46-beach-footing-return-boardwalk-light.jpg) · [Sideways iPhone](round-46/iphone-r46-beach-footing-return-boardwalk-2-light.jpg) · [iPad](round-46/ipad-r46-beach-footing-pier-control-dark.jpg) · [Sideways iPhone](round-46/iphone-r46-beach-footing-pier-control-light.jpg) |
| C01 | Not working | 2 | Pet Shop ground-floor return aisle near (−1.10, 3.70) | An owner’s own dog can stay upstairs after the owner walks down. Its measured heights over the ground were 3.34 m, 6.54 m while the owner stood within 2.5 m horizontally. It stayed there for a 6.8-second pause. The iPad watcher’s representation came back down and appeared near the owner in the shared run. | [iPad](round-46/ipad-r46-pet-owner-return-dark-first.jpg) · [iPad](round-46/ipad-r46-verify-pet-path-ground-finish.jpg) |
| C02 | Not working | 1 | Pet Shop upper atrium sides, around (−3.67, 1.46) and (3.76, 1.52) | After the owner uses Friends Go to reach the opposite railing, the watcher sees the dog stay across the opening, up to 7.30 m away. Its position stays fixed while the rail blocks its straight path. | [iPad](round-46/ipad-r46-pet-warp-2-before-dark.jpg) · [iPad](round-46/ipad-r46-pet-warp-2-after-dark.jpg) · [PC](round-46/pc-r46-pet-warp-2-owner-dark.jpg) · [iPad](round-46/ipad-r46-pet-warp-3-before-dark.jpg) · [iPad](round-46/ipad-r46-pet-warp-3-after-dark.jpg) · [PC](round-46/pc-r46-pet-warp-3-owner-dark.jpg) · [Sideways iPhone](round-46/iphone-r46-pet-warp-2-before-light.jpg) · [Sideways iPhone](round-46/iphone-r46-pet-warp-2-after-light.jpg) · [PC](round-46/pc-r46-pet-warp-2-owner-light.jpg) · [Sideways iPhone](round-46/iphone-r46-pet-warp-3-before-light.jpg) · [Sideways iPhone](round-46/iphone-r46-pet-warp-3-after-light.jpg) · [PC](round-46/pc-r46-pet-warp-3-owner-light.jpg) |

## Suggested fix order

1. **C01.** In js/03-game.js, review psPet. Its recovery requires both a floor-height difference and a horizontal gap greater than 2.5 m. Use a valid same-floor recovery point when a follower is close in x/z but its floor remains unreachable.
2. **B01.** In js/03-game.js, give each pet in mpPetsTick a height from psSupport at its own coordinates and previous support height. If its next step is unsupported, leave both its feet and height unchanged and stop its walking animation until it can move.
3. **C02.** In js/03-game.js, have warpTo send a placement change through presence. Clear the stale path in mpPetsTick and choose a supported point near the new position. Keep the final point on a supported walkway.
4. **B02.** Extend brAt in js/03-game.js to cover the beach return boardwalk bounds from buildBeach in js/02-world.js. Check both the upper plank height and the transition from the surrounding sand.

## Self-review

- **B01.** Paused midway on the lower staircase after ordinary walking. The watcher’s timed pause repeated across both touch profiles and the lighter and darker runs. The central atrium guard passed separately.
- **B02.** Repeated the sand-to-boardwalk walk on both touch watcher profiles. A ray probed the plank beneath the watched avatar. Sand and the existing sea-pier height were sampled as controls.
- **C01.** Two native descents reproduced the dog at a higher floor height. The shared PC-owner replay showed the owner and watcher disagreeing about the pet’s floor. The separate iPad-owner replay held the ground-floor position for 6.8 seconds of game movement and saw no change upstairs.
- **C02.** Repeated Friends Go using the phone interface to a third player across the railing. Advanced 150 movement updates spanning 6.75 seconds after arrival on both watcher profiles.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Beach Bus Stop | PC | 2.14 | 5.62 | 12 | 11,902 | 20 | 28 | [View](round-46/pc-perf-r46-beach-bus-stop.jpg) |
| Beach Pier Start | PC | 2.39 | 5.02 | 12 | 18,730 | 45 | 28 | [View](round-46/pc-perf-r46-beach-pier-start.jpg) |
| Beach Pier Tip | PC | 1.8 | 5.57 | 10 | 17,242 | 39 | 28 | [View](round-46/pc-perf-r46-beach-pier-tip.jpg) |
| Beach Return Shelter Bench | PC | 1.1 | 5.43 | 6 | 18,616 | 28 | 29 | [View](round-46/pc-perf-r46-beach-return-shelter-bench.jpg) |
| School Hall Exit | PC | 1.33 | 5.27 | 7 | 4,384 | 15 | 32 | [View](round-46/pc-perf-r46-school-hall-exit.jpg) |
| Math Board Close | PC | 1.44 | 5.55 | 8 | 1,394 | 13 | 36 | [View](round-46/pc-perf-r46-math-board-close.jpg) |
| English Books | PC | 0.9 | 5.57 | 5 | 4,000 | 14 | 39 | [View](round-46/pc-perf-r46-english-books.jpg) |
| Library West Table | PC | 1.04 | 5.75 | 6 | 21,420 | 53 | 42 | [View](round-46/pc-perf-r46-library-west-table.jpg) |
| Library East Shelves | PC | 0.79 | 5.05 | 4 | 6,446 | 21 | 42 | [View](round-46/pc-perf-r46-library-east-shelves.jpg) |
| Toys Claw | PC | 1.09 | 5.50 | 6 | 10,778 | 57 | 46 | [View](round-46/pc-perf-r46-toys-claw.jpg) |
| Salon Pink Chair | PC | 1.58 | 5.07 | 8 | 4,138 | 17 | 49 | [View](round-46/pc-perf-r46-salon-pink-chair.jpg) |
| Fire Engine | PC | 1.13 | 6.20 | 7 | 2,890 | 14 | 50 | [View](round-46/pc-perf-r46-fire-engine.jpg) |
| Fire Pole Up | PC | 3.05 | 5.25 | 16 | 1,470 | 11 | 50 | [View](round-46/pc-perf-r46-fire-pole-up.jpg) |
| Pizza Counter | PC | 1.25 | 5.60 | 7 | 3,056 | 28 | 53 | [View](round-46/pc-perf-r46-pizza-counter.jpg) |
| Pizza Oven | PC | 2.87 | 5.23 | 15 | 2,064 | 14 | 54 | [View](round-46/pc-perf-r46-pizza-oven.jpg) |
| Beach Pier Rail | iPad | 0.96 | 5.22 | 5 | 18,114 | 45 | 27 | [View](round-46/ipad-perf-r46-beach-pier-rail.jpg) |
| School East Door | iPad | 1.54 | 5.20 | 8 | 5,792 | 27 | 32 | [View](round-46/ipad-perf-r46-school-east-door.jpg) |
| History Globe | iPad | 1.83 | 5.47 | 10 | 2,366 | 13 | 34 | [View](round-46/ipad-perf-r46-history-globe.jpg) |
| Library Entry | iPad | 0.73 | 8.23 | 6 | 22,526 | 13 | 36 | [View](round-46/ipad-perf-r46-library-entry.jpg) |
| Toy Store train display | iPad | 0.66 | 6.07 | 4 | 1,292 | 25 | 37 | [View](round-46/ipad-perf-r46-toys-train.jpg) |
| Salon Mirror Ceiling | iPad | 2.15 | 5.12 | 11 | 1,346 | 13 | 40 | [View](round-46/ipad-perf-r46-salon-mirror-ceiling.jpg) |
| Fire Station truck, side view | iPad | 1.85 | 5.42 | 10 | 2,324 | 14 | 40 | [View](round-46/ipad-perf-r46-fire-engine-side.jpg) |
| Pizza Menu Wall | iPad | 1.72 | 5.80 | 10 | 3,008 | 21 | 43 | [View](round-46/ipad-perf-r46-pizza-menu-wall.jpg) |
| Pet Shop floor 2 west railing | iPad | 0.17 | 18.08 | 3 | 53,798 | 216 | 45 | [View](round-46/ipad-perf-r46-pet-rail-west-profile.jpg) |
| Beach Pier Seaward | Sideways iPhone | 2.52 | 5.17 | 13 | 14,468 | 24 | 28 | [View](round-46/iphone-perf-r46-beach-pier-seaward.jpg) |
| Beach Bus Shelter | Sideways iPhone | 1.79 | 5.02 | 9 | 19,864 | 28 | 30 | [View](round-46/iphone-perf-r46-beach-bus-shelter.jpg) |
| School approach | Sideways iPhone | 0.78 | 5.13 | 4 | 138,795 | 75 | 36 | [View](round-46/iphone-perf-r46-school-yard.jpg) |
| English Side Wall | Sideways iPhone | 2.79 | 5.02 | 14 | 4,948 | 16 | 41 | [View](round-46/iphone-perf-r46-english-side-wall.jpg) |
| Library South Books | Sideways iPhone | 1.85 | 5.42 | 10 | 13,070 | 25 | 43 | [View](round-46/iphone-perf-r46-library-south-books.jpg) |
| Toys Castle Side | Sideways iPhone | 1.55 | 5.15 | 8 | 5,766 | 37 | 45 | [View](round-46/iphone-perf-r46-toys-castle-side.jpg) |
| Salon Blue Chair | Sideways iPhone | 3.63 | 5.23 | 19 | 3,714 | 17 | 48 | [View](round-46/iphone-perf-r46-salon-blue-chair.jpg) |
| Fire Engine Bumper | Sideways iPhone | 3.87 | 5.17 | 20 | 2,570 | 16 | 49 | [View](round-46/iphone-perf-r46-fire-engine-bumper.jpg) |
| Pizza Left Table Edge | Sideways iPhone | 3.33 | 5.10 | 17 | 3,460 | 18 | 50 | [View](round-46/iphone-perf-r46-pizza-left-table-edge.jpg) |
| Pet Shop floor 3 east railing | Sideways iPhone | 0.31 | 9.68 | 3 | 115,140 | 252 | 52 | [View](round-46/iphone-perf-r46-pet-rail-east-profile.jpg) |
| Club Round Table | Sideways iPhone | 0.58 | 5.22 | 3 | 40,946 | 409 | 68 | [View](round-46/iphone-perf-r46-club-round-table.jpg) |
| English Homework Active | Sideways iPhone | 0.37 | 8.10 | 3 | 5,270 | 28 | 86 | [View](round-46/iphone-perf-r39-english-homework-active.jpg) |
| Home Dance Active | Sideways iPhone | 1.09 | 5.48 | 6 | 8,376 | 97 | 165 | [View](round-46/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **School approach** on Sideways iPhone, with **138,795 triangles and 75 draws**. [Heaviest view](round-46/iphone-perf-r46-school-yard.jpg)

The three slowest software-rendered samples were Pet Shop floor 2 west railing (iPad, 0.17 FPS), Pet Shop floor 3 east railing (Sideways iPhone, 0.31 FPS), English Homework Active (Sideways iPhone, 0.37 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

### Geometry candidates

- **Beach, pier and bus stop.** Group repeated planks and post caps separately with tight bounds. Reduce segments on distant palms and small pegs. Remove faces where buried supports meet the deck. Preserve the edge of the shoreline, railing silhouette and the ground shadow near the stop.
- **School and Library.** Bake static same-material shelf and desk components by room sector. Trim the underside of closed book backs and hidden desk intersections. Keep books and wall text legible at the reading distance.
- **Toy Store and Salon.** Keep claw tray silhouettes and moving grip and capsule meshes. Reduce small shelf copies and hidden chair pedestal faces. Recheck mirror submissions separately when changing Salon geometry.
- **Fire Station and Pizzeria.** Keep the truck tyre and pizza shapes. Try fewer segments on small hardware, invisible faces behind the cabinets and counter panel joints. Keep the bell and fire pole silhouettes and compare the shadow pass separately.
- **Pet Shop and club.** Keep atrium posts, the rail hit zones and the outline of each near pet. Tighten bounds for fixture batches and underside pieces, and keep the regulars and their role targets visible at the table.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Beach Bus Stop · PC · 11,902 triangles</summary>

View `beach` (-31.00, 1.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 9,410 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-46/pc-perf-r46-beach-bus-stop.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 175.43 × 22.51 × 485.80 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 174.51 × 22.13 × 484.03 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildBeach / busStopBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Pier Start · PC · 18,730 triangles</summary>

View `beach` (8.55, -14.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-46/pc-perf-r46-beach-pier-start.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 175.43 × 22.51 × 485.80 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 174.51 × 22.13 × 484.03 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / busStopBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 940 | 1 | 940 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / busStopBeach, batch 10 · baked mesh | 39.14 × 11.52 × 19.31 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / busStopBeach, batch 7 · baked mesh | 38.34 × 11.86 × 17.67 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / busStopBeach, batch 9 · baked mesh | 32.47 × 11.22 × 17.10 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / busStopBeach, batch 6 · baked mesh | 31.81 × 10.97 × 18.37 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Tip · PC · 17,242 triangles</summary>

View `beach` (23.55, -14.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,290 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-46/pc-perf-r46-beach-pier-tip.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 175.43 × 22.51 × 485.80 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 174.51 × 22.13 × 484.03 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / busStopBeach, batch 10 · baked mesh | 39.14 × 11.52 × 19.31 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / busStopBeach, batch 7 · baked mesh | 38.34 × 11.86 × 17.67 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / busStopBeach, batch 9 · baked mesh | 32.47 × 11.22 × 17.10 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / busStopBeach, batch 6 · baked mesh | 31.81 × 10.97 × 18.37 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / busStopBeach, batch 8 · baked mesh | 25.82 × 12.41 × 16.08 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / busStopBeach, batch 5 · baked mesh | 25.14 × 10.44 × 14.17 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Return Shelter Bench · PC · 18,616 triangles</summary>

View `beach` (-25.75, -1.23) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,840 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-46/pc-perf-r46-beach-return-shelter-bench.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 175.43 × 22.51 × 485.80 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 174.51 × 22.13 × 484.03 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,844 | 1 | 2,844 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / busStopBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,844 | 1 | 2,844 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / busStopBeach, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / busStopBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / busStopBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 212 | 1 | 212 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 176 | 1 | 176 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School Hall Exit · PC · 4,384 triangles</summary>

View `school` (-0.15, 2.10) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,788 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-school-hall-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Math Board Close · PC · 1,394 triangles</summary>

View `cl_math` (1.72, -2.36) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,284 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-math-board-close.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 336 | 1 | 336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 284 | 1 | 284 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | cl_math root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | cl_math root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>English Books · PC · 4,000 triangles</summary>

View `cl_english` (-3.28, 1.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,232 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-english-books.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 1,644 | 1 | 1,644 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,560 | 1 | 1,560 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library West Table · PC · 21,420 triangles</summary>

View `library` (-2.30, 0.57) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 13,116 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-library-west-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 9,376 | 1 | 9,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,912 | 1 | 8,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / bookcase scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library East Shelves · PC · 6,446 triangles</summary>

View `library` (4.30, 0.42) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,196 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-library-east-shelves.jpg)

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
<summary>Toys Claw · PC · 10,778 triangles</summary>

View `toys` (-3.63, -1.69) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,418 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-toys-claw.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Salon Pink Chair · PC · 4,138 triangles</summary>

View `salon` (-0.90, -0.64) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-salon-pink-chair.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,472 | 1 | 1,472 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,400 | 1 | 1,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Engine · PC · 2,890 triangles</summary>

View `fire` (-2.45, 3.31) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-fire-engine.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,448 | 1 | 1,448 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 816 | 1 | 816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Pole Up · PC · 1,470 triangles</summary>

View `fire` (3.65, -0.70) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,620 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-fire-pole-up.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Pizza Counter · PC · 3,056 triangles</summary>

View `pizza` (2.00, -1.98) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-pizza-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 880 | 1 | 880 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizza Oven · PC · 2,064 triangles</summary>

View `pizza` (-1.71, -0.10) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,560 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/pc-perf-r46-pizza-oven.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,084 | 1 | 1,084 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 520 | 1 | 520 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Pier Rail · iPad · 18,114 triangles</summary>

View `beach` (18.40, -14.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,214 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-46/ipad-perf-r46-beach-pier-rail.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 168.54 × 20.89 × 479.17 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 167.62 × 20.52 × 477.40 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / busStopBeach, batch 10 · baked mesh | 39.28 × 11.05 × 17.13 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / busStopBeach, batch 7 · baked mesh | 39.30 × 11.86 × 17.67 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / busStopBeach, batch 6 · baked mesh | 31.57 × 10.05 × 14.84 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / busStopBeach, batch 9 · baked mesh | 31.26 × 10.10 × 17.36 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / busStopBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / busStopBeach, batch 8 · baked mesh | 26.64 × 9.83 × 16.47 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>School East Door · iPad · 5,792 triangles</summary>

View `school` (2.45, 0.36) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,736 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/ipad-perf-r46-school-east-door.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Maple / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Maple / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mrs. Maple / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>History Globe · iPad · 2,366 triangles</summary>

View `cl_history` (-2.20, 2.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,662 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/ipad-perf-r46-history-globe.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 890 | 1 | 890 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 682 | 1 | 682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Entry · iPad · 22,526 triangles</summary>

View `library` (0.70, 3.52) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,260 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/ipad-perf-r46-library-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildLibrary / bookcase, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store train display · iPad · 1,292 triangles</summary>

View `toys` (3.40, 0.55) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/ipad-perf-r46-toys-train.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 396 | 1 | 396 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Mirror Ceiling · iPad · 1,346 triangles</summary>

View `salon` (-3.05, -2.25) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/ipad-perf-r46-salon-mirror-ceiling.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Station truck, side view · iPad · 2,324 triangles</summary>

View `fire` (0.15, -0.46) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/ipad-perf-r46-fire-engine-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,168 | 1 | 1,168 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Pizza Menu Wall · iPad · 3,008 triangles</summary>

View `pizza` (-0.35, -1.88) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,988 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/ipad-perf-r46-pizza-menu-wall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 976 | 1 | 976 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pet Shop floor 2 west railing · iPad · 53,798 triangles</summary>

View `pets` (-4.34, 0.90) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,306 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/ipad-perf-r46-pet-rail-west-profile.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,924 | 1 | 21,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,064 | 1 | 9,064 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,286 | 1 | 4,286 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,610 | 1 | 2,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Seaward · Sideways iPhone · 14,468 triangles</summary>

View `beach` (20.85, -13.75) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,224 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-46/iphone-perf-r46-beach-pier-seaward.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 166.31 × 22.73 × 472.44 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 165.40 × 22.36 × 470.67 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / busStopBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / busStopBeach, batch 10 · baked mesh | 40.62 × 10.99 × 16.37 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildBeach / busStopBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / busStopBeach, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / busStopBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 308 | 1 | 308 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / busStopBeach, batch 0 · baked mesh outline | 0.51 × 2.28 × 2.42 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Bus Shelter · Sideways iPhone · 19,864 triangles</summary>

View `beach` (-25.50, 0.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,712 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-46/iphone-perf-r46-beach-bus-shelter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / busStopBeach, batch 4 · baked mesh outline | 166.31 × 22.73 × 472.44 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / busStopBeach, batch 4 · baked mesh | 165.40 × 22.36 × 470.67 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>School approach · Sideways iPhone · 138,795 triangles</summary>

View `city` (-25.30, -53.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 95,144 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-46/iphone-perf-r46-school-yard.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,586 | 1 | 19,586 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,100 | 1 | 7,100 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,100 | 1 | 7,100 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 5,462 | 1 | 5,462 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,120 | 1 | 5,120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 0 · baked mesh outline | 36.53 × 9.84 × 30.04 | 5,086 | 1 | 5,086 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>English Side Wall · Sideways iPhone · 4,948 triangles</summary>

View `cl_english` (-1.73, 1.96) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,232 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/iphone-perf-r46-english-side-wall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,160 | 1 | 2,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,988 | 1 | 1,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library South Books · Sideways iPhone · 13,070 triangles</summary>

View `library` (2.94, 1.77) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,244 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/iphone-perf-r46-library-south-books.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 5,728 | 1 | 5,728 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 5,456 | 1 | 5,456 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ms. Page / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Page / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Page / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Page / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Toys Castle Side · Sideways iPhone · 5,766 triangles</summary>

View `toys` (1.14, -2.65) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,002 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/iphone-perf-r46-toys-castle-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,118 | 1 | 2,118 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,050 | 1 | 1,050 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Toby / buildActors · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Blue Chair · Sideways iPhone · 3,714 triangles</summary>

View `salon` (2.80, -1.52) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/iphone-perf-r46-salon-blue-chair.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,256 | 1 | 1,256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Engine Bumper · Sideways iPhone · 2,570 triangles</summary>

View `fire` (-2.37, 2.40) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,940 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/iphone-perf-r46-fire-engine-bumper.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Pizza Left Table Edge · Sideways iPhone · 3,460 triangles</summary>

View `pizza` (-2.73, 2.15) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,868 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/iphone-perf-r46-pizza-left-table-edge.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,780 | 1 | 1,780 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 892 | 1 | 892 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop floor 3 east railing · Sideways iPhone · 115,140 triangles</summary>

View `pets` (4.49, 1.60) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,756 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/iphone-perf-r46-pet-rail-east-profile.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / packBuild, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / packBuild, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,908 | 1 | 9,908 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / packBuild, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / packBuild, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,666 | 1 | 1,666 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Round Table · Sideways iPhone · 40,946 triangles</summary>

View `mafia` (0.01, 2.27) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,692 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-46/iphone-perf-r46-club-round-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>English Homework Active · Sideways iPhone · 5,270 triangles</summary>

View `cl_english` (0.00, -3.66) at 13:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,540 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-46/iphone-perf-r39-english-homework-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,088 | 1 | 2,088 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,952 | 1 | 1,952 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-46/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

61 day views and 61 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Beach Bus Shelter | [Day](round-46/pc-r46-walk-beach-bus-shelter-day.jpg) | [Night](round-46/pc-r46-walk-beach-bus-shelter-night.jpg) |
| Beach Bus Stop | [Day](round-46/pc-r46-walk-beach-bus-stop-day.jpg) | [Night](round-46/pc-r46-walk-beach-bus-stop-night.jpg) |
| Beach Central Shore | [Day](round-46/pc-r46-walk-beach-central-shore-day.jpg) | [Night](round-46/pc-r46-walk-beach-central-shore-night.jpg) |
| Beach Lagoon | [Day](round-46/pc-r46-walk-beach-lagoon-day.jpg) | [Night](round-46/pc-r46-walk-beach-lagoon-night.jpg) |
| Beach Pier Entrance | [Day](round-46/pc-r46-walk-beach-pier-entrance-day.jpg) | [Night](round-46/pc-r46-walk-beach-pier-entrance-night.jpg) |
| Beach Pier Rail | [Day](round-46/pc-r46-walk-beach-pier-rail-day.jpg) | [Night](round-46/pc-r46-walk-beach-pier-rail-night.jpg) |
| Beach Pier Start | [Day](round-46/pc-r46-walk-beach-pier-start-day.jpg) | [Night](round-46/pc-r46-walk-beach-pier-start-night.jpg) |
| Beach Pier Tip | [Day](round-46/pc-r46-walk-beach-pier-tip-day.jpg) | [Night](round-46/pc-r46-walk-beach-pier-tip-night.jpg) |
| Beach Pier Under Deck | [Day](round-46/pc-r46-walk-beach-pier-under-deck-day.jpg) | [Night](round-46/pc-r46-walk-beach-pier-under-deck-night.jpg) |
| Beach Return Shelter Bench | [Day](round-46/pc-r46-walk-beach-return-shelter-bench-day.jpg) | [Night](round-46/pc-r46-walk-beach-return-shelter-bench-night.jpg) |
| Beach Surf | [Day](round-46/pc-r46-walk-beach-surf-day.jpg) | [Night](round-46/pc-r46-walk-beach-surf-night.jpg) |
| Beach Waterline | [Day](round-46/pc-r46-walk-beach-waterline-day.jpg) | [Night](round-46/pc-r46-walk-beach-waterline-night.jpg) |
| English Blackboard | [Day](round-46/pc-r46-walk-english-blackboard-day.jpg) | [Night](round-46/pc-r46-walk-english-blackboard-night.jpg) |
| English Side Wall | [Day](round-46/pc-r46-walk-english-side-wall-day.jpg) | [Night](round-46/pc-r46-walk-english-side-wall-night.jpg) |
| Fire Engine | [Day](round-46/pc-r46-walk-fire-engine-day.jpg) | [Night](round-46/pc-r46-walk-fire-engine-night.jpg) |
| Fire Engine Bumper | [Day](round-46/pc-r46-walk-fire-engine-bumper-day.jpg) | [Night](round-46/pc-r46-walk-fire-engine-bumper-night.jpg) |
| Fire Engine Low | [Day](round-46/pc-r46-walk-fire-engine-low-day.jpg) | [Night](round-46/pc-r46-walk-fire-engine-low-night.jpg) |
| Fire Station truck, side view | [Day](round-46/pc-r46-walk-fire-engine-side-day.jpg) | [Night](round-46/pc-r46-walk-fire-engine-side-night.jpg) |
| Fire Station exterior | [Day](round-46/pc-r46-walk-fire-front-real-day.jpg) | [Night](round-46/pc-r46-walk-fire-front-real-night.jpg) |
| Fire Lockers | [Day](round-46/pc-r46-walk-fire-lockers-day.jpg) | [Night](round-46/pc-r46-walk-fire-lockers-night.jpg) |
| Fire Pole | [Day](round-46/pc-r46-walk-fire-pole-day.jpg) | [Night](round-46/pc-r46-walk-fire-pole-night.jpg) |
| Fire Pole Up | [Day](round-46/pc-r46-walk-fire-pole-up-day.jpg) | [Night](round-46/pc-r46-walk-fire-pole-up-night.jpg) |
| History Blackboard | [Day](round-46/pc-r46-walk-history-blackboard-day.jpg) | [Night](round-46/pc-r46-walk-history-blackboard-night.jpg) |
| History Globe | [Day](round-46/pc-r46-walk-history-globe-day.jpg) | [Night](round-46/pc-r46-walk-history-globe-night.jpg) |
| History Side Wall | [Day](round-46/pc-r46-walk-history-side-wall-day.jpg) | [Night](round-46/pc-r46-walk-history-side-wall-night.jpg) |
| Library Ceiling | [Day](round-46/pc-r46-walk-library-ceiling-day.jpg) | [Night](round-46/pc-r46-walk-library-ceiling-night.jpg) |
| Library East Shelves | [Day](round-46/pc-r46-walk-library-east-shelves-day.jpg) | [Night](round-46/pc-r46-walk-library-east-shelves-night.jpg) |
| Library Entry | [Day](round-46/pc-r46-walk-library-entry-day.jpg) | [Night](round-46/pc-r46-walk-library-entry-night.jpg) |
| Library Reading Corner | [Day](round-46/pc-r46-walk-library-reading-corner-day.jpg) | [Night](round-46/pc-r46-walk-library-reading-corner-night.jpg) |
| Library South Books | [Day](round-46/pc-r46-walk-library-south-books-day.jpg) | [Night](round-46/pc-r46-walk-library-south-books-night.jpg) |
| Library West Table | [Day](round-46/pc-r46-walk-library-west-table-day.jpg) | [Night](round-46/pc-r46-walk-library-west-table-night.jpg) |
| Math Blackboard | [Day](round-46/pc-r46-walk-math-blackboard-day.jpg) | [Night](round-46/pc-r46-walk-math-blackboard-night.jpg) |
| Math Board Close | [Day](round-46/pc-r46-walk-math-board-close-day.jpg) | [Night](round-46/pc-r46-walk-math-board-close-night.jpg) |
| Math Desk Leg | [Day](round-46/pc-r46-walk-math-desk-leg-day.jpg) | [Night](round-46/pc-r46-walk-math-desk-leg-night.jpg) |
| Math Last Row | [Day](round-46/pc-r46-walk-math-last-row-day.jpg) | [Night](round-46/pc-r46-walk-math-last-row-night.jpg) |
| Pizza Counter | [Day](round-46/pc-r46-walk-pizza-counter-day.jpg) | [Night](round-46/pc-r46-walk-pizza-counter-night.jpg) |
| Pizza Left Table Edge | [Day](round-46/pc-r46-walk-pizza-left-table-edge-day.jpg) | [Night](round-46/pc-r46-walk-pizza-left-table-edge-night.jpg) |
| Pizza Menu Wall | [Day](round-46/pc-r46-walk-pizza-menu-wall-day.jpg) | [Night](round-46/pc-r46-walk-pizza-menu-wall-night.jpg) |
| Pizza Oven | [Day](round-46/pc-r46-walk-pizza-oven-day.jpg) | [Night](round-46/pc-r46-walk-pizza-oven-night.jpg) |
| Pizza Shop Front | [Day](round-46/pc-r46-walk-pizza-shop-front-day.jpg) | [Night](round-46/pc-r46-walk-pizza-shop-front-night.jpg) |
| Salon Blue Chair | [Day](round-46/pc-r46-walk-salon-blue-chair-day.jpg) | [Night](round-46/pc-r46-walk-salon-blue-chair-night.jpg) |
| Salon Counter | [Day](round-46/pc-r46-walk-salon-counter-day.jpg) | [Night](round-46/pc-r46-walk-salon-counter-night.jpg) |
| Salon Mirror Ceiling | [Day](round-46/pc-r46-walk-salon-mirror-ceiling-day.jpg) | [Night](round-46/pc-r46-walk-salon-mirror-ceiling-night.jpg) |
| Salon Pink Chair | [Day](round-46/pc-r46-walk-salon-pink-chair-day.jpg) | [Night](round-46/pc-r46-walk-salon-pink-chair-night.jpg) |
| Salon Pink Mirror | [Day](round-46/pc-r46-walk-salon-pink-mirror-day.jpg) | [Night](round-46/pc-r46-walk-salon-pink-mirror-night.jpg) |
| Salon Product Shelf | [Day](round-46/pc-r46-walk-salon-product-shelf-day.jpg) | [Night](round-46/pc-r46-walk-salon-product-shelf-night.jpg) |
| School Ceiling | [Day](round-46/pc-r46-walk-school-ceiling-day.jpg) | [Night](round-46/pc-r46-walk-school-ceiling-night.jpg) |
| School East Door | [Day](round-46/pc-r46-walk-school-east-door-day.jpg) | [Night](round-46/pc-r46-walk-school-east-door-night.jpg) |
| School Hall | [Day](round-46/pc-r46-walk-school-hall-day.jpg) | [Night](round-46/pc-r46-walk-school-hall-night.jpg) |
| School Hall Return | [Day](round-46/pc-r46-walk-school-hall-return-day.jpg) | [Night](round-46/pc-r46-walk-school-hall-return-night.jpg) |
| School Lockers | [Day](round-46/pc-r46-walk-school-lockers-day.jpg) | [Night](round-46/pc-r46-walk-school-lockers-night.jpg) |
| School Trophies | [Day](round-46/pc-r46-walk-school-trophies-day.jpg) | [Night](round-46/pc-r46-walk-school-trophies-night.jpg) |
| School approach | [Day](round-46/pc-r46-walk-school-yard-day.jpg) | [Night](round-46/pc-r46-walk-school-yard-night.jpg) |
| Toys Castle | [Day](round-46/pc-r46-walk-toys-castle-day.jpg) | [Night](round-46/pc-r46-walk-toys-castle-night.jpg) |
| Toys Castle Side | [Day](round-46/pc-r46-walk-toys-castle-side-day.jpg) | [Night](round-46/pc-r46-walk-toys-castle-side-night.jpg) |
| Toys Castle Underside | [Day](round-46/pc-r46-walk-toys-castle-underside-day.jpg) | [Night](round-46/pc-r46-walk-toys-castle-underside-night.jpg) |
| Toys Claw | [Day](round-46/pc-r46-walk-toys-claw-day.jpg) | [Night](round-46/pc-r46-walk-toys-claw-night.jpg) |
| Toys Entrance | [Day](round-46/pc-r46-walk-toys-entrance-day.jpg) | [Night](round-46/pc-r46-walk-toys-entrance-night.jpg) |
| Toys Shelf West | [Day](round-46/pc-r46-walk-toys-shelf-west-day.jpg) | [Night](round-46/pc-r46-walk-toys-shelf-west-night.jpg) |
| Toy Store train display | [Day](round-46/pc-r46-walk-toys-train-day.jpg) | [Night](round-46/pc-r46-walk-toys-train-night.jpg) |
| Toys Train Side | [Day](round-46/pc-r46-walk-toys-train-side-day.jpg) | [Night](round-46/pc-r46-walk-toys-train-side-night.jpg) |
