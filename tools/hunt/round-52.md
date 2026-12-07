# Cozy Town bug hunt · Round 52

Tested **2026120637**, commit **12e7d148** on **claude/hunt-fixes**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Light and dark themes, daylight and snowy winter night were covered. Independent test saves and one local presence relay powered the six-client playtest.

**New findings** · 1 lag · 1 scuff · 3 not working.

## Verify · Requested fixes

| Previous finding | Result | Evidence |
| --- | --- | --- |
| r51 B01 · Adoption by the upper atrium | **Fixed.** 6/6 paid owl or seal placements on floors 2 and 3 had floor support at the owner’s height after sync and after waiting four seconds. The owner and watcher cameras reused the earlier railing and aisle positions. | [Sideways iPhone](round-52/iphone-r52-verify-adopt-0-1-target.jpg) · [Sideways iPhone](round-52/iphone-r52-verify-adopt-0-1-placed.jpg) · [iPad](round-52/ipad-r52-verify-adopt-0-1-watch.jpg) · [Sideways iPhone](round-52/iphone-r52-verify-adopt-0-1-late.jpg) · [Sideways iPhone](round-52/iphone-r52-verify-adopt-0-2-target.jpg) · [Sideways iPhone](round-52/iphone-r52-verify-adopt-0-2-placed.jpg) · [iPad](round-52/ipad-r52-verify-adopt-0-2-watch.jpg) · [Sideways iPhone](round-52/iphone-r52-verify-adopt-0-2-late.jpg) · [PC](round-52/pc-r52-verify-adopt-1-1-target.jpg) · [PC](round-52/pc-r52-verify-adopt-1-1-placed.jpg) · [Sideways iPhone](round-52/iphone-r52-verify-adopt-1-1-watch.jpg) · [PC](round-52/pc-r52-verify-adopt-1-1-late.jpg) · [PC](round-52/pc-r52-verify-adopt-1-2-target.jpg) · [PC](round-52/pc-r52-verify-adopt-1-2-placed.jpg) · [Sideways iPhone](round-52/iphone-r52-verify-adopt-1-2-watch.jpg) · [PC](round-52/pc-r52-verify-adopt-1-2-late.jpg) · [iPad](round-52/ipad-r52-verify-adopt-2-1-target.jpg) · [iPad](round-52/ipad-r52-verify-adopt-2-1-placed.jpg) · [PC](round-52/pc-r52-verify-adopt-2-1-watch.jpg) · [iPad](round-52/ipad-r52-verify-adopt-2-1-late.jpg) · [iPad](round-52/ipad-r52-verify-adopt-2-2-target.jpg) · [iPad](round-52/ipad-r52-verify-adopt-2-2-placed.jpg) · [PC](round-52/pc-r52-verify-adopt-2-2-watch.jpg) · [iPad](round-52/ipad-r52-verify-adopt-2-2-late.jpg) |
| r51 C01 · Open Adopt card at closing and opening | **Fixed.** 3/3 replays passed the full close-and-open sequence. 3/3 reopening controls bought one kitten for 200 coins. | [iPad](round-52/ipad-r52-find-adopt-hours-0-open.jpg) · [iPad](round-52/ipad-r52-find-adopt-hours-0-stale.jpg) · [iPad](round-52/ipad-r52-find-adopt-hours-0-refused.jpg) · [iPad](round-52/ipad-r52-find-adopt-hours-0-reopen.jpg) · [iPad](round-52/ipad-r52-find-adopt-hours-0-paid-control.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-hours-1-open.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-hours-1-stale.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-hours-1-refused.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-hours-1-reopen.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-hours-1-paid-control.jpg) · [PC](round-52/pc-r52-find-adopt-hours-2-open.jpg) · [PC](round-52/pc-r52-find-adopt-hours-2-stale.jpg) · [PC](round-52/pc-r52-find-adopt-hours-2-refused.jpg) · [PC](round-52/pc-r52-find-adopt-hours-2-reopen.jpg) · [PC](round-52/pc-r52-find-adopt-hours-2-paid-control.jpg) |
| r50 C01 · Claw result already open at 23:00 | **Fixed.** 3/3 paid results stayed open with Done still available and the retry disabled once the shop closed. Wallets were unchanged at the boundary. | [Sideways iPhone](round-52/iphone-r52-find-claw-0-22-before.jpg) · [Sideways iPhone](round-52/iphone-r52-find-claw-0-23-result.jpg) · [Sideways iPhone](round-52/iphone-r52-find-claw-0-23-after-click.jpg) · [PC](round-52/pc-r52-find-claw-1-22-before.jpg) · [PC](round-52/pc-r52-find-claw-1-23-result.jpg) · [PC](round-52/pc-r52-find-claw-1-23-after-click.jpg) · [iPad](round-52/ipad-r52-find-claw-2-22-before.jpg) · [iPad](round-52/ipad-r52-find-claw-2-23-result.jpg) · [iPad](round-52/ipad-r52-find-claw-2-23-after-click.jpg) |
| r51 A01 · Saving outfits releases the old body | **Fixed.** Old local bodies released their tracked geometry on 8 saves, with 336 disposal events. Renderer geometry counts 1076 → 1132 → 1131 → 1132 → 1131 on Sideways iPhone and 1046 → 1097 → 1096 → 1097 → 1097 on PC. The count settles after the first save, and Cancel keeps the same body. | [Sideways iPhone](round-52/iphone-r52-find-body-0-0-crdone.jpg) · [iPad](round-52/ipad-r52-find-body-0-friend-control.jpg) · [Sideways iPhone](round-52/iphone-r52-find-body-0-2-crdone.jpg) · [Sideways iPhone](round-52/iphone-r52-find-body-0-4-crcancel.jpg) · [PC](round-52/pc-r52-find-body-1-0-crdone.jpg) · [Sideways iPhone](round-52/iphone-r52-find-body-1-friend-control.jpg) · [PC](round-52/pc-r52-find-body-1-1-crdone.jpg) · [PC](round-52/pc-r52-find-body-1-2-crdone.jpg) · [PC](round-52/pc-r52-find-body-1-3-crdone.jpg) · [PC](round-52/pc-r52-find-body-1-4-crcancel.jpg) |

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 2 | Vet floor 2 · large-pet platform side, Dr. Rūta at (1.75, −2.20) | During a bear’s exam, Dr. Rūta moves to the large-pet platform and her collision stays at the small-pet exam. The player can walk into the moved doctor. Her model fills the first-person view from the inside. The original spot still pushes the player back. Normal collision returns when the doctor moves back. | [PC](round-52/pc-r52-find-platform-walk-0-approach.jpg) · [PC](round-52/pc-r52-find-platform-walk-0-body.jpg) · [Sideways iPhone](round-52/iphone-r52-find-platform-walk-1-approach.jpg) · [Sideways iPhone](round-52/iphone-r52-find-platform-walk-1-body.jpg) |
| C01 | Not working | 1 | Town sidewalk (−15.00, 8.35) · Phone → Pets → Vet | Book a visit and leave the Vet card open until the slot ends. The missed-appointment toast invites a new booking, but the card still shows the expired time and Cancel. Tapping the stale Cancel button or reopening Vet brings back the time picker. No coins are lost. | [PC](round-52/pc-r52-find-vet-expiry-0-booked.jpg) · [PC](round-52/pc-r52-find-vet-expiry-0-expired.jpg) · [PC](round-52/pc-r52-find-vet-expiry-0-refresh.jpg) · [PC](round-52/pc-r52-find-vet-expiry-0-reopen.jpg) · [iPad](round-52/ipad-r52-find-vet-expiry-3-booked.jpg) · [iPad](round-52/ipad-r52-find-vet-expiry-3-expired.jpg) · [iPad](round-52/ipad-r52-find-vet-expiry-3-refresh.jpg) · [iPad](round-52/ipad-r52-find-vet-expiry-3-reopen.jpg) |
| C02 | Not working | 1 | Vet reception at Nurse Penny, around (2.90, −0.25), and upper exam room (−3.45, −0.42) | Start a friend’s walk-in just before 13:00 and ask Nurse Penny to book a time just after 13:00. She says nobody is waiting and directs the second player upstairs while the 11:00–13:00 exam is still running. Dr. Rūta then tells that player to wait. After the exam, the same directions are correct. | [iPad](round-52/ipad-r52-find-vet-counter-0-direction.jpg) · [PC](round-52/pc-r52-find-vet-counter-0-active-exam.jpg) · [iPad](round-52/ipad-r52-find-vet-counter-0-refused-upstairs.jpg) · [iPad](round-52/ipad-r52-find-vet-counter-0-after-exam.jpg) · [Sideways iPhone](round-52/iphone-r52-find-vet-counter-1-direction.jpg) · [iPad](round-52/ipad-r52-find-vet-counter-1-active-exam.jpg) · [Sideways iPhone](round-52/iphone-r52-find-vet-counter-1-refused-upstairs.jpg) · [Sideways iPhone](round-52/iphone-r52-find-vet-counter-1-after-exam.jpg) |
| C03 | Not working | 1 | Pet Shop ground floor near the kitten pen, around (4.36, −3.60) | If the shop closes while the pet name field is focused, the name typed so far survives but typing silently stops. The field stays on screen and accepting text requires a second click or tap. | [PC](round-52/pc-r52-find-adopt-focus-0-typing.jpg) · [PC](round-52/pc-r52-find-adopt-focus-0-closed.jpg) · [PC](round-52/pc-r52-find-adopt-focus-0-after-typing.jpg) · [PC](round-52/pc-r52-find-adopt-focus-0-refocused.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-focus-1-typing.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-focus-1-closed.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-focus-1-after-typing.jpg) · [Sideways iPhone](round-52/iphone-r52-find-adopt-focus-1-refocused.jpg) |
| A01 | Lag | 1 | Town front yard · camera at (−15.70, −8.60), healthy-week pet ribbon | Each Saturday ribbon uploaded all 15 of its small mesh geometries. On Monday each ribbon left the pet model. Across 4 weekend-to-Monday replays, the 60 uploaded geometries emitted zero disposal events. The test tracks geometry identities because other seasonal allocations also change across days. | [PC](round-52/pc-r52-find-ribbon-0-0-earned.jpg) · [PC](round-52/pc-r52-find-ribbon-0-0-weekday.jpg) · [PC](round-52/pc-r52-find-ribbon-0-1-earned.jpg) · [PC](round-52/pc-r52-find-ribbon-0-1-weekday.jpg) · [iPad](round-52/ipad-r52-find-ribbon-1-0-earned.jpg) · [iPad](round-52/ipad-r52-find-ribbon-1-0-weekday.jpg) · [iPad](round-52/ipad-r52-find-ribbon-1-1-earned.jpg) · [iPad](round-52/ipad-r52-find-ribbon-1-1-weekday.jpg) |

