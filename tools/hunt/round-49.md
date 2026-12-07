# Cozy Town bug hunt · Round 49

Played **2026120634**, commit **`a8e61d9f`** on `claude/hunt-fixes`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays use both themes, day, night and winter snow. Six separate saves used one local relay. Fixtures staged time, starting resources, role coverage and repeatable camera poses. Play used the game controls on the pinned source.

**New findings** · 0 lag · 2 scuff · 3 not working.

## VERIFY · Round 48 fixes

Walk-in times bracket 13:00 while the first visitor stays upstairs. The race replays temporarily held presence delivery until both real Talk actions had entered the same interval. Both clients used independent saves and their own game controls. No timing or state was edited inside the exam.

| Round 48 item | Result | Evidence |
| --- | --- | --- |
| C01 · Second Talk across 13:00 | **Fixed in replay.** 3/3 runs produced Please wait, let the first visit finish and left the waiting visitor’s wallet and sick pet unchanged. | [iPad](round-49/ipad-r49-vet-cross-wait-dark.jpg) · [iPad](round-49/ipad-r49-vet-cross-wait-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-cross-wait-light.jpg) |
| C01 · Competing starts across different windows | **Fixed in replay.** The earlier started exam stayed active and charged alone in 4/4 races with two provisional exams. The test records the timestamp sent by each client. | [PC](round-49/pc-r49-vet-confirm-across-1-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-0-pip-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-1-pip-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-across-0-wren-dark.jpg) |
| C01 · Competing starts in the same window | **Partial.** The earlier started exam stayed active and charged alone in 3/6 races with two provisional exams. The test records the timestamp sent by each client. | [PC](round-49/pc-r49-vet-confirm-same-1-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-pip-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-1-pip-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-same-0-wren-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-near-same-1-pip-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-near-same-0-wren-dark.jpg) |
| C02 · Open Vet app refresh | **Fixed in replay.** 3/3 runs kept the Vet app open through a completed exam and displayed the healthy message with the debited balance. | [PC](round-49/pc-r49-vet-phone-during-light.jpg) · [PC](round-49/pc-r49-vet-phone-after-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-phone-during-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-phone-after-dark.jpg) · [iPad](round-49/ipad-r49-vet-phone-during-light.jpg) · [iPad](round-49/ipad-r49-vet-phone-after-light.jpg) |

### Walk-ins on either side of 13:00

| First / second player | First slot → after second Talk | Second response | Wallet deltas | Evidence |
| --- | --- | --- | --- | --- |
| PC light / iPad dark | 11:00 → 11:00 | 🩺 Dr. Rūta: “I'm with Wren's pet right now. Please wait a moment!” | -50, 0 | [iPad](round-49/ipad-r49-vet-cross-wait-dark.jpg) · [PC](round-49/pc-r49-vet-cross-active-light.jpg) · [PC](round-49/pc-r49-vet-cross-ended-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-cross-ended-pip-dark.jpg) |
| Sideways iPhone dark / iPad light | 11:00 → 11:00 | 🩺 Dr. Rūta: “I'm with Wren's pet right now. Please wait a moment!” | -50, 0 | [iPad](round-49/ipad-r49-vet-cross-wait-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-cross-active-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-cross-ended-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-cross-ended-pip-light.jpg) |
| iPad light / Sideways iPhone light | 11:00 → 11:00 | 🩺 Dr. Rūta: “I'm with Wren's pet right now. Please wait a moment!” | -50, 0 | [Sideways iPhone](round-49/iphone-r49-vet-cross-wait-light.jpg) · [iPad](round-49/ipad-r49-vet-cross-active-light.jpg) · [iPad](round-49/ipad-r49-vet-cross-ended-wren-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-cross-ended-pip-light.jpg) |

### Both Talk actions in one presence delivery

| Pair | Booking slots | Earlier client | Start gap | Active after delivery resumes | Paid after completion | Evidence |
| --- | --- | --- | --- | --- | --- | --- |
| PC light / iPad dark | 11:00 / 13:00 | PC | 1,800 ms | PC | PC | [PC](round-49/pc-r49-vet-confirm-across-1-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-1-pip-dark.jpg) · [PC](round-49/pc-r49-vet-confirm-across-1-end-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-1-end-pip-dark.jpg) |
| PC light / iPad dark | 13:00 / 11:00 | iPad | 1,800 ms | iPad | iPad | [PC](round-49/pc-r49-vet-confirm-across-0-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-0-pip-dark.jpg) · [PC](round-49/pc-r49-vet-confirm-across-0-end-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-0-end-pip-dark.jpg) |
| PC light / iPad dark | 13:00 / 13:00 | PC | 1,800 ms | PC | PC | [PC](round-49/pc-r49-vet-confirm-same-1-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-1-pip-dark.jpg) · [PC](round-49/pc-r49-vet-confirm-same-1-end-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-1-end-pip-dark.jpg) |
| PC light / iPad dark | 13:00 / 13:00 | iPad | 1,800 ms | Neither | Neither | [PC](round-49/pc-r49-vet-confirm-same-0-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-pip-dark.jpg) · [PC](round-49/pc-r49-vet-confirm-same-0-end-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-end-pip-dark.jpg) |
| Sideways iPhone dark / iPad light | 13:00 / 11:00 | iPad | 1,800 ms | iPad | iPad | [Sideways iPhone](round-49/iphone-r49-vet-confirm-across-1-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-1-pip-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-across-1-end-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-1-end-pip-light.jpg) |
| Sideways iPhone dark / iPad light | 11:00 / 13:00 | Sideways iPhone | 1,800 ms | Sideways iPhone | Sideways iPhone | [Sideways iPhone](round-49/iphone-r49-vet-confirm-across-0-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-0-pip-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-across-0-end-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-across-0-end-pip-light.jpg) |
| Sideways iPhone dark / iPad light | 13:00 / 13:00 | iPad | 1,800 ms | iPad | iPad | [Sideways iPhone](round-49/iphone-r49-vet-confirm-same-1-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-1-pip-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-same-1-end-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-1-end-pip-light.jpg) |
| Sideways iPhone dark / iPad light | 13:00 / 13:00 | Sideways iPhone | 1,800 ms | Neither | Neither | [Sideways iPhone](round-49/iphone-r49-vet-confirm-same-0-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-pip-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-same-0-end-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-end-pip-light.jpg) |
| iPad dark / Sideways iPhone light | 13:00 / 13:00 | Sideways iPhone | 107 ms | Sideways iPhone | Sideways iPhone | [iPad](round-49/ipad-r49-vet-confirm-near-same-1-wren-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-near-same-1-pip-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-near-same-1-end-wren-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-near-same-1-end-pip-light.jpg) |
| iPad dark / Sideways iPhone light | 13:00 / 13:00 | iPad | 107 ms | Neither | Neither | [iPad](round-49/ipad-r49-vet-confirm-near-same-0-wren-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-near-same-0-pip-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-near-same-0-end-wren-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-near-same-0-end-pip-light.jpg) |

A second Talk **within the running exam’s own window** was also blocked. That guard still says “Please book a time at my desk.” [iPad](round-49/ipad-r49-vet-same-window-wait-dark.jpg) · [iPad](round-49/ipad-r49-vet-same-window-wait-light.jpg)

### Vet phone during and after treatment

