# Cozy Town bug hunt · Round 54

Tested **2026120640**, commit **2a67cda9** on **claude/hunt-fixes**. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Light and dark themes, daylight and snowy winter night were covered. Independent test saves and one local presence relay powered the six-client playtest. Selected test dates, starting cash and positions made the replays comparable. Native Playwright keyboard, mouse and touch inputs exercised the player actions.

**New findings** · 1 lag · 1 scuff · 2 not working.

## Verify · Round 53 fixes

| Previous finding | Result | Evidence |
| --- | --- | --- |
| r53 C01 · Booked visitor at Nurse Penny while a friend’s exam runs past 13:00 | **Fixed.** 2/2 replays. In passing replays, the booking and balance stayed intact. Nurse Penny asked the booked player to wait through the live exam, then offered the upstairs hand-off after it ended. | [iPad](round-54/ipad-r54-find-booked-desk-0-booking.jpg) · [iPad](round-54/ipad-r54-find-booked-desk-0-go-up.jpg) · [iPad](round-54/ipad-r54-find-booked-desk-0-asked-to-wait.jpg) · [iPad](round-54/ipad-r54-find-booked-desk-0-after-exam.jpg) · [Sideways iPhone](round-54/iphone-r54-find-booked-desk-1-booking.jpg) · [Sideways iPhone](round-54/iphone-r54-find-booked-desk-1-go-up.jpg) · [Sideways iPhone](round-54/iphone-r54-find-booked-desk-1-asked-to-wait.jpg) · [Sideways iPhone](round-54/iphone-r54-find-booked-desk-1-after-exam.jpg) |
| r53 C02 · Pet name caret during 20:00 refresh | **Fixed.** 3/3 replays. In passing replays, the caret stayed at character 4 and a native y keystroke produced Snowycat. The cleared-field follow-up is listed below. | [PC](round-54/pc-r54-find-adopt-caret-pc-before.jpg) · [PC](round-54/pc-r54-find-adopt-caret-pc-after.jpg) · [iPad](round-54/ipad-r54-find-adopt-caret-ipad-before.jpg) · [iPad](round-54/ipad-r54-find-adopt-caret-ipad-after.jpg) · [Sideways iPhone](round-54/iphone-r54-find-adopt-caret-iphone-before.jpg) · [Sideways iPhone](round-54/iphone-r54-find-adopt-caret-iphone-after.jpg) |
| r53 A01 · Pizza doorstep temporary materials and program counts | **Partial.** All three submitted floor, wall and flat-number materials emitted dispose in 9/9 paid door scenes. iphone dark program objects 32 → 32 → 32 and use counts 142 → 143 → 144. pc dark program objects 31 → 31 → 31 and use counts 134 → 135 → 136. pc light program objects 30 → 30 → 30 and use counts 135 → 136 → 137. | [PC](round-54/pc-r54-find-pizza-material-0-0-open.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-0-closed.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-1-open.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-1-closed.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-2-open.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-2-closed.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-0-open.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-0-closed.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-1-open.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-1-closed.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-2-open.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-2-closed.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-0-open.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-0-closed.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-1-open.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-1-closed.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-2-open.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-2-closed.jpg) |

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 1 | Pet Shop ground-floor kitten pen, around (4.25, −3.60) | Clear the suggested pet name with the field focused. At 20:00 the suggestion returns. The field still has the caret at the start, so typing Milo produces MiloSnowy on the first replay. The edit can be corrected by clearing the name again. | [PC](round-54/pc-r54-find-adopt-empty-pc-before.jpg) · [PC](round-54/pc-r54-find-adopt-empty-pc-after.jpg) · [iPad](round-54/ipad-r54-find-adopt-empty-ipad-before.jpg) · [iPad](round-54/ipad-r54-find-adopt-empty-ipad-after.jpg) · [Sideways iPhone](round-54/iphone-r54-find-adopt-empty-iphone-before.jpg) · [Sideways iPhone](round-54/iphone-r54-find-adopt-empty-iphone-after.jpg) |
| C02 | Not working | 1 | Toy Store claw controls, around (−3.49, −1.66) | Keep the first claw card open until 23:00. The closing note appears, and Play remains enabled. Tapping rejects the attempt with a second closed message. No coins are taken. At 07:00 the same control starts play and charges 10 coins. | [PC](round-54/pc-r54-find-claw-intro-pc-open.jpg) · [PC](round-54/pc-r54-find-claw-intro-pc-crossed.jpg) · [PC](round-54/pc-r54-find-claw-intro-pc-rejected.jpg) · [PC](round-54/pc-r54-find-claw-intro-pc-reopened.jpg) · [Sideways iPhone](round-54/iphone-r54-find-claw-intro-iphone-open.jpg) · [Sideways iPhone](round-54/iphone-r54-find-claw-intro-iphone-crossed.jpg) · [Sideways iPhone](round-54/iphone-r54-find-claw-intro-iphone-rejected.jpg) · [Sideways iPhone](round-54/iphone-r54-find-claw-intro-iphone-reopened.jpg) |
| B01 | Scuff | 1 | Hair Salon waiting bench centred at (3.60, 3.30) | The lobby waiting bench has a collider and looks like the usable seating elsewhere. From the front centre and both sides it gives no Sit down prompt, and the action leaves the player standing. The café chair offers the usual prompt and lets that player sit. | [PC](round-54/pc-r54-find-seat-pc-salon-0.jpg) · [PC](round-54/pc-r54-find-seat-pc-salon-1.jpg) · [PC](round-54/pc-r54-find-seat-pc-salon-2.jpg) · [PC](round-54/pc-r54-find-seat-pc-cafe-0.jpg) · [Sideways iPhone](round-54/iphone-r54-find-seat-iphone-salon-0.jpg) · [Sideways iPhone](round-54/iphone-r54-find-seat-iphone-salon-1.jpg) · [Sideways iPhone](round-54/iphone-r54-find-seat-iphone-salon-2.jpg) · [Sideways iPhone](round-54/iphone-r54-find-seat-iphone-cafe-0.jpg) |
| A01 | Lag | 1 | Pizzeria delivery · door 23 in Park Apartments, second-floor hall at (−2.00, 0.47) | For this doorstep room, Bye releases the tracked floor, wall and numbered plate materials. The scene’s decorative lamp shade creates a new emissive toon material for every handoff. Its shader slot retains an extra use after the second and third delivery in each series. Unique program counts stayed steady. The PC trace reproduced the reference growth after another 2.3 simulated seconds. | [PC](round-54/pc-r54-find-pizza-material-0-0-open.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-0-closed.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-1-open.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-1-closed.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-2-open.jpg) · [PC](round-54/pc-r54-find-pizza-material-0-2-closed.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-0-open.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-0-closed.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-1-open.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-1-closed.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-2-open.jpg) · [Sideways iPhone](round-54/iphone-r54-find-pizza-material-1-2-closed.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-0-open.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-0-closed.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-1-open.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-1-closed.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-2-open.jpg) · [PC](round-54/pc-r54-trace-pizza-material-0-2-closed.jpg) |

## Suggested fix order

1. **C01.** In js/03-game.js, dayTick should preserve an empty input value during renderAdopt. Use the same input-preservation rule when picking a colour in js/04-panels.js and keep the default-name choice for adoption.
2. **C02.** In js/07-designer.js, have clawOpen include shopOpen in the Play button condition. Let dayTick update clawgo when shop hours flip, as it does for the result card.
3. **B01.** In js/02-world.js, register the bench in buildSalon with benchReg from js/01-models.js. Check its seat yaw and the approach from the aisle.
4. **A01.** In js/06-jobs.js, collect the owned shade created by peekRoom when it builds the lamp from FURN.lamp in js/01-models.js. Release that material in endCut with the other room-owned materials. Keep shared mat colours and the reusable HOLE_M.

