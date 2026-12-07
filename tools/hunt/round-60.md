# Cozy Town Bug Hunt · Round 60

Tested **2026120706**, `claude/hunt-fixes` at `ac37b1ba`. Local Playwright Chromium used PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch, and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Separate player saves shared a local presence relay. Calendar dates, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 2 scuff · 1 not working.

## VERIFY

Nine rechecks on build 2026120706. PC, iPad and sideways iPhone were covered across the replays. The preceding build was used only as the traffic-light comparison.

| Prior ID | Result | What was replayed | Evidence |
| --- | --- | --- | --- |
| r55 C01 · Pet Show | Pass | With a completed Saturday show in the save, declined the invitation and tapped the stage during a teammate’s countdown. Just watch was available. 2 follow-through replays entered and left spectating while the host show stayed open. The stage wording is tracked separately below. | [Sideways iPhone](round-60/iphone-r60-find-show-repeat-watch-60-invite.jpg) · [Sideways iPhone](round-60/iphone-r60-find-show-repeat-watch-60-manual.jpg) · [Sideways iPhone](round-60/iphone-r60-find-show-repeat-watch-60-control.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-show-prompt-0.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-show-spectating-0.jpg) · [iPad](round-60/ipad-r60-verify-show-prompt-1.jpg) · [iPad](round-60/ipad-r60-verify-show-spectating-1.jpg) |
| r57 C01 · Bank sale label | Pass | 6/6 individual Market sales credited the correct coins and displayed Sold eggs (+20) or Sold milk (+10) in the Bank. | [Sideways iPhone](round-60/iphone-r60-verify-market-eggs-offer.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-market-eggs-bank.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-market-milk-offer.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-market-milk-bank.jpg) · [PC](round-60/pc-r60-verify-market-eggs-offer.jpg) · [PC](round-60/pc-r60-verify-market-eggs-bank.jpg) · [PC](round-60/pc-r60-verify-market-milk-offer.jpg) · [PC](round-60/pc-r60-verify-market-milk-bank.jpg) · [iPad](round-60/ipad-r60-verify-market-eggs-offer.jpg) |
| r57 B02 · Duck Dock sign | Pass | Both faces of the sign read Duck Dock in 3/3 shoreline/return view pairs. The printed faces use opposing normals. | [Sideways iPhone](round-60/iphone-r60-verify-dock-shore.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-dock-return.jpg) · [PC](round-60/pc-r60-verify-dock-shore.jpg) · [PC](round-60/pc-r60-verify-dock-return.jpg) · [iPad](round-60/ipad-r60-verify-dock-shore.jpg) · [iPad](round-60/ipad-r60-verify-dock-return.jpg) |
| r58 C01 · Phone weather badge | Pass | The visible badge changed without reopening in 6/6 device/weather samples. Fast initial iPad samples were repeated waiting for the ordinary live refresh. | [Sideways iPhone](round-60/iphone-r60-weather-open-before-dark.jpg) · [Sideways iPhone](round-60/iphone-r60-weather-open-snow-dark.jpg) · [Sideways iPhone](round-60/iphone-r60-weather-open-rain-dark.jpg) · [PC](round-60/pc-r60-verify-weather-snow-stable.jpg) · [PC](round-60/pc-r60-verify-weather-rain-stable.jpg) · [iPad](round-60/ipad-r60-verify-weather-snow-stable.jpg) · [iPad](round-60/ipad-r60-verify-weather-rain-stable.jpg) |
| r58 C03 · Vet benches | Pass | All 4/4 Vet bench seat endpoints offered Sit down, placed the character at the seat with the expected facing, and showed the seated state to a second player. | [iPad](round-60/ipad-r60-verify-vet-bench-0-0-seat.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-vet-bench-0-0-watch.jpg) · [iPad](round-60/ipad-r60-verify-vet-bench-0-1-seat.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-vet-bench-0-1-watch.jpg) · [iPad](round-60/ipad-r60-verify-vet-bench-1-0-seat.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-vet-bench-1-0-watch.jpg) · [iPad](round-60/ipad-r60-verify-vet-bench-1-1-seat.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-vet-bench-1-1-watch.jpg) |
| r58 C04 · Vet fee wording | Pass | The phone offered 50 a pet. Completed one two-pet check-up, which charged 100 coins and treated both pets. | [iPad](round-60/ipad-r60-vet-price-quote-light.jpg) · [iPad](round-60/ipad-r60-vet-price-confirm-exam-light.jpg) · [iPad](round-60/ipad-r60-vet-price-charged-light.jpg) · [iPad](round-60/ipad-r60-vet-price-bank-light.jpg) |
| r58 A01 · Traffic bulb materials | Pass | 4 matched cameras at two aspect ratios. Each current-view pass used only three shared bulb materials. See comparison below for the draw counts and pixel evidence. | [PC](round-60/pc-r60-bulbs-before-nearly-central-world.jpg) · [PC](round-60/pc-r60-bulbs-before-nearly-central-mask.png) · [PC](round-60/pc-r60-bulbs-before-north-corridor-world.jpg) · [PC](round-60/pc-r60-bulbs-before-north-corridor-mask.png) |
| r59 A01 · Magazine picture geometry | Pass | 635 thumbnail geometries across 3 fresh profiles all fired disposal during the thumbnail pass. After close, independently disposing the same objects left renderer.info.memory.geometries unchanged in each profile. The change in the overall counter is shown below alongside the isolated control. | [Sideways iPhone](round-60/iphone-r60-book-replay-0-seats.jpg) · [Sideways iPhone](round-60/iphone-r60-book-replay-0-swatches.jpg) · [Sideways iPhone](round-60/iphone-r60-book-replay-0-closed.jpg) · [PC](round-60/pc-r60-book-replay-1-seats.jpg) · [PC](round-60/pc-r60-book-replay-1-swatches.jpg) · [PC](round-60/pc-r60-book-replay-1-closed.jpg) · [iPad](round-60/ipad-r60-book-replay-2-seats.jpg) · [iPad](round-60/ipad-r60-book-replay-2-swatches.jpg) · [iPad](round-60/ipad-r60-book-replay-2-closed.jpg) |
| r59 C01 · Owned sofa colour | Pass | 3/3 replays selected the already owned mint copy, showed Yours, then picked up that exact sofa with Place. The rose sofa stayed in storage and no 10-coin recolour charge occurred. | [Sideways iPhone](round-60/iphone-r60-verify-sofa-0-before.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-sofa-0-owned.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-sofa-0-held.jpg) · [PC](round-60/pc-r60-verify-sofa-1-before.jpg) · [PC](round-60/pc-r60-verify-sofa-1-owned.jpg) · [PC](round-60/pc-r60-verify-sofa-1-held.jpg) · [iPad](round-60/ipad-r60-verify-sofa-2-before.jpg) · [iPad](round-60/ipad-r60-verify-sofa-2-owned.jpg) · [iPad](round-60/ipad-r60-verify-sofa-2-held.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Ash as Mafia, Pip as Townsfolk. Town won in round 3. 10/10 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (not Mafia) · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Fern voted out (Mafia!) · 👻 Round 3, night: Tony Meatball was caught · 🗳️ Round 3, vote: Ash voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-60/iphone-r60-mafia-1-Fern-result.jpg) · [iPad](round-60/ipad-r60-mafia-1-Ash-result.jpg) · [iPad](round-60/ipad-r60-mafia-1-Pip-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Detective, Ash as Doctor. Town won in round 7. 32/32 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🩺 Round 2, night: the Doctor saved someone · 🩺 Round 3, night: the Doctor saved someone · 🩺 Round 4, night: the Doctor saved someone · 🩺 Round 5, night: the Doctor saved someone · 👻 Round 6, night: Ash was caught · 🗳️ Round 6, vote: Lucky Lucia voted out (Mafia!) · 👻 Round 7, night: Mama Mozzare… was caught · 🗳️ Round 7, vote: Paulie Pasta voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-60/iphone-r60-mafia-2-Fern-result.jpg) · [iPad](round-60/ipad-r60-mafia-2-Pip-result.jpg) · [iPad](round-60/ipad-r60-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-60/ipad-r60-mafia-1-Pip-eyes.jpg) · [Sideways iPhone](round-60/iphone-r60-mafia-2-Fern-eyes.jpg) · [iPad](round-60/ipad-r60-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-60/ipad-r60-mafia-2-Ash-ghost-vote.jpg) · [Sideways iPhone](round-60/iphone-r60-mafia-1-Fern-ghost-vote.jpg) · [iPad](round-60/ipad-r60-mafia-1-Ash-night-body.jpg) · [iPad](round-60/ipad-r60-mafia-1-Ash-vote-body.jpg) · [iPad](round-60/ipad-r60-mafia-2-Ash-night-body.jpg) · [iPad](round-60/ipad-r60-mafia-2-Ash-vote-body.jpg) · [iPad](round-60/ipad-r60-mafia-2-Pip-night-body.jpg) · [iPad](round-60/ipad-r60-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-60/iphone-r60-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-60/iphone-r60-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-60/iphone-r60-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-60/iphone-r60-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Library | Used Read a book at a real shelf and tested a reading-chair sit with a separate observer. | [Sideways iPhone](round-60/iphone-r60-library-reading.jpg) · [iPad](round-60/ipad-r60-library-sit-watcher.jpg) |
| Café row | Native shop counters and date-matched menu shots. Confirmed paid wallet deltas: Bakery 14 coins, Ice Cream Shop 18 coins, Café 9 coins. | [iPad](round-60/ipad-r60-receipt-bakery-watcher.jpg) · [iPad](round-60/ipad-r60-receipt-icecream-watcher.jpg) · [Sideways iPhone](round-60/iphone-r60-receipt-bakery.jpg) · [Sideways iPhone](round-60/iphone-r60-receipt-cafe-watcher.jpg) · [Sideways iPhone](round-60/iphone-r60-receipt-icecream.jpg) · [PC](round-60/pc-r60-receipt-cafe.jpg) · [Sideways iPhone](round-60/iphone-r60-cafe-purchase.jpg) · [Sideways iPhone](round-60/iphone-r60-bakery-purchase.jpg) |
| Clothes Shop | Opened the fitting panel and returned to the normal player camera. | [Sideways iPhone](round-60/iphone-r60-dress-after-panel.jpg) · [PC](round-60/pc-r60-walk-clothes-counter-reverse-day.jpg) |
| Salon worker | Followed one client’s wish through the chair, style/colour controls and the five-star result. | [Sideways iPhone](round-60/iphone-r60-salon-review-paid.jpg) · [iPad](round-60/ipad-r60-salon-cut-dyed-watcher.jpg) · [PC](round-60/pc-r60-walk-salon-mirror-ceiling-day.jpg) |
| Fire Station | Used the bell and the pretend-slide action. Checked the truck, gear rack and pole from both ends of the bay. | [Sideways iPhone](round-60/iphone-r60-fire-bell-player.jpg) · [iPad](round-60/ipad-r60-fire-bell-watcher.jpg) · [Sideways iPhone](round-60/iphone-r60-fire-pole-ride.jpg) · [iPad](round-60/ipad-r60-fire-helmet-jump-0.jpg) · [iPad](round-60/ipad-r60-fire-helmet-jump-1.jpg) · [Sideways iPhone](round-60/iphone-r60-fire-helmet-1-0.jpg) · [Sideways iPhone](round-60/iphone-r60-fire-helmet-1-1.jpg) · [Sideways iPhone](round-60/iphone-r60-fire-helmet-1-2.jpg) · [PC](round-60/pc-r60-fire-helmet-0-0.jpg) · [PC](round-60/pc-r60-fire-helmet-0-1.jpg) · [PC](round-60/pc-r60-fire-helmet-0-2.jpg) · [PC](round-60/pc-r60-fire-helmet-jump-0.jpg) · [PC](round-60/pc-r60-fire-helmet-jump-1.jpg) |
| Bus and pier | Both clients reached Beach, then City. | [iPad](round-60/ipad-r60-bus-beach-seat.jpg) · [iPad](round-60/ipad-r60-bus-park-seat.jpg) · [Sideways iPhone](round-60/iphone-r60-bus-beach-seat.jpg) · [Sideways iPhone](round-60/iphone-r60-bus-park-seat.jpg) · [iPad](round-60/ipad-perf-r60-beach-pier-rail-low-night.jpg) · [iPad](round-60/ipad-r60-beach-pier-tip-watcher.jpg) · [Sideways iPhone](round-60/iphone-perf-r60-beach-pier-lookout-night.jpg) · [Sideways iPhone](round-60/iphone-r60-beach-pier-lookout.jpg) · [Sideways iPhone](round-60/iphone-r60-beach-pier-rail-stop.jpg) · [Sideways iPhone](round-60/iphone-r60-beach-pier-tip-player.jpg) · [PC](round-60/pc-r60-walked-beach-1.jpg) · [PC](round-60/pc-r60-walked-beach-2.jpg) · [PC](round-60/pc-r60-walk-beach-return-stop-shelter-night.jpg) |
| Club bar and darts | Opened the Back Bar menu and ordered. The Coolmath darts run ended at 58 points on both the player and watcher screens. | [Sideways iPhone](round-60/iphone-r60-bar-menu47.jpg) · [Sideways iPhone](round-60/iphone-r60-bar-order47.jpg) · [Sideways iPhone](round-60/iphone-r60-darts-coolmath-finish.jpg) · [iPad](round-60/ipad-r60-darts-coolmath-watcher.jpg) |
| Pet care, phone and dance | Petting increased Waffles’s happiness. The phone cards and home duet were exercised with a separate observer. | [Sideways iPhone](round-60/iphone-r60-pet-care-action.jpg) · [iPad](round-60/ipad-r60-phone-held-watcher-iphone.jpg) · [iPad](round-60/ipad-r60-dance-duet-active.jpg) · [iPad](round-60/ipad-r60-dance-duet-result.jpg) · [Sideways iPhone](round-60/iphone-r60-dance-duet-active.jpg) · [Sideways iPhone](round-60/iphone-r60-dance-duet-result.jpg) |
| Keyboard patrol | Walked along the Café row and the beach return-boardwalk approach with movement keys. Camera placements elsewhere were used to repeat the angle in day and night. | [PC](round-60/pc-r60-walked-city-1.jpg) · [PC](round-60/pc-r60-walked-city-2.jpg) · [PC](round-60/pc-r60-walked-beach-1.jpg) · [PC](round-60/pc-r60-walked-beach-2.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 4.7 m. The watcher saw alternating arm and leg swing, peaks of 0.44 and 0.55 radians, 3.5 cm of body-height travel, and a 1.57-radian heading change. [View](round-60/r60-side-player-iphone.webm) · [iPad](round-60/ipad-r60-r38-side-player-iphone-00.jpg) · [iPad](round-60/ipad-r60-r38-side-player-iphone-04.jpg) · [iPad](round-60/ipad-r60-r38-side-player-iphone-08.jpg) · [iPad](round-60/ipad-r60-r38-side-player-iphone-12.jpg) · [iPad](round-60/ipad-r60-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced on a second profile.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 1 | Beach, shell at (−19.00, 5.34) | Picking up the third shell points the player to the Home shop for a Shell shelf. This build has no Home shop in the phone or Map places. The shelf is in the furnisher magazine at home under Storage. Replayed on PC light and sideways iPhone dark. | [PC](round-60/pc-r60-shell-old-tip-0.jpg) · [PC](round-60/pc-r60-shell-phone-current-0.jpg) · [PC](round-60/pc-r60-shell-magazine-current-0.jpg) · [Sideways iPhone](round-60/iphone-r60-shell-old-tip-1.jpg) · [Sideways iPhone](round-60/iphone-r60-shell-phone-current-1.jpg) · [Sideways iPhone](round-60/iphone-r60-shell-magazine-current-1.jpg) |
| B01 | Scuff | 1 | Cozy Park Pet Show stage, town (−34.30, 22.85) | After finishing your own Saturday show and declining a friend’s invitation, the stage still says “See you next Saturday!” while that friend’s show is open. The same action now correctly opens the join card and Just watch works. The misleading stage text repeats on touch. | [Sideways iPhone](round-60/iphone-r60-verify-show-prompt-0.jpg) · [Sideways iPhone](round-60/iphone-r60-verify-show-spectating-0.jpg) · [iPad](round-60/ipad-r60-verify-show-prompt-1.jpg) · [iPad](round-60/ipad-r60-verify-show-spectating-1.jpg) |
| B02 | Scuff | 1 | Fire Station, fire pole at (3.80, −2.60) | The touch action prompt ends in “Pretend to slide down the fire …” on iPad and sideways iPhone. The name of the prop is clipped. The button still plays the pretend-slide effect. | [Sideways iPhone](round-60/iphone-r60-fire-pole-label-0.jpg) · [iPad](round-60/ipad-r60-fire-pole-label-1.jpg) |

## Suggested fix order

1. **C01.** Update the third-shell hint in `pickShell()` to say Home magazine → Storage → Shell shelf. [js/02-world.js:638](../../js/02-world.js#L638)
2. **B01.** Give the open peer show priority in the text from `psTargetLabel()` so the prompt agrees with `openShow()`. [js/07-designer.js:219](../../js/07-designer.js#L219)
3. **B02.** Shorten the label to “Pretend fire-pole slide” in `buildFireStation()`. [js/02-world.js:1930](../../js/02-world.js#L1930)

## Self-review

- Compared actual wallet and placement IDs for the sofa, and used a separate diagnostic disposal to distinguish magazine thumbnails from other renderer geometry.
- The known Library fixture batching and other previously filed performance findings are kept in the renderer ranking and excluded from the new-find count.
- Checked the small separation above the Fire Station lockers from multiple views. The normal player cameras did not establish a clear floating prop, so it is excluded from the find count.
- Read a book in the Library shows a rotating fact toast and awards Reading XP on cooldown. It does not open a modal card.
- The evidence includes browser-console checks. Canceled requests from closing a test tab were excluded from gameplay findings.
- Door 31 was reached by the apartments route. This round did not repeat the separate all-building stair matrix from earlier reports. [Sideways iPhone](round-60/iphone-r60-door31-player.jpg)

## Traffic-light comparison

The isolated masks show the three traffic-bulb colours only, at 540 × 304. Whole-frame counts include other town geometry and actors, so they can change with the pose and world timing.

| Profile and pose | Bulb draws · old → new | Bulb materials · old → new | Changed mask pixels | Whole frame draws · old → new | Evidence |
| --- | --- | --- | --- | --- | --- |
| PC · Nearly Central | 24 → 21 | 24 → 3 | 0 | 244 → 254 | [PC](round-60/pc-r60-bulbs-before-nearly-central-world.jpg) · [PC](round-60/pc-r60-bulbs-before-nearly-central-mask.png) · [PC](round-60/pc-r60-bulbs-after-nearly-central-world.jpg) · [PC](round-60/pc-r60-bulbs-after-nearly-central-mask.png) |
| PC · North Corridor | 27 → 21 | 27 → 3 | 0 | 313 → 271 | [PC](round-60/pc-r60-bulbs-before-north-corridor-world.jpg) · [PC](round-60/pc-r60-bulbs-before-north-corridor-mask.png) · [PC](round-60/pc-r60-bulbs-after-north-corridor-world.jpg) · [PC](round-60/pc-r60-bulbs-after-north-corridor-mask.png) |
| Sideways iPhone · Nearly Central | 24 → 21 | 24 → 3 | 0 | 268 → 280 | [Sideways iPhone](round-60/iphone-r60-bulbs-before-nearly-central-world.jpg) · [Sideways iPhone](round-60/iphone-r60-bulbs-before-nearly-central-mask.png) · [Sideways iPhone](round-60/iphone-r60-bulbs-after-nearly-central-world.jpg) · [Sideways iPhone](round-60/iphone-r60-bulbs-after-nearly-central-mask.png) |
| Sideways iPhone · North Corridor | 30 → 24 | 30 → 3 | 0 | 343 → 324 | [Sideways iPhone](round-60/iphone-r60-bulbs-before-north-corridor-world.jpg) · [Sideways iPhone](round-60/iphone-r60-bulbs-before-north-corridor-mask.png) · [Sideways iPhone](round-60/iphone-r60-bulbs-after-north-corridor-world.jpg) · [Sideways iPhone](round-60/iphone-r60-bulbs-after-north-corridor-mask.png) |

## Magazine renderer memory

Temporary geometry was tracked during each 200 px preview render. The card was closed before counting the world frame. A manual disposal pass on the same captured objects serves as the control.

| Profile | Temporary geometries disposed | World geometry before first page | After magazine close | After control disposal | Evidence |
| --- | --- | --- | --- | --- | --- |
| Sideways iPhone dark | 179 | 872 | 889 | 889 | [Sideways iPhone](round-60/iphone-r60-book-replay-0-seats.jpg) · [Sideways iPhone](round-60/iphone-r60-book-replay-0-swatches.jpg) · [Sideways iPhone](round-60/iphone-r60-book-replay-0-closed.jpg) |
| PC light | 228 | 863 | 880 | 880 | [PC](round-60/pc-r60-book-replay-1-seats.jpg) · [PC](round-60/pc-r60-book-replay-1-swatches.jpg) · [PC](round-60/pc-r60-book-replay-1-closed.jpg) |
| iPad light | 228 | 932 | 949 | 949 | [iPad](round-60/ipad-r60-book-replay-2-seats.jpg) · [iPad](round-60/ipad-r60-book-replay-2-swatches.jpg) · [iPad](round-60/ipad-r60-book-replay-2-closed.jpg) |

The follow-up classified newly drawn geometry across world and offscreen passes. After close, 0 still-live entries had also drawn in the world and 0 were offscreen-only. [Detail capture](round-60/pc-r60-verify-magazine-detail-memory.jpg)

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Bus Interior | iPad | 0.19 | 5.17 | 1 | 409,328 | 293 | 73 | [View](round-60/ipad-perf-r60-bus-interior.jpg) |
| Library West Table | PC | 0.78 | 5.12 | 4 | 20,916 | 41 | 30 | [View](round-60/pc-perf-r60-library-west-table-day.jpg) |
| Library High Shelf | PC | 1.06 | 5.65 | 6 | 11,690 | 17 | 30 | [View](round-60/pc-perf-r60-library-high-shelf-day.jpg) |
| Café Counter Plates | PC | 1.45 | 5.50 | 8 | 9,670 | 50 | 35 | [View](round-60/pc-perf-r60-cafe-counter-plates-day.jpg) |
| Clothes Racks | PC | 0.75 | 5.35 | 4 | 12,984 | 29 | 36 | [View](round-60/pc-perf-r60-clothes-racks-day.jpg) |
| Salon Product Shelf | PC | 1.55 | 5.82 | 9 | 3,552 | 13 | 36 | [View](round-60/pc-perf-r60-salon-product-shelf-day.jpg) |
| Beach Bus Stop | PC | 0.92 | 5.45 | 5 | 11,902 | 20 | 36 | [View](round-60/pc-perf-r60-beach-bus-stop-day.jpg) |
| Fire Engine Axle | PC | 1.14 | 5.28 | 6 | 2,570 | 16 | 37 | [View](round-60/pc-perf-r60-fire-engine-axle-day.jpg) |
| Club Round Table | PC | 0.7 | 5.73 | 4 | 38,972 | 396 | 53 | [View](round-60/pc-perf-r60-club-round-table-day.jpg) |
| Library Books Low | iPad | 0.95 | 5.25 | 5 | 7,064 | 14 | 29 | [View](round-60/ipad-perf-r60-library-books-low-night.jpg) |
| Café Table Edge | iPad | 1.53 | 5.87 | 9 | 8,648 | 31 | 33 | [View](round-60/ipad-perf-r60-cafe-table-edge-night.jpg) |
| Bakery Counter Corner | iPad | 1.41 | 5.68 | 8 | 7,992 | 31 | 36 | [View](round-60/ipad-perf-r60-bakery-counter-corner-night.jpg) |
| Ice Cream Glass Low | iPad | 1.5 | 5.33 | 8 | 4,146 | 27 | 38 | [View](round-60/ipad-perf-r60-icecream-glass-low-night.jpg) |
| Clothes Counter Reverse | iPad | 1.23 | 5.70 | 7 | 4,694 | 29 | 41 | [View](round-60/ipad-perf-r60-clothes-counter-reverse-night.jpg) |
| Salon Bench Reverse | iPad | 1.69 | 5.33 | 9 | 1,224 | 19 | 44 | [View](round-60/ipad-perf-r60-salon-bench-reverse-night.jpg) |
| Beach Pier Rail Low | iPad | 0.95 | 6.33 | 6 | 17,350 | 39 | 44 | [View](round-60/ipad-perf-r60-beach-pier-rail-low-night.jpg) |
| Fire Gear Back Wall | iPad | 1.52 | 5.25 | 8 | 2,030 | 12 | 45 | [View](round-60/ipad-perf-r60-fire-gear-back-wall-night.jpg) |
| Club Back Bar | iPad | 1.08 | 5.53 | 6 | 29,384 | 92 | 58 | [View](round-60/ipad-perf-r60-club-back-bar-night.jpg) |
| Library Table Aisle | Sideways iPhone | 2.7 | 5.18 | 14 | 20,802 | 14 | 31 | [View](round-60/iphone-perf-r60-library-table-aisle-night.jpg) |
| Bakery Display Shelves | Sideways iPhone | 2.46 | 5.70 | 14 | 5,030 | 14 | 33 | [View](round-60/iphone-perf-r60-bakery-display-shelves-night.jpg) |
| Ice Cream Booth | Sideways iPhone | 2.51 | 5.18 | 13 | 4,624 | 16 | 34 | [View](round-60/iphone-perf-r60-icecream-booth-night.jpg) |
| Clothes Coat Rack Close | Sideways iPhone | 1.57 | 5.73 | 9 | 3,208 | 14 | 36 | [View](round-60/iphone-perf-r60-clothes-coat-rack-close-night.jpg) |
| Salon Mirror Ceiling | Sideways iPhone | 3.36 | 5.07 | 17 | 1,506 | 13 | 38 | [View](round-60/iphone-perf-r60-salon-mirror-ceiling-night.jpg) |
| Park Bus Stop | Sideways iPhone | 0.17 | 12.00 | 2 | 293,135 | 208 | 44 | [View](round-60/iphone-perf-r60-park-bus-stop-night.jpg) |
| Beach Return Stop Shelter | Sideways iPhone | 1.08 | 5.53 | 6 | 18,304 | 28 | 46 | [View](round-60/iphone-perf-r60-beach-return-stop-shelter-night.jpg) |
| Beach Pier Lookout | Sideways iPhone | 1.68 | 5.97 | 10 | 15,126 | 33 | 46 | [View](round-60/iphone-perf-r60-beach-pier-lookout-night.jpg) |
| Fire Pole From Bay | Sideways iPhone | 3.58 | 5.03 | 18 | 1,742 | 13 | 47 | [View](round-60/iphone-perf-r60-fire-pole-from-bay-night.jpg) |
| Club Darts Lane | Sideways iPhone | 2.37 | 5.07 | 12 | 2,400 | 22 | 51 | [View](round-60/iphone-perf-r60-club-darts-lane-night.jpg) |

The largest camera sample was **Bus Interior** on iPad, with **409,328 triangles and 293 draws**. [Heaviest view](round-60/ipad-perf-r60-bus-interior.jpg)

The three slowest software-rendered samples were Park Bus Stop (Sideways iPhone, 0.17 FPS), Bus Interior (iPad, 0.19 FPS), Club Round Table (PC, 0.7 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 389,940 from city, 44,956 from hills and far trees, 18,788 from Tree Park, 14,750 from unnamed model groups. The main frustum included about 208,191 shadow-caster triangles. Its 1 glow or transparent meshes contributed about 22 triangles.

### Geometry candidates

- **Library and café row.** The Library table aisle submits two bookcase-heavy batches. Try eliminating covered book faces and tightening shelf spans, with side-on shelf checks. Keep cake, donut holes and ice cream scoop silhouettes near the glass. Trim small underside faces and use fewer round segments on lamp and furniture fittings outside close views.
- **Clothes Shop and Salon.** Rank the mannequin and avatar outfit details before further reducing the room shell. Quiet trim and small snaps are candidates for fewer vertices. Keep racks and moving styling previews independent of static mirror and counter meshes.
- **Town bus stop, beach and pier.** City batches and far scenery dominate both the cabin window and the park queue facing town. Test smaller street spans and fewer segments on far tree crowns. Test identical-pixel comparisons for buried pier joins and occluded return-stop details while preserving the scenery in the shore view.
- **Fire Station and club.** Remove concealed faces behind locker handles or within truck axles. At the Mafia table, keep regulars, head picks and animated parts separate. Check whether batching static trim can reduce draws around the table without changing the model outlines or lighting.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Bus Interior · iPad · 409,328 triangles</summary>

View `city` (-17.75, 2.78) at 08:54. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 208,191 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-60/ipad-perf-r60-bus-interior.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,284 | 1 | 9,284 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 9,032 | 1 | 9,032 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Library West Table · PC · 20,916 triangles</summary>

View `library` (-2.30, 0.57) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,816 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/pc-perf-r60-library-west-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 9,376 | 1 | 9,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,912 | 1 | 8,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / bookcase scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library High Shelf · PC · 11,690 triangles</summary>

View `library` (3.75, 2.38) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,148 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/pc-perf-r60-library-high-shelf-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 5,728 | 1 | 5,728 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 4,244 | 1 | 4,244 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ms. Page / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Page / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Page / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |
| 10 | Ms. Page / buildActors · baked mesh | 0.13 × 0.51 × 0.15 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Café Counter Plates · PC · 9,670 triangles</summary>

View `cafe` (1.48, -1.87) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,690 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/pc-perf-r60-cafe-counter-plates-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,858 | 1 | 2,858 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,194 | 1 | 2,194 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Racks · PC · 12,984 triangles</summary>

View `clothes` (-2.60, -0.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 968 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/pc-perf-r60-clothes-racks-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Product Shelf · PC · 3,552 triangles</summary>

View `salon` (-3.75, 0.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,000 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/pc-perf-r60-salon-product-shelf-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 1,784 | 1 | 1,784 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 952 | 1 | 952 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Bus Stop · PC · 11,902 triangles</summary>

View `beach` (-31.00, 1.50) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 9,410 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-60/pc-perf-r60-beach-bus-stop-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 161.50 × 23.78 × 475.39 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 160.59 × 23.41 × 473.62 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Fire Engine Axle · PC · 2,570 triangles</summary>

View `fire` (0.45, -1.37) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,940 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/pc-perf-r60-fire-engine-axle-day.jpg)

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
<summary>Club Round Table · PC · 38,972 triangles</summary>

View `mafia` (0.01, 2.27) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,632 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-60/pc-perf-r60-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Library Books Low · iPad · 7,064 triangles</summary>

View `library` (-3.98, 0.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,412 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/ipad-perf-r60-library-books-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 3,352 | 1 | 3,352 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 3,128 | 1 | 3,128 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Café Table Edge · iPad · 8,648 triangles</summary>

View `cafe` (-2.40, 0.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,366 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/ipad-perf-r60-cafe-table-edge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 3,924 | 1 | 3,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 3,140 | 1 | 3,140 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Bakery Counter Corner · iPad · 7,992 triangles</summary>

View `bakery` (2.45, 1.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/ipad-perf-r60-bakery-counter-corner-night.jpg)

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
<summary>Ice Cream Glass Low · iPad · 4,146 triangles</summary>

View `icecream` (1.80, -1.45) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,274 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/ipad-perf-r60-icecream-glass-low-night.jpg)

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
<summary>Clothes Counter Reverse · iPad · 4,694 triangles</summary>

View `clothes` (3.12, 0.15) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/ipad-perf-r60-clothes-counter-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Stitch / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Ms. Stitch / buildActors · baked mesh | 0.72 × 0.72 × 0.72 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Bench Reverse · iPad · 1,224 triangles</summary>

View `salon` (3.23, 1.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,296 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/ipad-perf-r60-salon-bench-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 48 | 1 | 48 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Beach Pier Rail Low · iPad · 17,350 triangles</summary>

View `beach` (18.40, -13.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,354 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-60/ipad-perf-r60-beach-pier-rail-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 165.20 × 23.18 × 472.12 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 164.29 × 22.81 × 470.35 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach, batch 7 · baked mesh | 37.69 × 12.38 × 17.62 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 10 · baked mesh | 40.97 × 11.40 × 17.00 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach, batch 9 · baked mesh | 32.23 × 10.58 × 17.20 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 8 · baked mesh | 26.13 × 10.73 × 15.11 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 5 · baked mesh | 25.09 × 10.21 × 16.90 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Fire Gear Back Wall · iPad · 2,030 triangles</summary>

View `fire` (-2.85, 1.08) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,632 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/ipad-perf-r60-fire-gear-back-wall-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 544 | 1 | 544 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar · iPad · 29,384 triangles</summary>

View `mafia` (8.55, 0.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,416 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-60/ipad-perf-r60-club-back-bar-night.jpg)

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
<summary>Library Table Aisle · Sideways iPhone · 20,802 triangles</summary>

View `library` (-1.10, 1.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,348 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/iphone-perf-r60-library-table-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / bookcase, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 10,396 | 1 | 10,396 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / bookcase, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 9,884 | 1 | 9,884 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / bookcase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / bookcase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery Display Shelves · Sideways iPhone · 5,030 triangles</summary>

View `bakery` (-3.56, -0.88) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,600 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/iphone-perf-r60-bakery-display-shelves-night.jpg)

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
<summary>Ice Cream Booth · Sideways iPhone · 4,624 triangles</summary>

View `icecream` (-1.65, 1.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,190 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/iphone-perf-r60-icecream-booth-night.jpg)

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
<summary>Clothes Coat Rack Close · Sideways iPhone · 3,208 triangles</summary>

View `clothes` (-3.95, -0.80) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 592 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/iphone-perf-r60-clothes-coat-rack-close-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Salon Mirror Ceiling · Sideways iPhone · 1,506 triangles</summary>

View `salon` (-3.05, -2.25) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/iphone-perf-r60-salon-mirror-ceiling-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 356 | 1 | 356 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Park Bus Stop · Sideways iPhone · 293,135 triangles</summary>

View `city` (-15.35, 1.10) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 163,657 shadow-caster triangles. 25 transparent or glow meshes with 1,726 triangles. [Screenshot](round-60/iphone-perf-r60-park-bus-stop-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,556 | 1 | 18,556 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 14,460 | 1 | 14,460 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,588 | 1 | 10,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Beach Return Stop Shelter · Sideways iPhone · 18,304 triangles</summary>

View `beach` (-24.28, 1.81) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,712 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-60/iphone-perf-r60-beach-return-stop-shelter-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 168.37 × 20.32 × 468.21 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 167.46 × 19.95 × 466.44 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,516 | 1 | 2,516 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 464 | 1 | 464 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 388 | 1 | 388 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Lookout · Sideways iPhone · 15,126 triangles</summary>

View `beach` (23.45, -14.00) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,224 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-60/iphone-perf-r60-beach-pier-lookout-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 168.37 × 20.32 × 468.21 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 167.46 × 19.95 × 466.44 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach, batch 7 · baked mesh | 38.28 × 11.43 × 15.98 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach, batch 9 · baked mesh | 32.67 × 10.56 × 16.96 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBeach, batch 5 · baked mesh | 28.17 × 10.98 × 16.32 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 316 | 1 | 316 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh outline | 0.51 × 2.28 × 2.42 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Fire Pole From Bay · Sideways iPhone · 1,742 triangles</summary>

View `fire` (-0.05, -0.90) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-60/iphone-perf-r60-fire-pole-from-bay-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 1 · baked mesh | 9.65 × 3.33 × 6.23 | 696 | 1 | 696 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 1 · baked mesh outline | 9.68 × 3.34 × 6.22 | 588 | 1 | 588 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,400 triangles</summary>

View `mafia` (8.80, -7.02) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-60/iphone-perf-r60-club-darts-lane-night.jpg)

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

## Photographer’s patrol

37 day views and 37 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Counter Corner | [Day](round-60/pc-r60-walk-bakery-counter-corner-day.jpg) | [Night](round-60/pc-r60-walk-bakery-counter-corner-night.jpg) |
| Bakery Display Shelves | [Day](round-60/pc-r60-walk-bakery-display-shelves-day.jpg) | [Night](round-60/pc-r60-walk-bakery-display-shelves-night.jpg) |
| Bakery Sidewalk | [Day](round-60/pc-r60-walk-bakery-sidewalk-day.jpg) | [Night](round-60/pc-r60-walk-bakery-sidewalk-night.jpg) |
| Beach Bus Stop | [Day](round-60/pc-r60-walk-beach-bus-stop-day.jpg) | [Night](round-60/pc-r60-walk-beach-bus-stop-night.jpg) |
| Beach Pier Lookout | [Day](round-60/pc-r60-walk-beach-pier-lookout-day.jpg) | [Night](round-60/pc-r60-walk-beach-pier-lookout-night.jpg) |
| Beach Pier Rail Low | [Day](round-60/pc-r60-walk-beach-pier-rail-low-day.jpg) | [Night](round-60/pc-r60-walk-beach-pier-rail-low-night.jpg) |
| Beach Pier Start | [Day](round-60/pc-r60-walk-beach-pier-start-day.jpg) | [Night](round-60/pc-r60-walk-beach-pier-start-night.jpg) |
| Beach Pier Underside | [Day](round-60/pc-r60-walk-beach-pier-underside-day.jpg) | [Night](round-60/pc-r60-walk-beach-pier-underside-night.jpg) |
| Beach Return Stop Shelter | [Day](round-60/pc-r60-walk-beach-return-stop-shelter-day.jpg) | [Night](round-60/pc-r60-walk-beach-return-stop-shelter-night.jpg) |
| Beach Surf Side | [Day](round-60/pc-r60-walk-beach-surf-side-day.jpg) | [Night](round-60/pc-r60-walk-beach-surf-side-night.jpg) |
| Café Counter Plates | [Day](round-60/pc-r60-walk-cafe-counter-plates-day.jpg) | [Night](round-60/pc-r60-walk-cafe-counter-plates-night.jpg) |
| Café Table Edge | [Day](round-60/pc-r60-walk-cafe-table-edge-day.jpg) | [Night](round-60/pc-r60-walk-cafe-table-edge-night.jpg) |
| Clothes Coat Rack Close | [Day](round-60/pc-r60-walk-clothes-coat-rack-close-day.jpg) | [Night](round-60/pc-r60-walk-clothes-coat-rack-close-night.jpg) |
| Clothes Counter Reverse | [Day](round-60/pc-r60-walk-clothes-counter-reverse-day.jpg) | [Night](round-60/pc-r60-walk-clothes-counter-reverse-night.jpg) |
| Clothes Folded Display | [Day](round-60/pc-r60-walk-clothes-folded-display-day.jpg) | [Night](round-60/pc-r60-walk-clothes-folded-display-night.jpg) |
| Clothes Racks | [Day](round-60/pc-r60-walk-clothes-racks-day.jpg) | [Night](round-60/pc-r60-walk-clothes-racks-night.jpg) |
| Clothes Vanity | [Day](round-60/pc-r60-walk-clothes-vanity-day.jpg) | [Night](round-60/pc-r60-walk-clothes-vanity-night.jpg) |
| Club Back Bar | [Day](round-60/pc-r60-walk-club-back-bar-day.jpg) | [Night](round-60/pc-r60-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-60/pc-r60-walk-club-darts-lane-day.jpg) | [Night](round-60/pc-r60-walk-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-60/pc-r60-walk-club-round-table-day.jpg) | [Night](round-60/pc-r60-walk-club-round-table-night.jpg) |
| Fire Ceiling | [Day](round-60/pc-r60-walk-fire-ceiling-night-day.jpg) | [Night](round-60/pc-r60-walk-fire-ceiling-night-night.jpg) |
| Fire Engine Axle | [Day](round-60/pc-r60-walk-fire-engine-axle-day.jpg) | [Night](round-60/pc-r60-walk-fire-engine-axle-night.jpg) |
| Fire Engine Grille | [Day](round-60/pc-r60-walk-fire-engine-grille-day.jpg) | [Night](round-60/pc-r60-walk-fire-engine-grille-night.jpg) |
| Fire Gear Back Wall | [Day](round-60/pc-r60-walk-fire-gear-back-wall-day.jpg) | [Night](round-60/pc-r60-walk-fire-gear-back-wall-night.jpg) |
| Fire Pole From Bay | [Day](round-60/pc-r60-walk-fire-pole-from-bay-day.jpg) | [Night](round-60/pc-r60-walk-fire-pole-from-bay-night.jpg) |
| Ice Cream Booth | [Day](round-60/pc-r60-walk-icecream-booth-day.jpg) | [Night](round-60/pc-r60-walk-icecream-booth-night.jpg) |
| Ice Cream Glass Low | [Day](round-60/pc-r60-walk-icecream-glass-low-day.jpg) | [Night](round-60/pc-r60-walk-icecream-glass-low-night.jpg) |
| Library Books Low | [Day](round-60/pc-r60-walk-library-books-low-day.jpg) | [Night](round-60/pc-r60-walk-library-books-low-night.jpg) |
| Library Entry | [Day](round-60/pc-r60-walk-library-entry-day.jpg) | [Night](round-60/pc-r60-walk-library-entry-night.jpg) |
| Library High Shelf | [Day](round-60/pc-r60-walk-library-high-shelf-day.jpg) | [Night](round-60/pc-r60-walk-library-high-shelf-night.jpg) |
| Library Table Aisle | [Day](round-60/pc-r60-walk-library-table-aisle-day.jpg) | [Night](round-60/pc-r60-walk-library-table-aisle-night.jpg) |
| Library West Table | [Day](round-60/pc-r60-walk-library-west-table-day.jpg) | [Night](round-60/pc-r60-walk-library-west-table-night.jpg) |
| Park Bus Stop | [Day](round-60/pc-r60-walk-park-bus-stop-day.jpg) | [Night](round-60/pc-r60-walk-park-bus-stop-night.jpg) |
| Salon Bench Reverse | [Day](round-60/pc-r60-walk-salon-bench-reverse-day.jpg) | [Night](round-60/pc-r60-walk-salon-bench-reverse-night.jpg) |
| Salon Counter Low | [Day](round-60/pc-r60-walk-salon-counter-low-day.jpg) | [Night](round-60/pc-r60-walk-salon-counter-low-night.jpg) |
| Salon Mirror Ceiling | [Day](round-60/pc-r60-walk-salon-mirror-ceiling-day.jpg) | [Night](round-60/pc-r60-walk-salon-mirror-ceiling-night.jpg) |
| Salon Product Shelf | [Day](round-60/pc-r60-walk-salon-product-shelf-day.jpg) | [Night](round-60/pc-r60-walk-salon-product-shelf-night.jpg) |