## Suggested fix order

1. **B01.** In js/03-game.js, keep the doctor and nurse collision positions synchronized with vetBigStaff’s temporary positions. The initial colC calls in vetStaff use the original positions.
2. **C01.** In js/03-game.js, refresh the open Vet card in vetTick when the booking expires, using the same refresh as the conflicting-booking branch.
3. **C02.** In js/03-game.js, have vetDesk consult vetPeerExam before giving its walk-up advice. vetStart already uses the clinic-wide check to block the second exam.
4. **C03.** In js/03-game.js, keep the existing input focused when dayTick updates Adopt availability. Update the button and hours note in place. renderAdopt in js/04-panels.js replaces the input element.
5. **A01.** In js/03-game.js, dispose the detached ribbon’s mesh geometries in petRibbon and keep the shared colours. The same removal path serves local and remote pets.

## Self-review

- **B01.** Replayed a paid bear check-up on PC and sideways iPhone. Walked the final stretch with native movement, checked the camera against the clinician bounds and compared collision at both positions before, during and after the exam.
- **C01.** Repeated with separate saves and checked the booking state alongside the visible card, the wallet, the stale Cancel action and a reopened card.
- **C02.** Replayed the slot boundary with two clients online. Matched the owner’s active exam and the second player’s presence data, actual receptionist text, upstairs response and post-exam control.
- **C03.** Replayed while typing on PC and sideways iPhone. The closing note appeared and Adopt correctly disabled, while focus moved from the input to the page body. The text accepted the same keystrokes as soon as the field regained focus. The same test kept focus on build 2026120636 on both profiles.
- **A01.** Replayed healthy-week awards and weekday removal on two profiles. Tracked each submitted geometry through detachment and checked it for a dispose event.

The rechecks and already tracked findings stay outside the new counts. The library place settings were checked from normal and tabletop-level angles. The book outlines meet the tabletop visually, so the apparent gap was dropped. Excluded an exterior School staging angle that started inside the façade. The lag tables describe submitted geometry, including copies that can be occluded.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 3.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 6/6 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Big Sal voted out (not Mafia) · 👻 Round 2, night: Lucky Lucia was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-52/iphone-r52-mafia-3-Fern-result.jpg) · [iPad](round-52/ipad-r52-mafia-3-Pip-result.jpg) · [iPad](round-52/ipad-r52-mafia-3-Ash-result.jpg)