## Self-review

- **C01.** Repeated on 3 profiles with keyboard edits. The same refresh preserved a nonempty middle edit in the r53 C02 control.
- **C02.** Repeated on PC and sideways iPhone. Both profiles had an enabled Play before and after the close, a rejected tap after close, and normal paid play after opening. The previously fixed retry card is a separate control.
- **B01.** Repeated centre and both side approaches on PC and sideways iPhone. The controls worked at a Café chair on each profile.
- **A01.** Verified all three specified material disposals in the same scene. On PC, renderBufferDirect identified a fresh shade using the same toon program. The tracked material did not emit dispose, while the program use count increased by one. The total use count behaved the same on sideways iPhone.

The new counts exclude the existing unlit-ceiling issue. The Market, Toy Store, Salon and café row retained their day-like ceilings at night in the comparison. The Café camera staged inside a shopper was discarded. The lag tables rank submitted main-camera geometry, including copies that can be occluded.

The front screenshots of the Café case showed the familiar product silhouettes and a readable board. I left the small measured spacing between some display shapes and the shelf out of the findings because it did not read as a visible gap at standing height.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Gina Gelato voted out (not Mafia) · 👻 Round 2, night: Lucky Lucia was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-54/iphone-r54-mafia-1-Fern-result.jpg) · [iPad](round-54/ipad-r54-mafia-1-Pip-result.jpg) · [iPad](round-54/ipad-r54-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 4. 13/13 logged body taps selected their targets. 👻 Round 1, night: Tony Meatball was caught · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Vinny Cannoli voted out (Mafia!) · 👻 Round 3, night: Pip was caught · 👻 Round 4, night: Ash was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [Sideways iPhone](round-54/iphone-r54-mafia-2-Fern-result.jpg) · [iPad](round-54/ipad-r54-mafia-2-Pip-result.jpg) · [iPad](round-54/ipad-r54-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 You are the Doctor! Each night, pick someone to protect (yourself too). |
| Night | Detective | No | 🔍 Detective · 👆 Tap who to check |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-54/ipad-r54-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-54/iphone-r54-mafia-2-Fern-eyes.jpg) · [iPad](round-54/ipad-r54-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-54/ipad-r54-mafia-2-Pip-ghost-vote.jpg) · [Sideways iPhone](round-54/iphone-r54-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-54/ipad-r54-mafia-1-Pip-night-body.jpg) · [iPad](round-54/ipad-r54-mafia-2-Ash-night-body.jpg) · [iPad](round-54/ipad-r54-mafia-2-Ash-vote-body.jpg) · [iPad](round-54/ipad-r54-mafia-2-Pip-night-body.jpg) · [iPad](round-54/ipad-r54-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-54/iphone-r54-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-54/iphone-r54-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-54/iphone-r54-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-54/iphone-r54-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The test setup assigned roles to cover Mafia, Doctor, Detective and sleeping townsfolk. The live game advanced its own timers, votes and eliminations.

18/18 measured body-target attempts resolved to the aimed character. The clients used look-around input when a target needed to move into view.

## Team A · town actions and watcher views

The PC photographer walked Market Street and the Café approach with keyboard input and took staged comparison views. The player and watcher used native touches and separate saves. Goods went into the bag and coins changed at the displayed prices.

| Area or activity | Evidence |
| --- | --- |
| Market Street and Market groceries | [Sideways iPhone](round-54/iphone-r54-market-buy-paid.jpg) · [iPad](round-54/ipad-r54-market-shopper-watcher.jpg) · [PC](round-54/pc-r54-walked-market-1-day.jpg) · [PC](round-54/pc-r54-walked-market-1-night.jpg) · [PC](round-54/pc-r54-walked-market-2-day.jpg) · [PC](round-54/pc-r54-walked-market-2-night.jpg) · [PC](round-54/pc-r54-walked-market-3-day.jpg) · [PC](round-54/pc-r54-walked-market-3-night.jpg) |
| Café, Bakery and Ice Cream purchases and watcher angles | [Sideways iPhone](round-54/iphone-r54-cafe-purchase.jpg) · [Sideways iPhone](round-54/iphone-r54-bakery-purchase.jpg) · [Sideways iPhone](round-54/iphone-r54-icecream-purchase.jpg) · [iPad](round-54/ipad-r54-bakery-shop-watcher.jpg) · [iPad](round-54/ipad-r54-cafe-shop-watcher.jpg) · [iPad](round-54/ipad-r54-icecream-shop-watcher.jpg) · [PC](round-54/pc-r54-walked-cafe-1-day.jpg) · [PC](round-54/pc-r54-walked-cafe-1-night.jpg) · [PC](round-54/pc-r54-walked-cafe-2-day.jpg) · [PC](round-54/pc-r54-walked-cafe-2-night.jpg) |
| Toy Store claw, tray, aiming, payout or retry, watcher | [Sideways iPhone](round-54/iphone-r54-claw-price.jpg) · [Sideways iPhone](round-54/iphone-r54-claw-lift.jpg) · [iPad](round-54/ipad-r54-claw-lift-watcher.jpg) · [Sideways iPhone](round-54/iphone-r54-claw-result.jpg) · [iPad](round-54/ipad-r54-claw-watches-done.jpg) |
| Hair Salon work, makeover, review and watcher view | [Sideways iPhone](round-54/iphone-r54-salon-first-customer.jpg) · [iPad](round-54/ipad-r54-salon-cut-dyed-watcher.jpg) · [Sideways iPhone](round-54/iphone-r54-salon-cut-dyed.jpg) · [Sideways iPhone](round-54/iphone-r54-salon-review-paid.jpg) |
| Beach Bus, park and beach boarding, arrivals and shore | [iPad](round-54/ipad-r54-bus-extra-beach-arrived.jpg) · [iPad](round-54/ipad-r54-bus-extra-park-arrived.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-extra-beach-arrived.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-extra-park-arrived.jpg) · [iPad](round-54/ipad-r54-bus-beach-seat.jpg) · [iPad](round-54/ipad-r54-bus-park-seat.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-beach-seat.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-park-seat.jpg) · [iPad](round-54/ipad-r54-beach-pier-tip-watcher.jpg) · [Sideways iPhone](round-54/iphone-r54-beach-pier-tip-player.jpg) · [Sideways iPhone](round-54/iphone-r54-beach-pier-lookout.jpg) · [iPad](round-54/ipad-r54-beach-native-pier-watcher-0.jpg) · [iPad](round-54/ipad-r54-beach-native-pier-watcher-1.jpg) · [iPad](round-54/ipad-r54-beach-native-pier-watcher-2.jpg) · [iPad](round-54/ipad-r54-beach-native-pier-watcher-3.jpg) · [Sideways iPhone](round-54/iphone-r54-beach-native-pier-lookout.jpg) · [Sideways iPhone](round-54/iphone-r54-beach-native-pier-owner.jpg) · [Sideways iPhone](round-54/iphone-r54-beach-kiosk-paid.jpg) · [Sideways iPhone](round-54/iphone-perf-r54-bus-cabin-beach-iphone.jpg) · [Sideways iPhone](round-54/iphone-perf-r54-bus-cabin-park-iphone.jpg) · [PC](round-54/pc-perf-r54-bus-cabin-beach-pc.jpg) · [PC](round-54/pc-perf-r54-bus-cabin-park-pc.jpg) |
| Same ceilings by day and night · known r38 B03 | [iPad](round-54/ipad-r54-ceiling-cafe-0-day.jpg) · [iPad](round-54/ipad-r54-ceiling-cafe-0-night.jpg) · [iPad](round-54/ipad-r54-ceiling-market-0-day.jpg) · [iPad](round-54/ipad-r54-ceiling-market-0-night.jpg) · [iPad](round-54/ipad-r54-ceiling-toys-0-day.jpg) · [iPad](round-54/ipad-r54-ceiling-toys-0-night.jpg) · [iPad](round-54/ipad-r54-ceiling-salon-0-day.jpg) · [iPad](round-54/ipad-r54-ceiling-salon-0-night.jpg) |
| Phone, Back Bar, Coolmath darts, pets and home dance-off | [Sideways iPhone](round-54/iphone-r54-phone-cal.jpg) · [Sideways iPhone](round-54/iphone-r54-phone-job.jpg) · [Sideways iPhone](round-54/iphone-r54-phone-map.jpg) · [Sideways iPhone](round-54/iphone-r54-phone-msg.jpg) · [Sideways iPhone](round-54/iphone-r54-phone-pets.jpg) · [Sideways iPhone](round-54/iphone-r54-phone-quest.jpg) · [Sideways iPhone](round-54/iphone-r54-phone-skills.jpg) · [iPad](round-54/ipad-r54-bar-serve-watcher47.jpg) · [Sideways iPhone](round-54/iphone-r54-bar-menu47.jpg) · [Sideways iPhone](round-54/iphone-r54-bar-order47.jpg) · [Sideways iPhone](round-54/iphone-r54-darts-coolmath-finish.jpg) · [iPad](round-54/ipad-r54-darts-coolmath-watcher.jpg) · [Sideways iPhone](round-54/iphone-r54-pet-care-action.jpg) · [iPad](round-54/ipad-r54-dance-duet-active.jpg) · [iPad](round-54/ipad-r54-dance-duet-result.jpg) · [iPad](round-54/ipad-r54-dance-invite.jpg) · [Sideways iPhone](round-54/iphone-r54-dance-duet-active.jpg) · [Sideways iPhone](round-54/iphone-r54-dance-duet-result.jpg) |

Keyboard routes reached 10/10 attempted waypoints. [PC](round-54/pc-r54-walked-cafe-1-day.jpg) · [PC](round-54/pc-r54-walked-cafe-1-night.jpg) · [PC](round-54/pc-r54-walked-cafe-2-day.jpg) · [PC](round-54/pc-r54-walked-cafe-2-night.jpg) · [PC](round-54/pc-r54-walked-market-1-day.jpg) · [PC](round-54/pc-r54-walked-market-1-night.jpg) · [PC](round-54/pc-r54-walked-market-2-day.jpg) · [PC](round-54/pc-r54-walked-market-2-night.jpg) · [PC](round-54/pc-r54-walked-market-3-day.jpg) · [PC](round-54/pc-r54-walked-market-3-night.jpg)

**Side-on friend walk.** Over 18 watcher frames the player moved 4.70 m. Arms swung through 0.83 rad and legs 1.04 rad, with 3.5 cm of torso bob. Body yaw changed by up to 90° after the input turned. [Watcher clip](round-54/r54-side-player-iphone.webm)

**Side-on townsfolk.** Across 17 frames the arm range was 0.88 rad and the leg range 1.10 rad, with 3.5 cm of torso bob and up to 0° of heading change. [Watcher clip](round-54/r54-side-townsfolk.webm)

**Side-on town friend.** Across 17 frames the arm range was 0.88 rad and the leg range 1.10 rad, with 3.2 cm of torso bob and up to 0° of heading change. [Watcher clip](round-54/r54-side-town-friend.webm)

**Dance.** The home duet reached the results after 85 s. [Sideways iPhone](round-54/iphone-r54-dance-duet-result.jpg) · [iPad](round-54/ipad-r54-dance-duet-result.jpg)

**Salon.** Changed the requested style and dye, cut to shoulder, and collected 120 coins. [Sideways iPhone](round-54/iphone-r54-salon-first-customer.jpg) · [Sideways iPhone](round-54/iphone-r54-salon-cut-dyed.jpg) · [iPad](round-54/ipad-r54-salon-cut-dyed-watcher.jpg) · [Sideways iPhone](round-54/iphone-r54-salon-review-paid.jpg)

**Beach Bus.** Both independent saves completed the recorded outbound to the beach and return to town. [Sideways iPhone](round-54/iphone-r54-bus-park-seat.jpg) · [iPad](round-54/ipad-r54-bus-park-seat.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-beach-seat.jpg) · [iPad](round-54/ipad-r54-bus-beach-seat.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-extra-park-sat.jpg) · [iPad](round-54/ipad-r54-bus-extra-park-sat.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-extra-park-arrived.jpg) · [iPad](round-54/ipad-r54-bus-extra-park-arrived.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-extra-beach-sat.jpg) · [iPad](round-54/ipad-r54-bus-extra-beach-sat.jpg) · [Sideways iPhone](round-54/iphone-r54-bus-extra-beach-arrived.jpg) · [iPad](round-54/ipad-r54-bus-extra-beach-arrived.jpg)

## Stair tops and arrivals

Last steps, the last frame before a transition, and arrival use the ordinary stairs. These captures track the earlier stair checklist.

| Flight | Top before transition | Last steps, top, and arrival |
| --- | --- | --- |
| Apartments 2 | Shaft wall fills the top view | [PC](round-54/pc-r54-stairs-apartments-2-last-steps.jpg) · [PC](round-54/pc-r54-stairs-apartments-2-top.jpg) · [PC](round-54/pc-r54-stairs-apartments-2-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-2-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-2-top.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-2-arrival.jpg) |
| Apartments 3 | Shaft wall fills the top view | [PC](round-54/pc-r54-stairs-apartments-3-last-steps.jpg) · [PC](round-54/pc-r54-stairs-apartments-3-top.jpg) · [PC](round-54/pc-r54-stairs-apartments-3-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-3-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-3-top.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-3-arrival.jpg) |
| Apartments Ap1 2 | Shaft wall fills the top view | [PC](round-54/pc-r54-stairs-apartments-ap1-2-last-steps.jpg) · [PC](round-54/pc-r54-stairs-apartments-ap1-2-top.jpg) · [PC](round-54/pc-r54-stairs-apartments-ap1-2-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap1-2-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap1-2-top.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap1-2-arrival.jpg) |
| Apartments Ap1 3 | Shaft wall fills the top view | [PC](round-54/pc-r54-stairs-apartments-ap1-3-last-steps.jpg) · [PC](round-54/pc-r54-stairs-apartments-ap1-3-top.jpg) · [PC](round-54/pc-r54-stairs-apartments-ap1-3-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap1-3-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap1-3-top.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap1-3-arrival.jpg) |
| Apartments Ap2 2 | Shaft wall fills the top view | [PC](round-54/pc-r54-stairs-apartments-ap2-2-last-steps.jpg) · [PC](round-54/pc-r54-stairs-apartments-ap2-2-top.jpg) · [PC](round-54/pc-r54-stairs-apartments-ap2-2-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap2-2-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap2-2-top.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap2-2-arrival.jpg) |
| Apartments Ap2 3 | Shaft wall fills the top view | [PC](round-54/pc-r54-stairs-apartments-ap2-3-last-steps.jpg) · [PC](round-54/pc-r54-stairs-apartments-ap2-3-top.jpg) · [PC](round-54/pc-r54-stairs-apartments-ap2-3-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap2-3-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap2-3-top.jpg) · [iPad](round-54/ipad-r54-stairs-apartments-ap2-3-arrival.jpg) |
| Guest Home 2 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-guest-home-2-last-steps.jpg) · [PC](round-54/pc-r54-stairs-guest-home-2-top.jpg) · [PC](round-54/pc-r54-stairs-guest-home-2-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-2-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-2-top.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-2-arrival.jpg) |
| Guest Home 3 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-guest-home-3-last-steps.jpg) · [PC](round-54/pc-r54-stairs-guest-home-3-top.jpg) · [PC](round-54/pc-r54-stairs-guest-home-3-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-3-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-3-top.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-3-arrival.jpg) |
| Guest Home 4 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-guest-home-4-last-steps.jpg) · [PC](round-54/pc-r54-stairs-guest-home-4-top.jpg) · [PC](round-54/pc-r54-stairs-guest-home-4-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-4-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-4-top.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-4-arrival.jpg) |
| Guest Home 5 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-guest-home-5-last-steps.jpg) · [PC](round-54/pc-r54-stairs-guest-home-5-top.jpg) · [PC](round-54/pc-r54-stairs-guest-home-5-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-5-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-5-top.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-5-arrival.jpg) |
| Guest Home 6 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-guest-home-6-last-steps.jpg) · [PC](round-54/pc-r54-stairs-guest-home-6-top.jpg) · [PC](round-54/pc-r54-stairs-guest-home-6-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-6-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-6-top.jpg) · [iPad](round-54/ipad-r54-stairs-guest-home-6-arrival.jpg) |
| Home 2 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-home-2-last-steps.jpg) · [PC](round-54/pc-r54-stairs-home-2-top.jpg) · [PC](round-54/pc-r54-stairs-home-2-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-home-2-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-home-2-top.jpg) · [iPad](round-54/ipad-r54-stairs-home-2-arrival.jpg) |
| Home 3 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-home-3-last-steps.jpg) · [PC](round-54/pc-r54-stairs-home-3-top.jpg) · [PC](round-54/pc-r54-stairs-home-3-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-home-3-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-home-3-top.jpg) · [iPad](round-54/ipad-r54-stairs-home-3-arrival.jpg) |
| Home 4 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-home-4-last-steps.jpg) · [PC](round-54/pc-r54-stairs-home-4-top.jpg) · [PC](round-54/pc-r54-stairs-home-4-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-home-4-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-home-4-top.jpg) · [iPad](round-54/ipad-r54-stairs-home-4-arrival.jpg) |
| Home 5 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-home-5-last-steps.jpg) · [PC](round-54/pc-r54-stairs-home-5-top.jpg) · [PC](round-54/pc-r54-stairs-home-5-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-home-5-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-home-5-top.jpg) · [iPad](round-54/ipad-r54-stairs-home-5-arrival.jpg) |
| Home 6 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-home-6-last-steps.jpg) · [PC](round-54/pc-r54-stairs-home-6-top.jpg) · [PC](round-54/pc-r54-stairs-home-6-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-home-6-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-home-6-top.jpg) · [iPad](round-54/ipad-r54-stairs-home-6-arrival.jpg) |
| Pet Shop 2 | Open landing with next-floor geometry visible | [PC](round-54/pc-r54-stairs-pet-shop-2-top.jpg) · [PC](round-54/pc-r54-stairs-pet-shop-2-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-pet-shop-2-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-pet-shop-2-top.jpg) · [iPad](round-54/ipad-r54-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | Open landing with next-floor geometry visible | [PC](round-54/pc-r54-stairs-pet-shop-3-last-steps.jpg) · [PC](round-54/pc-r54-stairs-pet-shop-3-top.jpg) · [PC](round-54/pc-r54-stairs-pet-shop-3-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-pet-shop-3-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-pet-shop-3-top.jpg) · [iPad](round-54/ipad-r54-stairs-pet-shop-3-arrival.jpg) |
| Vet 2 | Window and Upstairs sign fill the top view | [PC](round-54/pc-r54-stairs-vet-2-last-steps.jpg) · [PC](round-54/pc-r54-stairs-vet-2-top.jpg) · [PC](round-54/pc-r54-stairs-vet-2-arrival.jpg) · [iPad](round-54/ipad-r54-stairs-vet-2-last-steps.jpg) · [iPad](round-54/ipad-r54-stairs-vet-2-top.jpg) · [iPad](round-54/ipad-r54-stairs-vet-2-arrival.jpg) |

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. These emulated viewports shared a four-core software-rendering host with the recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Market Street Crossing | PC | 0.13 | 15.32 | 2 | 297,808 | 229 | 48 | [View](round-54/pc-perf-r54-market-street-crossing-day.jpg) |
| Market Central Crates | PC | 0.57 | 6.98 | 4 | 32,910 | 27 | 48 | [View](round-54/pc-perf-r54-market-central-crates-day.jpg) |
| Market Floor Produce | PC | 0.34 | 5.87 | 2 | 34,772 | 38 | 48 | [View](round-54/pc-perf-r54-market-floor-produce-day.jpg) |
| Cafe Counter Plates | PC | 0.4 | 7.47 | 3 | 7,596 | 48 | 52 | [View](round-54/pc-perf-r54-cafe-counter-plates-day.jpg) |
| Bakery Counter Trays | PC | 0.3 | 6.63 | 2 | 5,570 | 44 | 56 | [View](round-54/pc-perf-r54-bakery-counter-trays-day.jpg) |
| Icecream Glass Tubs | PC | 0.83 | 6.03 | 5 | 4,172 | 29 | 58 | [View](round-54/pc-perf-r54-icecream-glass-tubs-day.jpg) |
| Toys Claw Tray Side | PC | 0.22 | 9.22 | 2 | 20,566 | 57 | 62 | [View](round-54/pc-perf-r54-toys-claw-tray-side-day.jpg) |
| Salon Counter | PC | 0.8 | 5.02 | 4 | 4,946 | 16 | 64 | [View](round-54/pc-perf-r54-salon-counter-day.jpg) |
| Beach Pier Start | PC | 0.66 | 6.08 | 4 | 17,050 | 42 | 64 | [View](round-54/pc-perf-r54-beach-pier-start-day.jpg) |
| Beach Pier Rail Low | PC | 0.63 | 6.33 | 4 | 16,342 | 36 | 64 | [View](round-54/pc-perf-r54-beach-pier-rail-low-day.jpg) |
| Club Round Table | PC | 0.2 | 9.98 | 2 | 37,848 | 382 | 80 | [View](round-54/pc-perf-r54-club-round-table-day.jpg) |
| Bus Cabin Park Pc | PC | 0.11 | 18.32 | 2 | 444,438 | 347 | 89 | [View](round-54/pc-perf-r54-bus-cabin-park-pc.jpg) |
| Bus Cabin Beach Pc | PC | 0.54 | 5.53 | 3 | 32,704 | 41 | 96 | [View](round-54/pc-perf-r54-bus-cabin-beach-pc.jpg) |
| Market Street Walk | iPad | 0.13 | 7.80 | 1 | 451,712 | 366 | 47 | [View](round-54/ipad-perf-r54-market-street-walk-night.jpg) |
| Market West Produce | iPad | 0.62 | 6.48 | 4 | 30,688 | 14 | 48 | [View](round-54/ipad-perf-r54-market-west-produce-night.jpg) |
| Market From Window | iPad | 0.17 | 5.97 | 1 | 32,518 | 13 | 50 | [View](round-54/ipad-perf-r54-market-from-window-night.jpg) |
| Cafe Table Edge | iPad | 1.38 | 5.08 | 7 | 8,648 | 31 | 53 | [View](round-54/ipad-perf-r54-cafe-table-edge-night.jpg) |
| Bakery Counter Corner | iPad | 1.49 | 5.37 | 8 | 7,992 | 31 | 56 | [View](round-54/ipad-perf-r54-bakery-counter-corner-night.jpg) |
| Icecream Glass Low | iPad | 0.84 | 5.93 | 5 | 4,146 | 27 | 58 | [View](round-54/ipad-perf-r54-icecream-glass-low-night.jpg) |
| Toys Claw | iPad | 1.15 | 5.20 | 6 | 8,338 | 51 | 61 | [View](round-54/ipad-perf-r54-toys-claw-night.jpg) |
| Salon Back Wall Angle | iPad | 1.37 | 5.10 | 7 | 3,636 | 12 | 62 | [View](round-54/ipad-perf-r54-salon-back-wall-angle-night.jpg) |
| Beach Pier Lookout | iPad | 1.29 | 5.43 | 7 | 14,882 | 24 | 62 | [View](round-54/ipad-perf-r54-beach-pier-lookout-night.jpg) |
| Beach Return Sand View | iPad | 0.68 | 5.88 | 4 | 20,616 | 31 | 64 | [View](round-54/ipad-perf-r54-beach-return-sand-view-night.jpg) |
| Club Back Bar | iPad | 0.82 | 6.10 | 5 | 32,324 | 123 | 77 | [View](round-54/ipad-perf-r54-club-back-bar-night.jpg) |
| Market East Aisle | Sideways iPhone | 2.77 | 5.05 | 14 | 17,250 | 23 | 30 | [View](round-54/iphone-perf-r54-market-east-aisle-night.jpg) |
| Market Meal Labels | Sideways iPhone | 1.28 | 5.48 | 7 | 27,556 | 14 | 30 | [View](round-54/iphone-perf-r54-market-meal-labels-night.jpg) |
| Bakery Display Shelves | Sideways iPhone | 2.72 | 5.52 | 15 | 5,030 | 14 | 32 | [View](round-54/iphone-perf-r54-bakery-display-shelves-night.jpg) |
| Icecream Booth | Sideways iPhone | 3.54 | 5.08 | 18 | 4,624 | 16 | 33 | [View](round-54/iphone-perf-r54-icecream-booth-night.jpg) |
| Toys Claw Side | Sideways iPhone | 1.34 | 5.22 | 7 | 24,674 | 68 | 37 | [View](round-54/iphone-perf-r54-toys-claw-side-night.jpg) |
| Salon Blue Chair | Sideways iPhone | 5.69 | 5.10 | 29 | 3,714 | 17 | 40 | [View](round-54/iphone-perf-r54-salon-blue-chair-night.jpg) |
| Salon Mirror Ceiling | Sideways iPhone | 4.24 | 5.18 | 22 | 1,506 | 13 | 40 | [View](round-54/iphone-perf-r54-salon-mirror-ceiling-night.jpg) |
| Beach Return Planks | Sideways iPhone | 1.2 | 5.02 | 6 | 18,280 | 31 | 42 | [View](round-54/iphone-perf-r54-beach-return-planks-night.jpg) |
| Beach Central Shore | Sideways iPhone | 2.58 | 5.03 | 13 | 18,026 | 30 | 42 | [View](round-54/iphone-perf-r54-beach-central-shore-night.jpg) |
| Beach Bus Stop | Sideways iPhone | 2.09 | 5.73 | 12 | 11,902 | 21 | 42 | [View](round-54/iphone-perf-r54-beach-bus-stop-night.jpg) |
| Club Darts Lane | Sideways iPhone | 2.35 | 5.10 | 12 | 2,388 | 21 | 46 | [View](round-54/iphone-perf-r54-club-darts-lane-night.jpg) |
| Bus Cabin Park Iphone | Sideways iPhone | 0.16 | 6.38 | 1 | 315,455 | 249 | 57 | [View](round-54/iphone-perf-r54-bus-cabin-park-iphone.jpg) |
| Bus Cabin Beach Iphone | Sideways iPhone | 1.14 | 6.15 | 7 | 49,730 | 92 | 63 | [View](round-54/iphone-perf-r54-bus-cabin-beach-iphone.jpg) |
| Vet Reception | PC | 0.75 | 5.33 | 4 | 11,198 | 30 | 29 | [View](round-54/pc-perf-r54-vet-reception.jpg) |
| Vet Stairs Arrival | PC | 1.32 | 5.28 | 7 | 15,272 | 49 | 35 | [View](round-54/pc-perf-r54-vet-stairs-arrival.jpg) |
| Pets Adoption Kitten | PC | 0.57 | 5.28 | 3 | 23,138 | 59 | 35 | [View](round-54/pc-perf-r54-pets-adoption-kitten.jpg) |
| Apartment Floor Two Door23 | PC | 1.86 | 5.38 | 10 | 870 | 35 | 37 | [View](round-54/pc-perf-r54-apartment-floor-two-door23.jpg) |
| Pizza Prep Counter | PC | 1.02 | 5.88 | 6 | 3,080 | 28 | 40 | [View](round-54/pc-perf-r54-pizza-prep-counter.jpg) |
| Home Entry | PC | 0.99 | 5.05 | 5 | 5,350 | 74 | 43 | [View](round-54/pc-perf-r54-home-entry.jpg) |
| Market Street Crossing Repeat | PC | 0.19 | 5.27 | 1 | 292,210 | 230 | 59 | [View](round-54/pc-perf-r54-market-street-crossing-low-load.jpg) |
| Home Dance Active | Sideways iPhone | 1.78 | 5.05 | 9 | 8,376 | 97 | 126 | [View](round-54/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Market Street Walk** on iPad, with **451,712 triangles and 366 draws**. [Heaviest view](round-54/ipad-perf-r54-market-street-walk-night.jpg)

The three slowest software-rendered samples were Bus Cabin Park Pc (PC, 0.11 FPS), Market Street Crossing (PC, 0.13 FPS), Market Street Walk (iPad, 0.13 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Largest camera · Market Street Walk.** Frustum attribution put the leading groups at city about 452,973, hills and far trees about 47,644, farm static about 28,730. The glow and transparent meshes accounted for an estimated 898 triangles. [Ranked camera](round-54/ipad-perf-r54-market-street-walk-night.jpg)

### Geometry candidates

- **Market Street and Market.** Keep awning, shelf and product silhouettes. Use smaller segment counts on distant tree crowns and tiny shelf items. Hide back faces of cartons against the shelf panels where no other angle sees them.
- **Beach, pier and bus.** Keep wave shader, plank edge and silhouettes in sight. Segment repeated pier boards and guardrails into consecutive cullable spans. Try lower segments on far palms and wheel hubs. Use local bounds for repeated seats and window trim.
- **Toy Store and Salon.** Leave the claw and capsule contact silhouettes readable. Lower segment counts for shelf toys and bottle caps, and keep independently bounded sections when merging repeated shelf pieces. Test shadows from the chair and case.
- **Café row and club.** Remove buried faces in counters. Keep readable sign planes, trim at eye level, light cones and glass. Assess the nearby outline meshes and baked furnishings before changing the club table or its bodies.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Market Street Crossing · PC · 297,808 triangles</summary>

View `city` (11.40, -5.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 158,184 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-market-street-crossing-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,440 | 1 | 9,440 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,180 | 1 | 9,180 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Central Crates · PC · 32,910 triangles</summary>

View `market` (1.25, 1.15) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,744 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-market-central-crates-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,220 | 1 | 19,220 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,492 | 1 | 12,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMarket / shelfUnit scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMarket / shelfUnit scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildMarket / shelfUnit scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Floor Produce · PC · 34,772 triangles</summary>

View `market` (-2.60, 0.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 21,016 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-market-floor-produce-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 18,928 | 1 | 18,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,200 | 1 | 12,200 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMarket / shelfUnit scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Cafe Counter Plates · PC · 7,596 triangles</summary>

View `cafe` (1.48, -1.87) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,774 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-cafe-counter-plates-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / foodModel, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,858 | 1 | 2,858 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / foodModel, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,194 | 1 | 2,194 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / foodModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / foodModel scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe / foodModel scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe / foodModel, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCafe / foodModel scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 2 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery Counter Trays · PC · 5,570 triangles</summary>

View `bakery` (-0.12, -1.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,772 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-bakery-counter-trays-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,848 | 1 | 1,848 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildBakery / glassCase scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Icecream Glass Tubs · PC · 4,172 triangles</summary>

View `icecream` (1.54, -1.65) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-icecream-glass-tubs-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 966 | 1 | 966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Toys Claw Tray Side · PC · 20,566 triangles</summary>

View `toys` (-3.63, -0.66) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,394 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-toys-claw-tray-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Salon Counter · PC · 4,946 triangles</summary>

View `salon` (-1.12, 2.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,640 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-salon-counter-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,720 | 1 | 1,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,600 | 1 | 1,600 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsPeer, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Pier Start · PC · 17,050 triangles</summary>

View `beach` (8.55, -14.00) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/pc-perf-r54-beach-pier-start-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 170.11 × 23.79 × 471.02 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 169.19 × 23.41 × 469.25 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 940 | 1 | 940 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 7 · baked mesh | 41.48 × 11.12 × 18.89 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 10 · baked mesh | 37.81 × 11.08 × 16.44 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildBus, batch 6 · baked mesh | 31.12 × 11.51 × 16.68 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Rail Low · PC · 16,342 triangles</summary>

View `beach` (18.40, -13.80) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,354 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/pc-perf-r54-beach-pier-rail-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 170.11 × 23.79 × 471.02 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 169.19 × 23.41 × 469.25 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildBus, batch 7 · baked mesh | 41.48 × 11.12 × 18.89 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 10 · baked mesh | 37.81 × 11.08 × 16.44 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 6 · baked mesh | 31.12 × 11.51 × 16.68 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Round Table · PC · 37,848 triangles</summary>

View `mafia` (0.01, 2.27) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,396 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-54/pc-perf-r54-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Bus Cabin Park Pc · PC · 444,438 triangles</summary>

View `city` (-17.75, 2.78) at 10:04. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 223,835 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-54/pc-perf-r54-bus-cabin-park-pc.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bus Cabin Beach Pc · PC · 32,704 triangles</summary>

View `beach` (-34.82, 3.50) at 19:34. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 20,096 shadow-caster triangles. 3 transparent or glow meshes with 36 triangles. [Screenshot](round-54/pc-perf-r54-bus-cabin-beach-pc.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busShelter, batch 4 · baked mesh outline | 170.11 × 23.79 × 471.02 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busShelter, batch 4 · baked mesh | 169.19 × 23.41 × 469.25 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBus / busShelter, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,278 | 1 | 3,278 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBus / busShelter, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,272 | 1 | 3,272 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | bus · baked mesh | 0.66 × 1.19 × 1.10 | 1,224 | 1 | 1,224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBus / busShelter, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBus / busShelter, batch 7 · baked mesh | 41.48 × 11.12 × 18.89 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | bus · baked mesh outline | 0.72 × 1.26 × 1.14 | 708 | 1 | 708 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Street Walk · iPad · 451,712 triangles</summary>

View `city` (25.10, -7.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 240,313 shadow-caster triangles. 8 transparent or glow meshes with 898 triangles. [Screenshot](round-54/ipad-perf-r54-market-street-walk-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,164 | 1 | 15,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,080 | 1 | 15,080 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,620 | 1 | 13,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,280 | 1 | 12,280 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market West Produce · iPad · 30,688 triangles</summary>

View `market` (-3.25, 0.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/ipad-perf-r54-market-west-produce-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 18,332 | 1 | 18,332 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 11,604 | 1 | 11,604 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Market From Window · iPad · 32,518 triangles</summary>

View `market` (3.30, 1.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,316 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/ipad-perf-r54-market-from-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,232 | 1 | 19,232 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,504 | 1 | 12,504 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildMarket / shelfUnit, batch 0 · baked mesh | 0.10 × 1.30 × 1.40 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Cafe Table Edge · iPad · 8,648 triangles</summary>

View `cafe` (-2.40, 0.50) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,366 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/ipad-perf-r54-cafe-table-edge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / foodModel, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 3,924 | 1 | 3,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / foodModel, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 3,140 | 1 | 3,140 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / foodModel, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / foodModel, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Bakery Counter Corner · iPad · 7,992 triangles</summary>

View `bakery` (2.45, 1.55) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/ipad-perf-r54-bakery-counter-corner-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,528 | 1 | 3,528 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,400 | 1 | 2,400 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Icecream Glass Low · iPad · 4,146 triangles</summary>

View `icecream` (1.80, -1.45) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,274 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/ipad-perf-r54-icecream-glass-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 966 | 1 | 966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Toys Claw · iPad · 8,338 triangles</summary>

View `toys` (-3.63, -1.69) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,370 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/ipad-perf-r54-toys-claw-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Salon Back Wall Angle · iPad · 3,636 triangles</summary>

View `salon` (-1.60, 1.26) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,988 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/ipad-perf-r54-salon-back-wall-angle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,880 | 1 | 1,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 952 | 1 | 952 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Pier Lookout · iPad · 14,882 triangles</summary>

View `beach` (23.45, -14.00) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,212 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/ipad-perf-r54-beach-pier-lookout-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 175.56 × 23.49 × 481.35 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 174.65 × 23.11 × 479.58 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildBus, batch 10 · baked mesh | 37.64 × 11.26 × 20.21 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 6 · baked mesh | 33.70 × 10.81 × 17.51 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / buildBus, batch 5 · baked mesh | 26.90 × 9.90 × 15.12 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 316 | 1 | 316 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh outline | 0.51 × 2.28 × 2.42 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Return Sand View · iPad · 20,616 triangles</summary>

View `beach` (-25.45, 2.70) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,302 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/ipad-perf-r54-beach-return-sand-view-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 175.56 × 23.49 × 481.35 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 174.65 × 23.11 × 479.58 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,278 | 1 | 3,278 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,272 | 1 | 3,272 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 6 · baked mesh | 33.70 × 10.81 × 17.51 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach / buildBus, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 464 | 1 | 464 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Back Bar · iPad · 32,324 triangles</summary>

View `mafia` (8.55, 0.80) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,072 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/ipad-perf-r54-club-back-bar-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 9,404 | 1 | 9,404 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 7,418 | 1 | 7,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 5 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Market East Aisle · Sideways iPhone · 17,250 triangles</summary>

View `market` (3.18, -0.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/iphone-perf-r54-market-east-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 9,356 | 1 | 9,356 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 6,356 | 1 | 6,356 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Meal Labels · Sideways iPhone · 27,556 triangles</summary>

View `market` (-3.10, -1.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/iphone-perf-r54-market-meal-labels-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / shelfUnit, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 16,688 | 1 | 16,688 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / shelfUnit, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 10,116 | 1 | 10,116 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket / shelfUnit, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / shelfUnit, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery Display Shelves · Sideways iPhone · 5,030 triangles</summary>

View `bakery` (-3.56, -0.88) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,600 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/iphone-perf-r54-bakery-display-shelves-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 2,844 | 1 | 2,844 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Icecream Booth · Sideways iPhone · 4,624 triangles</summary>

View `icecream` (-1.65, 1.25) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,190 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/iphone-perf-r54-icecream-booth-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,338 | 1 | 1,338 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toys Claw Side · Sideways iPhone · 24,674 triangles</summary>

View `toys` (-3.22, 0.13) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/iphone-perf-r54-toys-claw-side-night.jpg)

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
<summary>Salon Blue Chair · Sideways iPhone · 3,714 triangles</summary>

View `salon` (2.80, -1.52) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/iphone-perf-r54-salon-blue-chair-night.jpg)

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
<summary>Salon Mirror Ceiling · Sideways iPhone · 1,506 triangles</summary>

View `salon` (-3.05, -2.25) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/iphone-perf-r54-salon-mirror-ceiling-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 356 | 1 | 356 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Return Planks · Sideways iPhone · 18,280 triangles</summary>

View `beach` (-25.30, 0.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 13,008 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/iphone-perf-r54-beach-return-planks-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 170.45 × 22.32 × 464.83 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 169.53 × 21.95 × 463.06 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,516 | 1 | 2,516 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach / buildBus, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / buildBus, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 332 | 1 | 332 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / buildBus, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 200 | 1 | 200 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Central Shore · Sideways iPhone · 18,026 triangles</summary>

View `beach` (5.20, -3.45) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,292 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/iphone-perf-r54-beach-central-shore-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 170.45 × 22.32 × 464.83 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 169.53 × 21.95 × 463.06 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / buildBus, batch 10 · baked mesh | 37.51 × 11.28 × 15.44 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / buildBus, batch 9 · baked mesh | 30.79 × 9.20 × 14.05 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / buildBus, batch 6 · baked mesh | 31.47 × 9.62 × 16.48 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildBeach / buildBus, batch 5 · baked mesh | 26.11 × 10.60 × 18.81 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Bus Stop · Sideways iPhone · 11,902 triangles</summary>

View `beach` (-31.00, 1.50) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 9,410 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/iphone-perf-r54-beach-bus-stop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / buildBus, batch 4 · baked mesh outline | 170.45 × 22.32 × 464.83 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / buildBus, batch 4 · baked mesh | 169.53 × 21.95 × 463.06 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / buildBus, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildBeach / buildBus, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,388 triangles</summary>

View `mafia` (8.80, -7.02) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-54/iphone-perf-r54-club-darts-lane-night.jpg)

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
<summary>Bus Cabin Park Iphone · Sideways iPhone · 315,455 triangles</summary>

View `city` (-17.75, 2.78) at 08:54. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 205,298 shadow-caster triangles. 22 transparent or glow meshes with 910 triangles. [Screenshot](round-54/iphone-perf-r54-bus-cabin-park-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Bus Cabin Beach Iphone · Sideways iPhone · 49,730 triangles</summary>

View `beach` (-34.82, 3.50) at 19:34. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,716 shadow-caster triangles. 4 transparent or glow meshes with 46 triangles. [Screenshot](round-54/iphone-perf-r54-bus-cabin-beach-iphone.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busShelter, batch 4 · baked mesh outline | 170.45 × 22.32 × 464.83 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busShelter, batch 4 · baked mesh | 169.53 × 21.95 × 463.06 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | bus · baked mesh | 5.86 × 2.86 × 2.81 | 4,442 | 1 | 4,442 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | 3,816 | 1 | 3,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBus / busShelter, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBus / busShelter, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBus / busShelter, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 2,880 | 1 | 2,880 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 8 | buildBus / busShelter, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 9 | buildBus / busShelter, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,732 | 1 | 2,732 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 10 | buildBus / busShelter, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 2,716 | 1 | 2,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |

</details>

<details>
<summary>Vet Reception · PC · 11,198 triangles</summary>

View `vet` (2.55, 0.18) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,130 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-vet-reception.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetStaff, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 4,120 | 1 | 4,120 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetStaff, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 2,644 | 1 | 2,644 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetStaff, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetStaff, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / vetStaff, batch 0 · baked mesh | 0.18 × 0.18 × 0.18 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Stairs Arrival · PC · 15,272 triangles</summary>

View `vet` (-3.10, 39.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-vet-stairs-arrival.jpg)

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
<summary>Pets Adoption Kitten · PC · 23,138 triangles</summary>

View `pets` (3.24, -3.15) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,050 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-pets-adoption-kitten.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet pens, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 14,914 | 1 | 14,914 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet pens, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 6,980 | 1 | 6,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet pens, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Apartment Floor Two Door23 · PC · 870 triangles</summary>

View `apt2` (-2.00, 0.47) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-apartment-floor-two-door23.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / apartment hall, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / apartment hall, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildAptFloor / apartment hall, batch 0 · Box outline | 1.56 × 2.56 × 0.18 | 12 | 3 | 12 | Already low polygon. |
| 10 | buildAptFloor / apartment hall, batch 0 · Box outline | 1.56 × 2.56 × 0.18 | 12 | 3 | 12 | Already low polygon. |

</details>

<details>
<summary>Pizza Prep Counter · PC · 3,080 triangles</summary>

View `pizza` (1.80, -1.58) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-pizza-prep-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria / peekRoom, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 904 | 1 | 904 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria / peekRoom, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizzeria / peekRoom, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizzeria / peekRoom, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Home Entry · PC · 5,350 triangles</summary>

View `home` (0.75, 2.20) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,502 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-54/pc-perf-r54-home-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Street Crossing Repeat · PC · 292,210 triangles</summary>

View `city` (11.40, -5.70) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 154,944 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-54/pc-perf-r54-market-street-crossing-low-load.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,440 | 1 | 9,440 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,180 | 1 | 9,180 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:20. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-54/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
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

51 day views and 52 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Counter Corner | [Day](round-54/pc-r54-walk-bakery-counter-corner-day.jpg) | [Night](round-54/pc-r54-walk-bakery-counter-corner-night.jpg) |
| Bakery Counter Trays | [Day](round-54/pc-r54-walk-bakery-counter-trays-day.jpg) | [Night](round-54/pc-r54-walk-bakery-counter-trays-night.jpg) |
| Bakery Display Shelves | [Day](round-54/pc-r54-walk-bakery-display-shelves-day.jpg) | [Night](round-54/pc-r54-walk-bakery-display-shelves-night.jpg) |
| Bakery Entrance | [Day](round-54/pc-r54-walk-bakery-entrance-day.jpg) | [Night](round-54/pc-r54-walk-bakery-entrance-night.jpg) |
| Bakery Sidewalk | [Day](round-54/pc-r54-walk-bakery-sidewalk-day.jpg) | [Night](round-54/pc-r54-walk-bakery-sidewalk-night.jpg) |
| Beach Bus Stop | [Day](round-54/pc-r54-walk-beach-bus-stop-day.jpg) | [Night](round-54/pc-r54-walk-beach-bus-stop-night.jpg) |
| Beach Central Shore | [Day](round-54/pc-r54-walk-beach-central-shore-day.jpg) | [Night](round-54/pc-r54-walk-beach-central-shore-night.jpg) |
| Beach Pier Lookout | [Day](round-54/pc-r54-walk-beach-pier-lookout-day.jpg) | [Night](round-54/pc-r54-walk-beach-pier-lookout-night.jpg) |
| Beach Pier Rail Low | [Day](round-54/pc-r54-walk-beach-pier-rail-low-day.jpg) | [Night](round-54/pc-r54-walk-beach-pier-rail-low-night.jpg) |
| Beach Pier Right | [Day](round-54/pc-r54-walk-beach-pier-right-day.jpg) | [Night](round-54/pc-r54-walk-beach-pier-right-night.jpg) |
| Beach Pier Start | [Day](round-54/pc-r54-walk-beach-pier-start-day.jpg) | [Night](round-54/pc-r54-walk-beach-pier-start-night.jpg) |
| Beach Return Planks | [Day](round-54/pc-r54-walk-beach-return-planks-day.jpg) | [Night](round-54/pc-r54-walk-beach-return-planks-night.jpg) |
| Beach Return Sand View | [Day](round-54/pc-r54-walk-beach-return-sand-view-day.jpg) | [Night](round-54/pc-r54-walk-beach-return-sand-view-night.jpg) |
| Beach Return Shelter Bench | [Day](round-54/pc-r54-walk-beach-return-shelter-bench-day.jpg) | [Night](round-54/pc-r54-walk-beach-return-shelter-bench-night.jpg) |
| Beach Sandcastle | [Day](round-54/pc-r54-walk-beach-sandcastle-day.jpg) | [Night](round-54/pc-r54-walk-beach-sandcastle-night.jpg) |
| Beach Surf Side | [Day](round-54/pc-r54-walk-beach-surf-side-day.jpg) | [Night](round-54/pc-r54-walk-beach-surf-side-night.jpg) |
| Beach Surf Stand | [Day](round-54/pc-r54-walk-beach-surf-stand-day.jpg) | [Night](round-54/pc-r54-walk-beach-surf-stand-night.jpg) |
| Beach Waterline | [Day](round-54/pc-r54-walk-beach-waterline-day.jpg) | [Night](round-54/pc-r54-walk-beach-waterline-night.jpg) |
| Cafe Counter Plates | [Day](round-54/pc-r54-walk-cafe-counter-plates-day.jpg) | [Night](round-54/pc-r54-walk-cafe-counter-plates-night.jpg) |
| Cafe Entry | — | [Night](round-54/pc-r54-walk-cafe-entry-night.jpg) |
| Cafe Sidewalk | [Day](round-54/pc-r54-walk-cafe-sidewalk-day.jpg) | [Night](round-54/pc-r54-walk-cafe-sidewalk-night.jpg) |
| Cafe Table Edge | [Day](round-54/pc-r54-walk-cafe-table-edge-day.jpg) | [Night](round-54/pc-r54-walk-cafe-table-edge-night.jpg) |
| Cafe Tables | [Day](round-54/pc-r54-walk-cafe-tables-day.jpg) | [Night](round-54/pc-r54-walk-cafe-tables-night.jpg) |
| Icecream Booth | [Day](round-54/pc-r54-walk-icecream-booth-day.jpg) | [Night](round-54/pc-r54-walk-icecream-booth-night.jpg) |
| Icecream Entrance | [Day](round-54/pc-r54-walk-icecream-entrance-day.jpg) | [Night](round-54/pc-r54-walk-icecream-entrance-night.jpg) |
| Icecream Glass Low | [Day](round-54/pc-r54-walk-icecream-glass-low-day.jpg) | [Night](round-54/pc-r54-walk-icecream-glass-low-night.jpg) |
| Icecream Glass Tubs | [Day](round-54/pc-r54-walk-icecream-glass-tubs-day.jpg) | [Night](round-54/pc-r54-walk-icecream-glass-tubs-night.jpg) |
| Icecream Sidewalk | [Day](round-54/pc-r54-walk-icecream-sidewalk-day.jpg) | [Night](round-54/pc-r54-walk-icecream-sidewalk-night.jpg) |
| Market Central Crates | [Day](round-54/pc-r54-walk-market-central-crates-day.jpg) | [Night](round-54/pc-r54-walk-market-central-crates-night.jpg) |
| Market East Aisle | [Day](round-54/pc-r54-walk-market-east-aisle-day.jpg) | [Night](round-54/pc-r54-walk-market-east-aisle-night.jpg) |
| Market Exit Up | [Day](round-54/pc-r54-walk-market-exit-up-day.jpg) | [Night](round-54/pc-r54-walk-market-exit-up-night.jpg) |
| Market Floor Produce | [Day](round-54/pc-r54-walk-market-floor-produce-day.jpg) | [Night](round-54/pc-r54-walk-market-floor-produce-night.jpg) |
| Market From Window | [Day](round-54/pc-r54-walk-market-from-window-day.jpg) | [Night](round-54/pc-r54-walk-market-from-window-night.jpg) |
| Market Main Door | [Day](round-54/pc-r54-walk-market-main-door-day.jpg) | [Night](round-54/pc-r54-walk-market-main-door-night.jpg) |
| Market Meal Labels | [Day](round-54/pc-r54-walk-market-meal-labels-day.jpg) | [Night](round-54/pc-r54-walk-market-meal-labels-night.jpg) |
| Market Street Crossing | [Day](round-54/pc-r54-walk-market-street-crossing-day.jpg) | [Night](round-54/pc-r54-walk-market-street-crossing-night.jpg) |
| Market Street Walk | [Day](round-54/pc-r54-walk-market-street-walk-day.jpg) | [Night](round-54/pc-r54-walk-market-street-walk-night.jpg) |
| Market West Produce | [Day](round-54/pc-r54-walk-market-west-produce-day.jpg) | [Night](round-54/pc-r54-walk-market-west-produce-night.jpg) |
| Park Bus Stop | [Day](round-54/pc-r54-walk-park-bus-stop-day.jpg) | [Night](round-54/pc-r54-walk-park-bus-stop-night.jpg) |
| Salon Back Wall Angle | [Day](round-54/pc-r54-walk-salon-back-wall-angle-day.jpg) | [Night](round-54/pc-r54-walk-salon-back-wall-angle-night.jpg) |
| Salon Blue Chair | [Day](round-54/pc-r54-walk-salon-blue-chair-day.jpg) | [Night](round-54/pc-r54-walk-salon-blue-chair-night.jpg) |
| Salon Counter | [Day](round-54/pc-r54-walk-salon-counter-day.jpg) | [Night](round-54/pc-r54-walk-salon-counter-night.jpg) |
| Salon Mirror Ceiling | [Day](round-54/pc-r54-walk-salon-mirror-ceiling-day.jpg) | [Night](round-54/pc-r54-walk-salon-mirror-ceiling-night.jpg) |
| Salon Pink Chair | [Day](round-54/pc-r54-walk-salon-pink-chair-day.jpg) | [Night](round-54/pc-r54-walk-salon-pink-chair-night.jpg) |
| Salon Product Shelf | [Day](round-54/pc-r54-walk-salon-product-shelf-day.jpg) | [Night](round-54/pc-r54-walk-salon-product-shelf-night.jpg) |
| Salon Rack Turn | [Day](round-54/pc-r54-walk-salon-rack-turn-day.jpg) | [Night](round-54/pc-r54-walk-salon-rack-turn-night.jpg) |
| Salon Street | [Day](round-54/pc-r54-walk-salon-street-day.jpg) | [Night](round-54/pc-r54-walk-salon-street-night.jpg) |
| Toys Claw | [Day](round-54/pc-r54-walk-toys-claw-day.jpg) | [Night](round-54/pc-r54-walk-toys-claw-night.jpg) |
| Toys Claw Side | [Day](round-54/pc-r54-walk-toys-claw-side-day.jpg) | [Night](round-54/pc-r54-walk-toys-claw-side-night.jpg) |
| Toys Claw Tray Side | [Day](round-54/pc-r54-walk-toys-claw-tray-side-day.jpg) | [Night](round-54/pc-r54-walk-toys-claw-tray-side-night.jpg) |
| Toys Entrance | [Day](round-54/pc-r54-walk-toys-entrance-day.jpg) | [Night](round-54/pc-r54-walk-toys-entrance-night.jpg) |
| Toys Street | [Day](round-54/pc-r54-walk-toys-street-day.jpg) | [Night](round-54/pc-r54-walk-toys-street-night.jpg) |
