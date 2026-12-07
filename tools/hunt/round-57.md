# Cozy Town bug hunt · Round 57

Played **origin/main** at **`b086c1f462096e0708979cb4c839aa41a1b2d67c`**, build **2026120701**, served locally. Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Coverage includes light and dark themes, day and winter snow at night. Independent saves and one local presence relay drove the six clients. QA fixtures set initial cash, dates and job eligibility and staged cameras and deterministic claw samples. Game actions used native controls.

**New findings** · 0 lag · 2 scuff · 1 not working.

## Confirmed findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 1 | Phone → Bank after Phone → Shop → Market → Sell at home (0.00, 2.00) | Selling two eggs from the Market’s Sell tab credits 20 coins, but the Bank labels that income “My House.” Selling the remaining milk with Sell all credits 10 coins and gets the expected “Sold eggs and milk” entry. A 40-coin claw win also fell back to the general “Toy Store” label even though the game labels its fee “Claw machine.” | [Sideways iPhone](round-57/iphone-r57-bank-sale-eggs-offer.jpg) · [Sideways iPhone](round-57/iphone-r57-bank-sale-eggs-response.jpg) · [Sideways iPhone](round-57/iphone-r57-bank-sale-all-offer.jpg) · [Sideways iPhone](round-57/iphone-r57-bank-sale-all-response.jpg) · [PC](round-57/pc-r57-bank-sale-eggs-offer.jpg) · [PC](round-57/pc-r57-bank-sale-eggs-response.jpg) · [PC](round-57/pc-r57-bank-sale-all-offer.jpg) · [PC](round-57/pc-r57-bank-sale-all-response.jpg) · [iPad](round-57/ipad-r57-bank-sale-eggs-offer.jpg) · [iPad](round-57/ipad-r57-bank-sale-eggs-response.jpg) · [iPad](round-57/ipad-r57-bank-sale-all-offer.jpg) · [iPad](round-57/ipad-r57-bank-sale-all-response.jpg) · [PC](round-57/pc-r57-claw-coin-result-focus.jpg) · [PC](round-57/pc-r57-claw-coin-bank.jpg) · [Sideways iPhone](round-57/iphone-r57-claw-coin-result-focus.jpg) · [Sideways iPhone](round-57/iphone-r57-claw-coin-bank.jpg) |
| B01 | Scuff | 1 | Toy Store · claw tray (−5.20, −1.75), player at controls near (−3.68, −1.80) | A slipped capsule stays at the claw’s offset instead of returning to clear space in the tray. It intersects a neighboring capsule and stays intersected after Done. Two neighboring pairs narrowed from 18.4 → 10.2 cm and 17.5 → 9.6 cm. Each capsule shell is 17 cm across. | [PC](round-57/pc-r57-claw-slip-tray-before.jpg) · [PC](round-57/pc-r57-claw-slip-result-focus.jpg) · [PC](round-57/pc-r57-claw-slip-tray-done.jpg) · [Sideways iPhone](round-57/iphone-r57-claw-slip-tray-before.jpg) · [Sideways iPhone](round-57/iphone-r57-claw-slip-result-focus.jpg) · [Sideways iPhone](round-57/iphone-r57-claw-slip-tray-done.jpg) |
| B02 | Scuff | 1 | Duck Dock at the large lake · signpost (63.73, 62.11) | The Duck Dock sign disappears when viewed from the pier on the way back. The post remains, with no board or back face. Turning around on the shore side restores the printed plaque. | [PC](round-57/pc-r57-dock-sign-clean-front.jpg) · [PC](round-57/pc-r57-dock-sign-clean-back.jpg) · [Sideways iPhone](round-57/iphone-r57-dock-sign-clean-front.jpg) · [Sideways iPhone](round-57/iphone-r57-dock-sign-clean-back.jpg) |

## Suggested fix order

1. **C01.** In `ACT.fsell1` in `js/04-panels.js`, set the sale reason before changing the wallet, as `farmActSell` does. Give `clawPrize` in `js/07-designer.js` a specific reason for its coin wins. `uiphLedger` in `js/08-hud.js` otherwise uses the current room name.
2. **B01.** In `clawResolve` and the slip path of `clawCut` in `js/07-designer.js`, keep the capsule’s pickup position separate from its carried position. Re-seat the slipped capsule at its original spot or resolve a free adjacent landing before putting it back in `K.caps`.
3. **B02.** Give the sign a thin opaque backing in `buildCity` in `js/02-world.js`. Keep the front-facing sign plane above the wood surface so the existing text stays readable without introducing coplanar faces.

## Self-review

- **C01.** Repeated the individual sale and Sell all control on 3 profiles with independent saves. Every wallet change and inventory decrement was correct. The two claw-win replays paid 40 coins each.
- **B01.** Repeated with different trays and capsule pairs on PC light and sideways iPhone dark. Used the normal paid action and Stop, Drop and Done. Staged the aim and slip roll for a repeatable result. The trays began with nonintersecting pairs.
- **B02.** Viewed the sign from both approaches in separate PC day and sideways iPhone night runs on build 2026120703. The front appears in both controls. It uses a single front-facing plane; the post alone was visible from the back.

