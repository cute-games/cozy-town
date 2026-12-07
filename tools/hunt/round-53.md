# Cozy Town bug hunt · Round 53

Tested **2026120639**, commit **04db6252** on **claude/hunt-fixes**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Light and dark themes, daylight and snowy winter night were covered. Independent test saves and one local presence relay powered the six-client playtest. Selected test dates, starting cash and positions made the replays comparable. Native Playwright keyboard, mouse and touch inputs exercised the player actions.

**New findings** · 1 lag · 1 scuff · 2 not working.

## Verify · Round 52 fixes

| Previous finding | Result | Evidence |
| --- | --- | --- |
| r52 B01 · Big-pet platform collision | **Fixed.** 2/2 bear exams moved the collision with Dr. Rūta. Walking stopped at her new position. The original spot cleared during the exam, then blocked movement again when she returned. | [PC](round-53/pc-r53-find-platform-walk-0-approach.jpg) · [PC](round-53/pc-r53-find-platform-walk-0-body.jpg) · [Sideways iPhone](round-53/iphone-r53-find-platform-walk-1-approach.jpg) · [Sideways iPhone](round-53/iphone-r53-find-platform-walk-1-body.jpg) |
| r52 C01 · Open Vet card after a missed time | **Fixed.** 2/2 expired bookings changed the open card directly to available slots. The stale Cancel was gone, and the balance was unchanged. | [PC](round-53/pc-r53-find-vet-expiry-0-booked.jpg) · [PC](round-53/pc-r53-find-vet-expiry-0-expired.jpg) · [iPad](round-53/ipad-r53-find-vet-expiry-1-booked.jpg) · [iPad](round-53/ipad-r53-find-vet-expiry-1-expired.jpg) |
| r52 C02 · Unbooked player asks Nurse Penny about a friend’s exam across 13:00 | **Fixed.** 2/2 calls went to the booking screen while the friend’s exam was live. The walk-up directions returned after the exam. | [iPad](round-53/ipad-r53-find-vet-counter-0-direction.jpg) · [PC](round-53/pc-r53-find-vet-counter-0-active-exam.jpg) · [iPad](round-53/ipad-r53-find-vet-counter-0-after-exam.jpg) · [Sideways iPhone](round-53/iphone-r53-find-vet-counter-1-direction.jpg) · [iPad](round-53/ipad-r53-find-vet-counter-1-active-exam.jpg) · [Sideways iPhone](round-53/iphone-r53-find-vet-counter-1-after-exam.jpg) |
| r52 C03 · Continue typing at the end of the pet name through closing | **Fixed.** 2/2 open cards kept focus at 20:00, disabled Adopt and accepted the remaining letters without a new tap. | [PC](round-53/pc-r53-find-adopt-focus-0-typing.jpg) · [PC](round-53/pc-r53-find-adopt-focus-0-closed.jpg) · [PC](round-53/pc-r53-find-adopt-focus-0-after-typing.jpg) · [Sideways iPhone](round-53/iphone-r53-find-adopt-focus-1-typing.jpg) · [Sideways iPhone](round-53/iphone-r53-find-adopt-focus-1-closed.jpg) · [Sideways iPhone](round-53/iphone-r53-find-adopt-focus-1-after-typing.jpg) |
| r52 A01 · Release healthy-week ribbon geometry | **Fixed.** 4/4 weekday transitions disposed all 60 tracked geometries across the successful replays when the model dropped the ribbon. | [PC](round-53/pc-r53-find-ribbon-0-0-earned.jpg) · [PC](round-53/pc-r53-find-ribbon-0-0-weekday.jpg) · [PC](round-53/pc-r53-find-ribbon-0-1-earned.jpg) · [PC](round-53/pc-r53-find-ribbon-0-1-weekday.jpg) · [iPad](round-53/ipad-r53-find-ribbon-1-0-earned.jpg) · [iPad](round-53/ipad-r53-find-ribbon-1-0-weekday.jpg) · [iPad](round-53/ipad-r53-find-ribbon-1-1-earned.jpg) · [iPad](round-53/ipad-r53-find-ribbon-1-1-weekday.jpg) |

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 1 | Vet reception at Nurse Penny, around (2.90, −0.25), followed by Dr. Rūta upstairs | Book the 13:00 time in advance. If a friend’s 11:00–13:00 exam runs over, Nurse Penny tells the booked player Dr. Rūta will see them now and sends them upstairs. Upstairs, the doctor correctly asks them to wait. Nobody is billed twice. | [Sideways iPhone](round-53/iphone-r53-find-booked-desk-1-booking.jpg) · [Sideways iPhone](round-53/iphone-r53-find-booked-desk-1-go-up.jpg) · [Sideways iPhone](round-53/iphone-r53-find-booked-desk-1-asked-to-wait.jpg) · [Sideways iPhone](round-53/iphone-r53-find-booked-desk-1-after-exam.jpg) · [iPad](round-53/ipad-r53-find-booked-desk-0-booking.jpg) · [iPad](round-53/ipad-r53-find-booked-desk-0-go-up.jpg) · [iPad](round-53/ipad-r53-find-booked-desk-0-asked-to-wait.jpg) · [iPad](round-53/ipad-r53-find-booked-desk-0-after-exam.jpg) |
| C02 | Not working | 1 | Pet Shop ground floor kitten pen, x 4.26–4.78, z −3.60 | Place the caret in the middle of the name and keep the Adopt card open across 20:00. The refresh keeps the existing text and focus and moves the caret to the end. Typing y after Snow in Snowcat produces Snowcaty. A tap or arrow key is needed to continue the edit at its original place. | [PC](round-53/pc-r53-find-adopt-caret-0-before.jpg) · [PC](round-53/pc-r53-find-adopt-caret-0-after.jpg) · [PC](round-53/pc-r53-find-adopt-caret-0-control.jpg) · [Sideways iPhone](round-53/iphone-r53-find-adopt-caret-1-before.jpg) · [Sideways iPhone](round-53/iphone-r53-find-adopt-caret-1-after.jpg) · [Sideways iPhone](round-53/iphone-r53-find-adopt-caret-1-control.jpg) |
| B01 | Scuff | 1 | Pizzeria and Fire Station floor at (0.32, 1.64), watching a standing friend | A standing friend’s shoes have disconnected dark tabs at the toes. Part of the lower outline disappears into the floor. The shoe surface extends 24 mm through the floor and its outline extends 42 mm. A diagnostic capture lifting the avatar 65 mm reveals the continuous edge. | [iPad](round-53/ipad-r53-find-shoe-0-near.jpg) · [iPad](round-53/ipad-r53-find-shoe-0-opposite.jpg) · [iPad](round-53/ipad-r53-find-shoe-0-floor-control.jpg) · [PC](round-53/pc-r53-find-shoe-1-near.jpg) · [PC](round-53/pc-r53-find-shoe-1-opposite.jpg) · [PC](round-53/pc-r53-find-shoe-1-floor-control.jpg) |
| A01 | Lag | 1 | Pizzeria delivery · Pink house doorway, camera around (13.00, −55.23) | Across 4 paid doorstep scenes, the little room floor used a newly drawn MeshToonMaterial each time. Bye removed its scene and disposed the tracked geometry and texture. The material emitted zero disposal events. The renderer’s total shader-program use counts stayed at 102 and 104 on PC and at 111 and 113 on sideways iPhone across the two successive teardowns on each device. | [PC](round-53/pc-r53-find-pizza-material-0-0-open.jpg) · [PC](round-53/pc-r53-find-pizza-material-0-0-closed.jpg) · [PC](round-53/pc-r53-find-pizza-material-0-1-open.jpg) · [PC](round-53/pc-r53-find-pizza-material-0-1-closed.jpg) · [Sideways iPhone](round-53/iphone-r53-find-pizza-material-1-0-open.jpg) · [Sideways iPhone](round-53/iphone-r53-find-pizza-material-1-0-closed.jpg) · [Sideways iPhone](round-53/iphone-r53-find-pizza-material-1-1-open.jpg) · [Sideways iPhone](round-53/iphone-r53-find-pizza-material-1-1-closed.jpg) |