| Profile | Wallet before → after | Status while still open | Evidence |
| --- | --- | --- | --- |
| PC | 7,950 → 7,900 | 💚 All your pets are well | [PC](round-49/pc-r49-vet-phone-during-light.jpg) · [PC](round-49/pc-r49-vet-phone-after-light.jpg) · [PC](round-49/pc-r49-vet-phone-reopen-light.jpg) |
| Sideways iPhone | 7,950 → 7,900 | 💚 All your pets are well | [Sideways iPhone](round-49/iphone-r49-vet-phone-during-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-phone-after-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-phone-reopen-dark.jpg) |
| iPad | 7,850 → 7,800 | 💚 All your pets are well | [iPad](round-49/ipad-r49-vet-phone-during-light.jpg) · [iPad](round-49/ipad-r49-vet-phone-after-light.jpg) · [iPad](round-49/ipad-r49-vet-phone-reopen-light.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 7/7 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 👻 Round 2, night: Gina Gelato was caught · 🗳️ Round 2, vote: Mama Mozzare… voted out (not Mafia). The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-49/iphone-r49-mafia-1-Fern-result.jpg) · [iPad](round-49/ipad-r49-mafia-1-Pip-result.jpg) · [iPad](round-49/ipad-r49-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Detective, Pip as Doctor, Ash as Townsfolk. Town won in round 2. 10/10 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Paulie Pasta voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-49/iphone-r49-mafia-2-Fern-result.jpg) · [iPad](round-49/ipad-r49-mafia-2-Pip-result.jpg) · [iPad](round-49/ipad-r49-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Detective | No | 🔍 Detective · 👆 Tap who to check |
| Night | Doctor | No | 🩺You are the Doctor!Each night, pick someone to protect (yourself too). |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Detective | No | 🔍 Detective · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-49/ipad-r49-mafia-2-Ash-eyes.jpg) · [iPad](round-49/ipad-r49-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-49/ipad-r49-mafia-1-Pip-night-body.jpg) · [iPad](round-49/ipad-r49-mafia-1-Pip-vote-body.jpg) · [iPad](round-49/ipad-r49-mafia-2-Ash-vote-body.jpg) · [iPad](round-49/ipad-r49-mafia-2-Pip-night-body.jpg) · [iPad](round-49/ipad-r49-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-49/iphone-r49-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-49/iphone-r49-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-49/iphone-r49-mafia-2-Fern-night-body.jpg) · [Sideways iPhone](round-49/iphone-r49-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-49/iphone-r49-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

Match votes that tied continued into the next round. Game 1, round 1 showed “A tie between Gina and Mama! Nobody is voted out.”

17/17 ray-confirmed body attempts resolved to the tapped character.

## Team A · town routes and outside views

| Area or activity | Player or watcher evidence |
| --- | --- |
| Flower Shop, Flower Corner and home plant placement | [Sideways iPhone](round-49/iphone-r49-flowers-receipt.jpg) · [iPad](round-49/ipad-perf-r49-flower-corner-side.jpg) · [Sideways iPhone](round-49/iphone-perf-r49-flower-corner-fence.jpg) · [Sideways iPhone](round-49/iphone-perf-r49-flower-corner-path.jpg) · [Sideways iPhone](round-49/iphone-r49-flower-corner-summer.jpg) · [Sideways iPhone](round-49/iphone-r49-flower-corner-winter.jpg) · [PC](round-49/pc-perf-r49-flower-corner-gate.jpg) · [PC](round-49/pc-r49-flowers-placed-bonsai-light.jpg) · [PC](round-49/pc-r49-flowers-placed-fern-light.jpg) · [PC](round-49/pc-r49-flowers-quest-after-placement-light.jpg) · [PC](round-49/pc-r49-flowers-two-purchases-light.jpg) · [Sideways iPhone](round-49/iphone-r49-flowers-placed-bonsai-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-flowers-placed-fern-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-flowers-quest-after-placement-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-flowers-two-purchases-dark.jpg) · [iPad](round-49/ipad-team-a-Watcher-r21-flowers-watcher.jpg) |
| Fire Station · engine, bell, pole and Chief Sparky | [Sideways iPhone](round-49/iphone-r49-fire-engine-cab.jpg) · [iPad](round-49/ipad-perf-r49-fire-pole-up.jpg) · [iPad](round-49/ipad-r49-fire-pole-watcher.jpg) · [Sideways iPhone](round-49/iphone-r49-fire-pole-feedback.jpg) · [Sideways iPhone](round-49/iphone-r49-fire-chief-chat.jpg) · [Sideways iPhone](round-49/iphone-r49-fire-bell-ring-dark.jpg) · [PC](round-49/pc-r49-fire-bell-ring-light.jpg) |
| Pizzeria · pickup, delivery job and held box | [Sideways iPhone](round-49/iphone-r49-pizza-picked-up.jpg) · [iPad](round-49/ipad-r49-pizza-held-watcher.jpg) · [Sideways iPhone](round-49/iphone-r49-pizza-job-phone.jpg) · [Sideways iPhone](round-49/iphone-r49-pizza-wallet-after.jpg) · [Sideways iPhone](round-49/iphone-job-pizza-response-r36.jpg) · [Sideways iPhone](round-49/iphone-job-pizza-finished-r36.jpg) |
| Home · buy, move, put away and stairs | [Sideways iPhone](round-49/iphone-r49-home-shop-chair-away.jpg) · [Sideways iPhone](round-49/iphone-r49-home-shop-chair-moved.jpg) · [Sideways iPhone](round-49/iphone-r49-home-shop-chair-placed.jpg) · [Sideways iPhone](round-49/iphone-r49-home-floor-2-arrive.jpg) · [Sideways iPhone](round-49/iphone-r49-home-floor-3-arrive.jpg) · [Sideways iPhone](round-49/iphone-r49-home-floor-4-arrive.jpg) · [Sideways iPhone](round-49/iphone-r49-home-floor-5-arrive.jpg) · [Sideways iPhone](round-49/iphone-r49-home-floor-6-arrive.jpg) · [Sideways iPhone](round-49/iphone-r49-home-move-cancel-stored-dark.jpg) · [PC](round-49/pc-r49-home-move-cancel-stored-light.jpg) |
| Designer · client brief, both rooms and earned pay | [Sideways iPhone](round-49/iphone-r49-two-room-1-furnished-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-1-opening-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-2-furnished-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-2-opening-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-help-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-isolated-1-furnished-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-isolated-1-opening-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-isolated-2-furnished-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-isolated-2-opening-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-isolated-help-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-isolated-paid-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-paid-dark.jpg) |
| Christmas square · Santa and winter garden | [iPad](round-49/ipad-r49-santa-watches.jpg) · [Sideways iPhone](round-49/iphone-r49-santa-first.jpg) · [Sideways iPhone](round-49/iphone-r49-santa-repeat.jpg) · [Sideways iPhone](round-49/iphone-r49-xmas-santa-reward-dark.jpg) · [PC](round-49/pc-r49-xmas-santa-reward-light.jpg) · [Sideways iPhone](round-49/iphone-r49-xmas-santa-duplicate-dark.jpg) · [PC](round-49/pc-r49-xmas-santa-duplicate-light.jpg) · [Sideways iPhone](round-49/iphone-r49-xmas-winter-garden.jpg) |
| Back Bar, darts and dance | [iPad](round-49/ipad-r49-bar-serve-watcher47.jpg) · [Sideways iPhone](round-49/iphone-r49-bar-menu47.jpg) · [Sideways iPhone](round-49/iphone-r49-bar-order47.jpg) · [Sideways iPhone](round-49/iphone-r49-darts-coolmath-finish.jpg) · [iPad](round-49/ipad-r49-darts-coolmath-watcher.jpg) · [iPad](round-49/ipad-r49-dance-duet-active.jpg) · [iPad](round-49/ipad-r49-dance-duet-result.jpg) · [iPad](round-49/ipad-r49-dance-invite.jpg) · [iPad](round-49/ipad-r49-dance-isolated-duet-active.jpg) · [iPad](round-49/ipad-r49-dance-isolated-duet-result.jpg) · [iPad](round-49/ipad-r49-dance-isolated-invite.jpg) · [Sideways iPhone](round-49/iphone-r49-dance-duet-active.jpg) · [Sideways iPhone](round-49/iphone-r49-dance-duet-result.jpg) · [Sideways iPhone](round-49/iphone-r49-dance-isolated-duet-active.jpg) · [Sideways iPhone](round-49/iphone-r49-dance-isolated-duet-result.jpg) |
| Phone and pet care | [Sideways iPhone](round-49/iphone-r49-phone-cal.jpg) · [Sideways iPhone](round-49/iphone-r49-phone-job.jpg) · [Sideways iPhone](round-49/iphone-r49-phone-map.jpg) · [Sideways iPhone](round-49/iphone-r49-phone-msg.jpg) · [Sideways iPhone](round-49/iphone-r49-phone-pets.jpg) · [Sideways iPhone](round-49/iphone-r49-phone-quest-after-buy.jpg) · [Sideways iPhone](round-49/iphone-r49-phone-quest.jpg) · [Sideways iPhone](round-49/iphone-r49-phone-skills.jpg) · [Sideways iPhone](round-49/iphone-r49-pet-care-action.jpg) |

**Photographer movement.** Reached 14/14 keyboard waypoints at the Flower Corner, Fire Station pavement and Pizzeria pavement across daylight and winter night. [PC](round-49/pc-r49-walked-corner-2-day.jpg) · [PC](round-49/pc-r49-walked-corner-2-night.jpg) · [PC](round-49/pc-r49-walked-station-2-day.jpg) · [PC](round-49/pc-r49-walked-station-2-night.jpg) · [PC](round-49/pc-r49-walked-pizzeria-2-day.jpg) · [PC](round-49/pc-r49-walked-pizzeria-2-night.jpg)

**Flower Shop.** The fern and bonsai cost 135 coins together. Both went to My stuff, then into the home. The quest card recorded the two placement steps. [Sideways iPhone](round-49/iphone-r49-flowers-two-purchases-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-flowers-placed-fern-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-flowers-placed-bonsai-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-flowers-quest-after-placement-dark.jpg)

**Pizza delivery.** The order cleared and the game paid 40 coins. [Sideways iPhone](round-49/iphone-r49-pizza-wallet-after.jpg) · [iPad](round-49/ipad-r49-pizza-held-watcher.jpg)

**Designer.** The six-client run timed out during a catalog selection. The separate iPhone replay furnished both rooms, kept their pieces when switching and returned to the hallway with 80 coins from the review. [Sideways iPhone](round-49/iphone-r49-two-room-isolated-1-furnished-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-isolated-2-furnished-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-two-room-isolated-paid-dark.jpg)

**Home Shop.** Placed a bought chair, moved it and recovered it in My stuff after Put away. [Sideways iPhone](round-49/iphone-r49-home-shop-chair-placed.jpg) · [Sideways iPhone](round-49/iphone-r49-home-shop-chair-moved.jpg) · [Sideways iPhone](round-49/iphone-r49-home-shop-chair-away.jpg)

**Side-on movement.** The walker travelled 4.70 m. The watcher recorded 18 frames with 0.88 rad arm swing, 1.10 rad leg swing, 3.5 cm of torso bob and a 90° turn. [Watcher clip](round-49/r49-side-player-iphone.webm)

**Darts.** 53 points across 3 rounds. [Sideways iPhone](round-49/iphone-r49-darts-coolmath-finish.jpg) · [iPad](round-49/ipad-r49-darts-coolmath-watcher.jpg)

**Dance.** Team A completed the full 85 s duet. Both profiles agreed on the 20–10 result. [Sideways iPhone](round-49/iphone-r49-dance-duet-result.jpg) · [iPad](round-49/ipad-r49-dance-duet-result.jpg)

**Dance.** The fresh-room replay completed the full 61 s duet. Both profiles agreed on the 0–5 result. [Sideways iPhone](round-49/iphone-r49-dance-isolated-duet-result.jpg) · [iPad](round-49/ipad-r49-dance-isolated-duet-result.jpg)

## Stair arrivals

The top views capture the last still-visible part of the climb before the fade. The arrival views show where the normal stair action lands. These sightlines were tracked in Round 23 and are outside the new count.

| Flight | View before the fade | Arrival | Evidence |
| --- | --- | --- | --- |
| Home 2 | Window and Upstairs sign fill the sightline | Open room | [PC](round-49/pc-r49-stairs-home-2-top.jpg) · [PC](round-49/pc-r49-stairs-home-2-arrival.jpg) · [iPad](round-49/ipad-r49-stairs-home-2-top.jpg) · [iPad](round-49/ipad-r49-stairs-home-2-arrival.jpg) |
| Home 3 | Window and Upstairs sign fill the sightline | Open room | [PC](round-49/pc-r49-stairs-home-3-top.jpg) · [PC](round-49/pc-r49-stairs-home-3-arrival.jpg) · [iPad](round-49/ipad-r49-stairs-home-3-top.jpg) · [iPad](round-49/ipad-r49-stairs-home-3-arrival.jpg) |
| Home 4 | Window and Upstairs sign fill the sightline | Open room | [PC](round-49/pc-r49-stairs-home-4-top.jpg) · [PC](round-49/pc-r49-stairs-home-4-arrival.jpg) · [iPad](round-49/ipad-r49-stairs-home-4-top.jpg) · [iPad](round-49/ipad-r49-stairs-home-4-arrival.jpg) |
| Home 5 | Window and Upstairs sign fill the sightline | Open room | [PC](round-49/pc-r49-stairs-home-5-top.jpg) · [PC](round-49/pc-r49-stairs-home-5-arrival.jpg) · [iPad](round-49/ipad-r49-stairs-home-5-top.jpg) · [iPad](round-49/ipad-r49-stairs-home-5-arrival.jpg) |
| Home 6 | Window and Upstairs sign fill the sightline | Open room | [PC](round-49/pc-r49-stairs-home-6-top.jpg) · [PC](round-49/pc-r49-stairs-home-6-arrival.jpg) · [iPad](round-49/ipad-r49-stairs-home-6-top.jpg) · [iPad](round-49/ipad-r49-stairs-home-6-arrival.jpg) |
| Vet 2 | Window and Upstairs sign fill the sightline | Treatment floor | [PC](round-49/pc-r49-stairs-vet-2-top.jpg) · [PC](round-49/pc-r49-stairs-vet-2-arrival.jpg) · [iPad](round-49/ipad-r49-stairs-vet-2-top.jpg) · [iPad](round-49/ipad-r49-stairs-vet-2-arrival.jpg) |
| Apartments 2 | Shaft wall fills the sightline | Open apartment hall | [PC](round-49/pc-r49-stairs-apartments-2-top.jpg) · [PC](round-49/pc-r49-stairs-apartments-2-arrival.jpg) · [iPad](round-49/ipad-r49-stairs-apartments-2-top.jpg) · [iPad](round-49/ipad-r49-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | Shaft wall fills the sightline | Open apartment hall | [PC](round-49/pc-r49-stairs-apartments-3-top.jpg) · [PC](round-49/pc-r49-stairs-apartments-3-arrival.jpg) · [iPad](round-49/ipad-r49-stairs-apartments-3-top.jpg) · [iPad](round-49/ipad-r49-stairs-apartments-3-arrival.jpg) |

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Friends → Go · Designer flat 24 at (0.25, 1.00), arrival in client room near (−2.40, 1.80) | A friend doing a Designer job appears as In town. Go reports “You are with Biscuit!” and puts the visitor inside an empty copy of the client room. The worker and their furnishings are absent. Go outside sends the visitor to the unrelated default house in town at (−31.00, −9.78). | [PC](round-49/pc-r49-designer-go-worker-pc-to-ipad.jpg) · [iPad](round-49/ipad-r49-designer-go-friends-pc-to-ipad.jpg) · [iPad](round-49/ipad-r49-designer-go-arrival-pc-to-ipad.jpg) · [iPad](round-49/ipad-r49-designer-go-exit-pc-to-ipad.jpg) · [iPad](round-49/ipad-r49-designer-go-worker-ipad-to-iphone.jpg) · [Sideways iPhone](round-49/iphone-r49-designer-go-friends-ipad-to-iphone.jpg) · [Sideways iPhone](round-49/iphone-r49-designer-go-arrival-ipad-to-iphone.jpg) · [Sideways iPhone](round-49/iphone-r49-designer-go-exit-ipad-to-iphone.jpg) |
| C02 | Not working | 1 | Home ground floor · armchair at (1.90, −1.60), Decorate → Move it | Select a placed armchair, tap Move it and then Cancel. The seat disappears and is put in My stuff. The player has to open the catalog and place it again to recover the original layout. | [PC](round-49/pc-r49-home-move-cancel-before-light.jpg) · [PC](round-49/pc-r49-home-move-cancel-preview-light.jpg) · [PC](round-49/pc-r49-home-move-cancel-after-light.jpg) · [PC](round-49/pc-r49-home-move-cancel-stored-light.jpg) · [Sideways iPhone](round-49/iphone-r49-home-move-cancel-before-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-home-move-cancel-preview-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-home-move-cancel-after-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-home-move-cancel-stored-dark.jpg) |
| C03 | Not working | 2 | Vet floor 2 · Dr. Rūta at (−3.45, −0.42), both Talk actions in the 13:00 booking window | Two walk-ins begin before the next presence update. When the earlier player has the larger ID, both exams can stop. Neither pet is treated or charged. This leaves an empty exam table even though both players had started. | [PC](round-49/pc-r49-vet-confirm-same-0-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-pip-dark.jpg) · [PC](round-49/pc-r49-vet-confirm-same-0-end-wren-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-end-pip-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-same-0-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-pip-light.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-same-0-end-wren-dark.jpg) · [iPad](round-49/ipad-r49-vet-confirm-same-0-end-pip-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-near-same-0-wren-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-near-same-0-pip-light.jpg) · [iPad](round-49/ipad-r49-vet-confirm-near-same-0-end-wren-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-vet-confirm-near-same-0-end-pip-light.jpg) |
| B01 | Scuff | 1 | Pizzeria delivery · apartment stair halls, floor 2 door 23, resident near (−2.00, −1.86) | The receiving resident stands 8–12 cm above the doorstep while accepting the pizza. The gap survives the stop at the doorway and is visible in the low side view. | [PC](round-49/pc-r49-pizza-door-receiver-ap3.jpg) · [PC](round-49/pc-r49-pizza-door-footing-ap3.jpg) · [PC](round-49/pc-r49-pizza-door-paid-ap3.jpg) · [Sideways iPhone](round-49/iphone-r49-pizza-door-receiver-ap1.jpg) · [Sideways iPhone](round-49/iphone-r49-pizza-door-footing-ap1.jpg) · [Sideways iPhone](round-49/iphone-r49-pizza-door-paid-ap1.jpg) |
| B02 | Scuff | 1 | Sideways iPhone · Home (0.00, 2.40) and Pizzeria pavement (56.65, 8.48) | A long delivery alert paints its third line over “Tap to close · saved in Messages.” The timer or pickup instruction and footer collide even after the alert finishes sliding in. | [Sideways iPhone](round-49/iphone-r49-pizza-note-home-dark.jpg) · [Sideways iPhone](round-49/iphone-r49-pizza-note-outside-light.jpg) |

## Suggested fix order

1. **C03.** In js/03-game.js, apply a single active-exam comparator in vetStep. Prefer the earlier vx timestamp and use the ID only for ties, with the older same-window ID check limited to peers missing vx.
2. **C01.** In js/05-map.js, have ACT.mpgo handle a client-room friend before calling warpTo. Show the player as on a Designer job in placeOf in js/03-game.js. A wait message like the wardrobe flow would preserve the private workroom and give an accurate result.
3. **B02.** In css/style-1.css, clip #noteX to the line-clamped box at landscape phone heights or give it room to wrap before the footer. Preserve the full order in Messages.
4. **C02.** In js/03-game.js, have decoMove retain the home item’s starting floor, position and rotation for an explicit decoCancel. Keep the existing fallback to My stuff for a new purchase or an interrupted reload.
5. **B01.** In js/06-jobs.js, set the recipient root in startCut and cutUpdate from the actual support at the threshold. In apartment halls use the doorstep height while crossing it and the hall floor past it. Keep the outside house entry step in the support check.

## Self-review

- **C01.** The iPad and sideways iPhone visitors reproduced the same empty destination and exit. On both runs the worker had entered flat 24 through its normal door, the room contained a lamp, and the worker stayed visible on their own gameplay screen.
- **C02.** Confirmed on PC and sideways iPhone. The same item ID was in the room before Move it, then in storage after Cancel. The balance stayed the same and the item remained recoverable through My stuff.
- **C03.** Repeated with PC and both touch mixes. Verified two provisional exams with ordered start timestamps while the relay batched their updates. Both canceled on receipt, both pets remained sick, and both wallets held their starting balance. The closest recorded starts were 107 ms apart.
- **B01.** Repeated the paid handoff at door 23 in two apartment buildings. Recorded the recipient’s lowest mesh point and the nearest support under the actor, then checked the same gap from a low camera on both profiles.
- **B02.** Two naturally generated orders reproduced the overlap on an 844 × 390 viewport in light and dark. Checked both the live screenshot and the text range intersecting the footer after the entrance animation.

- The Pizzeria’s sequential seat guard worked in a separate baseline control. Already tracked bright shop ceilings and Christmas bulb placement stay out of the new counts.
- Camera measurements used shared software rendering. They describe this test host and the game’s submitted scene, with no claim about physical device frame rates.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Flowers Entry | PC | 0.6 | 6.62 | 4 | 50,822 | 28 | 31 | [View](round-49/pc-perf-r49-flowers-entry.jpg) |
| Flowers Display West | PC | 0.96 | 5.18 | 5 | 48,224 | 15 | 31 | [View](round-49/pc-perf-r49-flowers-display-west.jpg) |
| Flower Corner Gate | PC | 0.2 | 10.08 | 2 | 304,027 | 222 | 37 | [View](round-49/pc-perf-r49-flower-corner-gate.jpg) |
| Fire Engine | PC | 1.26 | 5.57 | 7 | 2,890 | 14 | 38 | [View](round-49/pc-perf-r49-fire-engine.jpg) |
| Fire Door Exit | PC | 1.35 | 5.20 | 7 | 532 | 12 | 38 | [View](round-49/pc-perf-r49-fire-door-exit.jpg) |
| Pizza Counter | PC | 0.79 | 5.08 | 4 | 3,056 | 28 | 41 | [View](round-49/pc-perf-r49-pizza-counter.jpg) |
| Pizza Table | PC | 1.5 | 5.32 | 8 | 4,192 | 14 | 41 | [View](round-49/pc-perf-r49-pizza-table.jpg) |
| Home Front | PC | 2.32 | 5.17 | 12 | 5,340 | 74 | 45 | [View](round-49/pc-perf-r49-home-front.jpg) |
| Home Upper Landing | PC | 0.08 | 13.23 | 1 | 3,448 | 12 | 45 | [View](round-49/pc-perf-r49-home-upper-landing.jpg) |
| Xmas Square Gate | PC | 0.34 | 8.80 | 3 | 294,421 | 222 | 45 | [View](round-49/pc-perf-r49-xmas-square-gate.jpg) |
| Xmas Tree North | PC | 0.19 | 10.67 | 2 | 339,479 | 325 | 56 | [View](round-49/pc-perf-r49-xmas-tree-north.jpg) |
| Vet Lobby Front | PC | 1.52 | 5.25 | 8 | 11,554 | 21 | 60 | [View](round-49/pc-perf-r49-vet-lobby-front.jpg) |
| Designer apartment · Room 1 | PC | 1.76 | 5.12 | 9 | 1,390 | 24 | 76 | [View](round-49/pc-perf-r49-client-entry.jpg) |
| Flowers Counter | iPad | 1.17 | 5.15 | 6 | 48,224 | 15 | 29 | [View](round-49/ipad-perf-r49-flowers-counter.jpg) |
| Flowers Stems Low | iPad | 1.35 | 5.17 | 7 | 48,392 | 16 | 29 | [View](round-49/ipad-perf-r49-flowers-stems-low.jpg) |
| Flower Corner Side | iPad | 0.29 | 10.48 | 3 | 433,166 | 287 | 55 | [View](round-49/ipad-perf-r49-flower-corner-side.jpg) |
| Fire Station truck, side view | iPad | 1.89 | 5.28 | 10 | 2,324 | 14 | 55 | [View](round-49/ipad-perf-r49-fire-engine-side.jpg) |
| Fire Pole Up | iPad | 3.39 | 5.32 | 18 | 1,470 | 11 | 56 | [View](round-49/ipad-perf-r49-fire-pole-up.jpg) |
| Pizza Menu Wall | iPad | 4.19 | 5.02 | 21 | 3,008 | 21 | 59 | [View](round-49/ipad-perf-r49-pizza-menu-wall.jpg) |
| Pizza Window | iPad | 4.13 | 5.33 | 22 | 1,512 | 10 | 59 | [View](round-49/ipad-perf-r49-pizza-window.jpg) |
| Home Wardrobe | iPad | 0.28 | 10.62 | 3 | 3,444 | 16 | 60 | [View](round-49/ipad-perf-r49-home-wardrobe.jpg) |
| Home Upper Window | iPad | 0.07 | 13.75 | 1 | 3,424 | 10 | 60 | [View](round-49/ipad-perf-r49-home-upper-window.jpg) |
| Xmas Tree Gifts Side | iPad | 0.35 | 8.67 | 3 | 415,507 | 269 | 61 | [View](round-49/ipad-perf-r49-xmas-tree-gifts-side.jpg) |
| Xmas Santa Front | iPad | 0.33 | 9.18 | 3 | 264,117 | 167 | 67 | [View](round-49/ipad-perf-r49-xmas-santa-front.jpg) |
| Xmas Garden Path | iPad | 0.59 | 5.10 | 3 | 227,607 | 134 | 67 | [View](round-49/ipad-perf-r49-xmas-garden-path.jpg) |
| Velvet Room Mafia table | iPad | 1.2 | 5.82 | 7 | 36,278 | 372 | 78 | [View](round-49/ipad-perf-r49-club-round-table.jpg) |
| Flowers East Stand | Sideways iPhone | 2.79 | 5.02 | 14 | 48,538 | 17 | 31 | [View](round-49/iphone-perf-r49-flowers-east-stand.jpg) |
| Flowers Looking Back | Sideways iPhone | 2.75 | 5.10 | 14 | 49,240 | 29 | 32 | [View](round-49/iphone-perf-r49-flowers-looking-back.jpg) |
| Flower Corner Path | Sideways iPhone | 0.56 | 5.32 | 3 | 326,271 | 188 | 40 | [View](round-49/iphone-perf-r49-flower-corner-path.jpg) |
| Flower Corner Fence | Sideways iPhone | 1.15 | 5.22 | 6 | 445,493 | 273 | 48 | [View](round-49/iphone-perf-r49-flower-corner-fence.jpg) |
| Fire Lockers | Sideways iPhone | 5.18 | 5.02 | 26 | 4,112 | 29 | 50 | [View](round-49/iphone-perf-r49-fire-lockers.jpg) |
| Fire Engine Low | Sideways iPhone | 6.08 | 5.10 | 31 | 2,402 | 15 | 50 | [View](round-49/iphone-perf-r49-fire-engine-low.jpg) |
| Pizzeria · west table | Sideways iPhone | 5.35 | 5.05 | 27 | 3,352 | 15 | 51 | [View](round-49/iphone-perf-r49-pizza-west-seats.jpg) |
| Pizza Front Window | Sideways iPhone | 9.13 | 5.15 | 47 | 444 | 9 | 51 | [View](round-49/iphone-perf-r49-pizza-front-window.jpg) |
| Home Steps Facing | Sideways iPhone | 2.72 | 5.15 | 14 | 3,468 | 22 | 55 | [View](round-49/iphone-perf-r49-home-steps-facing.jpg) |
| Home Dance Rug | Sideways iPhone | 0.31 | 9.65 | 3 | 4,320 | 61 | 55 | [View](round-49/iphone-perf-r49-home-dance-rug.jpg) |
| Xmas Tree East | Sideways iPhone | 0.18 | 10.82 | 2 | 392,196 | 245 | 55 | [View](round-49/iphone-perf-r49-xmas-tree-east.jpg) |
| Christmas square, Santa from the east | Sideways iPhone | 0.2 | 10.02 | 2 | 368,603 | 245 | 55 | [View](round-49/iphone-perf-r49-xmas-santa-side.jpg) |
| Vet floor 2 landing | Sideways iPhone | 1.2 | 5.02 | 6 | 15,272 | 49 | 61 | [View](round-49/iphone-perf-r49-vet-upper-arrival.jpg) |
| Club Back Bar | Sideways iPhone | 1.5 | 5.35 | 8 | 36,514 | 132 | 76 | [View](round-49/iphone-perf-r49-club-back-bar.jpg) |
| Club Darts Lane | Sideways iPhone | 2.14 | 5.60 | 12 | 2,388 | 21 | 79 | [View](round-49/iphone-perf-r49-club-darts-lane.jpg) |
| Designer apartment · Room 2 | Sideways iPhone | 3.4 | 5.30 | 18 | 1,520 | 21 | 91 | [View](round-49/iphone-perf-r49-client-2.jpg) |
| Home Dance Active | Sideways iPhone | 3.22 | 5.28 | 17 | 8,376 | 97 | 116 | [View](round-49/iphone-perf-r39-home-dance-active.jpg) |

43 camera views were measured. The largest camera sample was **Flower Corner Fence** on Sideways iPhone, with **445,493 triangles and 273 draws**. [Heaviest view](round-49/iphone-perf-r49-flower-corner-fence.jpg)

The three slowest software-rendered samples were Home Upper Window (iPad, 0.07 FPS), Home Upper Landing (PC, 0.08 FPS), Xmas Tree East (Sideways iPhone, 0.18 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

The largest individual submission in that camera was **buildSky, distant hills and trees · baked mesh outline**, at **20,486 triangles**. The shadow-caster estimate is 234,527 triangles. 4 transparent or glow draws account for 850 triangles in the frustum. These estimates overlap the main-camera figures. [Heaviest view](round-49/iphone-perf-r49-flower-corner-fence.jpg)

### Geometry candidates

- **Christmas square and Flower Corner.** Split larger ground and plant batches by bounded view spans. Compare frames while turning from Santa to the tree and past the corner gate. Keep the snow crown and gift edges. Reduce segments on distant small flowers, and remove buried stem faces where each flower mound meets the grass.
- **Flower Shop.** The stands already use short round-part segment counts. Trim hidden pot bases and back faces where the pots and stands meet the wall. Group facing displays by aisle so the opposite fixture can be skipped after a turn. Preserve the flowers visible outside the counter.
- **Fire Station and Pizzeria.** Keep the engine tyres and glazing, pizza silhouette and oven mouth. Trim back faces of lockers and counter decor and reduce segments on small handle caps and toppings. Check hot shadows as well as the main camera.
- **Home, Designer and club.** Trim mating faces behind fitted furniture. Keep the stair cuts, doorways, seat silhouettes and Mafia body pick surfaces. Partition static fixtures by room. Check furniture preview, reviewer and repeater disposal across room swaps before cutting round corners.
- **Vet.** Keep staff faces and the near exam-table silhouette. Treat the two upstairs exam rooms as separate fixture spans. Cut hidden mating faces underneath platforms and benches.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions. The Pizzeria front-window view submitted nine meshes, so its list contains all nine.

<details>
<summary>Flowers Entry · PC · 50,822 triangles</summary>

View `flowers` (0.00, 3.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 25,112 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-flowers-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Flowers Display West · PC · 48,224 triangles</summary>

View `flowers` (-2.93, -0.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-flowers-display-west.jpg)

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
<summary>Flower Corner Gate · PC · 304,027 triangles</summary>

View `city` (-21.00, -5.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 201,337 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-flower-corner-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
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
<summary>Fire Engine · PC · 2,890 triangles</summary>

View `fire` (-2.45, 3.31) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-fire-engine.jpg)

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
<summary>Fire Door Exit · PC · 532 triangles</summary>

View `fire` (0.10, 2.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,708 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-fire-door-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildFireStation / fireTruck, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizza Counter · PC · 3,056 triangles</summary>

View `pizza` (2.00, -1.98) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-pizza-counter.jpg)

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
<summary>Pizza Table · PC · 4,192 triangles</summary>

View `pizza` (0.43, 1.07) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,688 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-pizza-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 2,284 | 1 | 2,284 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 1,324 | 1 | 1,324 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Home Front · PC · 5,340 triangles</summary>

View `home` (0.00, 2.45) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,490 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-49/pc-perf-r49-home-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Upper Landing · PC · 3,448 triangles</summary>

View `home` (-2.40, 40.44) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-home-upper-landing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Square Gate · PC · 294,421 triangles</summary>

View `city` (-19.35, -8.40) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 198,099 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-xmas-square-gate.jpg)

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
<summary>Xmas Tree North · PC · 339,479 triangles</summary>

View `city` (-18.95, -16.70) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 209,313 shadow-caster triangles. 20 transparent or glow meshes with 832 triangles. [Screenshot](round-49/pc-perf-r49-xmas-tree-north.jpg)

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
<summary>Vet Lobby Front · PC · 11,554 triangles</summary>

View `vet` (0.06, 2.77) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-vet-lobby-front.jpg)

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
<summary>Designer apartment · Room 1 · PC · 1,390 triangles</summary>

View `client` (0.00, 1.80) at 12:24. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 336 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/pc-perf-r49-client-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | client furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | client furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | client furniture · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | client furniture · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Flowers Counter · iPad · 48,224 triangles</summary>

View `flowers` (-3.68, -2.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/ipad-perf-r49-flowers-counter.jpg)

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

View `flowers` (-2.85, 1.56) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,088 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/ipad-perf-r49-flowers-stems-low.jpg)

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
<summary>Flower Corner Side · iPad · 433,166 triangles</summary>

View `city` (-29.00, -9.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 228,689 shadow-caster triangles. 3 transparent or glow meshes with 826 triangles. [Screenshot](round-49/ipad-perf-r49-flower-corner-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,114 | 1 | 12,114 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Fire Station truck, side view · iPad · 2,324 triangles</summary>

View `fire` (0.15, -0.46) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/ipad-perf-r49-fire-engine-side.jpg)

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
<summary>Fire Pole Up · iPad · 1,470 triangles</summary>

View `fire` (3.65, -0.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,620 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/ipad-perf-r49-fire-pole-up.jpg)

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
<summary>Pizza Menu Wall · iPad · 3,008 triangles</summary>

View `pizza` (-0.35, -1.88) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,988 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/ipad-perf-r49-pizza-menu-wall.jpg)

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
<summary>Pizza Window · iPad · 1,512 triangles</summary>

View `pizza` (1.12, -0.49) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,536 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/ipad-perf-r49-pizza-window.jpg)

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
<summary>Home Wardrobe · iPad · 3,444 triangles</summary>

