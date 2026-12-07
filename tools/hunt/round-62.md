# Cozy Town Bug Hunt · Round 62

Tested **2026120709**, `claude/hunt-fixes` at `c77a459f`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Separate player saves shared a local presence relay. Calendar dates, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 1 scuff · 2 not working.

## VERIFY

The multiplayer show replay, claw-limit controls and stage colour comparison ran first. Save setup supplied eligibility, endpoints and the nine- and ten-prize starting totals. The taps used the game controls.

| Round 61 ID | Result | What was replayed | Evidence |
| --- | --- | --- | --- |
| B01 · Pet Show prompt | Pass | 2/2 touch layouts fit “Join or watch the Pet Show”. Sideways iPhone 274 px available and 274 px used, iPad 274 px available and 274 px used. Entered a friend’s countdown with Just watch and used Leave while the host remained in the show. | [Sideways iPhone](round-62/iphone-r62-verify-show-prompt-0.jpg) · [Sideways iPhone](round-62/iphone-r62-verify-show-spectating-0.jpg) · [iPad](round-62/ipad-r62-verify-show-prompt-1.jpg) · [iPad](round-62/ipad-r62-verify-show-spectating-1.jpg) |
| B02 · Claw prize limit | Pass | 2/2 new setups named the player’s own 10 prizes. The tray held 14 capsules, the nearby friend could play, and the nine-prize control still had Play. | [Sideways iPhone](round-62/iphone-r62-claw-cap-full-tray-0.jpg) · [Sideways iPhone](round-62/iphone-r62-claw-cap-empty-card-0.jpg) · [PC](round-62/pc-r62-claw-cap-friend-can-play-0.jpg) · [Sideways iPhone](round-62/iphone-r62-claw-cap-nine-control-0.jpg) · [iPad](round-62/ipad-r62-claw-cap-full-tray-1.jpg) · [iPad](round-62/ipad-r62-claw-cap-empty-card-1.jpg) · [Sideways iPhone](round-62/iphone-r62-claw-cap-friend-can-play-1.jpg) · [iPad](round-62/ipad-r62-claw-cap-nine-control-1.jpg) |
| B03 · Pet Show accessory colours | Pass | 2/2 matched comparisons from build 2026120707 to 2026120709. Biscuit and Bubbles have coloured party hats and Noodle has a pink bow. All three stage accessories retained both vertex-colour attributes after the fix. Screens use the same camera at (−34.30, 22.85). | [PC](round-62/pc-r62-show-hats-before-frame.png) · [PC](round-62/pc-r62-show-hats-before.jpg) · [PC](round-62/pc-r62-show-hats-after-frame.png) · [PC](round-62/pc-r62-show-hats-after.jpg) · [iPad](round-62/ipad-r62-show-hats-before-frame.png) · [iPad](round-62/ipad-r62-show-hats-before.jpg) · [iPad](round-62/ipad-r62-show-hats-after-frame.png) · [iPad](round-62/ipad-r62-show-hats-after.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Town won in round 3. 6/6 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🩺 Round 2, night: the Doctor saved someone · 🗳️ Round 2, vote: Pip voted out (Mafia!) · 👻 Round 3, night: Mama Mozzare… was caught · 🗳️ Round 3, vote: Fern voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-62/iphone-r62-mafia-1-Fern-result.jpg) · [iPad](round-62/ipad-r62-mafia-1-Pip-result.jpg) · [iPad](round-62/ipad-r62-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 3. 12/12 logged body taps selected their targets. 👻 Round 1, night: Mama Mozzare… was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (Mafia!) · 👻 Round 2, night: Fern was caught · 👻 Round 3, night: Ash was caught · 🗳️ Round 3, vote: Gina Gelato voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-62/iphone-r62-mafia-2-Fern-result.jpg) · [iPad](round-62/ipad-r62-mafia-2-Pip-result.jpg) · [iPad](round-62/ipad-r62-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🔍 Detective · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Night | Doctor | No | 🩺 Doctor · ⚖️ The verdict |
| Night | Detective | No | 🔍 Detective · ⚖️ The verdict |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-62/ipad-r62-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-62/iphone-r62-mafia-2-Fern-eyes.jpg) · [iPad](round-62/ipad-r62-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-62/ipad-r62-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-62/ipad-r62-mafia-2-Ash-ghost-vote.jpg) · [Sideways iPhone](round-62/iphone-r62-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-62/ipad-r62-mafia-1-Pip-night-body.jpg) · [iPad](round-62/ipad-r62-mafia-1-Pip-vote-body.jpg) · [iPad](round-62/ipad-r62-mafia-2-Ash-night-body.jpg) · [iPad](round-62/ipad-r62-mafia-2-Ash-vote-body.jpg) · [iPad](round-62/ipad-r62-mafia-2-Pip-night-body.jpg) · [iPad](round-62/ipad-r62-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-62/iphone-r62-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-62/iphone-r62-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-62/iphone-r62-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-62/iphone-r62-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Post and Bank | Checked the home mailbox through its live action. It paid 20 coins and the Bank showed the credit. Checking again the same day paid nothing. The watcher stayed by the lane. Also sold eggs and milk individually and checked their distinct Bank lines. | [iPad](round-62/ipad-perf-r62-post-mailbox-low-night.jpg) · [iPad](round-62/ipad-r62-post-mailbox-watcher.jpg) · [Sideways iPhone](round-62/iphone-r62-post-mailbox-already-read.jpg) · [Sideways iPhone](round-62/iphone-r62-post-mailbox-open.jpg) · [Sideways iPhone](round-62/iphone-r62-post-mailbox-reward.jpg) · [PC](round-62/pc-perf-r62-post-mailbox-side-day.jpg) · [Sideways iPhone](round-62/iphone-r62-bank-after-mailbox.jpg) · [Sideways iPhone](round-62/iphone-r62-verify-market-eggs-bank.jpg) · [Sideways iPhone](round-62/iphone-r62-verify-market-milk-bank.jpg) · [Sideways iPhone](round-62/iphone-r62-bank-postcard-reload-1.jpg) · [PC](round-62/pc-r62-bank-postcard-reload-0.jpg) |
| Bakery and Ice Cream Shop | Bought a 6-coin croissant, 8-coin bread, a 12-coin ice cream and a 6-coin ice pop from the live counter menus. Compared both glass cases, pastry shelves, boards and watcher views. | [iPad](round-62/ipad-r62-receipt-bakery-watcher.jpg) · [Sideways iPhone](round-62/iphone-r62-receipt-bakery.jpg) · [iPad](round-62/ipad-r62-receipt-icecream-watcher.jpg) · [Sideways iPhone](round-62/iphone-r62-receipt-icecream.jpg) · [PC](round-62/pc-r62-walked-bakery-1.jpg) · [PC](round-62/pc-r62-walked-bakery-2.jpg) |
| Duck Pond | Walked along the bank, then fed the ducks using the action button with a friend watching on iPad. Three ducks received a feed goal. Also looked from the bench, reeds and stone edge. | [iPad](round-62/ipad-r62-pond-feed-watcher.jpg) · [Sideways iPhone](round-62/iphone-r62-pond-feed.jpg) · [PC](round-62/pc-r62-walked-pond-1.jpg) · [PC](round-62/pc-r62-walked-pond-2.jpg) |
| Tree Park zip-lines | Used the ride prompt and watched from outside on Easy, Medium, Hard. Checked the launch, cable and dismount from both profiles. | [iPad](round-62/ipad-r62-zip-watch-easy-early-light.jpg) · [iPad](round-62/ipad-r62-zip-watch-hard-early-light.jpg) · [iPad](round-62/ipad-r62-zip-watch-medium-early-light.jpg) · [iPad](round-62/ipad-r62-zip-watch-easy-landed-light.jpg) · [iPad](round-62/ipad-r62-zip-watch-hard-landed-light.jpg) · [iPad](round-62/ipad-r62-zip-watch-medium-landed-light.jpg) · [Sideways iPhone](round-62/iphone-r62-zip-player-easy-landed-dark.jpg) · [Sideways iPhone](round-62/iphone-r62-zip-player-hard-landed-dark.jpg) · [Sideways iPhone](round-62/iphone-r62-zip-player-medium-landed-dark.jpg) |
| Winter home garden | Used the garden bed actions through planting, watering and harvest. Checked both sides of the yard and its fence with a watcher. | [iPad](round-62/ipad-perf-r62-garden-rear-beds-night.jpg) · [iPad](round-62/ipad-r62-garden-watcher.jpg) · [Sideways iPhone](round-62/iphone-perf-r62-garden-plot-edge-night.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-harvested.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-plant-0.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-plant-1.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-plant-2.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-ripe-three.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-water-0.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-water-1.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-water-2.jpg) · [Sideways iPhone](round-62/iphone-r62-garden-winter-seed-box.jpg) · [PC](round-62/pc-perf-r62-garden-front-beds-day.jpg) |
| Home floor 2 | The camera looked toward the landing window on the last steps, turned into the lit landing, and reached the open room on PC, iPad. Checked the window, stair opening and far corner. Tested a valid placement through the magazine. | [iPad](round-62/ipad-r62-home-stairs-open-landing-20.jpg) · [iPad](round-62/ipad-r62-home-stairs-open-landing-30.jpg) · [PC](round-62/pc-r62-home-stairs-open-landing-21.jpg) · [PC](round-62/pc-r62-home-stairs-open-landing-31.jpg) · [iPad](round-62/ipad-r62-home-stairs-arrival-11.jpg) · [iPad](round-62/ipad-r62-home-stairs-before-turn-20.jpg) · [iPad](round-62/ipad-r62-home-stairs-before-turn-30.jpg) · [iPad](round-62/ipad-r62-home-stairs-last-steps-11.jpg) · [iPad](round-62/ipad-r62-home-stairs-top-11.jpg) · [Sideways iPhone](round-62/iphone-r62-home-stairs-last-steps-12.jpg) · [Sideways iPhone](round-62/iphone-r62-home-stairs-top-12.jpg) · [PC](round-62/pc-r62-home-stairs-arrival-10.jpg) · [PC](round-62/pc-r62-home-stairs-before-turn-21.jpg) · [PC](round-62/pc-r62-home-stairs-before-turn-31.jpg) · [PC](round-62/pc-r62-home-stairs-last-steps-10.jpg) · [PC](round-62/pc-r62-home-stairs-top-10.jpg) |
| Club bar and darts | Used the Back Bar menu and played the Coolmath darts round with the watcher outside. | [Sideways iPhone](round-62/iphone-r62-bar-menu47.jpg) · [Sideways iPhone](round-62/iphone-r62-bar-order47.jpg) · [Sideways iPhone](round-62/iphone-r62-darts-coolmath-finish.jpg) · [iPad](round-62/ipad-r62-darts-coolmath-watcher.jpg) |
| Pets, phone and dance | Played a pet-care action, opened the phone apps and reached the home duet result on player and partner screens. | [Sideways iPhone](round-62/iphone-r62-pet-care-action.jpg) · [iPad](round-62/ipad-r62-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-62/iphone-r62-phone-map-iphone.jpg) · [iPad](round-62/ipad-r62-dance-duet-active.jpg) · [iPad](round-62/ipad-r62-dance-duet-result.jpg) · [Sideways iPhone](round-62/iphone-r62-dance-duet-active.jpg) · [Sideways iPhone](round-62/iphone-r62-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 4.7 m. The watcher saw alternating arm and leg swing, peaks of 0.43 and 0.54 radians, 3.0 cm of body-height travel, and a 1.57-radian heading change. [View](round-62/r62-side-player-iphone.webm) · [iPad](round-62/ipad-r62-r38-side-player-iphone-00.jpg) · [iPad](round-62/ipad-r62-r38-side-player-iphone-04.jpg) · [iPad](round-62/ipad-r62-r38-side-player-iphone-08.jpg) · [iPad](round-62/ipad-r62-r38-side-player-iphone-12.jpg) · [iPad](round-62/ipad-r62-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 3 | Home floor 2 · magazine → Seats → Sofa → Place at player (0.00, 42.40) including the storey offset | The sofa preview is valid and the bar offers a green Place button and a Cancel button. On iPad, PC, Sideways iPhone, clicking or tapping either button passes through to the movement layer. The item stays in preview after both actions. | [iPad](round-62/ipad-r62-deco-place-ready-30.jpg) · [iPad](round-62/ipad-r62-deco-place-tap-30.jpg) · [iPad](round-62/ipad-r62-deco-cancel-tap-30.jpg) · [PC](round-62/pc-r62-deco-place-ready-31.jpg) · [PC](round-62/pc-r62-deco-place-tap-31.jpg) · [PC](round-62/pc-r62-deco-cancel-tap-31.jpg) · [Sideways iPhone](round-62/iphone-r62-deco-place-ready-32.jpg) · [Sideways iPhone](round-62/iphone-r62-deco-place-tap-32.jpg) · [Sideways iPhone](round-62/iphone-r62-deco-cancel-tap-32.jpg) |
| B01 | Scuff | 1 | Home floor 2, player at (0.00, 42.40) including the storey offset, then Cozy Home → My room plan | Open My room plan while standing on the second floor with a sofa placed there. The plan and Placed in my room list show the ground-floor armchair only. Reopening downstairs gives the same page. The sofa is visible in the second-floor room. | [iPad](round-62/ipad-r62-sofa-upstairs-fixture-30.jpg) · [iPad](round-62/ipad-r62-plan-from-upstairs-30.jpg) · [iPad](round-62/ipad-r62-plan-from-downstairs-30.jpg) · [PC](round-62/pc-r62-sofa-upstairs-fixture-31.jpg) · [PC](round-62/pc-r62-plan-from-upstairs-31.jpg) · [PC](round-62/pc-r62-plan-from-downstairs-31.jpg) · [Sideways iPhone](round-62/iphone-r62-sofa-upstairs-fixture-32.jpg) · [Sideways iPhone](round-62/iphone-r62-plan-from-upstairs-32.jpg) · [Sideways iPhone](round-62/iphone-r62-plan-from-downstairs-32.jpg) |
| C02 | Not working | 1 | Home floor 2, Cozy Home → Seats → Sofa, then Phone → Bank | Pay 10 coins to recolour an owned sofa. The new colour is saved, but the Bank records “My House”. There is no furniture or colour description on the debit. The mailbox and egg and milk sales have their own distinct labels in the same Bank. | [iPad](round-62/ipad-r62-sofa-dye-paid-30.jpg) · [iPad](round-62/ipad-r62-bank-sofa-recolour-30.jpg) · [PC](round-62/pc-r62-sofa-dye-paid-0.jpg) · [PC](round-62/pc-r62-bank-sofa-recolour-0.jpg) · [Sideways iPhone](round-62/iphone-r62-sofa-dye-paid-32.jpg) · [Sideways iPhone](round-62/iphone-r62-bank-sofa-recolour-32.jpg) |

## Suggested fix order

1. **C01.** Restore pointer events on `.mgb` buttons in the home decorating bar. `#hud` disables pointer events and the magazine bar buttons inherit that setting. Check Place, Cancel, Done and the other bar actions using native touch. [css/style-1.css](../../css/style-1.css#L2225)
2. **C02.** Use the existing “New colour” reason for both magazine recolour actions. `mrecolu` and `mrecol` fall through `uiphWhyAct()`. [js/08-hud.js](../../js/08-hud.js#L630) [js/04-panels.js](../../js/04-panels.js#L640)
3. **B01.** Show which storey the plan covers, or let the player choose one. `magPlan()` currently filters to floor 1 on every storey. [js/04-panels.js](../../js/04-panels.js#L531)

## Self-review

- Checked actual wallet and item changes alongside screenshots. A second mailbox check gave no money. The postcard reward and its Bank line persisted after an ordinary page reload. The Bank displayed the egg and milk credit reasons.
- The local map lists no separate Bank or Post Office room. The corresponding tests used Phone → Bank and the Friends Lane home mailbox.
- The six profiles share a local presence relay. The renderer timings use software rendering. The ranked draw lists and timing counters come from the game renderer.
- The Hard tower view still submits 895,448 triangles. Round 13 A02 already tracked this camera looking back over town, so it remains in the lag table without adding a new finding. The Easy landing is another angle with heavy city submission. The count also excludes the known claw-watcher mismatch.
- The first scripted stair replay stopped before the fade completed. A repeat with the walk timer running reached the landing.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Post Mailbox Side | PC | 0.8 | 5.02 | 4 | 114,070 | 87 | 31 | [View](round-62/pc-perf-r62-post-mailbox-side-day.jpg) |
| Bank Phone Fountain | PC | 0.82 | 6.10 | 5 | 297,457 | 266 | 33 | [View](round-62/pc-perf-r62-bank-phone-fountain-day.jpg) |
| Bakery Case Corner | PC | 1.92 | 5.20 | 10 | 7,992 | 31 | 36 | [View](round-62/pc-perf-r62-bakery-case-corner-day.jpg) |
| Bakery Board | PC | 2.68 | 5.23 | 14 | 4,480 | 27 | 36 | [View](round-62/pc-perf-r62-bakery-board-day.jpg) |
| Ice Cream Case Low | PC | 2.02 | 5.95 | 12 | 6,844 | 41 | 39 | [View](round-62/pc-perf-r62-icecream-case-low-day.jpg) |
| Small Duck Pond North Bank | PC | 0.8 | 6.22 | 5 | 168,983 | 117 | 40 | [View](round-62/pc-perf-r62-small-duck-pond-north-bank-day.jpg) |
| Tree Gate | PC | 1.09 | 5.50 | 6 | 63,713 | 34 | 43 | [View](round-62/pc-perf-r62-tree-gate-day.jpg) |
| Tree Zip Start Easy | PC | 1.32 | 5.32 | 7 | 54,024 | 17 | 43 | [View](round-62/pc-perf-r62-tree-zip-start-easy-day.jpg) |
| Garden Front Beds | PC | 0.74 | 5.43 | 4 | 121,786 | 72 | 43 | [View](round-62/pc-perf-r62-garden-front-beds-day.jpg) |
| Home Floor2 Entry | PC | 2.38 | 5.03 | 12 | 3,628 | 11 | 45 | [View](round-62/pc-perf-r62-home-floor2-entry-day.jpg) |
| Club Round Table | PC | 0.71 | 5.60 | 4 | 40,848 | 422 | 61 | [View](round-62/pc-perf-r62-club-round-table-day.jpg) |
| Post Mailbox Low | iPad | 0.32 | 9.52 | 3 | 298,229 | 171 | 37 | [View](round-62/ipad-perf-r62-post-mailbox-low-night.jpg) |
| Bank Phone Street | iPad | 0.51 | 5.92 | 3 | 293,722 | 186 | 54 | [View](round-62/ipad-perf-r62-bank-phone-street-night.jpg) |
| Bakery Glass Backside | iPad | 1.17 | 5.15 | 6 | 7,152 | 30 | 57 | [View](round-62/ipad-perf-r62-bakery-glass-backside-night.jpg) |
| Ice Cream Glass Pink End | iPad | 1.9 | 5.27 | 10 | 4,172 | 29 | 60 | [View](round-62/ipad-perf-r62-icecream-glass-pink-end-night.jpg) |
| Duck Pond Reed Line | iPad | 0.84 | 5.95 | 5 | 150,969 | 71 | 63 | [View](round-62/ipad-perf-r62-duck-pond-reed-line-night.jpg) |
| Tree Zip Start Medium | iPad | 1.79 | 5.02 | 9 | 53,712 | 17 | 63 | [View](round-62/ipad-perf-r62-tree-zip-start-medium-night.jpg) |
| Tree Zip Landing Easy | iPad | 0.24 | 12.28 | 3 | 839,170 | 601 | 83 | [View](round-62/ipad-perf-r62-tree-zip-landing-easy-night.jpg) |
| Garden Rear Beds | iPad | 0.82 | 6.08 | 5 | 125,014 | 80 | 83 | [View](round-62/ipad-perf-r62-garden-rear-beds-night.jpg) |
| Home Floor2 Stair Hole | iPad | 0.71 | 5.67 | 4 | 3,790 | 21 | 89 | [View](round-62/ipad-perf-r62-home-floor2-stair-hole-night.jpg) |
| Club Back Bar | iPad | 0.97 | 5.15 | 5 | 29,316 | 86 | 102 | [View](round-62/ipad-perf-r62-club-back-bar-night.jpg) |
| Post Lane Reverse | Sideways iPhone | 0.23 | 8.70 | 2 | 651,872 | 499 | 65 | [View](round-62/iphone-perf-r62-post-lane-reverse-night.jpg) |
| Bank Phone Fountain | Sideways iPhone | 0.69 | 5.80 | 4 | 325,959 | 249 | 71 | [View](round-62/iphone-perf-r62-bank-phone-fountain-night.jpg) |
| Bakery Shelf Oblique | Sideways iPhone | 5.51 | 5.08 | 28 | 2,600 | 14 | 72 | [View](round-62/iphone-perf-r62-bakery-shelf-oblique-night.jpg) |
| Ice Cream Tables | Sideways iPhone | 4.05 | 5.18 | 21 | 5,016 | 17 | 75 | [View](round-62/iphone-perf-r62-icecream-tables-night.jpg) |
| Small Duck Pond West Bench | Sideways iPhone | 0.33 | 6.02 | 2 | 291,394 | 185 | 75 | [View](round-62/iphone-perf-r62-small-duck-pond-west-bench-night.jpg) |
| Tree Zip Tower Hard | Sideways iPhone | 0.18 | 5.50 | 1 | 895,448 | 631 | 80 | [View](round-62/iphone-perf-r62-tree-zip-tower-hard-night.jpg) |
| Tree Zip Landing Hard | Sideways iPhone | 3.11 | 5.15 | 16 | 39,018 | 20 | 80 | [View](round-62/iphone-perf-r62-tree-zip-landing-hard-night.jpg) |
| Garden Plot Edge | Sideways iPhone | 1.14 | 5.27 | 6 | 134,804 | 85 | 80 | [View](round-62/iphone-perf-r62-garden-plot-edge-night.jpg) |
| Home Floor2 Window | Sideways iPhone | 4.9 | 5.10 | 25 | 3,640 | 12 | 82 | [View](round-62/iphone-perf-r62-home-floor2-window-night.jpg) |
| Club Darts Lane | Sideways iPhone | 4.07 | 5.40 | 22 | 2,388 | 21 | 86 | [View](round-62/iphone-perf-r62-club-darts-lane-night.jpg) |

The largest camera sample was **Tree Zip Tower Hard** on Sideways iPhone, with **895,448 triangles and 631 draws**. [Heaviest view](round-62/iphone-perf-r62-tree-zip-tower-hard-night.jpg)

The three slowest software-rendered samples were Tree Zip Tower Hard (Sideways iPhone, 0.18 FPS), Post Lane Reverse (Sideways iPhone, 0.23 FPS), Tree Zip Landing Easy (iPad, 0.24 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 764,869 from city, 49,660 from hills and far trees, 28,730 from farm static, 25,413 from holiday decorations and Santa. The main frustum included about 405,761 shadow-caster triangles. Its 27 glow or transparent meshes contributed about 1,750 triangles.

### Geometry candidates

- **Bank and Friends Lane.** Test smaller view bounds for far street spans behind opaque structures and trim interior faces of outside walls. Keep visible windows, paths and their shadows in the comparison.
- **Bakery and Ice Cream.** Try fewer segments on the underside of tiny pastries, scoops and knobs. Delete faces inside shelf joins and batch same-material static props by shelf, keeping the transparent case separate.
- **Duck Pond and Tree Park.** Batch static planks by crossing section and test simpler cross-sections on distant reeds, tree trunks and caps. Keep cable, handle and landing silhouettes and their shadows.
- **Garden, upstairs and club.** Hide lower-storey items only when the stair opening fully hides them. Compare fewer segments on hidden pot bottoms, planters and furniture hardware. Keep cropped geometry out of the ankle and eye-level views before accepting any change.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Post Mailbox Side · PC · 114,070 triangles</summary>

View `city` (-108.20, -6.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 40,574 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-post-mailbox-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 17,810 | 1 | 17,810 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 6,439 | 1 | 6,439 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bank Phone Fountain · PC · 297,457 triangles</summary>

View `city` (-20.20, 12.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 145,281 shadow-caster triangles. 18 transparent or glow meshes with 882 triangles. [Screenshot](round-62/pc-perf-r62-bank-phone-fountain-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,171 | 1 | 17,171 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,171 | 1 | 17,171 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,094 | 1 | 16,094 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,972 | 1 | 13,972 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 9,942 | 1 | 9,942 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 9,938 | 1 | 9,938 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bakery Case Corner · PC · 7,992 triangles</summary>

View `bakery` (2.45, 1.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-bakery-case-corner-day.jpg)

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
<summary>Bakery Board · PC · 4,480 triangles</summary>

View `bakery` (2.42, -0.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,104 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-bakery-board-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,848 | 1 | 1,848 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 720 | 1 | 720 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Ice Cream Case Low · PC · 6,844 triangles</summary>

View `icecream` (1.80, -1.45) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,682 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-icecream-case-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / glassCase scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 966 | 1 | 966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / glassCase, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildIceCream / glassCase, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Small Duck Pond North Bank · PC · 168,983 triangles</summary>

View `city` (36.10, -33.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 112,335 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-small-duck-pond-north-bank-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,580 | 1 | 8,580 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 8,516 | 1 | 8,516 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,196 | 1 | 8,196 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,196 | 1 | 8,196 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 7,482 | 1 | 7,482 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Gate · PC · 63,713 triangles</summary>

View `city` (91.72, -38.20) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,938 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-tree-gate-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,246 | 1 | 10,246 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 43 · baked mesh | 26.29 × 9.05 × 78.17 | 1,776 | 1 | 1,776 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Tree Zip Start Easy · PC · 54,024 triangles</summary>

View `city` (124.67, -36.92) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-tree-zip-start-easy-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,390 | 1 | 9,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 4,416 | 1 | 4,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 218 | 1 | 218 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Garden Front Beds · PC · 121,786 triangles</summary>

View `city` (-112.30, -19.58) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 37,738 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-garden-front-beds-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,052 | 1 | 5,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Floor2 Entry · PC · 3,628 triangles</summary>

View `home` (-3.45, 40.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 60 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/pc-perf-r62-home-floor2-entry-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | houseFloors / buildFurn, batch 3 · Plane | 12.00 × 10.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Club Round Table · PC · 40,848 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,608 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-62/pc-perf-r62-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Post Mailbox Low · iPad · 298,229 triangles</summary>

View `city` (-110.20, -6.32) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 208,867 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-62/ipad-perf-r62-post-mailbox-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 8,004 | 1 | 8,004 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 7,552 | 1 | 7,552 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bank Phone Street · iPad · 293,722 triangles</summary>

View `city` (-5.30, -4.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 185,701 shadow-caster triangles. 10 transparent or glow meshes with 910 triangles. [Screenshot](round-62/ipad-perf-r62-bank-phone-street-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 9,032 | 1 | 9,032 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bakery Glass Backside · iPad · 7,152 triangles</summary>

View `bakery` (2.92, -2.16) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,232 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/ipad-perf-r62-bakery-glass-backside-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,120 | 1 | 3,120 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,992 | 1 | 1,992 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Ice Cream Glass Pink End · iPad · 4,172 triangles</summary>

View `icecream` (-3.98, -1.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/ipad-perf-r62-icecream-glass-pink-end-night.jpg)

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
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Duck Pond Reed Line · iPad · 150,969 triangles</summary>

View `city` (34.60, -33.95) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 114,849 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-62/ipad-perf-r62-duck-pond-reed-line-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,064 | 1 | 9,064 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,064 | 1 | 9,064 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 8,786 | 1 | 8,786 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,682 | 1 | 8,682 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,196 | 1 | 7,196 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 18.00 × 5.42 × 15.77 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Zip Start Medium · iPad · 53,712 triangles</summary>

View `city` (130.07, -43.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,844 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/ipad-perf-r62-tree-zip-start-medium-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 16,672 | 1 | 16,672 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,390 | 1 | 9,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 4,416 | 1 | 4,416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Zip Landing Easy · iPad · 839,170 triangles</summary>

View `city` (140.34, -35.48) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 393,575 shadow-caster triangles. 27 transparent or glow meshes with 1,750 triangles. [Screenshot](round-62/ipad-perf-r62-tree-zip-landing-easy-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Garden Rear Beds · iPad · 125,014 triangles</summary>

View `city` (-108.55, -26.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 19,528 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-62/ipad-perf-r62-garden-rear-beds-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 4,292 | 1 | 4,292 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 26 · baked mesh | 10.20 × 13.06 × 8.80 | 4,040 | 1 | 4,040 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Floor2 Stair Hole · iPad · 3,790 triangles</summary>

View `home` (-2.20, 37.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/ipad-perf-r62-home-floor2-stair-hole-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar · iPad · 29,316 triangles</summary>

View `mafia` (8.55, 0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,608 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-62/ipad-perf-r62-club-back-bar-night.jpg)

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
<summary>Post Lane Reverse · Sideways iPhone · 651,872 triangles</summary>

View `city` (-111.15, -7.35) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 347,853 shadow-caster triangles. 28 transparent or glow meshes with 1,674 triangles. [Screenshot](round-62/iphone-perf-r62-post-lane-reverse-night.jpg)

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
<summary>Bank Phone Fountain · Sideways iPhone · 325,959 triangles</summary>

View `city` (-20.20, 12.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 154,323 shadow-caster triangles. 23 transparent or glow meshes with 1,732 triangles. [Screenshot](round-62/iphone-perf-r62-bank-phone-fountain-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,094 | 1 | 16,094 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,972 | 1 | 13,972 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 10,360 | 1 | 10,360 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,196 | 1 | 10,196 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bakery Shelf Oblique · Sideways iPhone · 2,600 triangles</summary>

View `bakery` (-3.85, 0.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,728 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/iphone-perf-r62-bakery-shelf-oblique-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / glassCase, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildBakery / glassCase, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,008 | 1 | 1,008 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Ice Cream Tables · Sideways iPhone · 5,016 triangles</summary>

View `icecream` (3.20, 2.74) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,894 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/iphone-perf-r62-icecream-tables-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / glassCase, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,774 | 1 | 2,774 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / glassCase, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,590 | 1 | 1,590 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Small Duck Pond West Bench · Sideways iPhone · 291,394 triangles</summary>

View `city` (31.10, -38.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 155,299 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-62/iphone-perf-r62-small-duck-pond-west-bench-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 15,706 | 1 | 15,706 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 15,706 | 1 | 15,706 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 10.24 × 42.43 | 8,102 | 1 | 8,102 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Tree Zip Tower Hard · Sideways iPhone · 895,448 triangles</summary>

View `city` (130.22, -54.32) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 405,761 shadow-caster triangles. 27 transparent or glow meshes with 1,750 triangles. [Screenshot](round-62/iphone-perf-r62-tree-zip-tower-hard-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 21,134 | 1 | 21,134 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 21,134 | 1 | 21,134 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Tree Zip Landing Hard · Sideways iPhone · 39,018 triangles</summary>

View `city` (123.99, -48.83) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 11,692 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/iphone-perf-r62-tree-zip-landing-hard-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,158 | 1 | 10,158 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,158 | 1 | 10,158 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 6,106 | 1 | 6,106 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 3,812 | 1 | 3,812 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 43 · baked mesh | 24.71 × 8.87 × 28.83 | 702 | 1 | 702 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 590 | 1 | 590 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Garden Plot Edge · Sideways iPhone · 134,804 triangles</summary>

View `city` (-110.00, -20.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 37,906 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-62/iphone-perf-r62-garden-plot-edge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 11,974 | 1 | 11,974 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 4,738 | 1 | 4,738 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Home Floor2 Window · Sideways iPhone · 3,640 triangles</summary>

View `home` (2.12, 39.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-62/iphone-perf-r62-home-floor2-window-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,388 triangles</summary>

View `mafia` (8.80, -7.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-62/iphone-perf-r62-club-darts-lane-night.jpg)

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

43 day views and 43 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Board | [Day](round-62/pc-r62-walk-bakery-board-day.jpg) | [Night](round-62/pc-r62-walk-bakery-board-night.jpg) |
| Bakery Case Corner | [Day](round-62/pc-r62-walk-bakery-case-corner-day.jpg) | [Night](round-62/pc-r62-walk-bakery-case-corner-night.jpg) |
| Bakery Case Low | [Day](round-62/pc-r62-walk-bakery-case-low-day.jpg) | [Night](round-62/pc-r62-walk-bakery-case-low-night.jpg) |
| Bakery Glass Backside | [Day](round-62/pc-r62-walk-bakery-glass-backside-day.jpg) | [Night](round-62/pc-r62-walk-bakery-glass-backside-night.jpg) |
| Bakery Shelf Oblique | [Day](round-62/pc-r62-walk-bakery-shelf-oblique-day.jpg) | [Night](round-62/pc-r62-walk-bakery-shelf-oblique-night.jpg) |
| Bakery Shop Front | [Day](round-62/pc-r62-walk-bakery-shop-front-day.jpg) | [Night](round-62/pc-r62-walk-bakery-shop-front-night.jpg) |
| Bank Phone Fountain | [Day](round-62/pc-r62-walk-bank-phone-fountain-day.jpg) | [Night](round-62/pc-r62-walk-bank-phone-fountain-night.jpg) |
| Bank Phone Street | [Day](round-62/pc-r62-walk-bank-phone-street-day.jpg) | [Night](round-62/pc-r62-walk-bank-phone-street-night.jpg) |
| Club Back Bar | [Day](round-62/pc-r62-walk-club-back-bar-day.jpg) | [Night](round-62/pc-r62-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-62/pc-r62-walk-club-darts-lane-day.jpg) | [Night](round-62/pc-r62-walk-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-62/pc-r62-walk-club-round-table-day.jpg) | [Night](round-62/pc-r62-walk-club-round-table-night.jpg) |
| Duck Pond Reed Line | [Day](round-62/pc-r62-walk-duck-pond-reed-line-day.jpg) | [Night](round-62/pc-r62-walk-duck-pond-reed-line-night.jpg) |
| Duck Pond Wood Join | [Day](round-62/pc-r62-walk-duck-pond-wood-join-day.jpg) | [Night](round-62/pc-r62-walk-duck-pond-wood-join-night.jpg) |
| Garden Front | [Day](round-62/pc-r62-walk-garden-front-day.jpg) | [Night](round-62/pc-r62-walk-garden-front-night.jpg) |
| Garden Front Beds | [Day](round-62/pc-r62-walk-garden-front-beds-day.jpg) | [Night](round-62/pc-r62-walk-garden-front-beds-night.jpg) |
| Garden Gate | [Day](round-62/pc-r62-walk-garden-gate-day.jpg) | [Night](round-62/pc-r62-walk-garden-gate-night.jpg) |
| Garden Kennel Side | [Day](round-62/pc-r62-walk-garden-kennel-side-day.jpg) | [Night](round-62/pc-r62-walk-garden-kennel-side-night.jpg) |
| Garden Plot Edge | [Day](round-62/pc-r62-walk-garden-plot-edge-day.jpg) | [Night](round-62/pc-r62-walk-garden-plot-edge-night.jpg) |
| Garden Rear Beds | [Day](round-62/pc-r62-walk-garden-rear-beds-day.jpg) | [Night](round-62/pc-r62-walk-garden-rear-beds-night.jpg) |
| Home Floor2 Bed Side | [Day](round-62/pc-r62-walk-home-floor2-bed-side-day.jpg) | [Night](round-62/pc-r62-walk-home-floor2-bed-side-night.jpg) |
| Home Floor2 Entry | [Day](round-62/pc-r62-walk-home-floor2-entry-day.jpg) | [Night](round-62/pc-r62-walk-home-floor2-entry-night.jpg) |
| Home Floor2 Far Corner | [Day](round-62/pc-r62-walk-home-floor2-far-corner-day.jpg) | [Night](round-62/pc-r62-walk-home-floor2-far-corner-night.jpg) |
| Home Floor2 Stair Hole | [Day](round-62/pc-r62-walk-home-floor2-stair-hole-day.jpg) | [Night](round-62/pc-r62-walk-home-floor2-stair-hole-night.jpg) |
| Home Floor2 Window | [Day](round-62/pc-r62-walk-home-floor2-window-day.jpg) | [Night](round-62/pc-r62-walk-home-floor2-window-night.jpg) |
| Ice Cream Case End | [Day](round-62/pc-r62-walk-icecream-case-end-day.jpg) | [Night](round-62/pc-r62-walk-icecream-case-end-night.jpg) |
| Ice Cream Case Low | [Day](round-62/pc-r62-walk-icecream-case-low-day.jpg) | [Night](round-62/pc-r62-walk-icecream-case-low-night.jpg) |
| Ice Cream Front | [Day](round-62/pc-r62-walk-icecream-front-day.jpg) | [Night](round-62/pc-r62-walk-icecream-front-night.jpg) |
| Ice Cream Glass Pink End | [Day](round-62/pc-r62-walk-icecream-glass-pink-end-day.jpg) | [Night](round-62/pc-r62-walk-icecream-glass-pink-end-night.jpg) |
| Ice Cream Menus | [Day](round-62/pc-r62-walk-icecream-menus-day.jpg) | [Night](round-62/pc-r62-walk-icecream-menus-night.jpg) |
| Ice Cream Tables | [Day](round-62/pc-r62-walk-icecream-tables-day.jpg) | [Night](round-62/pc-r62-walk-icecream-tables-night.jpg) |
| Post Lane Reverse | [Day](round-62/pc-r62-walk-post-lane-reverse-day.jpg) | [Night](round-62/pc-r62-walk-post-lane-reverse-night.jpg) |
| Post Mailbox Low | [Day](round-62/pc-r62-walk-post-mailbox-low-day.jpg) | [Night](round-62/pc-r62-walk-post-mailbox-low-night.jpg) |
| Post Mailbox Side | [Day](round-62/pc-r62-walk-post-mailbox-side-day.jpg) | [Night](round-62/pc-r62-walk-post-mailbox-side-night.jpg) |
| Small Duck Pond East Bank | [Day](round-62/pc-r62-walk-small-duck-pond-east-bank-day.jpg) | [Night](round-62/pc-r62-walk-small-duck-pond-east-bank-night.jpg) |
| Small Duck Pond North Bank | [Day](round-62/pc-r62-walk-small-duck-pond-north-bank-day.jpg) | [Night](round-62/pc-r62-walk-small-duck-pond-north-bank-night.jpg) |
| Small Duck Pond Rock Edge | [Day](round-62/pc-r62-walk-small-duck-pond-rock-edge-day.jpg) | [Night](round-62/pc-r62-walk-small-duck-pond-rock-edge-night.jpg) |
| Small Duck Pond West Bench | [Day](round-62/pc-r62-walk-small-duck-pond-west-bench-day.jpg) | [Night](round-62/pc-r62-walk-small-duck-pond-west-bench-night.jpg) |
| Tree Gate | [Day](round-62/pc-r62-walk-tree-gate-day.jpg) | [Night](round-62/pc-r62-walk-tree-gate-night.jpg) |
| Tree Zip Landing Easy | [Day](round-62/pc-r62-walk-tree-zip-landing-easy-day.jpg) | [Night](round-62/pc-r62-walk-tree-zip-landing-easy-night.jpg) |
| Tree Zip Landing Hard | [Day](round-62/pc-r62-walk-tree-zip-landing-hard-day.jpg) | [Night](round-62/pc-r62-walk-tree-zip-landing-hard-night.jpg) |
| Tree Zip Start Easy | [Day](round-62/pc-r62-walk-tree-zip-start-easy-day.jpg) | [Night](round-62/pc-r62-walk-tree-zip-start-easy-night.jpg) |
| Tree Zip Start Medium | [Day](round-62/pc-r62-walk-tree-zip-start-medium-day.jpg) | [Night](round-62/pc-r62-walk-tree-zip-start-medium-night.jpg) |
| Tree Zip Tower Hard | [Day](round-62/pc-r62-walk-tree-zip-tower-hard-day.jpg) | [Night](round-62/pc-r62-walk-tree-zip-tower-hard-night.jpg) |