## Suggested fix order

1. **C01.** In js/03-game.js, apply the vetPeerExam check to the current-booking branch of vetDesk. Keep the reservation and let its owner know about the exam in progress.
2. **C02.** In js/03-game.js, save selectionStart, selectionEnd and selectionDirection in dayTick and restore them after renderAdopt. The current refresh always selects the end.
3. **B01.** In js/01-models.js, give the rounded shoes in makePerson a sole at the standing floor height. Shape the outline to follow that sole and recheck the profile while walking and sitting.
4. **A01.** In js/06-jobs.js, track the per-scene materials made by peekRoom and startCut, then dispose those when endCut releases the temporary group. Keep shared colours and reusable effects.

## Self-review

- **C01.** Used two independent two-player sessions with a confirmed 13:00 reservation. The earlier exam, reception advice, upstairs refusal and after-exam control were captured. The unbooked case passed its round 52 recheck.
- **C02.** Repeated with native text inputs on PC and sideways iPhone. The caret was at character 4 before closing, moved to 7, and accepted the same letter in the intended place after repositioning.
- **B01.** Checked the normal third-person view from opposite sides on iPad and PC. Matched the floor ray and world-space leg bounds. The diagnostic lift separated the floor from the outline for comparison.
- **A01.** Rendered each doorstep before and after Bye on PC and sideways iPhone. Traced material identity, actual submission, the geometry and texture disposal events, and the renderer program references across repeated deliveries.