View `home` (1.80, -0.40) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 212 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/ipad-perf-r49-home-wardrobe.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Upper Window · iPad · 3,424 triangles</summary>

View `home` (1.10, 42.60) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 48 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/ipad-perf-r49-home-upper-window.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 6 · baked mesh | 17.84 × 9.10 × 10.08 | 1,704 | 1 | 1,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 6 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 6 · baked mesh | 18.20 × 9.60 × 10.60 | 300 | 1 | 300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildHome / buildFurn, batch 6 · Plane | 12.00 × 10.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 10 | buildHome / buildFurn, batch 6 · Plane | 12.40 × 10.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Xmas Tree Gifts Side · iPad · 415,507 triangles</summary>

View `city` (-22.66, -13.10) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 211,382 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-49/ipad-perf-r49-xmas-tree-gifts-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 9,934 | 1 | 9,934 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Xmas Santa Front · iPad · 264,117 triangles</summary>

View `city` (-16.05, -10.65) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 159,878 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-49/ipad-perf-r49-xmas-santa-front.jpg)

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
<summary>Xmas Garden Path · iPad · 227,607 triangles</summary>

View `city` (-15.80, -19.38) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 150,118 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-49/ipad-perf-r49-xmas-garden-path.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,336 | 1 | 9,336 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,706 | 1 | 8,706 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 7,552 | 1 | 7,552 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 7,496 | 1 | 7,496 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Velvet Room Mafia table · iPad · 36,278 triangles</summary>