**Mafia game 4.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 9/9 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Vinny Cannoli voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-52/iphone-r52-mafia-4-Fern-result.jpg) · [iPad](round-52/ipad-r52-mafia-4-Pip-result.jpg) · [iPad](round-52/ipad-r52-mafia-4-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🎩 Mafia · 👻 Ghost: watch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Doctor | No | 🩺You are the Doctor!Each night, pick someone to protect (yourself too). |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-52/iphone-r52-mafia-4-Fern-eyes.jpg) · [iPad](round-52/ipad-r52-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-52/ipad-r52-mafia-3-Ash-ghost-vote.jpg) · [Sideways iPhone](round-52/iphone-r52-mafia-1-Fern-ghost-vote.jpg) · [Sideways iPhone](round-52/iphone-r52-mafia-4-Fern-ghost-vote.jpg) · [iPad](round-52/ipad-r52-mafia-1-Ash-night-body.jpg) · [iPad](round-52/ipad-r52-mafia-1-Ash-vote-body.jpg) · [iPad](round-52/ipad-r52-mafia-3-Pip-night-body.jpg) · [iPad](round-52/ipad-r52-mafia-3-Pip-vote-body.jpg) · [iPad](round-52/ipad-r52-mafia-4-Ash-night-body.jpg) · [iPad](round-52/ipad-r52-mafia-4-Ash-vote-body.jpg) · [iPad](round-52/ipad-r52-mafia-4-Pip-night-body.jpg) · [iPad](round-52/ipad-r52-mafia-4-Pip-vote-body.jpg) · [Sideways iPhone](round-52/iphone-r52-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-52/iphone-r52-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-52/iphone-r52-mafia-3-Fern-night-body.jpg) · [Sideways iPhone](round-52/iphone-r52-mafia-3-Fern-vote-body.jpg) · [Sideways iPhone](round-52/iphone-r52-mafia-4-Fern-vote-body.jpg) · [Sideways iPhone](round-52/iphone-r52-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The first run reached ghost view and later rounds before the test harness timed out. A fresh six-client run completed the result checks.

The test setup assigned roles to cover Mafia, Doctor, Detective and sleeping townsfolk. The live game advanced its own timers, votes and eliminations.

22/22 measured body-target attempts resolved to the aimed character. The clients used look-around input when a target needed to move into view.

## Team A · town actions and watcher views

The PC photographer walked the school, Duck Dock and Tree Park approaches with keyboard inputs and staged repeatable camera angles. The player and watcher used native action taps and independent saves.

| Area or activity | Evidence |
| --- | --- |
| Vet reception, upstairs exam, return and watcher view | [Sideways iPhone](round-52/iphone-r52-vet-reception-arrival.jpg) · [Sideways iPhone](round-52/iphone-r52-vet-stairs-arrival.jpg) · [iPad](round-52/ipad-r52-vet-walkin-watcher.jpg) · [Sideways iPhone](round-52/iphone-r52-vet-walkin-exam.jpg) · [Sideways iPhone](round-52/iphone-r52-vet-walkin-result.jpg) · [Sideways iPhone](round-52/iphone-r52-vet-tomas-advice.jpg) |
| School teaching, homework, score and watcher | [iPad](round-52/ipad-perf-r52-school-lockers-night.jpg) · [iPad](round-52/ipad-r52-school-english-outside-0.jpg) · [iPad](round-52/ipad-r52-school-english-outside-15.jpg) · [iPad](round-52/ipad-r52-school-english-outside-32.jpg) · [Sideways iPhone](round-52/iphone-perf-r52-school-classroom-doors-night.jpg) · [Sideways iPhone](round-52/iphone-r52-school-blank-english-after.jpg) · [Sideways iPhone](round-52/iphone-r52-school-blank-english-before.jpg) · [Sideways iPhone](round-52/iphone-r52-school-english-graded-0.jpg) · [Sideways iPhone](round-52/iphone-r52-school-english-graded-2.jpg) · [Sideways iPhone](round-52/iphone-r52-school-english-lesson-0.jpg) · [Sideways iPhone](round-52/iphone-r52-school-english-lesson-15.jpg) · [Sideways iPhone](round-52/iphone-r52-school-english-lesson-32.jpg) · [Sideways iPhone](round-52/iphone-r52-school-english-paid.jpg) · [Sideways iPhone](round-52/iphone-r52-school-english-paper-in.jpg) · [PC](round-52/pc-perf-r52-school-front-day.jpg) · [iPad](round-52/ipad-perf-r52-english-side-wall-night.jpg) |
| Library reading, Bookworm and chair | [iPad](round-52/ipad-perf-r52-library-west-table-night.jpg) · [iPad](round-52/ipad-r52-library-friend-seat.jpg) · [Sideways iPhone](round-52/iphone-perf-r52-library-east-shelves-night.jpg) · [Sideways iPhone](round-52/iphone-r52-library-book-0.jpg) · [Sideways iPhone](round-52/iphone-r52-library-book-1.jpg) · [Sideways iPhone](round-52/iphone-r52-library-book-2.jpg) · [Sideways iPhone](round-52/iphone-r52-library-book-3.jpg) · [Sideways iPhone](round-52/iphone-r52-library-bookworm-ready.jpg) · [Sideways iPhone](round-52/iphone-r52-library-bookworm-reward.jpg) · [Sideways iPhone](round-52/iphone-r52-library-night-closed.jpg) · [Sideways iPhone](round-52/iphone-r52-library-replay-watcher.jpg) · [PC](round-52/pc-perf-r52-library-entry-day.jpg) · [PC](round-52/pc-perf-r52-library-reading-corner-day.jpg) · [PC](round-52/pc-r52-library-replay-bookworm.jpg) · [PC](round-52/pc-r52-library-replay-reading-0.jpg) · [PC](round-52/pc-r52-library-replay-reading-1.jpg) · [PC](round-52/pc-r52-library-replay-reading-2.jpg) · [PC](round-52/pc-r52-library-replay-seated.jpg) |
| Animal exhibits on three Pet Shop floors | [iPad](round-52/ipad-r52-zoo-observer-pets-floor2-capys.jpg) · [iPad](round-52/ipad-r52-zoo-observer-pets-floor3-bear.jpg) · [Sideways iPhone](round-52/iphone-r52-zoo-pets-floor2-capys.jpg) · [Sideways iPhone](round-52/iphone-r52-zoo-pets-floor2-ducks.jpg) · [Sideways iPhone](round-52/iphone-r52-zoo-pets-floor3-bear.jpg) · [Sideways iPhone](round-52/iphone-r52-zoo-pets-floor3-monkey.jpg) · [Sideways iPhone](round-52/iphone-r52-zoo-pets-floor3-seal.jpg) · [Sideways iPhone](round-52/iphone-r52-zoo-pets-west-hill.jpg) |
| Tree Park Easy course and three zip lines | [iPad](round-52/ipad-r52-obby-easy-finish-watcher.jpg) · [Sideways iPhone](round-52/iphone-r52-obby-easy-end.jpg) · [iPad](round-52/ipad-r52-zip-watch-easy-early-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-easy-landed-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-easy-late-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-easy-mid-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-hard-early-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-hard-landed-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-hard-late-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-hard-mid-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-medium-early-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-medium-landed-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-medium-late-light.jpg) · [iPad](round-52/ipad-r52-zip-watch-medium-mid-light.jpg) · [Sideways iPhone](round-52/iphone-r52-zip-player-easy-landed-dark.jpg) · [Sideways iPhone](round-52/iphone-r52-zip-player-easy-mid-dark.jpg) · [Sideways iPhone](round-52/iphone-r52-zip-player-hard-landed-dark.jpg) · [Sideways iPhone](round-52/iphone-r52-zip-player-hard-mid-dark.jpg) · [Sideways iPhone](round-52/iphone-r52-zip-player-medium-landed-dark.jpg) · [Sideways iPhone](round-52/iphone-r52-zip-player-medium-mid-dark.jpg) |
| Duck Dock feeding from player and watcher | [iPad](round-52/ipad-r52-duck-fed-watcher.jpg) · [Sideways iPhone](round-52/iphone-r52-duck-fed.jpg) · [iPad](round-52/ipad-r52-dock-feed-other-side.jpg) · [Sideways iPhone](round-52/iphone-r52-dock-feed-follow.jpg) |
| Pet yard agility and care | [iPad](round-52/ipad-perf-r52-yard-gear-side-night.jpg) · [iPad](round-52/ipad-r52-yard-dog-agility-52-watcher.jpg) · [Sideways iPhone](round-52/iphone-perf-r52-yard-entry-night.jpg) · [Sideways iPhone](round-52/iphone-perf-r52-yard-splash-tub-night.jpg) · [Sideways iPhone](round-52/iphone-r52-yard-dog-agility-52.jpg) · [Sideways iPhone](round-52/iphone-r52-yard-setup-52.jpg) · [PC](round-52/pc-perf-r52-yard-splash-tub-day.jpg) · [Sideways iPhone](round-52/iphone-r52-pet-care-action.jpg) |
| Phone, Back Bar, Coolmath darts and home dance-off | [Sideways iPhone](round-52/iphone-r52-phone-cal.jpg) · [Sideways iPhone](round-52/iphone-r52-phone-job.jpg) · [Sideways iPhone](round-52/iphone-r52-phone-map.jpg) · [Sideways iPhone](round-52/iphone-r52-phone-msg.jpg) · [Sideways iPhone](round-52/iphone-r52-phone-pets.jpg) · [Sideways iPhone](round-52/iphone-r52-phone-quest.jpg) · [Sideways iPhone](round-52/iphone-r52-phone-skills.jpg) · [iPad](round-52/ipad-r52-bar-serve-watcher47.jpg) · [Sideways iPhone](round-52/iphone-r52-bar-menu47.jpg) · [Sideways iPhone](round-52/iphone-r52-bar-order47.jpg) · [Sideways iPhone](round-52/iphone-r52-darts-coolmath-finish.jpg) · [iPad](round-52/ipad-r52-darts-coolmath-watcher.jpg) · [iPad](round-52/ipad-r52-dance-duet-active.jpg) · [iPad](round-52/ipad-r52-dance-duet-result.jpg) · [iPad](round-52/ipad-r52-dance-invite.jpg) · [Sideways iPhone](round-52/iphone-r52-dance-duet-active.jpg) · [Sideways iPhone](round-52/iphone-r52-dance-duet-result.jpg) |

Keyboard routes reached 12/14 attempted waypoints. [PC](round-52/pc-r52-walked-duck-dock-1-day.jpg) · [PC](round-52/pc-r52-walked-duck-dock-1-night.jpg) · [PC](round-52/pc-r52-walked-duck-dock-2-day.jpg) · [PC](round-52/pc-r52-walked-duck-dock-2-night.jpg) · [PC](round-52/pc-r52-walked-duck-dock-3-day.jpg) · [PC](round-52/pc-r52-walked-duck-dock-3-night.jpg) · [PC](round-52/pc-r52-walked-school-1-day.jpg) · [PC](round-52/pc-r52-walked-school-1-night.jpg) · [PC](round-52/pc-r52-walked-school-2-day.jpg) · [PC](round-52/pc-r52-walked-school-2-night.jpg) · [PC](round-52/pc-r52-walked-tree-gate-1-day.jpg) · [PC](round-52/pc-r52-walked-tree-gate-1-night.jpg) · [PC](round-52/pc-r52-walked-tree-gate-2-day.jpg) · [PC](round-52/pc-r52-walked-tree-gate-2-night.jpg)

The destination registry lists no standalone Zoo. The animal views cover the Pet Shop exhibits and the farm animals.

**Side-on friend walk.** Over 18 watcher frames the player moved 38.39 m. Arms swung through 0.88 rad and legs 1.10 rad, with 3.4 cm of torso bob. Body yaw changed by up to 90° after the input turned. [Watcher clip](round-52/r52-side-player-iphone.webm)

**Side-on townsfolk.** Across 17 frames the arm range was 0.88 rad and the leg range 1.10 rad, with 3.0 cm of torso bob and up to 1° of heading change. [Watcher clip](round-52/r52-side-townsfolk.webm)

**Side-on town friend.** Across 17 frames the arm range was 0.87 rad and the leg range 1.09 rad, with 2.9 cm of torso bob and up to 1° of heading change. [Watcher clip](round-52/r52-side-town-friend.webm)

**Dance.** The home duet reached the results after 85 s. [Sideways iPhone](round-52/iphone-r52-dance-duet-result.jpg) · [iPad](round-52/ipad-r52-dance-duet-result.jpg)

## Stair tops and arrivals

Last steps, the last frame before a transition, and arrival use the ordinary stairs. These captures track the earlier stair checklist.

| Flight | Top before transition | Last steps, top, and arrival |
| --- | --- | --- |
| Apartments 2 | Shaft wall fills the top view | [PC](round-52/pc-r52-stairs-apartments-2-last-steps.jpg) · [PC](round-52/pc-r52-stairs-apartments-2-top.jpg) · [PC](round-52/pc-r52-stairs-apartments-2-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-2-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-2-top.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | Shaft wall fills the top view | [PC](round-52/pc-r52-stairs-apartments-3-last-steps.jpg) · [PC](round-52/pc-r52-stairs-apartments-3-top.jpg) · [PC](round-52/pc-r52-stairs-apartments-3-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-3-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-3-top.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-3-arrival.jpg) |
| Apartments Ap1 2 | Shaft wall fills the top view | [PC](round-52/pc-r52-stairs-apartments-ap1-2-last-steps.jpg) · [PC](round-52/pc-r52-stairs-apartments-ap1-2-top.jpg) · [PC](round-52/pc-r52-stairs-apartments-ap1-2-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap1-2-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap1-2-top.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap1-2-arrival.jpg) |
| Apartments Ap1 3 | Shaft wall fills the top view | [PC](round-52/pc-r52-stairs-apartments-ap1-3-last-steps.jpg) · [PC](round-52/pc-r52-stairs-apartments-ap1-3-top.jpg) · [PC](round-52/pc-r52-stairs-apartments-ap1-3-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap1-3-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap1-3-top.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap1-3-arrival.jpg) |
| Apartments Ap2 2 | Shaft wall fills the top view | [PC](round-52/pc-r52-stairs-apartments-ap2-2-last-steps.jpg) · [PC](round-52/pc-r52-stairs-apartments-ap2-2-top.jpg) · [PC](round-52/pc-r52-stairs-apartments-ap2-2-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap2-2-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap2-2-top.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap2-2-arrival.jpg) |
| Apartments Ap2 3 | Shaft wall fills the top view | [PC](round-52/pc-r52-stairs-apartments-ap2-3-last-steps.jpg) · [PC](round-52/pc-r52-stairs-apartments-ap2-3-top.jpg) · [PC](round-52/pc-r52-stairs-apartments-ap2-3-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap2-3-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap2-3-top.jpg) · [iPad](round-52/ipad-r52-stairs-apartments-ap2-3-arrival.jpg) |
| Guest Home 2 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-guest-home-2-last-steps.jpg) · [PC](round-52/pc-r52-stairs-guest-home-2-top.jpg) · [PC](round-52/pc-r52-stairs-guest-home-2-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-2-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-2-top.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-2-arrival.jpg) |
| Guest Home 3 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-guest-home-3-last-steps.jpg) · [PC](round-52/pc-r52-stairs-guest-home-3-top.jpg) · [PC](round-52/pc-r52-stairs-guest-home-3-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-3-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-3-top.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-3-arrival.jpg) |
| Guest Home 4 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-guest-home-4-last-steps.jpg) · [PC](round-52/pc-r52-stairs-guest-home-4-top.jpg) · [PC](round-52/pc-r52-stairs-guest-home-4-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-4-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-4-top.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-4-arrival.jpg) |
| Guest Home 5 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-guest-home-5-last-steps.jpg) · [PC](round-52/pc-r52-stairs-guest-home-5-top.jpg) · [PC](round-52/pc-r52-stairs-guest-home-5-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-5-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-5-top.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-5-arrival.jpg) |
| Guest Home 6 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-guest-home-6-last-steps.jpg) · [PC](round-52/pc-r52-stairs-guest-home-6-top.jpg) · [PC](round-52/pc-r52-stairs-guest-home-6-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-6-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-6-top.jpg) · [iPad](round-52/ipad-r52-stairs-guest-home-6-arrival.jpg) |
| Home 2 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-home-2-last-steps.jpg) · [PC](round-52/pc-r52-stairs-home-2-top.jpg) · [PC](round-52/pc-r52-stairs-home-2-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-home-2-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-home-2-top.jpg) · [iPad](round-52/ipad-r52-stairs-home-2-arrival.jpg) |
| Home 3 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-home-3-last-steps.jpg) · [PC](round-52/pc-r52-stairs-home-3-top.jpg) · [PC](round-52/pc-r52-stairs-home-3-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-home-3-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-home-3-top.jpg) · [iPad](round-52/ipad-r52-stairs-home-3-arrival.jpg) |
| Home 4 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-home-4-last-steps.jpg) · [PC](round-52/pc-r52-stairs-home-4-top.jpg) · [PC](round-52/pc-r52-stairs-home-4-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-home-4-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-home-4-top.jpg) · [iPad](round-52/ipad-r52-stairs-home-4-arrival.jpg) |
| Home 5 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-home-5-last-steps.jpg) · [PC](round-52/pc-r52-stairs-home-5-top.jpg) · [PC](round-52/pc-r52-stairs-home-5-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-home-5-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-home-5-top.jpg) · [iPad](round-52/ipad-r52-stairs-home-5-arrival.jpg) |
| Home 6 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-home-6-last-steps.jpg) · [PC](round-52/pc-r52-stairs-home-6-top.jpg) · [PC](round-52/pc-r52-stairs-home-6-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-home-6-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-home-6-top.jpg) · [iPad](round-52/ipad-r52-stairs-home-6-arrival.jpg) |
| Pet Shop 2 | Open landing with next-floor geometry visible | [PC](round-52/pc-r52-stairs-pet-shop-2-top.jpg) · [PC](round-52/pc-r52-stairs-pet-shop-2-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-pet-shop-2-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-pet-shop-2-top.jpg) · [iPad](round-52/ipad-r52-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | Open landing with next-floor geometry visible | [PC](round-52/pc-r52-stairs-pet-shop-3-last-steps.jpg) · [PC](round-52/pc-r52-stairs-pet-shop-3-top.jpg) · [PC](round-52/pc-r52-stairs-pet-shop-3-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-pet-shop-3-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-pet-shop-3-top.jpg) · [iPad](round-52/ipad-r52-stairs-pet-shop-3-arrival.jpg) |
| Vet 2 | Window and Upstairs sign fill the top view | [PC](round-52/pc-r52-stairs-vet-2-last-steps.jpg) · [PC](round-52/pc-r52-stairs-vet-2-top.jpg) · [PC](round-52/pc-r52-stairs-vet-2-arrival.jpg) · [iPad](round-52/ipad-r52-stairs-vet-2-last-steps.jpg) · [iPad](round-52/ipad-r52-stairs-vet-2-top.jpg) · [iPad](round-52/ipad-r52-stairs-vet-2-arrival.jpg) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. These emulated viewports shared a four-core software-rendering host with the recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Vet Lobby Front | PC | 0.92 | 5.43 | 5 | 11,554 | 21 | 32 | [View](round-52/pc-perf-r52-vet-lobby-front-day.jpg) |
| Vet Upper Arrival | PC | 1.2 | 5.02 | 6 | 15,272 | 49 | 38 | [View](round-52/pc-perf-r52-vet-upper-arrival-day.jpg) |
| School Front | PC | 0.12 | 16.47 | 2 | 130,855 | 65 | 42 | [View](round-52/pc-perf-r52-school-front-day.jpg) |
| Math Low Aisle | PC | 1.24 | 5.67 | 7 | 2,736 | 18 | 47 | [View](round-52/pc-perf-r52-math-low-aisle-day.jpg) |
| Library Entry | PC | 0.84 | 5.97 | 5 | 20,578 | 38 | 49 | [View](round-52/pc-perf-r52-library-entry-day.jpg) |
| Library Reading Corner | PC | 0.54 | 5.55 | 3 | 12,476 | 15 | 49 | [View](round-52/pc-perf-r52-library-reading-corner-day.jpg) |
| Pet Shop floor 3 · at monkey | PC | 0.14 | 13.87 | 2 | 38,902 | 55 | 49 | [View](round-52/pc-perf-r52-pets-floor3-at-monkey-day.jpg) |
| Tree Medium First | PC | 0.98 | 5.08 | 5 | 63,711 | 33 | 52 | [View](round-52/pc-perf-r52-tree-medium-first-day.jpg) |
| Tree Exit Back View | PC | 0.1 | 10.47 | 1 | 766,119 | 639 | 92 | [View](round-52/pc-perf-r52-tree-exit-back-view-day.jpg) |
| Dock Tip Town | PC | 0.1 | 10.05 | 1 | 778,742 | 638 | 93 | [View](round-52/pc-perf-r52-dock-tip-town-day.jpg) |
| Yard Splash Tub | PC | 0.13 | 7.55 | 1 | 670,628 | 560 | 93 | [View](round-52/pc-perf-r52-yard-splash-tub-day.jpg) |
| Club Back Bar | PC | 0.56 | 5.33 | 3 | 33,380 | 121 | 107 | [View](round-52/pc-perf-r52-club-back-bar-day.jpg) |
| Clothes Dressing Mirror | PC | 1.09 | 5.48 | 6 | 3,136 | 14 | 109 | [View](round-52/pc-perf-r52-clothes-dressing-mirror-day.jpg) |
| Vet Nurse Side | iPad | 0.88 | 5.68 | 5 | 11,744 | 33 | 31 | [View](round-52/ipad-perf-r52-vet-nurse-side-night.jpg) |
| Vet Upper Bear | iPad | 0.84 | 5.93 | 5 | 3,658 | 17 | 32 | [View](round-52/ipad-perf-r52-vet-upper-bear-night.jpg) |
| School Lockers | iPad | 0.61 | 6.57 | 4 | 4,496 | 14 | 33 | [View](round-52/ipad-perf-r52-school-lockers-night.jpg) |
| English Side Wall | iPad | 1.24 | 5.65 | 7 | 4,922 | 13 | 37 | [View](round-52/ipad-perf-r52-english-side-wall-night.jpg) |
| Library West Table | iPad | 0.68 | 7.37 | 5 | 20,472 | 29 | 40 | [View](round-52/ipad-perf-r52-library-west-table-night.jpg) |
| Pet Shop floor 2 · capys | iPad | 0.21 | 13.98 | 3 | 57,172 | 128 | 40 | [View](round-52/ipad-perf-r52-pets-floor2-capys-night.jpg) |
| Farm Animal Lane | iPad | 0.05 | 21.27 | 1 | 701,220 | 504 | 76 | [View](round-52/ipad-perf-r52-farm-animal-lane-night.jpg) |
| Tree Hard Under Rope | iPad | 1.68 | 5.35 | 9 | 25,725 | 28 | 76 | [View](round-52/ipad-perf-r52-tree-hard-under-rope-night.jpg) |
| Dock First Boards | iPad | 0.61 | 6.58 | 4 | 60,552 | 33 | 76 | [View](round-52/ipad-perf-r52-dock-first-boards-night.jpg) |
| Dock Bank Side | iPad | 0.58 | 5.13 | 3 | 65,244 | 34 | 76 | [View](round-52/ipad-perf-r52-dock-bank-side-night.jpg) |
| Yard Gear Side | iPad | 0.18 | 5.45 | 1 | 493,468 | 328 | 76 | [View](round-52/ipad-perf-r52-yard-gear-side-night.jpg) |
| Club Darts Lane | iPad | 1.4 | 5.70 | 8 | 2,376 | 20 | 80 | [View](round-52/ipad-perf-r52-club-darts-lane-night.jpg) |
| Club Table | iPad | 0.25 | 7.92 | 2 | 36,202 | 369 | 87 | [View](round-52/ipad-perf-r52-club-table-night.jpg) |
| Vet Stair Door | Sideways iPhone | 1.82 | 5.50 | 10 | 1,670 | 16 | 32 | [View](round-52/iphone-perf-r52-vet-stair-door-night.jpg) |
| Vet Window Lab | Sideways iPhone | 2.69 | 5.20 | 14 | 15,272 | 49 | 38 | [View](round-52/iphone-perf-r52-vet-window-lab-night.jpg) |
| School Classroom Doors | Sideways iPhone | 3.18 | 5.35 | 17 | 6,590 | 41 | 46 | [View](round-52/iphone-perf-r52-school-classroom-doors-night.jpg) |
| History Map Wall | Sideways iPhone | 3.16 | 5.07 | 16 | 3,224 | 16 | 49 | [View](round-52/iphone-perf-r52-history-map-wall-night.jpg) |
| Library East Shelves | Sideways iPhone | 1.35 | 5.17 | 7 | 6,446 | 21 | 51 | [View](round-52/iphone-perf-r52-library-east-shelves-night.jpg) |
| Pet Shop floor 3 · bear | Sideways iPhone | 1.56 | 5.12 | 8 | 50,604 | 70 | 52 | [View](round-52/iphone-perf-r52-pets-floor3-bear-night.jpg) |
| Tree Gate | Sideways iPhone | 1.16 | 5.18 | 6 | 66,407 | 36 | 56 | [View](round-52/iphone-perf-r52-tree-gate-night.jpg) |
| Tree Cables | Sideways iPhone | 2.04 | 5.38 | 11 | 63,105 | 21 | 56 | [View](round-52/iphone-perf-r52-tree-cables-night.jpg) |
| Dock Tip Ducks | Sideways iPhone | 1.2 | 5.85 | 7 | 44,902 | 29 | 57 | [View](round-52/iphone-perf-r52-dock-tip-ducks-night.jpg) |
| Yard Entry | Sideways iPhone | 1.3 | 5.38 | 7 | 120,709 | 68 | 59 | [View](round-52/iphone-perf-r52-yard-entry-night.jpg) |
| Club Table | Sideways iPhone | 1.68 | 5.35 | 9 | 39,518 | 395 | 75 | [View](round-52/iphone-perf-r52-club-table-night.jpg) |
| Toys Claw Side | Sideways iPhone | 3.09 | 5.18 | 16 | 24,674 | 68 | 79 | [View](round-52/iphone-perf-r52-toys-claw-side-night.jpg) |
| Yard Splash Tub | Sideways iPhone | 0.41 | 7.28 | 3 | 699,460 | 523 | 110 | [View](round-52/iphone-perf-r52-yard-splash-tub-night.jpg) |
| Home Dance Active | Sideways iPhone | 1.04 | 5.75 | 6 | 8,376 | 97 | 41 | [View](round-52/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Dock Tip Town** on PC, with **778,742 triangles and 638 draws**. [Heaviest view](round-52/pc-perf-r52-dock-tip-town-day.jpg)

The three slowest software-rendered samples were Farm Animal Lane (iPad, 0.05 FPS), Tree Exit Back View (PC, 0.1 FPS), Dock Tip Town (PC, 0.1 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Largest camera · Dock Tip Town.** Frustum attribution put the leading groups at city about 722,969, hills and far trees about 48,820, farm static about 28,730. The glow and transparent meshes accounted for an estimated 922 triangles. [Ranked camera](round-52/pc-perf-r52-dock-tip-town-day.jpg)

### Geometry candidates

- **Vet and classrooms.** Start with buried faces on desks, fitted shelves and backed medical props. Use fewer segments for small equipment knobs, feet and wall fittings. Keep staff, pets, stairs and pupil selection geometry intact.
- **Library and animal exhibits.** Merge repeated opaque trim within each separately culled fixture. Test less geometry for book bevels, distant pet equipment and undersides of trays. Preserve the silhouettes of close animals and all stair and atrium edges.
- **Tree Park and Duck Dock.** Keep footholds, rope grips and planks that mark a walkable surface. Compare town-away culling and simpler far foliage with the same shadows and snow. Share geometry among identical fittings and caps.
- **Pet yard and club.** Remove concealed faces behind fitted furniture. Keep separately bounded rooms and compare transparent glows under the same night settings. Preserve pet-gear collision points and touch targets.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Vet Lobby Front · PC · 11,554 triangles</summary>

View `vet` (0.06, 2.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-vet-lobby-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 5,646 | 1 | 5,646 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,056 | 1 | 4,056 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetStaff, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Arrival · PC · 15,272 triangles</summary>

View `vet` (-3.10, 39.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-vet-upper-arrival-day.jpg)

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
<summary>School Front · PC · 130,855 triangles</summary>

View `city` (-24.80, -53.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 82,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-school-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,100 | 1 | 7,100 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,100 | 1 | 7,100 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 5,462 | 1 | 5,462 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,184 | 1 | 5,184 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 0 · baked mesh outline | 36.53 × 9.84 × 30.04 | 5,086 | 1 | 5,086 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Math Low Aisle · PC · 2,736 triangles</summary>

View `cl_math` (-1.60, 1.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,436 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-math-low-aisle-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassroom, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 1,020 | 1 | 1,020 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassroom, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 788 | 1 | 788 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassroom, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassroom, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Entry · PC · 20,578 triangles</summary>

View `library` (0.03, 3.52) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,968 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-library-entry-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 8,544 | 1 | 8,544 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,208 | 1 | 8,208 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / bookcase scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLibrary / bookcase scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library Reading Corner · PC · 12,476 triangles</summary>

View `library` (-2.50, 1.62) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,580 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-library-reading-corner-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 6,568 | 1 | 6,568 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 5,156 | 1 | 5,156 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pet Shop floor 3 · at monkey · PC · 38,902 triangles</summary>

View `pets` (-4.10, 3.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,730 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-pets-floor3-at-monkey-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 11,756 | 1 | 11,756 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 5,412 | 1 | 5,412 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | monkey / buildActors · Sphere outline | 0.14 × 0.14 × 0.14 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | monkey / buildActors · Sphere outline | 0.29 × 0.29 × 0.29 | 520 | 1 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | monkey / buildActors · Sphere outline | 0.11 × 0.11 × 0.11 | 520 | 2 | 520 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Medium First · PC · 63,711 triangles</summary>

View `city` (93.92, -45.42) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,938 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-tree-medium-first-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,246 | 1 | 10,246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Exit Back View · PC · 766,119 triangles</summary>

View `city` (134.50, -54.10) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 398,297 shadow-caster triangles. 23 transparent or glow meshes with 934 triangles. [Screenshot](round-52/pc-perf-r52-tree-exit-back-view-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,495 | 1 | 17,495 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,495 | 1 | 17,495 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Tip Town · PC · 778,742 triangles</summary>

View `city` (67.40, 67.42) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 397,463 shadow-caster triangles. 17 transparent or glow meshes with 922 triangles. [Screenshot](round-52/pc-perf-r52-dock-tip-town-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Yard Splash Tub · PC · 670,628 triangles</summary>

View `city` (-108.55, -22.30) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 360,559 shadow-caster triangles. 23 transparent or glow meshes with 934 triangles. [Screenshot](round-52/pc-perf-r52-yard-splash-tub-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Club Back Bar · PC · 33,380 triangles</summary>

View `mafia` (8.55, 0.80) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,256 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-52/pc-perf-r52-club-back-bar-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,404 | 1 | 9,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,418 | 1 | 7,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Clothes Dressing Mirror · PC · 3,136 triangles</summary>

View `clothes` (4.85, 1.20) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 528 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/pc-perf-r52-clothes-dressing-mirror-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Nurse Side · iPad · 11,744 triangles</summary>

View `vet` (4.60, 0.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,258 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/ipad-perf-r52-vet-nurse-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 4,328 | 1 | 4,328 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 2,852 | 1 | 2,852 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Bear · iPad · 3,658 triangles</summary>

View `vet` (2.30, 40.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,924 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/ipad-perf-r52-vet-upper-bear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetStaff, batch 0 · baked mesh | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>School Lockers · iPad · 4,496 triangles</summary>

View `school` (-4.12, -0.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,916 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/ipad-perf-r52-school-lockers-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassroom, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassroom, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassroom, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassroom, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>English Side Wall · iPad · 4,922 triangles</summary>

View `cl_english` (-1.73, 1.96) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,208 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/ipad-perf-r52-english-side-wall-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassroom, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 2,160 | 1 | 2,160 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildClassroom, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,988 | 1 | 1,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildClassroom, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassroom, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | cl_english root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | cl_english root · Plane | 12.40 × 9.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Library West Table · iPad · 20,472 triangles</summary>

View `library` (-2.30, 0.57) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,540 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/ipad-perf-r52-library-west-table-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 9,376 | 1 | 9,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,912 | 1 | 8,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Ms. Page / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pet Shop floor 2 · capys · iPad · 57,172 triangles</summary>

View `pets` (-4.90, -1.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,062 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/ipad-perf-r52-pets-floor2-capys-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,122 | 1 | 17,122 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,980 | 1 | 7,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 12 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Farm Animal Lane · iPad · 701,220 triangles</summary>

View `city` (-115.20, -95.45) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 347,961 shadow-caster triangles. 21 transparent or glow meshes with 1,738 triangles. [Screenshot](round-52/ipad-perf-r52-farm-animal-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,648 | 1 | 20,648 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,648 | 1 | 20,648 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 18,014 | 1 | 18,014 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 11,674 | 1 | 11,674 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Hard Under Rope · iPad · 25,725 triangles</summary>

View `city` (119.60, -53.40) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,418 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/ipad-perf-r52-tree-hard-under-rope-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 6,648 | 1 | 6,648 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 5,248 | 1 | 5,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 1,742 | 1 | 1,742 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 1,742 | 1 | 1,742 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSky, distant hills and trees · baked mesh | 35.22 × 10.25 × 18.23 | 672 | 1 | 672 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildSky, distant hills and trees · baked mesh | 30.18 × 11.35 × 18.63 | 672 | 1 | 672 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Dock First Boards · iPad · 60,552 triangles</summary>

View `city` (61.45, 61.40) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,704 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-52/ipad-perf-r52-dock-first-boards-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,548 | 1 | 5,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,326 | 1 | 5,326 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 24.41 × 9.27 × 81.93 | 1,628 | 1 | 1,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Bank Side · iPad · 65,244 triangles</summary>

View `city` (56.90, 62.20) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 51,156 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-52/ipad-perf-r52-dock-bank-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,736 | 1 | 5,736 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,514 | 1 | 5,514 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 3,202 | 1 | 3,202 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 3,036 | 1 | 3,036 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Yard Gear Side · iPad · 493,468 triangles</summary>

View `city` (-108.40, -24.95) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 276,479 shadow-caster triangles. 5 transparent or glow meshes with 766 triangles. [Screenshot](round-52/ipad-perf-r52-yard-gear-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,482 | 1 | 17,482 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,482 | 1 | 17,482 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 14,038 | 1 | 14,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Lane · iPad · 2,376 triangles</summary>

View `mafia` (8.80, -7.02) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-52/ipad-perf-r52-club-darts-lane-night.jpg)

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
<summary>Club Table · iPad · 36,202 triangles</summary>

View `mafia` (0.01, 2.27) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,896 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-52/ipad-perf-r52-club-table-night.jpg)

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
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Vet Stair Door · Sideways iPhone · 1,670 triangles</summary>

View `vet` (-3.80, 1.22) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-vet-stair-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildVet / vetStaff, batch 0 · Box outline | 4.20 × 3.20 × 1.70 | 6 | 1 | 6 | Already low polygon. |

</details>

<details>
<summary>Vet Window Lab · Sideways iPhone · 15,272 triangles</summary>

View `vet` (-1.10, 42.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-vet-window-lab-night.jpg)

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
<summary>School Classroom Doors · Sideways iPhone · 6,590 triangles</summary>

View `school` (2.55, -0.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,384 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-school-classroom-doors-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassroom, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassroom, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassroom, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Maple / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool / buildClassroom, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Maple / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Maple / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mrs. Maple / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>History Map Wall · Sideways iPhone · 3,224 triangles</summary>

View `cl_history` (0.45, 2.10) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,662 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-history-map-wall-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClassroom, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 1,340 | 1 | 1,340 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClassroom, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 896 | 1 | 896 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClassroom, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClassroom, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClassroom, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClassroom, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Library East Shelves · Sideways iPhone · 6,446 triangles</summary>

View `library` (4.30, 0.42) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,196 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-library-east-shelves-night.jpg)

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
<summary>Pet Shop floor 3 · bear · Sideways iPhone · 50,604 triangles</summary>

View `pets` (-3.86, -1.16) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-pets-floor3-bear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / makePet, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / makePet, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | bear / buildActors · Sphere outline | 0.79 × 0.79 × 0.78 | 660 | 1 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 2 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Gate · Sideways iPhone · 66,407 triangles</summary>

View `city` (91.72, -38.20) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,950 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-tree-gate-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,246 | 1 | 10,246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 2,034 | 1 | 2,034 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Cables · Sideways iPhone · 63,105 triangles</summary>

View `city` (121.40, -39.62) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,128 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-tree-cables-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,782 | 1 | 9,782 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 5,990 | 1 | 5,990 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,026 | 1 | 1,026 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 444 | 1 | 444 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock Tip Ducks · Sideways iPhone · 44,902 triangles</summary>

View `city` (67.50, 67.54) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 30,500 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-52/iphone-perf-r52-dock-tip-ducks-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,151 | 1 | 8,151 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,151 | 1 | 8,151 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 3,392 | 1 | 3,392 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 2,796 | 1 | 2,796 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 2,164 | 1 | 2,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 2,104 | 1 | 2,104 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 42 · baked mesh | 96.64 × 9.61 × 32.26 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Yard Entry · Sideways iPhone · 120,709 triangles</summary>

View `city` (-114.00, -17.35) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 43,716 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-52/iphone-perf-r52-yard-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,761 | 1 | 7,761 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,761 | 1 | 7,761 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Table · Sideways iPhone · 39,518 triangles</summary>

View `mafia` (0.01, 2.27) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,144 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-52/iphone-perf-r52-club-table-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Toys Claw Side · Sideways iPhone · 24,674 triangles</summary>

View `toys` (-3.22, 0.13) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-52/iphone-perf-r52-toys-claw-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,438 | 1 | 9,438 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,262 | 1 | 6,262 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Yard Splash Tub · Sideways iPhone · 699,460 triangles</summary>

View `city` (-108.55, -22.30) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 354,433 shadow-caster triangles. 26 transparent or glow meshes with 1,750 triangles. [Screenshot](round-52/iphone-perf-r52-yard-splash-tub-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:30. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-52/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | scene builder, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | scene builder, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Watcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 2 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Watcher / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | 180 | 4 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

59 day views and 59 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Dock Approach | [Day](round-52/pc-r52-walk-dock-approach-day.jpg) | [Night](round-52/pc-r52-walk-dock-approach-night.jpg) |
| Dock Bank Side | [Day](round-52/pc-r52-walk-dock-bank-side-day.jpg) | [Night](round-52/pc-r52-walk-dock-bank-side-night.jpg) |
| Dock Boardward Side | [Day](round-52/pc-r52-walk-dock-boardward-side-day.jpg) | [Night](round-52/pc-r52-walk-dock-boardward-side-night.jpg) |
| Dock Deck Tip | [Day](round-52/pc-r52-walk-dock-deck-tip-day.jpg) | [Night](round-52/pc-r52-walk-dock-deck-tip-night.jpg) |
| Dock First Boards | [Day](round-52/pc-r52-walk-dock-first-boards-day.jpg) | [Night](round-52/pc-r52-walk-dock-first-boards-night.jpg) |
| Dock Ripple Low | [Day](round-52/pc-r52-walk-dock-ripple-low-day.jpg) | [Night](round-52/pc-r52-walk-dock-ripple-low-night.jpg) |
| Dock Tip Ducks | [Day](round-52/pc-r52-walk-dock-tip-ducks-day.jpg) | [Night](round-52/pc-r52-walk-dock-tip-ducks-night.jpg) |
| Dock Tip Town | [Day](round-52/pc-r52-walk-dock-tip-town-day.jpg) | [Night](round-52/pc-r52-walk-dock-tip-town-night.jpg) |
| English Side Wall | [Day](round-52/pc-r52-walk-english-side-wall-day.jpg) | [Night](round-52/pc-r52-walk-english-side-wall-night.jpg) |
| Farm Animal Lane | [Day](round-52/pc-r52-walk-farm-animal-lane-day.jpg) | [Night](round-52/pc-r52-walk-farm-animal-lane-night.jpg) |
| History Map Wall | [Day](round-52/pc-r52-walk-history-map-wall-day.jpg) | [Night](round-52/pc-r52-walk-history-map-wall-night.jpg) |
| Library Back East | [Day](round-52/pc-r52-walk-library-back-east-day.jpg) | [Night](round-52/pc-r52-walk-library-back-east-night.jpg) |
| Library Beanbags | [Day](round-52/pc-r52-walk-library-beanbags-day.jpg) | [Night](round-52/pc-r52-walk-library-beanbags-night.jpg) |
| Library Desks At Floor | [Day](round-52/pc-r52-walk-library-desks-at-floor-day.jpg) | [Night](round-52/pc-r52-walk-library-desks-at-floor-night.jpg) |
| Library East Shelves | [Day](round-52/pc-r52-walk-library-east-shelves-day.jpg) | [Night](round-52/pc-r52-walk-library-east-shelves-night.jpg) |
| Library Entry | [Day](round-52/pc-r52-walk-library-entry-day.jpg) | [Night](round-52/pc-r52-walk-library-entry-night.jpg) |
| Library Reading Corner | [Day](round-52/pc-r52-walk-library-reading-corner-day.jpg) | [Night](round-52/pc-r52-walk-library-reading-corner-night.jpg) |
| Library Return By Counter | [Day](round-52/pc-r52-walk-library-return-by-counter-day.jpg) | [Night](round-52/pc-r52-walk-library-return-by-counter-night.jpg) |
| Library West Table | [Day](round-52/pc-r52-walk-library-west-table-day.jpg) | [Night](round-52/pc-r52-walk-library-west-table-night.jpg) |
| Math Low Aisle | [Day](round-52/pc-r52-walk-math-low-aisle-day.jpg) | [Night](round-52/pc-r52-walk-math-low-aisle-night.jpg) |
| Pet Shop floor 2 · at owl | [Day](round-52/pc-r52-walk-pets-floor2-at-owl-day.jpg) | [Night](round-52/pc-r52-walk-pets-floor2-at-owl-night.jpg) |
| Pet Shop floor 2 · capys | [Day](round-52/pc-r52-walk-pets-floor2-capys-day.jpg) | [Night](round-52/pc-r52-walk-pets-floor2-capys-night.jpg) |
| Pet Shop floor 2 · ducks | [Day](round-52/pc-r52-walk-pets-floor2-ducks-day.jpg) | [Night](round-52/pc-r52-walk-pets-floor2-ducks-night.jpg) |
| Pet Shop floor 3 · at monkey | [Day](round-52/pc-r52-walk-pets-floor3-at-monkey-day.jpg) | [Night](round-52/pc-r52-walk-pets-floor3-at-monkey-night.jpg) |
| Pet Shop floor 3 · bear | [Day](round-52/pc-r52-walk-pets-floor3-bear-day.jpg) | [Night](round-52/pc-r52-walk-pets-floor3-bear-night.jpg) |
| Pet Shop floor 3 · monkey | [Day](round-52/pc-r52-walk-pets-floor3-monkey-day.jpg) | [Night](round-52/pc-r52-walk-pets-floor3-monkey-night.jpg) |
| Pet Shop floor 3 · seal | [Day](round-52/pc-r52-walk-pets-floor3-seal-day.jpg) | [Night](round-52/pc-r52-walk-pets-floor3-seal-night.jpg) |
| School Classroom Doors | [Day](round-52/pc-r52-walk-school-classroom-doors-day.jpg) | [Night](round-52/pc-r52-walk-school-classroom-doors-night.jpg) |
| School Front | [Day](round-52/pc-r52-walk-school-front-day.jpg) | [Night](round-52/pc-r52-walk-school-front-night.jpg) |
| School Lockers | [Day](round-52/pc-r52-walk-school-lockers-day.jpg) | [Night](round-52/pc-r52-walk-school-lockers-night.jpg) |
| School Trophies | [Day](round-52/pc-r52-walk-school-trophies-day.jpg) | [Night](round-52/pc-r52-walk-school-trophies-night.jpg) |
| Tree Cables | [Day](round-52/pc-r52-walk-tree-cables-day.jpg) | [Night](round-52/pc-r52-walk-tree-cables-night.jpg) |
| Tree East Exit | [Day](round-52/pc-r52-walk-tree-east-exit-day.jpg) | [Night](round-52/pc-r52-walk-tree-east-exit-night.jpg) |
| Tree Easy First | [Day](round-52/pc-r52-walk-tree-easy-first-day.jpg) | [Night](round-52/pc-r52-walk-tree-easy-first-night.jpg) |
| Tree Exit Back View | [Day](round-52/pc-r52-walk-tree-exit-back-view-day.jpg) | [Night](round-52/pc-r52-walk-tree-exit-back-view-night.jpg) |
| Tree Gate | [Day](round-52/pc-r52-walk-tree-gate-day.jpg) | [Night](round-52/pc-r52-walk-tree-gate-night.jpg) |
| Tree Hard First | [Day](round-52/pc-r52-walk-tree-hard-first-day.jpg) | [Night](round-52/pc-r52-walk-tree-hard-first-night.jpg) |
| Tree Hard Under Rope | [Day](round-52/pc-r52-walk-tree-hard-under-rope-day.jpg) | [Night](round-52/pc-r52-walk-tree-hard-under-rope-night.jpg) |
| Tree Landing | [Day](round-52/pc-r52-walk-tree-landing-day.jpg) | [Night](round-52/pc-r52-walk-tree-landing-night.jpg) |
| Tree Lateral Logs | [Day](round-52/pc-r52-walk-tree-lateral-logs-day.jpg) | [Night](round-52/pc-r52-walk-tree-lateral-logs-night.jpg) |
| Tree Medium First | [Day](round-52/pc-r52-walk-tree-medium-first-day.jpg) | [Night](round-52/pc-r52-walk-tree-medium-first-night.jpg) |
| Tree Medium Move Side | [Day](round-52/pc-r52-walk-tree-medium-move-side-day.jpg) | [Night](round-52/pc-r52-walk-tree-medium-move-side-night.jpg) |
| Tree Tower Ground | [Day](round-52/pc-r52-walk-tree-tower-ground-day.jpg) | [Night](round-52/pc-r52-walk-tree-tower-ground-night.jpg) |
| Vet Lobby Front | [Day](round-52/pc-r52-walk-vet-lobby-front-day.jpg) | [Night](round-52/pc-r52-walk-vet-lobby-front-night.jpg) |
| Vet Nurse Counter | [Day](round-52/pc-r52-walk-vet-nurse-counter-day.jpg) | [Night](round-52/pc-r52-walk-vet-nurse-counter-night.jpg) |
| Vet Nurse Side | [Day](round-52/pc-r52-walk-vet-nurse-side-day.jpg) | [Night](round-52/pc-r52-walk-vet-nurse-side-night.jpg) |
| Vet Platform Back | [Day](round-52/pc-r52-walk-vet-platform-back-day.jpg) | [Night](round-52/pc-r52-walk-vet-platform-back-night.jpg) |
| Vet Shelf Low | [Day](round-52/pc-r52-walk-vet-shelf-low-day.jpg) | [Night](round-52/pc-r52-walk-vet-shelf-low-night.jpg) |
| Vet Stair Door | [Day](round-52/pc-r52-walk-vet-stair-door-day.jpg) | [Night](round-52/pc-r52-walk-vet-stair-door-night.jpg) |
| Vet Upper Arrival | [Day](round-52/pc-r52-walk-vet-upper-arrival-day.jpg) | [Night](round-52/pc-r52-walk-vet-upper-arrival-night.jpg) |
| Vet Upper Bear | [Day](round-52/pc-r52-walk-vet-upper-bear-day.jpg) | [Night](round-52/pc-r52-walk-vet-upper-bear-night.jpg) |
| Vet Upper East | [Day](round-52/pc-r52-walk-vet-upper-east-day.jpg) | [Night](round-52/pc-r52-walk-vet-upper-east-night.jpg) |
| Vet Upper Small | [Day](round-52/pc-r52-walk-vet-upper-small-day.jpg) | [Night](round-52/pc-r52-walk-vet-upper-small-night.jpg) |
| Vet Upper Table Low | [Day](round-52/pc-r52-walk-vet-upper-table-low-day.jpg) | [Night](round-52/pc-r52-walk-vet-upper-table-low-night.jpg) |
| Vet Window Lab | [Day](round-52/pc-r52-walk-vet-window-lab-day.jpg) | [Night](round-52/pc-r52-walk-vet-window-lab-night.jpg) |
| Yard Entry | [Day](round-52/pc-r52-walk-yard-entry-day.jpg) | [Night](round-52/pc-r52-walk-yard-entry-night.jpg) |
| Yard Gear Side | [Day](round-52/pc-r52-walk-yard-gear-side-day.jpg) | [Night](round-52/pc-r52-walk-yard-gear-side-night.jpg) |
| Yard Splash Tub | [Day](round-52/pc-r52-walk-yard-splash-tub-day.jpg) | [Night](round-52/pc-r52-walk-yard-splash-tub-night.jpg) |
| Zoo Farm Hen | [Day](round-52/pc-r52-walk-zoo-farm-hen-day.jpg) | [Night](round-52/pc-r52-walk-zoo-farm-hen-night.jpg) |

**Winter at dusk.** [PC](round-52/pc-r52-dusk-dock-tip-town.jpg) · [PC](round-52/pc-r52-dusk-tree-gate.jpg) · [PC](round-52/pc-r52-dusk-farm-animal-lane.jpg) · [PC](round-52/pc-r52-dusk-school-front.jpg)