The rechecks and already tracked findings stay outside the new counts. The Fire Station pole gave its advertised pretend-slide feedback. Flower Shop checkout and the Friends Lane visit succeeded on fresh replays after the first automation timed out. The lag tables describe submitted geometry, including copies that can be occluded.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Ash as Townsfolk, Pip as Mafia. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Big Sal voted out (not Mafia) · 👻 Round 2, night: Vinny Cannoli was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-53/iphone-r53-mafia-1-Fern-result.jpg) · [iPad](round-53/ipad-r53-mafia-1-Ash-result.jpg) · [iPad](round-53/ipad-r53-mafia-1-Pip-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 3. 9/9 logged body taps selected their targets. 👻 Round 1, night: Paulie Pasta was caught · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Pip voted out (not Mafia) · 👻 Round 3, night: Ash was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-53/iphone-r53-mafia-2-Fern-result.jpg) · [iPad](round-53/ipad-r53-mafia-2-Pip-result.jpg) · [iPad](round-53/ipad-r53-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-53/iphone-r53-mafia-2-Fern-eyes.jpg) · [iPad](round-53/ipad-r53-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-53/ipad-r53-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-53/ipad-r53-mafia-1-Pip-night-body.jpg) · [iPad](round-53/ipad-r53-mafia-2-Ash-night-body.jpg) · [iPad](round-53/ipad-r53-mafia-2-Ash-vote-body.jpg) · [iPad](round-53/ipad-r53-mafia-2-Pip-night-body.jpg) · [iPad](round-53/ipad-r53-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-53/iphone-r53-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-53/iphone-r53-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-53/iphone-r53-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The test setup assigned roles to cover Mafia, Doctor, Detective and sleeping townsfolk. The live game advanced its own timers, votes and eliminations.

14/16 measured body-target attempts resolved to the aimed character. The clients used look-around input when a target needed to move into view.

Two live attempts at (700, 233) on the sideways iPhone selected Pip when the test’s torso-height filter named Big Sal. The follow-up ray checks left the cause unresolved.

## Team A · town actions and watcher views

The PC photographer walked the Fire Station, Flower Corner and Pizzeria approaches with keyboard inputs and staged repeatable camera angles. The player and watcher used native action taps and independent saves.

| Area or activity | Evidence |
| --- | --- |
| Fire Station cab, pretend pole and Chief Sparky | [Sideways iPhone](round-53/iphone-r53-fire-engine-cab.jpg) · [iPad](round-53/ipad-perf-r53-fire-pole-side-detail-night.jpg) · [iPad](round-53/ipad-r53-fire-pole-watcher.jpg) · [Sideways iPhone](round-53/iphone-r53-fire-pole-feedback.jpg) · [Sideways iPhone](round-53/iphone-r53-fire-chief-chat.jpg) · [iPad](round-53/ipad-r53-fire-bell-watcher-0.jpg) · [Sideways iPhone](round-53/iphone-r53-fire-bell-0.jpg) |
| Pizzeria pickup, box seen by watcher, phone and payment | [Sideways iPhone](round-53/iphone-r53-pizza-picked-up.jpg) · [iPad](round-53/ipad-r53-pizza-held-watcher.jpg) · [Sideways iPhone](round-53/iphone-r53-pizza-job-phone.jpg) · [Sideways iPhone](round-53/iphone-r53-pizza-wallet-after.jpg) · [Sideways iPhone](round-53/iphone-job-pizza-response-r36.jpg) · [iPad](round-53/ipad-r53-pizza-watcher-front-0.jpg) · [iPad](round-53/ipad-r53-pizza-watcher-step-0.jpg) |
| Flower Shop buying and Flower Corner in summer and winter | [Sideways iPhone](round-53/iphone-perf-r53-flower-corner-gate-night.jpg) · [Sideways iPhone](round-53/iphone-r53-flower-replay-0-summer.jpg) · [Sideways iPhone](round-53/iphone-r53-flower-replay-0-winter.jpg) · [PC](round-53/pc-perf-r53-flower-corner-path-day.jpg) · [iPad](round-53/ipad-perf-r53-flowers-register-side-night.jpg) · [iPad](round-53/ipad-perf-r53-flowers-stems-low-night.jpg) · [iPad](round-53/ipad-r53-flowers-replay-0-watcher.jpg) · [Sideways iPhone](round-53/iphone-perf-r53-flowers-aisle-from-window-night.jpg) · [Sideways iPhone](round-53/iphone-perf-r53-flowers-east-stand-night.jpg) · [Sideways iPhone](round-53/iphone-r53-flowers-replay-0-catalog.jpg) · [Sideways iPhone](round-53/iphone-r53-flowers-replay-0-receipt.jpg) · [PC](round-53/pc-perf-r53-flowers-counter-day.jpg) |
| Christmas square, Santa and the winter garden | [iPad](round-53/ipad-r53-santa-watches.jpg) · [Sideways iPhone](round-53/iphone-r53-santa-first.jpg) · [Sideways iPhone](round-53/iphone-r53-santa-repeat.jpg) · [Sideways iPhone](round-53/iphone-r53-xmas-winter-garden.jpg) |
| Friends Lane knock, guest arrival, chair, leave and lighting | [Sideways iPhone](round-53/iphone-r53-friends-lane-knock.jpg) · [PC](round-53/pc-friends-knock-r53-0.jpg) · [PC](round-53/pc-friends-knock-r53-1.jpg) · [PC](round-53/pc-friends-knock-r53-timed-visitor.jpg) · [Sideways iPhone](round-53/iphone-r53-friend-home-arrival-0.jpg) · [Sideways iPhone](round-53/iphone-r53-friend-home-arrival-1.jpg) · [PC](round-53/pc-r53-home-sees-visitor-0.jpg) · [PC](round-53/pc-r53-home-sees-visitor-1.jpg) · [PC](round-53/pc-r53-friends-guest-seat-0.jpg) · [PC](round-53/pc-r53-friends-guest-seat-1.jpg) · [Sideways iPhone](round-53/iphone-r53-friends-leave-0.jpg) · [Sideways iPhone](round-53/iphone-r53-friends-leave-1.jpg) · [iPad](round-53/ipad-perf-r53-friends-lane-guest-room.jpg) |
| Phone, Back Bar, Coolmath darts and home dance-off | [Sideways iPhone](round-53/iphone-r53-phone-cal.jpg) · [Sideways iPhone](round-53/iphone-r53-phone-job.jpg) · [Sideways iPhone](round-53/iphone-r53-phone-map.jpg) · [Sideways iPhone](round-53/iphone-r53-phone-msg.jpg) · [Sideways iPhone](round-53/iphone-r53-phone-pets.jpg) · [Sideways iPhone](round-53/iphone-r53-phone-quest.jpg) · [Sideways iPhone](round-53/iphone-r53-phone-skills.jpg) · [iPad](round-53/ipad-r53-bar-serve-watcher47.jpg) · [Sideways iPhone](round-53/iphone-r53-bar-menu47.jpg) · [Sideways iPhone](round-53/iphone-r53-bar-order47.jpg) · [Sideways iPhone](round-53/iphone-r53-darts-coolmath-finish.jpg) · [iPad](round-53/ipad-r53-darts-coolmath-watcher.jpg) · [iPad](round-53/ipad-r53-dance-duet-active.jpg) · [iPad](round-53/ipad-r53-dance-duet-result.jpg) · [iPad](round-53/ipad-r53-dance-invite.jpg) · [Sideways iPhone](round-53/iphone-r53-dance-duet-active.jpg) · [Sideways iPhone](round-53/iphone-r53-dance-duet-result.jpg) · [iPad](round-53/ipad-r53-replay-dance-duet-active.jpg) · [iPad](round-53/ipad-r53-replay-dance-duet-result.jpg) · [iPad](round-53/ipad-r53-replay-dance-invite.jpg) · [Sideways iPhone](round-53/iphone-r53-replay-dance-duet-active.jpg) · [Sideways iPhone](round-53/iphone-r53-replay-dance-duet-result.jpg) |

Keyboard routes reached 12/12 attempted waypoints. [PC](round-53/pc-r53-walked-flower-corner-1-day.jpg) · [PC](round-53/pc-r53-walked-flower-corner-1-night.jpg) · [PC](round-53/pc-r53-walked-flower-corner-2-day.jpg) · [PC](round-53/pc-r53-walked-flower-corner-2-night.jpg) · [PC](round-53/pc-r53-walked-pizzeria-1-day.jpg) · [PC](round-53/pc-r53-walked-pizzeria-1-night.jpg) · [PC](round-53/pc-r53-walked-pizzeria-2-day.jpg) · [PC](round-53/pc-r53-walked-pizzeria-2-night.jpg) · [PC](round-53/pc-r53-walked-station-1-day.jpg) · [PC](round-53/pc-r53-walked-station-1-night.jpg) · [PC](round-53/pc-r53-walked-station-2-day.jpg) · [PC](round-53/pc-r53-walked-station-2-night.jpg)

**Side-on friend walk.** Over 18 watcher frames the player moved 36.88 m. Arms swung through 0.88 rad and legs 1.09 rad, with 3.4 cm of torso bob. Body yaw changed by up to 91° after the input turned. [Watcher clip](round-53/r53-side-player-iphone.webm)

**Side-on townsfolk.** Across 17 frames the arm range was 0.88 rad and the leg range 1.10 rad, with 3.3 cm of torso bob and up to 0° of heading change. [Watcher clip](round-53/r53-side-townsfolk.webm)

**Side-on town friend.** Across 17 frames the arm range was 0.88 rad and the leg range 1.10 rad, with 3.4 cm of torso bob and up to 89° of heading change. [Watcher clip](round-53/r53-side-town-friend.webm)

**Dance.** The home duet reached the results after 85 s. [Sideways iPhone](round-53/iphone-r53-replay-dance-duet-result.jpg) · [iPad](round-53/ipad-r53-replay-dance-duet-result.jpg)

## Stair tops and arrivals

Last steps, the last frame before a transition, and arrival use the ordinary stairs. These captures track the earlier stair checklist.

| Flight | Top before transition | Last steps, top, and arrival |
| --- | --- | --- |
| Apartments 2 | Shaft wall fills the top view | [PC](round-53/pc-r53-stairs-apartments-2-last-steps.jpg) · [PC](round-53/pc-r53-stairs-apartments-2-top.jpg) · [PC](round-53/pc-r53-stairs-apartments-2-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-2-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-2-top.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | Shaft wall fills the top view | [PC](round-53/pc-r53-stairs-apartments-3-last-steps.jpg) · [PC](round-53/pc-r53-stairs-apartments-3-top.jpg) · [PC](round-53/pc-r53-stairs-apartments-3-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-3-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-3-top.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-3-arrival.jpg) |
| Apartments Ap1 2 | Shaft wall fills the top view | [PC](round-53/pc-r53-stairs-apartments-ap1-2-last-steps.jpg) · [PC](round-53/pc-r53-stairs-apartments-ap1-2-top.jpg) · [PC](round-53/pc-r53-stairs-apartments-ap1-2-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap1-2-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap1-2-top.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap1-2-arrival.jpg) |
| Apartments Ap1 3 | Shaft wall fills the top view | [PC](round-53/pc-r53-stairs-apartments-ap1-3-last-steps.jpg) · [PC](round-53/pc-r53-stairs-apartments-ap1-3-top.jpg) · [PC](round-53/pc-r53-stairs-apartments-ap1-3-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap1-3-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap1-3-top.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap1-3-arrival.jpg) |
| Apartments Ap2 2 | Shaft wall fills the top view | [PC](round-53/pc-r53-stairs-apartments-ap2-2-last-steps.jpg) · [PC](round-53/pc-r53-stairs-apartments-ap2-2-top.jpg) · [PC](round-53/pc-r53-stairs-apartments-ap2-2-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap2-2-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap2-2-top.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap2-2-arrival.jpg) |
| Apartments Ap2 3 | Shaft wall fills the top view | [PC](round-53/pc-r53-stairs-apartments-ap2-3-last-steps.jpg) · [PC](round-53/pc-r53-stairs-apartments-ap2-3-top.jpg) · [PC](round-53/pc-r53-stairs-apartments-ap2-3-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap2-3-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap2-3-top.jpg) · [iPad](round-53/ipad-r53-stairs-apartments-ap2-3-arrival.jpg) |
| Guest Home 2 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-guest-home-2-last-steps.jpg) · [PC](round-53/pc-r53-stairs-guest-home-2-top.jpg) · [PC](round-53/pc-r53-stairs-guest-home-2-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-2-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-2-top.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-2-arrival.jpg) |
| Guest Home 3 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-guest-home-3-last-steps.jpg) · [PC](round-53/pc-r53-stairs-guest-home-3-top.jpg) · [PC](round-53/pc-r53-stairs-guest-home-3-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-3-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-3-top.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-3-arrival.jpg) |
| Guest Home 4 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-guest-home-4-last-steps.jpg) · [PC](round-53/pc-r53-stairs-guest-home-4-top.jpg) · [PC](round-53/pc-r53-stairs-guest-home-4-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-4-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-4-top.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-4-arrival.jpg) |
| Guest Home 5 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-guest-home-5-last-steps.jpg) · [PC](round-53/pc-r53-stairs-guest-home-5-top.jpg) · [PC](round-53/pc-r53-stairs-guest-home-5-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-5-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-5-top.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-5-arrival.jpg) |
| Guest Home 6 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-guest-home-6-last-steps.jpg) · [PC](round-53/pc-r53-stairs-guest-home-6-top.jpg) · [PC](round-53/pc-r53-stairs-guest-home-6-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-6-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-6-top.jpg) · [iPad](round-53/ipad-r53-stairs-guest-home-6-arrival.jpg) |
| Home 2 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-home-2-last-steps.jpg) · [PC](round-53/pc-r53-stairs-home-2-top.jpg) · [PC](round-53/pc-r53-stairs-home-2-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-home-2-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-home-2-top.jpg) · [iPad](round-53/ipad-r53-stairs-home-2-arrival.jpg) |
| Home 3 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-home-3-last-steps.jpg) · [PC](round-53/pc-r53-stairs-home-3-top.jpg) · [PC](round-53/pc-r53-stairs-home-3-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-home-3-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-home-3-top.jpg) · [iPad](round-53/ipad-r53-stairs-home-3-arrival.jpg) |
| Home 4 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-home-4-last-steps.jpg) · [PC](round-53/pc-r53-stairs-home-4-top.jpg) · [PC](round-53/pc-r53-stairs-home-4-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-home-4-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-home-4-top.jpg) · [iPad](round-53/ipad-r53-stairs-home-4-arrival.jpg) |
| Home 5 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-home-5-last-steps.jpg) · [PC](round-53/pc-r53-stairs-home-5-top.jpg) · [PC](round-53/pc-r53-stairs-home-5-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-home-5-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-home-5-top.jpg) · [iPad](round-53/ipad-r53-stairs-home-5-arrival.jpg) |
| Home 6 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-home-6-last-steps.jpg) · [PC](round-53/pc-r53-stairs-home-6-top.jpg) · [PC](round-53/pc-r53-stairs-home-6-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-home-6-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-home-6-top.jpg) · [iPad](round-53/ipad-r53-stairs-home-6-arrival.jpg) |
| Pet Shop 2 | Open landing with next-floor geometry visible | [PC](round-53/pc-r53-stairs-pet-shop-2-last-steps.jpg) · [PC](round-53/pc-r53-stairs-pet-shop-2-top.jpg) · [PC](round-53/pc-r53-stairs-pet-shop-2-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-pet-shop-2-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-pet-shop-2-top.jpg) · [iPad](round-53/ipad-r53-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | Open landing with next-floor geometry visible | [PC](round-53/pc-r53-stairs-pet-shop-3-last-steps.jpg) · [PC](round-53/pc-r53-stairs-pet-shop-3-top.jpg) · [PC](round-53/pc-r53-stairs-pet-shop-3-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-pet-shop-3-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-pet-shop-3-top.jpg) · [iPad](round-53/ipad-r53-stairs-pet-shop-3-arrival.jpg) |
| Vet 2 | Window and Upstairs sign fill the top view | [PC](round-53/pc-r53-stairs-vet-2-last-steps.jpg) · [PC](round-53/pc-r53-stairs-vet-2-top.jpg) · [PC](round-53/pc-r53-stairs-vet-2-arrival.jpg) · [iPad](round-53/ipad-r53-stairs-vet-2-last-steps.jpg) · [iPad](round-53/ipad-r53-stairs-vet-2-top.jpg) · [iPad](round-53/ipad-r53-stairs-vet-2-arrival.jpg) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. These emulated viewports shared a four-core software-rendering host with the recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Fire Engine Front Detail | PC | 1.55 | 5.17 | 8 | 3,864 | 28 | 29 | [View](round-53/pc-perf-r53-fire-engine-front-detail-day.jpg) |
| Fire Door Exit | PC | 1.79 | 5.03 | 9 | 468 | 11 | 29 | [View](round-53/pc-perf-r53-fire-door-exit-day.jpg) |
| Pizza Counter | PC | 1.17 | 5.15 | 6 | 3,056 | 28 | 32 | [View](round-53/pc-perf-r53-pizza-counter-day.jpg) |
| Pizza Case Through Door | PC | 1.92 | 5.20 | 10 | 5,350 | 29 | 33 | [View](round-53/pc-perf-r53-pizza-case-through-door-day.jpg) |
| Flowers Counter | PC | 1.38 | 5.78 | 8 | 48,224 | 15 | 35 | [View](round-53/pc-perf-r53-flowers-counter-day.jpg) |
| Flower Corner Path | PC | 0.3 | 6.60 | 2 | 293,347 | 217 | 42 | [View](round-53/pc-perf-r53-flower-corner-path-day.jpg) |
| Xmas Tree North | PC | 0.14 | 14.40 | 2 | 343,753 | 353 | 54 | [View](round-53/pc-perf-r53-xmas-tree-north-day.jpg) |
| Xmas Square Gate | PC | 0.22 | 13.88 | 3 | 288,935 | 209 | 54 | [View](round-53/pc-perf-r53-xmas-square-gate-day.jpg) |
| Friends Lane Crossing | PC | 0.22 | 13.77 | 3 | 295,331 | 162 | 55 | [View](round-53/pc-perf-r53-friends-lane-crossing-day.jpg) |
| Club Round Table | PC | 0.56 | 5.38 | 3 | 41,056 | 419 | 70 | [View](round-53/pc-perf-r53-club-round-table-day.jpg) |
| Fire Pole Side Detail | iPad | 2.3 | 5.22 | 12 | 2,176 | 14 | 29 | [View](round-53/ipad-perf-r53-fire-pole-side-detail-night.jpg) |
| Fire Engine Side | iPad | 1.54 | 5.18 | 8 | 2,324 | 14 | 29 | [View](round-53/ipad-perf-r53-fire-engine-side-night.jpg) |
| Pizza Window | iPad | 1.92 | 5.22 | 10 | 1,512 | 10 | 30 | [View](round-53/ipad-perf-r53-pizza-window-night.jpg) |
| Pizza Low Table Side | iPad | 1.06 | 5.68 | 6 | 3,186 | 15 | 31 | [View](round-53/ipad-perf-r53-pizza-low-table-side-night.jpg) |
| Flowers Register Side | iPad | 0.35 | 5.70 | 2 | 48,224 | 15 | 33 | [View](round-53/ipad-perf-r53-flowers-register-side-night.jpg) |
| Flowers Stems Low | iPad | 0.76 | 5.27 | 4 | 48,392 | 16 | 33 | [View](round-53/ipad-perf-r53-flowers-stems-low-night.jpg) |
| Xmas Santa Front | iPad | 0.24 | 8.27 | 2 | 262,723 | 162 | 40 | [View](round-53/ipad-perf-r53-xmas-santa-front-night.jpg) |
| Square Bench Height | iPad | 0.18 | 5.58 | 1 | 279,805 | 178 | 40 | [View](round-53/ipad-perf-r53-square-bench-height-night.jpg) |
| Club Back Bar | iPad | 0.66 | 6.02 | 4 | 28,288 | 79 | 53 | [View](round-53/ipad-perf-r53-club-back-bar-night.jpg) |
| Vet Upper Arrival | iPad | 0.65 | 7.75 | 5 | 15,248 | 47 | 59 | [View](round-53/ipad-perf-r53-vet-upper-arrival-night.jpg) |
| Fire Engine Low | Sideways iPhone | 2.31 | 5.20 | 12 | 2,402 | 15 | 30 | [View](round-53/iphone-perf-r53-fire-engine-low-night.jpg) |
| Fire Lockers | Sideways iPhone | 3.43 | 5.25 | 18 | 4,112 | 29 | 31 | [View](round-53/iphone-perf-r53-fire-lockers-night.jpg) |
| Pizza Front Window | Sideways iPhone | 2.98 | 5.03 | 15 | 444 | 9 | 32 | [View](round-53/iphone-perf-r53-pizza-front-window-night.jpg) |
| Pizza Menu Wall | Sideways iPhone | 2.31 | 5.20 | 12 | 3,032 | 22 | 34 | [View](round-53/iphone-perf-r53-pizza-menu-wall-night.jpg) |
| Flowers Aisle From Window | Sideways iPhone | 0.74 | 5.43 | 4 | 49,356 | 30 | 38 | [View](round-53/iphone-perf-r53-flowers-aisle-from-window-night.jpg) |
| Flowers East Stand | Sideways iPhone | 0.09 | 11.17 | 1 | 48,538 | 17 | 38 | [View](round-53/iphone-perf-r53-flowers-east-stand-night.jpg) |
| Flower Corner Gate | Sideways iPhone | 0.13 | 7.48 | 1 | 326,013 | 174 | 43 | [View](round-53/iphone-perf-r53-flower-corner-gate-night.jpg) |
| Xmas Tree Gifts Side | Sideways iPhone | 0.1 | 9.80 | 1 | 479,252 | 301 | 69 | [View](round-53/iphone-perf-r53-xmas-tree-gifts-side-night.jpg) |
| Square Tree High | Sideways iPhone | 0.23 | 13.20 | 3 | 369,416 | 234 | 69 | [View](round-53/iphone-perf-r53-square-tree-high-night.jpg) |
| Club Darts Lane | Sideways iPhone | 1.53 | 5.22 | 8 | 2,400 | 22 | 73 | [View](round-53/iphone-perf-r53-club-darts-lane-night.jpg) |
| Vet Lobby Front | Sideways iPhone | 1.06 | 5.68 | 6 | 14,080 | 31 | 78 | [View](round-53/iphone-perf-r53-vet-lobby-front-night.jpg) |
| Friends Lane Guest Room | iPad | 1.13 | 5.33 | 6 | 5,300 | 67 | 34 | [View](round-53/ipad-perf-r53-friends-lane-guest-room.jpg) |
| Home Dance Active | Sideways iPhone | 3.04 | 5.27 | 16 | 8,376 | 97 | 98 | [View](round-53/iphone-perf-r39-home-dance-active.jpg) |
| Home Dance Replay Active | Sideways iPhone | 0.76 | 5.23 | 4 | 8,376 | 97 | 40 | [View](round-53/iphone-perf-r39-home-dance-replay-active.jpg) |

The largest camera sample was **Xmas Tree Gifts Side** on Sideways iPhone, with **479,252 triangles and 301 draws**. [Heaviest view](round-53/iphone-perf-r53-xmas-tree-gifts-side-night.jpg)

The three slowest software-rendered samples were Flowers East Stand (Sideways iPhone, 0.09 FPS), Xmas Tree Gifts Side (Sideways iPhone, 0.1 FPS), Flower Corner Gate (Sideways iPhone, 0.13 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Largest camera · Xmas Tree Gifts Side.** Frustum attribution put the leading groups at city about 426,928, hills and far trees about 44,956, holiday decorations and Santa about 25,341. The glow and transparent meshes accounted for an estimated 874 triangles. [Ranked camera](round-53/iphone-perf-r53-xmas-tree-gifts-side-night.jpg)

### Geometry candidates

- **Fire Station and Pizzeria.** Keep the truck silhouette, windshield and wheel rim. Trim overlapping inner faces beneath the chassis and hidden cupboard faces. Tiny toppings and poles can use fewer segments. Keep the separate bound of each batch near the door.
- **Flower Shop and Flower Corner.** Reduce small stem or leaf subdivisions in the most distant tiers. Remove hidden faces inside overlapping planters. Keep the near flower silhouettes and the sign readable at aisle distance.
- **Christmas square.** Keep tree and Santa silhouettes, visible bulbs and glow size. Compare smaller ornament meshes and repeat-instance batches at their actual projected sizes. Keep shadow casters visible from path and opposite pavement.
- **Friends Lane and club.** Remove buried wall joins or roof faces with no sightline from the lane. Merge repeated trim within each separately bounded house or room. Preserve floors, collision points, and readable action targets.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Fire Engine Front Detail · PC · 3,864 triangles</summary>

View `fire` (-3.68, 3.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,896 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/pc-perf-r53-fire-engine-front-detail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,448 | 1 | 1,448 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 928 | 1 | 928 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.54 × 0.75 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chief Sparky / buildActors · baked mesh | 0.63 × 0.51 × 0.72 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFireStation / fireTruck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Chief Sparky / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Chief Sparky / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Fire Door Exit · PC · 468 triangles</summary>

View `fire` (0.10, 2.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/pc-perf-r53-fire-door-exit-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildFireStation / fireTruck, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 10 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pizza Counter · PC · 3,056 triangles</summary>

View `pizza` (2.00, -1.98) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/pc-perf-r53-pizza-counter-day.jpg)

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
<summary>Pizza Case Through Door · PC · 5,350 triangles</summary>

View `pizza` (0.72, 2.28) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/pc-perf-r53-pizza-case-through-door-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,416 | 1 | 2,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,264 | 1 | 1,264 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Flowers Counter · PC · 48,224 triangles</summary>

View `flowers` (-3.68, -2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/pc-perf-r53-flowers-counter-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flower Corner Path · PC · 293,347 triangles</summary>

View `city` (-20.95, -7.52) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 181,575 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/pc-perf-r53-flower-corner-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 10,450 | 1 | 10,450 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,838 | 1 | 8,838 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Tree North · PC · 343,753 triangles</summary>

View `city` (-18.95, -16.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 211,981 shadow-caster triangles. 21 transparent or glow meshes with 888 triangles. [Screenshot](round-53/pc-perf-r53-xmas-tree-north-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,676 | 1 | 19,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,418 | 1 | 15,418 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Xmas Square Gate · PC · 288,935 triangles</summary>

View `city` (-19.35, -8.40) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 195,151 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/pc-perf-r53-xmas-square-gate-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,838 | 1 | 8,838 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Crossing · PC · 295,331 triangles</summary>

View `city` (-97.00, -7.00) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 182,365 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/pc-perf-r53-friends-lane-crossing-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,169 | 1 | 8,169 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 8,004 | 1 | 8,004 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 7,959 | 1 | 7,959 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 7,552 | 1 | 7,552 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Round Table · PC · 41,056 triangles</summary>

View `mafia` (0.01, 2.27) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,800 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-53/pc-perf-r53-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Fire Pole Side Detail · iPad · 2,176 triangles</summary>

View `fire` (2.45, 0.54) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/ipad-perf-r53-fire-pole-side-detail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 588 | 1 | 588 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Fire Engine Side · iPad · 2,324 triangles</summary>

View `fire` (0.15, -0.46) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/ipad-perf-r53-fire-engine-side-night.jpg)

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
<summary>Pizza Window · iPad · 1,512 triangles</summary>

View `pizza` (1.12, -0.49) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,536 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/ipad-perf-r53-pizza-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | pizza root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | pizza root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pizza Low Table Side · iPad · 3,186 triangles</summary>

View `pizza` (-2.40, 1.95) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/ipad-perf-r53-pizza-low-table-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,744 | 1 | 1,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 856 | 1 | 856 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Flowers Register Side · iPad · 48,224 triangles</summary>

View `flowers` (2.31, -0.86) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/ipad-perf-r53-flowers-register-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flowers Stems Low · iPad · 48,392 triangles</summary>

View `flowers` (-2.85, 1.56) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,088 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/ipad-perf-r53-flowers-stems-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Santa Front · iPad · 262,723 triangles</summary>

View `city` (-16.05, -10.65) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 159,018 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-53/ipad-perf-r53-xmas-santa-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 7,624 | 1 | 7,624 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Square Bench Height · iPad · 279,805 triangles</summary>

View `city` (-20.28, -7.55) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 174,341 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-53/ipad-perf-r53-square-bench-height-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 18,038 | 1 | 18,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,838 | 1 | 8,838 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,644 | 1 | 8,644 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,196 | 1 | 8,196 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Club Back Bar · iPad · 28,288 triangles</summary>

View `mafia` (8.55, 0.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,952 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-53/ipad-perf-r53-club-back-bar-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,404 | 1 | 9,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,418 | 1 | 7,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Vet Upper Arrival · iPad · 15,248 triangles</summary>

View `vet` (-3.10, 39.65) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,680 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/ipad-perf-r53-vet-upper-arrival-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,904 | 1 | 2,904 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Fire Engine Low · Sideways iPhone · 2,402 triangles</summary>

View `fire` (-0.75, 1.91) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/iphone-perf-r53-fire-engine-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Fire Lockers · Sideways iPhone · 4,112 triangles</summary>

View `fire` (1.73, 2.99) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,908 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/iphone-perf-r53-fire-lockers-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,572 | 1 | 1,572 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.54 × 0.75 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chief Sparky / buildActors · baked mesh | 0.63 × 0.51 × 0.72 | 220 | 1 | 220 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFireStation / fireTruck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Chief Sparky / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chief Sparky / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Chief Sparky / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Pizza Front Window · Sideways iPhone · 444 triangles</summary>

View `pizza` (3.31, 2.68) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,548 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/iphone-perf-r53-pizza-front-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | pizza root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 9 | pizza root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pizza Menu Wall · Sideways iPhone · 3,032 triangles</summary>

View `pizza` (-0.35, -1.88) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,012 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/iphone-perf-r53-pizza-menu-wall-night.jpg)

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
<summary>Flowers Aisle From Window · Sideways iPhone · 49,356 triangles</summary>

View `flowers` (-2.33, 1.88) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,448 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/iphone-perf-r53-flowers-aisle-from-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Ms. Petal / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Flowers East Stand · Sideways iPhone · 48,538 triangles</summary>

View `flowers` (3.50, 0.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/iphone-perf-r53-flowers-east-stand-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flower Corner Gate · Sideways iPhone · 326,013 triangles</summary>

View `city` (-21.00, -5.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 220,141 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-53/iphone-perf-r53-flower-corner-gate-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Tree Gifts Side · Sideways iPhone · 479,252 triangles</summary>

View `city` (-22.66, -13.10) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 235,215 shadow-caster triangles. 7 transparent or glow meshes with 874 triangles. [Screenshot](round-53/iphone-perf-r53-xmas-tree-gifts-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,114 | 1 | 12,114 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Square Tree High · Sideways iPhone · 369,416 triangles</summary>

View `city` (-23.56, -8.19) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 221,328 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-53/iphone-perf-r53-square-tree-high-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 12,983 | 1 | 12,983 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 12,983 | 1 | 12,983 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,400 triangles</summary>

View `mafia` (8.80, -7.02) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-53/iphone-perf-r53-club-darts-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Vet Lobby Front · Sideways iPhone · 14,080 triangles</summary>

View `vet` (0.06, 2.77) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,998 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-53/iphone-perf-r53-vet-lobby-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 5,646 | 1 | 5,646 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,056 | 1 | 4,056 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildVet / vetStaff, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane Guest Room · iPad · 5,300 triangles</summary>

View `visit` (1.30, 1.25) at 12:10. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,454 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-53/ipad-perf-r53-friends-lane-guest-room.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | laneHouse / visFill, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | laneHouse / visFill, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | visit furniture · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | visit furniture · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | laneHouse / visFill, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | laneHouse / visFill, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | visit furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | visit furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | visit furniture · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-53/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFurn / rebuildHome, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFurn / rebuildHome, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Dance Replay Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:48. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-53/iphone-perf-r39-home-dance-replay-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFurn / rebuildHome, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFurn / rebuildHome, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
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

54 day views and 54 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bike Rack Friends Lane | [Day](round-53/pc-r53-walk-bike-rack-friends-lane-day.jpg) | [Night](round-53/pc-r53-walk-bike-rack-friends-lane-night.jpg) |
| Fire Door Exit | [Day](round-53/pc-r53-walk-fire-door-exit-day.jpg) | [Night](round-53/pc-r53-walk-fire-door-exit-night.jpg) |
| Fire Engine | [Day](round-53/pc-r53-walk-fire-engine-day.jpg) | [Night](round-53/pc-r53-walk-fire-engine-night.jpg) |
| Fire Engine Front Detail | [Day](round-53/pc-r53-walk-fire-engine-front-detail-day.jpg) | [Night](round-53/pc-r53-walk-fire-engine-front-detail-night.jpg) |
| Fire Engine Low | [Day](round-53/pc-r53-walk-fire-engine-low-day.jpg) | [Night](round-53/pc-r53-walk-fire-engine-low-night.jpg) |
| Fire Engine Side | [Day](round-53/pc-r53-walk-fire-engine-side-day.jpg) | [Night](round-53/pc-r53-walk-fire-engine-side-night.jpg) |
| Fire Entry Overhead | [Day](round-53/pc-r53-walk-fire-entry-overhead-day.jpg) | [Night](round-53/pc-r53-walk-fire-entry-overhead-night.jpg) |
| Fire Front Real | [Day](round-53/pc-r53-walk-fire-front-real-day.jpg) | [Night](round-53/pc-r53-walk-fire-front-real-night.jpg) |
| Fire Lockers | [Day](round-53/pc-r53-walk-fire-lockers-day.jpg) | [Night](round-53/pc-r53-walk-fire-lockers-night.jpg) |
| Fire Pole | [Day](round-53/pc-r53-walk-fire-pole-day.jpg) | [Night](round-53/pc-r53-walk-fire-pole-night.jpg) |
| Fire Pole Side Detail | [Day](round-53/pc-r53-walk-fire-pole-side-detail-day.jpg) | [Night](round-53/pc-r53-walk-fire-pole-side-detail-night.jpg) |
| Fire Pole Up | [Day](round-53/pc-r53-walk-fire-pole-up-day.jpg) | [Night](round-53/pc-r53-walk-fire-pole-up-night.jpg) |
| Flower Corner Fence | [Day](round-53/pc-r53-walk-flower-corner-fence-day.jpg) | [Night](round-53/pc-r53-walk-flower-corner-fence-night.jpg) |
| Flower Corner Gate | [Day](round-53/pc-r53-walk-flower-corner-gate-day.jpg) | [Night](round-53/pc-r53-walk-flower-corner-gate-night.jpg) |
| Flower Corner Path | [Day](round-53/pc-r53-walk-flower-corner-path-day.jpg) | [Night](round-53/pc-r53-walk-flower-corner-path-night.jpg) |
| Flower Corner Side | [Day](round-53/pc-r53-walk-flower-corner-side-day.jpg) | [Night](round-53/pc-r53-walk-flower-corner-side-night.jpg) |
| Flower Corner Toward Gate | [Day](round-53/pc-r53-walk-flower-corner-toward-gate-day.jpg) | [Night](round-53/pc-r53-walk-flower-corner-toward-gate-night.jpg) |
| Flowers Aisle From Window | [Day](round-53/pc-r53-walk-flowers-aisle-from-window-day.jpg) | [Night](round-53/pc-r53-walk-flowers-aisle-from-window-night.jpg) |
| Flowers Ceiling | [Day](round-53/pc-r53-walk-flowers-ceiling-day.jpg) | [Night](round-53/pc-r53-walk-flowers-ceiling-night.jpg) |
| Flowers Counter | [Day](round-53/pc-r53-walk-flowers-counter-day.jpg) | [Night](round-53/pc-r53-walk-flowers-counter-night.jpg) |
| Flowers Display East | [Day](round-53/pc-r53-walk-flowers-display-east-day.jpg) | [Night](round-53/pc-r53-walk-flowers-display-east-night.jpg) |
| Flowers Display West | [Day](round-53/pc-r53-walk-flowers-display-west-day.jpg) | [Night](round-53/pc-r53-walk-flowers-display-west-night.jpg) |
| Flowers East Stand | [Day](round-53/pc-r53-walk-flowers-east-stand-day.jpg) | [Night](round-53/pc-r53-walk-flowers-east-stand-night.jpg) |
| Flowers Entry | [Day](round-53/pc-r53-walk-flowers-entry-day.jpg) | [Night](round-53/pc-r53-walk-flowers-entry-night.jpg) |
| Flowers Exit | [Day](round-53/pc-r53-walk-flowers-exit-day.jpg) | [Night](round-53/pc-r53-walk-flowers-exit-night.jpg) |
| Flowers Front Town | [Day](round-53/pc-r53-walk-flowers-front-town-day.jpg) | [Night](round-53/pc-r53-walk-flowers-front-town-night.jpg) |
| Flowers Looking Back | [Day](round-53/pc-r53-walk-flowers-looking-back-day.jpg) | [Night](round-53/pc-r53-walk-flowers-looking-back-night.jpg) |
| Flowers Register Side | [Day](round-53/pc-r53-walk-flowers-register-side-day.jpg) | [Night](round-53/pc-r53-walk-flowers-register-side-night.jpg) |
| Flowers Stems Low | [Day](round-53/pc-r53-walk-flowers-stems-low-day.jpg) | [Night](round-53/pc-r53-walk-flowers-stems-low-night.jpg) |
| Flowers Top Labels | [Day](round-53/pc-r53-walk-flowers-top-labels-day.jpg) | [Night](round-53/pc-r53-walk-flowers-top-labels-night.jpg) |
| Flowers West Stand | [Day](round-53/pc-r53-walk-flowers-west-stand-day.jpg) | [Night](round-53/pc-r53-walk-flowers-west-stand-night.jpg) |
| Flowers Window | [Day](round-53/pc-r53-walk-flowers-window-day.jpg) | [Night](round-53/pc-r53-walk-flowers-window-night.jpg) |
| Friends Lane Crossing | [Day](round-53/pc-r53-walk-friends-lane-crossing-day.jpg) | [Night](round-53/pc-r53-walk-friends-lane-crossing-night.jpg) |
| Pizza Case Through Door | [Day](round-53/pc-r53-walk-pizza-case-through-door-day.jpg) | [Night](round-53/pc-r53-walk-pizza-case-through-door-night.jpg) |
| Pizza Counter | [Day](round-53/pc-r53-walk-pizza-counter-day.jpg) | [Night](round-53/pc-r53-walk-pizza-counter-night.jpg) |
| Pizza Front Window | [Day](round-53/pc-r53-walk-pizza-front-window-day.jpg) | [Night](round-53/pc-r53-walk-pizza-front-window-night.jpg) |
| Pizza Low Table Side | [Day](round-53/pc-r53-walk-pizza-low-table-side-day.jpg) | [Night](round-53/pc-r53-walk-pizza-low-table-side-night.jpg) |
| Pizza Menu Wall | [Day](round-53/pc-r53-walk-pizza-menu-wall-day.jpg) | [Night](round-53/pc-r53-walk-pizza-menu-wall-night.jpg) |
| Pizza Oven | [Day](round-53/pc-r53-walk-pizza-oven-day.jpg) | [Night](round-53/pc-r53-walk-pizza-oven-night.jpg) |
| Pizza Shop Front | [Day](round-53/pc-r53-walk-pizza-shop-front-day.jpg) | [Night](round-53/pc-r53-walk-pizza-shop-front-night.jpg) |
| Pizza Table | [Day](round-53/pc-r53-walk-pizza-table-day.jpg) | [Night](round-53/pc-r53-walk-pizza-table-night.jpg) |
| Pizza West Seats | [Day](round-53/pc-r53-walk-pizza-west-seats-day.jpg) | [Night](round-53/pc-r53-walk-pizza-west-seats-night.jpg) |
| Pizza Window | [Day](round-53/pc-r53-walk-pizza-window-day.jpg) | [Night](round-53/pc-r53-walk-pizza-window-night.jpg) |
| Square Bench Height | [Day](round-53/pc-r53-walk-square-bench-height-day.jpg) | [Night](round-53/pc-r53-walk-square-bench-height-night.jpg) |
| Square Tree High | [Day](round-53/pc-r53-walk-square-tree-high-day.jpg) | [Night](round-53/pc-r53-walk-square-tree-high-night.jpg) |
| Xmas Garden Path | [Day](round-53/pc-r53-walk-xmas-garden-path-day.jpg) | [Night](round-53/pc-r53-walk-xmas-garden-path-night.jpg) |
| Xmas Garden Sculpture | [Day](round-53/pc-r53-walk-xmas-garden-sculpture-day.jpg) | [Night](round-53/pc-r53-walk-xmas-garden-sculpture-night.jpg) |
| Xmas Santa Front | [Day](round-53/pc-r53-walk-xmas-santa-front-day.jpg) | [Night](round-53/pc-r53-walk-xmas-santa-front-night.jpg) |
| Xmas Santa Side | [Day](round-53/pc-r53-walk-xmas-santa-side-day.jpg) | [Night](round-53/pc-r53-walk-xmas-santa-side-night.jpg) |
| Xmas Square Gate | [Day](round-53/pc-r53-walk-xmas-square-gate-day.jpg) | [Night](round-53/pc-r53-walk-xmas-square-gate-night.jpg) |
| Xmas Tree East | [Day](round-53/pc-r53-walk-xmas-tree-east-day.jpg) | [Night](round-53/pc-r53-walk-xmas-tree-east-night.jpg) |
| Xmas Tree Gifts Side | [Day](round-53/pc-r53-walk-xmas-tree-gifts-side-day.jpg) | [Night](round-53/pc-r53-walk-xmas-tree-gifts-side-night.jpg) |
| Xmas Tree North | [Day](round-53/pc-r53-walk-xmas-tree-north-day.jpg) | [Night](round-53/pc-r53-walk-xmas-tree-north-night.jpg) |
| Xmas Tree South | [Day](round-53/pc-r53-walk-xmas-tree-south-day.jpg) | [Night](round-53/pc-r53-walk-xmas-tree-south-night.jpg) |