View `mafia` (0.01, 2.27) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,692 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-49/ipad-perf-r49-club-round-table.jpg)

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
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Flowers East Stand · Sideways iPhone · 48,538 triangles</summary>

View `flowers` (3.50, 0.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/iphone-perf-r49-flowers-east-stand.jpg)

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
<summary>Flowers Looking Back · Sideways iPhone · 49,240 triangles</summary>

View `flowers` (-2.10, -3.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,320 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/iphone-perf-r49-flowers-looking-back.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Petal / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Ms. Petal / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Petal / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Corner Path · Sideways iPhone · 326,271 triangles</summary>

View `city` (-20.95, -7.52) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 194,069 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-49/iphone-perf-r49-flower-corner-path.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 10,450 | 1 | 10,450 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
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
<summary>Flower Corner Fence · Sideways iPhone · 445,493 triangles</summary>

View `city` (-14.40, -9.05) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 234,527 shadow-caster triangles. 4 transparent or glow meshes with 850 triangles. [Screenshot](round-49/iphone-perf-r49-flower-corner-fence.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 12,130 | 1 | 12,130 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,036 | 1 | 10,036 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,900 | 1 | 9,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Fire Lockers · Sideways iPhone · 4,112 triangles</summary>

View `fire` (1.73, 2.99) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,908 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/iphone-perf-r49-fire-lockers.jpg)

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
<summary>Fire Engine Low · Sideways iPhone · 2,402 triangles</summary>

View `fire` (-0.75, 1.91) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/iphone-perf-r49-fire-engine-low.jpg)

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
<summary>Pizzeria · west table · Sideways iPhone · 3,352 triangles</summary>