The review excluded the earlier Bakery wall bread and glass rows, the known Duck Dock town-view load and the open Round 56 rows. Close cameras that intersect a nearby character or prop are supporting photographs only. Timing on the shared renderer is context for the draw samples. The first six-client darts attempt missed the watch prompt. The fresh two-client follow-up reached Watch darts and displayed all three scores, so the first attempt did not become a finding.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 3. 10/10 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 👻 Round 2, night: Gina Gelato was caught · 👻 Round 3, night: Nonna Rosa was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-57/iphone-r57-mafia-1-Fern-result.jpg) · [iPad](round-57/ipad-r57-mafia-1-Pip-result.jpg) · [iPad](round-57/ipad-r57-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 10/10 logged body taps selected their targets. 👻 Round 1, night: Big Sal was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (Mafia!) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Gina Gelato voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-57/iphone-r57-mafia-2-Fern-result.jpg) · [iPad](round-57/ipad-r57-mafia-2-Pip-result.jpg) · [iPad](round-57/ipad-r57-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-57/ipad-r57-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-57/iphone-r57-mafia-2-Fern-eyes.jpg) · [iPad](round-57/ipad-r57-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-57/ipad-r57-mafia-1-Pip-night-body.jpg) · [iPad](round-57/ipad-r57-mafia-1-Pip-vote-body.jpg) · [iPad](round-57/ipad-r57-mafia-2-Ash-night-body.jpg) · [iPad](round-57/ipad-r57-mafia-2-Ash-vote-body.jpg) · [iPad](round-57/ipad-r57-mafia-2-Pip-night-body.jpg) · [iPad](round-57/ipad-r57-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-57/iphone-r57-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-57/iphone-r57-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-57/iphone-r57-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-57/iphone-r57-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

Across the touch profiles, 20/20 attempted body taps selected the aimed character. The role deals were seeded for coverage. Phase deadlines and outcomes ran through the game. An eliminated human remained at the table and switched to the ghost instructions.

## Scope and player actions

No Round 57 fix rechecks were requested. The three open Round 56 rows are excluded from the new counts. The small duck pond has no bridge on this build. The physical crossing inspected was Duck Dock at the large lake, plus both banks of the small pond. Bank is a phone app. The Toy Store has the playable claw. The location and action lists exposed no separate Mall or arcade. [Sideways iPhone](round-57/iphone-r57-small-pond-shore-inspection.jpg) · [PC](round-57/pc-r57-walk-lake-pier-west-approach-day.jpg) · [PC](round-57/pc-r57-walk-lake-pier-west-approach-night.jpg) · [Sideways iPhone](round-57/iphone-r57-claw-price.jpg)

**Lake and small pond.** Walked shoreline paths and the wooden pier. Used the normal Feed the ducks action at both ponds with the watcher nearby. The action at the small pond cost one bread. [PC](round-57/pc-r57-walked-duck-dock-1.jpg) · [PC](round-57/pc-r57-walked-duck-dock-2.jpg) · [PC](round-57/pc-r57-walked-duck-dock-3.jpg) · [PC](round-57/pc-r57-walked-small-pond-1.jpg) · [PC](round-57/pc-r57-walked-small-pond-2.jpg) · [PC](round-57/pc-r57-walked-small-pond-3.jpg) · [iPad](round-57/ipad-r57-duck-fed-watcher-end.jpg) · [iPad](round-57/ipad-r57-duck-fed-watcher-shore.jpg) · [Sideways iPhone](round-57/iphone-r57-duck-fed-end.jpg) · [Sideways iPhone](round-57/iphone-r57-duck-fed-shore.jpg) · [iPad](round-57/ipad-r57-duck-pond-feed-watcher.jpg) · [Sideways iPhone](round-57/iphone-r57-duck-pond-feed-player.jpg)

**Bakery and Ice Cream Shop.** Bought a croissant and cookie at the Bakery for 9 coins and ice cream and a popsicle at the Ice Cream Shop for 18 coins. The bag and wallet matched the receipt. The watcher saw the player and their dog by the counter. [Sideways iPhone](round-57/iphone-r57-bakery-shop-open.jpg) · [Sideways iPhone](round-57/iphone-r57-bakery-shop-purchased.jpg) · [iPad](round-57/ipad-r57-bakery-shop-watcher.jpg) · [Sideways iPhone](round-57/iphone-r57-icecream-shop-open.jpg) · [Sideways iPhone](round-57/iphone-r57-icecream-shop-purchased.jpg) · [iPad](round-57/ipad-r57-icecream-shop-watcher.jpg)

**Phone Bank and ordering.** Opened the Bank by touch and compared the balance and two recorded debits with the bag changes. Also placed one order from each shop using the phone from home. [Sideways iPhone](round-57/iphone-r57-bank-card-after-shops.jpg) · [iPad](round-57/ipad-r57-phone-shop-bakery-open.jpg) · [iPad](round-57/ipad-r57-phone-shop-icecream-open.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-shop-bakery-open.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-shop-icecream-open.jpg) · [PC](round-57/pc-r57-phone-shop-bakery-open.jpg) · [PC](round-57/pc-r57-phone-shop-icecream-open.jpg) · [iPad](round-57/ipad-r57-phone-shop-bakery-paid.jpg) · [iPad](round-57/ipad-r57-phone-shop-icecream-paid.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-shop-bakery-paid.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-shop-icecream-paid.jpg) · [PC](round-57/pc-r57-phone-shop-bakery-paid.jpg) · [PC](round-57/pc-r57-phone-shop-icecream-paid.jpg)

**Toy Store claw.** Paid 10 coins, used Stop and Drop, collected a rocking horse and chose Done. The watcher stayed in the aisle. [Sideways iPhone](round-57/iphone-r57-claw-price.jpg) · [iPad](round-57/ipad-r57-claw-lift-watcher.jpg) · [Sideways iPhone](round-57/iphone-r57-claw-lift.jpg) · [Sideways iPhone](round-57/iphone-r57-claw-result.jpg) · [iPad](round-57/ipad-r57-claw-watches-done.jpg)

**Paid job and phone.** Picked up and delivered a pizza to a numbered flat, then opened the Bank to check the pay. The town player also opened Messages, Job, Quest, Skills, Pets, Calendar and Map. [Sideways iPhone](round-57/iphone-r57-job-pizza-carry.jpg) · [Sideways iPhone](round-57/iphone-r57-job-pizza-bank.jpg) · [iPad](round-57/ipad-r57-phone-shop-bakery-open.jpg) · [iPad](round-57/ipad-r57-phone-shop-bakery-paid.jpg) · [iPad](round-57/ipad-r57-phone-shop-icecream-open.jpg) · [iPad](round-57/ipad-r57-phone-shop-icecream-paid.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-cal.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-job.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-map.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-msg.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-pets.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-quest.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-shop-bakery-open.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-shop-bakery-paid.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-shop-icecream-open.jpg) · [Sideways iPhone](round-57/iphone-r57-phone-shop-icecream-paid.jpg) · [PC](round-57/pc-r57-phone-shop-bakery-open.jpg) · [PC](round-57/pc-r57-phone-shop-bakery-paid.jpg) · [PC](round-57/pc-r57-phone-shop-icecream-open.jpg) · [PC](round-57/pc-r57-phone-shop-icecream-paid.jpg)

**Pet care.** Fed and cared for the dog. [Sideways iPhone](round-57/iphone-r57-pet-care-action.jpg)

**Darts.** The follow-up finished all three rounds at 37, 31 and 17 points. The watcher’s scorecard matched the 85-point total. [iPad](round-57/ipad-r57-darts-play-watch-end.jpg) · [iPad](round-57/ipad-r57-darts-play-watch-ready.jpg) · [iPad](round-57/ipad-r57-darts-play-watch-throw-0.jpg) · [iPad](round-57/ipad-r57-darts-play-watch-throw-3.jpg) · [iPad](round-57/ipad-r57-darts-play-watch-throw-6.jpg) · [Sideways iPhone](round-57/iphone-r57-darts-play-results.jpg)

**Home duet.** Both players joined the home-floor duet, voted for a song and reached the tie result. [iPad](round-57/ipad-r57-dance-duet-active.jpg) · [Sideways iPhone](round-57/iphone-r57-dance-duet-active.jpg) · [iPad](round-57/ipad-r57-dance-duet-result.jpg) · [Sideways iPhone](round-57/iphone-r57-dance-duet-result.jpg)

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 27.6 m. The watcher saw alternating arm and leg swing, peaks of 0.44 and 0.55 radians, 3.3 cm of body-height travel, and a 1.58-radian change in heading when turning. [View](round-57/r57-side-player-iphone.webm) · [iPad](round-57/ipad-r57-r38-side-player-iphone-00.jpg) · [iPad](round-57/ipad-r57-r38-side-player-iphone-04.jpg) · [iPad](round-57/ipad-r57-r38-side-player-iphone-08.jpg) · [iPad](round-57/ipad-r57-r38-side-player-iphone-12.jpg) · [iPad](round-57/ipad-r57-r38-side-player-iphone-16.jpg)

## Final live-build replay

While the full patrol ran on 2026120701, live advanced to **2026120703**, commit **`56f1302e840bc7b167c3bc6b9ee00bb296a99605`**. The update removed the Name control from Phone Me and the mirror. The reviewed diff leaves the Bank functions, shops, scenery, claw and Mafia rules unchanged. The focused replay below used the new build.

All six profiles joined the new build together and each saw five peers.

**Mafia.** 6/6 body taps selected their targets, and Mafia won in round 2. [Sideways iPhone](round-57/iphone-r57-current-mafia-1-Fern-result.jpg) · [iPad](round-57/ipad-r57-current-mafia-1-Pip-result.jpg) · [iPad](round-57/ipad-r57-current-mafia-1-Ash-result.jpg)

**C01 replay.** The individual sale was still shown as My House. The Sell all control had the correct sale label. [PC](round-57/pc-r57-current-bank-sale-all-response.jpg) · [PC](round-57/pc-r57-current-bank-sale-eggs-response.jpg)

**B01 replay.** A new slipped capsule still overlapped its neighbor after the player chose Done. [Sideways iPhone](round-57/iphone-r57-current-claw-slip-tray-before.jpg) · [Sideways iPhone](round-57/iphone-r57-current-claw-slip-tray-done.jpg)

**Phone Me.** The preview remained available and no Name control appeared in the touch replays. [iPad](round-57/ipad-r57-current-phone-me.jpg) · [Sideways iPhone](round-57/iphone-r57-current-phone-me.jpg)

**Scenery.** The focused replay used day and winter-night views. [PC](round-57/pc-perf-r57-current-lake-replay-day.jpg) · [PC](round-57/pc-r57-current-lake-pier-west-approach-day.jpg) · [PC](round-57/pc-r57-current-lake-pier-west-approach-night.jpg) · [PC](round-57/pc-r57-current-small-duck-pond-north-bank-day.jpg) · [PC](round-57/pc-r57-current-small-duck-pond-north-bank-night.jpg) · [PC](round-57/pc-r57-current-bakery-case-corner-day.jpg) · [PC](round-57/pc-r57-current-bakery-case-corner-night.jpg) · [PC](round-57/pc-r57-current-icecream-case-low-day.jpg) · [PC](round-57/pc-r57-current-icecream-case-low-night.jpg) · [PC](round-57/pc-r57-current-toys-claw-day.jpg) · [PC](round-57/pc-r57-current-toys-claw-night.jpg)

The six clients logged 0 browser errors or warnings during the live-build replay.

### Additional browser consoles

The focused Bank, claw and renderer contexts recorded 0 console entries across 8 completed profiles. The six-player client summary is above.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws use `renderer.info.render` from the ranked main-camera frame. Textures use the loaded count in `renderer.info.memory`. These emulated viewports shared a software-rendering host with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. The Bank measurements are for the background visible around the phone card. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Lake Pier West Approach | PC | 0.77 | 6.52 | 5 | 197,351 | 44 | 28 | [View](round-57/pc-perf-r57-lake-pier-west-approach-day.jpg) |
| Lake North Shore | PC | 0.94 | 5.32 | 5 | 271,037 | 64 | 28 | [View](round-57/pc-perf-r57-lake-north-shore-day.jpg) |
| Lake Lantern And Ring | PC | 0.98 | 5.08 | 5 | 180,869 | 41 | 28 | [View](round-57/pc-perf-r57-lake-lantern-and-ring-day.jpg) |
| Small Duck Pond North Bank | PC | 0.43 | 9.35 | 4 | 320,795 | 109 | 29 | [View](round-57/pc-perf-r57-small-duck-pond-north-bank-day.jpg) |
| Bakery Shop Front | PC | 0.45 | 6.72 | 3 | 276,624 | 113 | 39 | [View](round-57/pc-perf-r57-bakery-shop-front-day.jpg) |
| Bakery Case Corner | PC | 1.11 | 5.40 | 6 | 7,932 | 31 | 41 | [View](round-57/pc-perf-r57-bakery-case-corner-day.jpg) |
| Bakery Board | PC | 1.49 | 5.38 | 8 | 7,780 | 27 | 41 | [View](round-57/pc-perf-r57-bakery-board-day.jpg) |
| Ice Cream Shop Case Low | PC | 1.73 | 5.20 | 9 | 5,526 | 28 | 43 | [View](round-57/pc-perf-r57-icecream-case-low-day.jpg) |
| Toy Store Claw | PC | 0.88 | 5.68 | 5 | 23,782 | 59 | 47 | [View](round-57/pc-perf-r57-toys-claw-day.jpg) |
| Club Round Table | PC | 0.29 | 6.85 | 2 | 49,484 | 396 | 64 | [View](round-57/pc-perf-r57-club-round-table-day.jpg) |
| Club Back Bar | PC | 1.2 | 5.83 | 7 | 36,842 | 116 | 77 | [View](round-57/pc-perf-r57-club-back-bar-day.jpg) |
| Bank app over Ice Cream Shop | PC | 0.72 | 6.90 | 5 | 8,238 | 40 | 78 | [View](round-57/pc-perf-r57-bank-in-icecream-pc-day.jpg) |
| Lake Pier Narrow Rail | iPad | 0.44 | 6.78 | 3 | 200,437 | 47 | 29 | [View](round-57/ipad-perf-r57-lake-pier-narrow-rail-night.jpg) |
| Lake East Stones | iPad | 0.59 | 5.05 | 3 | 184,519 | 40 | 29 | [View](round-57/ipad-perf-r57-lake-east-stones-night.jpg) |
| Lake Return Towards Town | iPad | 0.15 | 13.20 | 2 | 880,290 | 581 | 66 | [View](round-57/ipad-perf-r57-lake-return-towards-town-night.jpg) |
| Small Duck Pond West Bench | iPad | 0.26 | 11.62 | 3 | 412,991 | 163 | 67 | [View](round-57/ipad-perf-r57-small-duck-pond-west-bench-night.jpg) |
| Bakery Case Low | iPad | 1.25 | 5.58 | 7 | 7,932 | 31 | 70 | [View](round-57/ipad-perf-r57-bakery-case-low-night.jpg) |
| Bakery Ceiling | iPad | 3.1 | 5.48 | 17 | 6,484 | 14 | 70 | [View](round-57/ipad-perf-r57-bakery-ceiling-night.jpg) |
| Ice Cream Shop Front | iPad | 0.78 | 6.45 | 5 | 242,495 | 54 | 70 | [View](round-57/ipad-perf-r57-icecream-front-night.jpg) |
| Ice Cream Shop Case End | iPad | 2.26 | 5.30 | 12 | 5,528 | 29 | 73 | [View](round-57/ipad-perf-r57-icecream-case-end-night.jpg) |
| Ice Cream Shop Ceiling | iPad | 3.53 | 5.10 | 18 | 5,544 | 26 | 73 | [View](round-57/ipad-perf-r57-icecream-ceiling-night.jpg) |
| Toy Store Claw Sidewall | iPad | 1.53 | 5.23 | 8 | 24,954 | 66 | 77 | [View](round-57/ipad-perf-r57-toys-claw-sidewall-night.jpg) |
| Club Floor North | iPad | 0.98 | 5.08 | 5 | 46,739 | 232 | 90 | [View](round-57/ipad-perf-r57-club-floor-north-night.jpg) |
| Bank app over Ice Cream Shop | iPad | 1.61 | 5.58 | 9 | 5,110 | 15 | 90 | [View](round-57/ipad-perf-r57-bank-in-icecream-ipad-night.jpg) |
| Lake Waterline South | Sideways iPhone | 0.16 | 6.27 | 1 | 812,815 | 516 | 67 | [View](round-57/iphone-perf-r57-lake-waterline-south-night.jpg) |
| Lake Wide End Rail | Sideways iPhone | 0.56 | 5.38 | 3 | 182,345 | 41 | 67 | [View](round-57/iphone-perf-r57-lake-wide-end-rail-night.jpg) |
| Small Duck Pond East Bank | Sideways iPhone | 0.34 | 5.93 | 2 | 712,262 | 482 | 71 | [View](round-57/iphone-perf-r57-small-duck-pond-east-bank-night.jpg) |
| Small Duck Pond Lily Close | Sideways iPhone | 0.14 | 14.08 | 2 | 587,266 | 314 | 73 | [View](round-57/iphone-perf-r57-small-duck-pond-lily-close-night.jpg) |
| Bakery Shelf Oblique | Sideways iPhone | 5.11 | 5.08 | 26 | 6,452 | 14 | 74 | [View](round-57/iphone-perf-r57-bakery-shelf-oblique-night.jpg) |
| Ice Cream Shop Menus | Sideways iPhone | 6.15 | 5.20 | 32 | 5,376 | 25 | 77 | [View](round-57/iphone-perf-r57-icecream-menus-night.jpg) |
| Ice Cream Shop Tables | Sideways iPhone | 3.79 | 5.02 | 19 | 5,124 | 17 | 77 | [View](round-57/iphone-perf-r57-icecream-tables-night.jpg) |
| Toy Store Claw Lower Door | Sideways iPhone | 1.73 | 5.78 | 10 | 23,166 | 55 | 79 | [View](round-57/iphone-perf-r57-toys-claw-lower-door-night.jpg) |
| Toys Checkout | Sideways iPhone | 1.68 | 5.37 | 9 | 25,082 | 68 | 81 | [View](round-57/iphone-perf-r57-toys-checkout-night.jpg) |
| Club Darts Lane | Sideways iPhone | 4.45 | 5.17 | 23 | 21,252 | 22 | 85 | [View](round-57/iphone-perf-r57-club-darts-lane-night.jpg) |
| Home Dance Floor | Sideways iPhone | 3.93 | 5.08 | 20 | 5,736 | 74 | 88 | [View](round-57/iphone-perf-r57-home-dance-floor-night.jpg) |
| Bank app over Ice Cream Shop | Sideways iPhone | 5.17 | 5.03 | 26 | 5,124 | 17 | 88 | [View](round-57/iphone-perf-r57-bank-in-icecream-iphone-night.jpg) |
| Current Lake Replay | PC | 1.36 | 5.15 | 7 | 195,671 | 44 | 45 | [View](round-57/pc-perf-r57-current-lake-replay-day.jpg) |

The largest camera sample was **Lake Return Towards Town** on iPad, with **880,290 triangles and 581 draws**. [Heaviest view](round-57/ipad-perf-r57-lake-return-towards-town-night.jpg)

The three slowest software-rendered samples were Small Duck Pond Lily Close (Sideways iPhone, 0.14 FPS), Lake Return Towards Town (iPad, 0.15 FPS), Lake Waterline South (Sideways iPhone, 0.16 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

**Largest contributors.** The familiar town-facing lake hotspot includes two 36,618-triangle distant-scenery batches, a 19,700-triangle city batch and a 19,682-triangle farm batch. The view had one shadow-casting directional light and about 378,985 shadow-caster triangles in its frustum. The 28 glow or transparent meshes contributed about 1,774 triangles. In the PC claw view, the two static fixture batches contribute 16,108 of 23,782 triangles. The equivalent Ice Cream Shop fixture pair contributes 4,472 of 5,526 triangles at the case. These measurements suggest prioritizing the large opaque and outline batches ahead of the visible glows.

### Geometry candidates

- **Lake and small pond.** Camera-facing lake views spend fewer draws than views that include streets. Split long scenery batches by shore or street block before simplifying close geometry. The tiny reed tips, rock backs and underwater overlaps can use fewer faces. Keep the plank silhouette, rail shadows and the duck bill at feeding distance.
- **Bakery, Ice Cream Shop and Bank backdrop.** The two rooms reuse baked opaque and outline batches. Try bounded wall and counter groups, removing faces already enclosed by wall cabinetry. Keep the glass separate from opaque counters and preserve the aisle-facing silhouette of the Ice Cream Shop cone. Compare lid rims and furniture feet at their normal viewing distance.
- **Toy Store claw.** The case and nearby shelf batches dominate over one moving capsule. Keep the capsule colour seam and tray silhouette. Compare lower capsule rim segments from the player camera, and clip small hidden cabinet faces only after checking the aisle view.
- **Velvet Room and dance.** Keep seated characters, the darts lane and visible point-light pools. Trim concealed wood joins and reduce round segments on small hardware. Compare shadows across the room boundary.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Lake Pier West Approach · PC · 197,351 triangles</summary>

View `city` (61.00, 61.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,728 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-lake-pier-west-approach-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Lake North Shore · PC · 271,037 triangles</summary>

View `city` (73.50, 60.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 64,554 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-lake-north-shore-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Lake Lantern And Ring · PC · 180,869 triangles</summary>

View `city` (66.85, 66.97) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,408 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-lake-lantern-and-ring-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,690 | 1 | 5,690 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 5,402 | 1 | 5,402 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Small Duck Pond North Bank · PC · 320,795 triangles</summary>

View `city` (36.10, -33.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 109,927 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-small-duck-pond-north-bank-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bakery Shop Front · PC · 276,624 triangles</summary>

View `city` (54.40, -13.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 100,465 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-bakery-shop-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bakery Case Corner · PC · 7,932 triangles</summary>

View `bakery` (2.45, 1.55) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,220 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-bakery-case-corner-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Bakery Board · PC · 7,780 triangles</summary>

View `bakery` (2.42, -0.80) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,068 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-bakery-board-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Crumb / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 10 | Mrs. Crumb / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Shop Case Low · PC · 5,526 triangles</summary>

View `icecream` (1.80, -1.45) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-icecream-case-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Toy Store Claw · PC · 23,782 triangles</summary>

View `toys` (-3.63, -1.69) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,418 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-toys-claw-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Round Table · PC · 49,484 triangles</summary>

View `mafia` (0.01, 2.27) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,632 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-57/pc-perf-r57-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Back Bar · PC · 36,842 triangles</summary>

View `mafia` (8.55, 0.80) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,184 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-57/pc-perf-r57-club-back-bar-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Bank app over Ice Cream Shop · PC · 8,238 triangles</summary>

View `icecream` (3.20, 2.74) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,554 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-bank-in-icecream-pc-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream behind uiphBank, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream behind uiphBank, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream behind uiphBank scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream behind uiphBank scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream behind uiphBank, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildIceCream behind uiphBank scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildIceCream behind uiphBank, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildIceCream behind uiphBank, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildIceCream behind uiphBank scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildIceCream behind uiphBank scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Lake Pier Narrow Rail · iPad · 200,437 triangles</summary>

View `city` (64.30, 64.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,856 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-57/ipad-perf-r57-lake-pier-narrow-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Lake East Stones · iPad · 184,519 triangles</summary>

View `city` (76.60, 66.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,436 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-57/ipad-perf-r57-lake-east-stones-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,690 | 1 | 5,690 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 5,402 | 1 | 5,402 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Lake Return Towards Town · iPad · 880,290 triangles</summary>

View `city` (68.10, 68.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 378,985 shadow-caster triangles. 28 transparent or glow meshes with 1,774 triangles. [Screenshot](round-57/ipad-perf-r57-lake-return-towards-town-night.jpg)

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
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Small Duck Pond West Bench · iPad · 412,991 triangles</summary>

View `city` (31.10, -38.65) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 151,519 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-57/ipad-perf-r57-small-duck-pond-west-bench-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bakery Case Low · iPad · 7,932 triangles</summary>

View `bakery` (1.40, -1.59) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,220 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/ipad-perf-r57-bakery-case-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Bakery Ceiling · iPad · 6,484 triangles</summary>

View `bakery` (2.28, 1.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,540 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/ipad-perf-r57-bakery-ceiling-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery / glassCase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildBakery / glassCase, batch 1 · baked mesh | 4.90 × 0.50 × 0.70 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Shop Front · iPad · 242,495 triangles</summary>

View `city` (53.60, 35.10) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 73,335 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-57/ipad-perf-r57-icecream-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 10.24 × 42.43 | 8,556 | 1 | 8,556 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Ice Cream Shop Case End · iPad · 5,528 triangles</summary>

View `icecream` (3.65, -1.26) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/ipad-perf-r57-icecream-case-end-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Ice Cream Shop Ceiling · iPad · 5,544 triangles</summary>

View `icecream` (3.10, 2.24) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,146 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/ipad-perf-r57-icecream-ceiling-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream / glassCase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Toy Store Claw Sidewall · iPad · 24,954 triangles</summary>

View `toys` (-3.20, -2.42) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,066 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/ipad-perf-r57-toys-claw-sidewall-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Floor North · iPad · 46,739 triangles</summary>

View `mafia` (-2.42, -0.75) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 19,688 shadow-caster triangles. 6 transparent or glow meshes with 83 triangles. [Screenshot](round-57/ipad-perf-r57-club-floor-north-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 480 | 1 | 480 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bank app over Ice Cream Shop · iPad · 5,110 triangles</summary>

View `icecream` (3.20, 2.74) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/ipad-perf-r57-bank-in-icecream-ipad-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream behind uiphBank, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream behind uiphBank, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream behind uiphBank, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream behind uiphBank, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream behind uiphBank, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Lake Waterline South · Sideways iPhone · 812,815 triangles</summary>

View `city` (69.50, 77.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 358,299 shadow-caster triangles. 19 transparent or glow meshes with 1,682 triangles. [Screenshot](round-57/iphone-perf-r57-lake-waterline-south-night.jpg)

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
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Lake Wide End Rail · Sideways iPhone · 182,345 triangles</summary>

View `city` (67.80, 67.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,408 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-57/iphone-perf-r57-lake-wide-end-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,690 | 1 | 5,690 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 5,402 | 1 | 5,402 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Small Duck Pond East Bank · Sideways iPhone · 712,262 triangles</summary>

View `city` (39.05, -36.48) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 298,403 shadow-caster triangles. 23 transparent or glow meshes with 1,744 triangles. [Screenshot](round-57/iphone-perf-r57-small-duck-pond-east-bank-night.jpg)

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
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Small Duck Pond Lily Close · Sideways iPhone · 587,266 triangles</summary>

View `city` (36.81, -38.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 236,910 shadow-caster triangles. 23 transparent or glow meshes with 1,614 triangles. [Screenshot](round-57/iphone-perf-r57-small-duck-pond-lily-close-night.jpg)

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
<summary>Bakery Shelf Oblique · Sideways iPhone · 6,452 triangles</summary>

View `bakery` (-3.85, 0.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,692 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/iphone-perf-r57-bakery-shelf-oblique-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,492 | 1 | 3,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,376 | 1 | 2,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Shop Menus · Sideways iPhone · 5,376 triangles</summary>

View `icecream` (2.05, 0.44) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,146 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/iphone-perf-r57-icecream-menus-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Sprinkles / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Shop Tables · Sideways iPhone · 5,124 triangles</summary>

View `icecream` (3.20, 2.74) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,894 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/iphone-perf-r57-icecream-tables-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream / glassCase, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Toy Store Claw Lower Door · Sideways iPhone · 23,166 triangles</summary>

View `toys` (-3.70, -0.82) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,598 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/iphone-perf-r57-toys-claw-lower-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 12 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Toys Checkout · Sideways iPhone · 25,082 triangles</summary>

View `toys` (-3.30, 2.30) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/iphone-perf-r57-toys-checkout-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Club Darts Lane · Sideways iPhone · 21,252 triangles</summary>

View `mafia` (8.80, -7.02) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-57/iphone-perf-r57-club-darts-lane-night.jpg)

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
<summary>Home Dance Floor · Sideways iPhone · 5,736 triangles</summary>

View `home` (0.00, 2.00) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,602 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-57/iphone-perf-r57-home-dance-floor-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bank app over Ice Cream Shop · Sideways iPhone · 5,124 triangles</summary>

View `icecream` (3.20, 2.74) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,894 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/iphone-perf-r57-bank-in-icecream-iphone-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream behind uiphBank, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream behind uiphBank, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream behind uiphBank, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream behind uiphBank, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream behind uiphBank, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Current Lake Replay · PC · 195,671 triangles</summary>

View `city` (61.00, 61.00) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 45,728 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-57/pc-perf-r57-current-lake-replay-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 36,618 | 1 | 36,618 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

## Photographer’s patrol

61 day views and 61 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Board | [Day](round-57/pc-r57-walk-bakery-board-day.jpg) | [Night](round-57/pc-r57-walk-bakery-board-night.jpg) |
| Bakery Case Corner | [Day](round-57/pc-r57-walk-bakery-case-corner-day.jpg) | [Night](round-57/pc-r57-walk-bakery-case-corner-night.jpg) |
| Bakery Case Low | [Day](round-57/pc-r57-walk-bakery-case-low-day.jpg) | [Night](round-57/pc-r57-walk-bakery-case-low-night.jpg) |
| Bakery Ceiling | [Day](round-57/pc-r57-walk-bakery-ceiling-day.jpg) | [Night](round-57/pc-r57-walk-bakery-ceiling-night.jpg) |
| Bakery Counter Corner | [Day](round-57/pc-r57-walk-bakery-counter-corner-day.jpg) | [Night](round-57/pc-r57-walk-bakery-counter-corner-night.jpg) |
| Bakery Counter Trays | [Day](round-57/pc-r57-walk-bakery-counter-trays-day.jpg) | [Night](round-57/pc-r57-walk-bakery-counter-trays-night.jpg) |
| Bakery Display Shelves | [Day](round-57/pc-r57-walk-bakery-display-shelves-day.jpg) | [Night](round-57/pc-r57-walk-bakery-display-shelves-night.jpg) |
| Bakery Entrance | [Day](round-57/pc-r57-walk-bakery-entrance-day.jpg) | [Night](round-57/pc-r57-walk-bakery-entrance-night.jpg) |
| Bakery Shelf Oblique | [Day](round-57/pc-r57-walk-bakery-shelf-oblique-day.jpg) | [Night](round-57/pc-r57-walk-bakery-shelf-oblique-night.jpg) |
| Bakery Shop Front | [Day](round-57/pc-r57-walk-bakery-shop-front-day.jpg) | [Night](round-57/pc-r57-walk-bakery-shop-front-night.jpg) |
| Bakery Sidewalk | [Day](round-57/pc-r57-walk-bakery-sidewalk-day.jpg) | [Night](round-57/pc-r57-walk-bakery-sidewalk-night.jpg) |
| Club Back Bar | [Day](round-57/pc-r57-walk-club-back-bar-day.jpg) | [Night](round-57/pc-r57-walk-club-back-bar-night.jpg) |
| Club Bar Stool Low | [Day](round-57/pc-r57-walk-club-bar-stool-low-day.jpg) | [Night](round-57/pc-r57-walk-club-bar-stool-low-night.jpg) |
| Club Bar Stools | [Day](round-57/pc-r57-walk-club-bar-stools-day.jpg) | [Night](round-57/pc-r57-walk-club-bar-stools-night.jpg) |
| Club Darts Lane | [Day](round-57/pc-r57-walk-club-darts-lane-day.jpg) | [Night](round-57/pc-r57-walk-club-darts-lane-night.jpg) |
| Club Entry | [Day](round-57/pc-r57-walk-club-entry-day.jpg) | [Night](round-57/pc-r57-walk-club-entry-night.jpg) |
| Club Floor North | [Day](round-57/pc-r57-walk-club-floor-north-day.jpg) | [Night](round-57/pc-r57-walk-club-floor-north-night.jpg) |
| Club Floor South | [Day](round-57/pc-r57-walk-club-floor-south-day.jpg) | [Night](round-57/pc-r57-walk-club-floor-south-night.jpg) |
| Club Round Table | [Day](round-57/pc-r57-walk-club-round-table-day.jpg) | [Night](round-57/pc-r57-walk-club-round-table-night.jpg) |
| Duck Pond Bank East | [Day](round-57/pc-r57-walk-duck-pond-bank-east-day.jpg) | [Night](round-57/pc-r57-walk-duck-pond-bank-east-night.jpg) |
| Duck Pond Bench Front | [Day](round-57/pc-r57-walk-duck-pond-bench-front-day.jpg) | [Night](round-57/pc-r57-walk-duck-pond-bench-front-night.jpg) |
| Duck Pond Deck Under | [Day](round-57/pc-r57-walk-duck-pond-deck-under-day.jpg) | [Night](round-57/pc-r57-walk-duck-pond-deck-under-night.jpg) |
| Duck Pond Dock | [Day](round-57/pc-r57-walk-duck-pond-dock-day.jpg) | [Night](round-57/pc-r57-walk-duck-pond-dock-night.jpg) |
| Duck Pond Dock Tip | [Day](round-57/pc-r57-walk-duck-pond-dock-tip-day.jpg) | [Night](round-57/pc-r57-walk-duck-pond-dock-tip-night.jpg) |
| Duck Pond Island Reeds | [Day](round-57/pc-r57-walk-duck-pond-island-reeds-day.jpg) | [Night](round-57/pc-r57-walk-duck-pond-island-reeds-night.jpg) |
| Duck Pond Return View | [Day](round-57/pc-r57-walk-duck-pond-return-view-day.jpg) | [Night](round-57/pc-r57-walk-duck-pond-return-view-night.jpg) |
| Duck Pond South Path | [Day](round-57/pc-r57-walk-duck-pond-south-path-day.jpg) | [Night](round-57/pc-r57-walk-duck-pond-south-path-night.jpg) |
| Home Dance Floor | [Day](round-57/pc-r57-walk-home-dance-floor-day.jpg) | [Night](round-57/pc-r57-walk-home-dance-floor-night.jpg) |
| Ice Cream Shop Booth | [Day](round-57/pc-r57-walk-icecream-booth-day.jpg) | [Night](round-57/pc-r57-walk-icecream-booth-night.jpg) |
| Ice Cream Shop Case End | [Day](round-57/pc-r57-walk-icecream-case-end-day.jpg) | [Night](round-57/pc-r57-walk-icecream-case-end-night.jpg) |
| Ice Cream Shop Case Low | [Day](round-57/pc-r57-walk-icecream-case-low-day.jpg) | [Night](round-57/pc-r57-walk-icecream-case-low-night.jpg) |
| Ice Cream Shop Ceiling | [Day](round-57/pc-r57-walk-icecream-ceiling-day.jpg) | [Night](round-57/pc-r57-walk-icecream-ceiling-night.jpg) |
| Ice Cream Shop Entrance | [Day](round-57/pc-r57-walk-icecream-entrance-day.jpg) | [Night](round-57/pc-r57-walk-icecream-entrance-night.jpg) |
| Ice Cream Shop Front | [Day](round-57/pc-r57-walk-icecream-front-day.jpg) | [Night](round-57/pc-r57-walk-icecream-front-night.jpg) |
| Ice Cream Shop Glass Low | [Day](round-57/pc-r57-walk-icecream-glass-low-day.jpg) | [Night](round-57/pc-r57-walk-icecream-glass-low-night.jpg) |
| Ice Cream Shop Glass Tubs | [Day](round-57/pc-r57-walk-icecream-glass-tubs-day.jpg) | [Night](round-57/pc-r57-walk-icecream-glass-tubs-night.jpg) |
| Ice Cream Shop Menus | [Day](round-57/pc-r57-walk-icecream-menus-day.jpg) | [Night](round-57/pc-r57-walk-icecream-menus-night.jpg) |
| Ice Cream Shop Sidewalk | [Day](round-57/pc-r57-walk-icecream-sidewalk-day.jpg) | [Night](round-57/pc-r57-walk-icecream-sidewalk-night.jpg) |
| Ice Cream Shop Tables | [Day](round-57/pc-r57-walk-icecream-tables-day.jpg) | [Night](round-57/pc-r57-walk-icecream-tables-night.jpg) |
| Lake East Stones | [Day](round-57/pc-r57-walk-lake-east-stones-day.jpg) | [Night](round-57/pc-r57-walk-lake-east-stones-night.jpg) |
| Lake Lantern And Ring | [Day](round-57/pc-r57-walk-lake-lantern-and-ring-day.jpg) | [Night](round-57/pc-r57-walk-lake-lantern-and-ring-night.jpg) |
| Lake North Shore | [Day](round-57/pc-r57-walk-lake-north-shore-day.jpg) | [Night](round-57/pc-r57-walk-lake-north-shore-night.jpg) |
| Lake Pier Narrow Rail | [Day](round-57/pc-r57-walk-lake-pier-narrow-rail-day.jpg) | [Night](round-57/pc-r57-walk-lake-pier-narrow-rail-night.jpg) |
| Lake Pier West Approach | [Day](round-57/pc-r57-walk-lake-pier-west-approach-day.jpg) | [Night](round-57/pc-r57-walk-lake-pier-west-approach-night.jpg) |
| Lake Return Towards Town | [Day](round-57/pc-r57-walk-lake-return-towards-town-day.jpg) | [Night](round-57/pc-r57-walk-lake-return-towards-town-night.jpg) |
| Lake Waterline South | [Day](round-57/pc-r57-walk-lake-waterline-south-day.jpg) | [Night](round-57/pc-r57-walk-lake-waterline-south-night.jpg) |
| Lake Waterline West | [Day](round-57/pc-r57-walk-lake-waterline-west-day.jpg) | [Night](round-57/pc-r57-walk-lake-waterline-west-night.jpg) |
| Lake Wide End Rail | [Day](round-57/pc-r57-walk-lake-wide-end-rail-day.jpg) | [Night](round-57/pc-r57-walk-lake-wide-end-rail-night.jpg) |
| Small Duck Pond East Bank | [Day](round-57/pc-r57-walk-small-duck-pond-east-bank-day.jpg) | [Night](round-57/pc-r57-walk-small-duck-pond-east-bank-night.jpg) |
| Small Duck Pond Lily Close | [Day](round-57/pc-r57-walk-small-duck-pond-lily-close-day.jpg) | [Night](round-57/pc-r57-walk-small-duck-pond-lily-close-night.jpg) |
| Small Duck Pond North Bank | [Day](round-57/pc-r57-walk-small-duck-pond-north-bank-day.jpg) | [Night](round-57/pc-r57-walk-small-duck-pond-north-bank-night.jpg) |
| Small Duck Pond Rock Edge | [Day](round-57/pc-r57-walk-small-duck-pond-rock-edge-day.jpg) | [Night](round-57/pc-r57-walk-small-duck-pond-rock-edge-night.jpg) |
| Small Duck Pond West Bench | [Day](round-57/pc-r57-walk-small-duck-pond-west-bench-day.jpg) | [Night](round-57/pc-r57-walk-small-duck-pond-west-bench-night.jpg) |
| Toys Checkout | [Day](round-57/pc-r57-walk-toys-checkout-day.jpg) | [Night](round-57/pc-r57-walk-toys-checkout-night.jpg) |
| Toy Store Claw | [Day](round-57/pc-r57-walk-toys-claw-day.jpg) | [Night](round-57/pc-r57-walk-toys-claw-night.jpg) |
| Toy Store Claw Lower Door | [Day](round-57/pc-r57-walk-toys-claw-lower-door-day.jpg) | [Night](round-57/pc-r57-walk-toys-claw-lower-door-night.jpg) |
| Toy Store Claw Side | [Day](round-57/pc-r57-walk-toys-claw-side-day.jpg) | [Night](round-57/pc-r57-walk-toys-claw-side-night.jpg) |
| Toy Store Claw Sidewall | [Day](round-57/pc-r57-walk-toys-claw-sidewall-day.jpg) | [Night](round-57/pc-r57-walk-toys-claw-sidewall-night.jpg) |
| Toys Entrance | [Day](round-57/pc-r57-walk-toys-entrance-day.jpg) | [Night](round-57/pc-r57-walk-toys-entrance-night.jpg) |
| Toys Shop Front | [Day](round-57/pc-r57-walk-toys-shop-front-day.jpg) | [Night](round-57/pc-r57-walk-toys-shop-front-night.jpg) |
| Toys Street | [Day](round-57/pc-r57-walk-toys-street-day.jpg) | [Night](round-57/pc-r57-walk-toys-street-night.jpg) |