View `pizza` (-2.55, 1.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,856 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/iphone-perf-r49-pizza-west-seats.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / pizzaModel, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,744 | 1 | 1,744 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPizzeria / pizzaModel, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 856 | 1 | 856 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPizzeria / pizzaModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPizzeria / pizzaModel, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizza Front Window · Sideways iPhone · 444 triangles</summary>

View `pizza` (3.31, 2.68) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,548 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/iphone-perf-r49-pizza-front-window.jpg)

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
<summary>Home Steps Facing · Sideways iPhone · 3,468 triangles</summary>

View `home` (-1.60, -0.52) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 152 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-49/iphone-perf-r49-home-steps-facing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.07 × 1.38 × 0.08 | 24 | 1 | 24 | Already low polygon. |
| 8 | lamp / buildFurn · Cylinder | 0.04 × 1.35 × 0.05 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Dance Rug · Sideways iPhone · 4,320 triangles</summary>

View `home` (1.02, 1.40) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 948 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-49/iphone-perf-r49-home-dance-rug.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildHome / buildFurn, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Xmas Tree East · Sideways iPhone · 392,196 triangles</summary>

View `city` (-15.35, -11.92) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 211,205 shadow-caster triangles. 4 transparent or glow meshes with 838 triangles. [Screenshot](round-49/iphone-perf-r49-xmas-tree-east.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,960 | 1 | 18,960 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 14,948 | 1 | 14,948 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,538 | 1 | 8,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Christmas square, Santa from the east · Sideways iPhone · 368,603 triangles</summary>

View `city` (-13.92, -11.68) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 196,921 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-49/iphone-perf-r49-xmas-santa-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,652 | 1 | 13,652 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 11,028 | 1 | 11,028 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,538 | 1 | 8,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet floor 2 landing · Sideways iPhone · 15,272 triangles</summary>

View `vet` (-3.10, 39.65) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/iphone-perf-r49-vet-upper-arrival.jpg)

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
<summary>Club Back Bar · Sideways iPhone · 36,514 triangles</summary>

View `mafia` (8.55, 0.80) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,908 shadow-caster triangles. 4 transparent or glow meshes with 8 triangles. [Screenshot](round-49/iphone-perf-r49-club-back-bar.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 10,640 | 1 | 10,640 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,284 | 1 | 8,284 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,388 triangles</summary>

View `mafia` (8.80, -7.02) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-49/iphone-perf-r49-club-darts-lane.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Designer apartment · Room 2 · Sideways iPhone · 1,520 triangles</summary>

View `client` (2.30, 1.60) at 21:54. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-49/iphone-perf-r49-client-2.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.28 × 2.55 × 6.08 | 444 | 1 | 444 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClientRoom / addClItem, batch 0 · baked mesh outline | 7.30 × 2.60 × 6.12 | 348 | 1 | 348 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClientRoom / addClItem, batch 4 · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClientRoom / addClItem, batch 4 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.26 × 1.30 × 3.73 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClientRoom / addClItem, batch 0 · baked mesh | 7.80 × 2.90 × 6.60 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-49/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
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

52 day views and 52 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Club Back Bar | [Day](round-49/pc-r49-walk-club-back-bar-day.jpg) | [Night](round-49/pc-r49-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-49/pc-r49-walk-club-darts-lane-day.jpg) | [Night](round-49/pc-r49-walk-club-darts-lane-night.jpg) |
| Velvet Room Mafia table | [Day](round-49/pc-r49-walk-club-round-table-day.jpg) | [Night](round-49/pc-r49-walk-club-round-table-night.jpg) |
| Fire Door Exit | [Day](round-49/pc-r49-walk-fire-door-exit-day.jpg) | [Night](round-49/pc-r49-walk-fire-door-exit-night.jpg) |
| Fire Engine | [Day](round-49/pc-r49-walk-fire-engine-day.jpg) | [Night](round-49/pc-r49-walk-fire-engine-night.jpg) |
| Fire Engine Low | [Day](round-49/pc-r49-walk-fire-engine-low-day.jpg) | [Night](round-49/pc-r49-walk-fire-engine-low-night.jpg) |
| Fire Station truck, side view | [Day](round-49/pc-r49-walk-fire-engine-side-day.jpg) | [Night](round-49/pc-r49-walk-fire-engine-side-night.jpg) |
| Fire Station exterior | [Day](round-49/pc-r49-walk-fire-front-real-day.jpg) | [Night](round-49/pc-r49-walk-fire-front-real-night.jpg) |
| Fire Lockers | [Day](round-49/pc-r49-walk-fire-lockers-day.jpg) | [Night](round-49/pc-r49-walk-fire-lockers-night.jpg) |
| Fire Pole | [Day](round-49/pc-r49-walk-fire-pole-day.jpg) | [Night](round-49/pc-r49-walk-fire-pole-night.jpg) |
| Fire Pole Up | [Day](round-49/pc-r49-walk-fire-pole-up-day.jpg) | [Night](round-49/pc-r49-walk-fire-pole-up-night.jpg) |
| Flower Corner Fence | [Day](round-49/pc-r49-walk-flower-corner-fence-day.jpg) | [Night](round-49/pc-r49-walk-flower-corner-fence-night.jpg) |
| Flower Corner Gate | [Day](round-49/pc-r49-walk-flower-corner-gate-day.jpg) | [Night](round-49/pc-r49-walk-flower-corner-gate-night.jpg) |
| Flower Corner Path | [Day](round-49/pc-r49-walk-flower-corner-path-day.jpg) | [Night](round-49/pc-r49-walk-flower-corner-path-night.jpg) |
| Flower Corner Side | [Day](round-49/pc-r49-walk-flower-corner-side-day.jpg) | [Night](round-49/pc-r49-walk-flower-corner-side-night.jpg) |
| Flower Corner Toward Gate | [Day](round-49/pc-r49-walk-flower-corner-toward-gate-day.jpg) | [Night](round-49/pc-r49-walk-flower-corner-toward-gate-night.jpg) |
| Flowers Ceiling | [Day](round-49/pc-r49-walk-flowers-ceiling-day.jpg) | [Night](round-49/pc-r49-walk-flowers-ceiling-night.jpg) |
| Flowers Counter | [Day](round-49/pc-r49-walk-flowers-counter-day.jpg) | [Night](round-49/pc-r49-walk-flowers-counter-night.jpg) |
| Flowers Display East | [Day](round-49/pc-r49-walk-flowers-display-east-day.jpg) | [Night](round-49/pc-r49-walk-flowers-display-east-night.jpg) |
| Flowers Display West | [Day](round-49/pc-r49-walk-flowers-display-west-day.jpg) | [Night](round-49/pc-r49-walk-flowers-display-west-night.jpg) |
| Flowers East Stand | [Day](round-49/pc-r49-walk-flowers-east-stand-day.jpg) | [Night](round-49/pc-r49-walk-flowers-east-stand-night.jpg) |
| Flowers Entry | [Day](round-49/pc-r49-walk-flowers-entry-day.jpg) | [Night](round-49/pc-r49-walk-flowers-entry-night.jpg) |
| Flowers Exit | [Day](round-49/pc-r49-walk-flowers-exit-day.jpg) | [Night](round-49/pc-r49-walk-flowers-exit-night.jpg) |
| Flowers Front Town | [Day](round-49/pc-r49-walk-flowers-front-town-day.jpg) | [Night](round-49/pc-r49-walk-flowers-front-town-night.jpg) |
| Flowers Looking Back | [Day](round-49/pc-r49-walk-flowers-looking-back-day.jpg) | [Night](round-49/pc-r49-walk-flowers-looking-back-night.jpg) |
| Flowers Stems Low | [Day](round-49/pc-r49-walk-flowers-stems-low-day.jpg) | [Night](round-49/pc-r49-walk-flowers-stems-low-night.jpg) |
| Flowers Top Labels | [Day](round-49/pc-r49-walk-flowers-top-labels-day.jpg) | [Night](round-49/pc-r49-walk-flowers-top-labels-night.jpg) |
| Flowers West Stand | [Day](round-49/pc-r49-walk-flowers-west-stand-day.jpg) | [Night](round-49/pc-r49-walk-flowers-west-stand-night.jpg) |
| Flowers Window | [Day](round-49/pc-r49-walk-flowers-window-day.jpg) | [Night](round-49/pc-r49-walk-flowers-window-night.jpg) |
| Home Dance Rug | [Day](round-49/pc-r49-walk-home-dance-rug-day.jpg) | [Night](round-49/pc-r49-walk-home-dance-rug-night.jpg) |
| Home Front | [Day](round-49/pc-r49-walk-home-front-day.jpg) | [Night](round-49/pc-r49-walk-home-front-night.jpg) |
| Home Steps Facing | [Day](round-49/pc-r49-walk-home-steps-facing-day.jpg) | [Night](round-49/pc-r49-walk-home-steps-facing-night.jpg) |
| Home Upper Landing | [Day](round-49/pc-r49-walk-home-upper-landing-day.jpg) | [Night](round-49/pc-r49-walk-home-upper-landing-night.jpg) |
| Home Upper Window | [Day](round-49/pc-r49-walk-home-upper-window-day.jpg) | [Night](round-49/pc-r49-walk-home-upper-window-night.jpg) |
| Home Wardrobe | [Day](round-49/pc-r49-walk-home-wardrobe-day.jpg) | [Night](round-49/pc-r49-walk-home-wardrobe-night.jpg) |
| Pizza Counter | [Day](round-49/pc-r49-walk-pizza-counter-day.jpg) | [Night](round-49/pc-r49-walk-pizza-counter-night.jpg) |
| Pizza Front Window | [Day](round-49/pc-r49-walk-pizza-front-window-day.jpg) | [Night](round-49/pc-r49-walk-pizza-front-window-night.jpg) |
| Pizza Menu Wall | [Day](round-49/pc-r49-walk-pizza-menu-wall-day.jpg) | [Night](round-49/pc-r49-walk-pizza-menu-wall-night.jpg) |
| Pizza Oven | [Day](round-49/pc-r49-walk-pizza-oven-day.jpg) | [Night](round-49/pc-r49-walk-pizza-oven-night.jpg) |
| Pizza Shop Front | [Day](round-49/pc-r49-walk-pizza-shop-front-day.jpg) | [Night](round-49/pc-r49-walk-pizza-shop-front-night.jpg) |
| Pizza Table | [Day](round-49/pc-r49-walk-pizza-table-day.jpg) | [Night](round-49/pc-r49-walk-pizza-table-night.jpg) |
| Pizzeria · west table | [Day](round-49/pc-r49-walk-pizza-west-seats-day.jpg) | [Night](round-49/pc-r49-walk-pizza-west-seats-night.jpg) |
| Pizza Window | [Day](round-49/pc-r49-walk-pizza-window-day.jpg) | [Night](round-49/pc-r49-walk-pizza-window-night.jpg) |
| Xmas Garden Path | [Day](round-49/pc-r49-walk-xmas-garden-path-day.jpg) | [Night](round-49/pc-r49-walk-xmas-garden-path-night.jpg) |
| Xmas Garden Sculpture | [Day](round-49/pc-r49-walk-xmas-garden-sculpture-day.jpg) | [Night](round-49/pc-r49-walk-xmas-garden-sculpture-night.jpg) |
| Xmas Santa Front | [Day](round-49/pc-r49-walk-xmas-santa-front-day.jpg) | [Night](round-49/pc-r49-walk-xmas-santa-front-night.jpg) |
| Christmas square, Santa from the east | [Day](round-49/pc-r49-walk-xmas-santa-side-day.jpg) | [Night](round-49/pc-r49-walk-xmas-santa-side-night.jpg) |
| Xmas Square Gate | [Day](round-49/pc-r49-walk-xmas-square-gate-day.jpg) | [Night](round-49/pc-r49-walk-xmas-square-gate-night.jpg) |
| Xmas Tree East | [Day](round-49/pc-r49-walk-xmas-tree-east-day.jpg) | [Night](round-49/pc-r49-walk-xmas-tree-east-night.jpg) |
| Xmas Tree Gifts Side | [Day](round-49/pc-r49-walk-xmas-tree-gifts-side-day.jpg) | [Night](round-49/pc-r49-walk-xmas-tree-gifts-side-night.jpg) |
| Xmas Tree North | [Day](round-49/pc-r49-walk-xmas-tree-north-day.jpg) | [Night](round-49/pc-r49-walk-xmas-tree-north-night.jpg) |
| Xmas Tree South | [Day](round-49/pc-r49-walk-xmas-tree-south-day.jpg) | [Night](round-49/pc-r49-walk-xmas-tree-south-night.jpg) |
