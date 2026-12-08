# Cozy Town Bug Hunt · Round 65

Tested **2026120712**, `claude/hunt-fixes` at `a22f6211`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 4 scuff · 0 not working.

## VERIFY

Paid park buses used fresh saves with the free ride already spent. The first paid board was reloaded before departure twice to check that the refund was recorded once. The second board used Get off as the control. Colours were read from the rendered Bank rows when both debits and credits were present.

| Round 64 ID | Profile | Result | What was replayed | Evidence |
| --- | --- | --- | --- | --- |
| C01 · Paid bus reload | PC · light | Pass | The fare changed the wallet from 8,000 to 7,980. Reload restored it to 8,000. The Bank showed -20 and +20. A second reload kept 1 refund row. | [PC](round-65/pc-r65-fare-paid-pc-light.jpg) · [PC](round-65/pc-r65-fare-reload-pc-light.jpg) · [PC](round-65/pc-r65-fare-second-reload-pc-light.jpg) · [PC](round-65/pc-r65-fare-get-off-pc-light.jpg) |
| C01 · Paid bus reload | iPad · dark | Pass | The fare changed the wallet from 8,000 to 7,980. Reload restored it to 8,000. The Bank showed -20 and +20. A second reload kept 1 refund row. | [iPad](round-65/ipad-r65-fare-paid-ipad-dark.jpg) · [iPad](round-65/ipad-r65-fare-reload-ipad-dark.jpg) · [iPad](round-65/ipad-r65-fare-second-reload-ipad-dark.jpg) · [iPad](round-65/ipad-r65-fare-get-off-ipad-dark.jpg) |
| B01 · Bank amounts | iPad · dark | Pass | Credit #5fe39a measured 6.63:1, debit #ff8aa0 measured 4.82:1. | [Build 2026120712](round-65/ipad-r65-fare-get-off-ipad-dark.jpg) |
| C01 · Paid bus reload | Sideways iPhone · dark | Pass | The fare changed the wallet from 8,000 to 7,980. Reload restored it to 8,000. The Bank showed -20 and +20. A second reload kept 1 refund row. | [Sideways iPhone](round-65/iphone-r65-fare-paid-iphone-dark.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-reload-iphone-dark.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-second-reload-iphone-dark.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-get-off-iphone-dark.jpg) |
| B01 · Bank amounts | Sideways iPhone · dark | Pass | Credit #5fe39a measured 6.63:1, debit #ff8aa0 measured 4.82:1. | [Build 2026120712](round-65/iphone-r65-fare-get-off-iphone-dark.jpg) |
| C01 · Paid bus reload | iPad · light | Pass | The fare changed the wallet from 8,000 to 7,980. Reload restored it to 8,000. The Bank showed -20 and +20. A second reload kept 1 refund row. | [iPad](round-65/ipad-r65-fare-paid-ipad-light.jpg) · [iPad](round-65/ipad-r65-fare-reload-ipad-light.jpg) · [iPad](round-65/ipad-r65-fare-second-reload-ipad-light.jpg) · [iPad](round-65/ipad-r65-fare-get-off-ipad-light.jpg) |
| B01 · Bank amounts | iPad · light | Pass | Credit #1f9e5a measured 3.44:1, debit #d0344e measured 4.90:1. The rendered light-mode colours match build 2026120711. | [Build 2026120711](round-65/ipad-r65-baseline-bank-light.jpg) · [Build 2026120712](round-65/ipad-r65-fare-get-off-ipad-light.jpg) |
| C01 · Paid bus reload | Sideways iPhone · light | Pass | The fare changed the wallet from 8,000 to 7,980. Reload restored it to 8,000. The Bank showed -20 and +20. A second reload kept 1 refund row. | [Sideways iPhone](round-65/iphone-r65-fare-paid-iphone-light.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-reload-iphone-light.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-second-reload-iphone-light.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-get-off-iphone-light.jpg) |
| B01 · Bank amounts | Sideways iPhone · light | Pass | Credit #1f9e5a measured 3.44:1, debit #d0344e measured 4.90:1. The rendered light-mode colours match build 2026120711. | [Build 2026120711](round-65/iphone-r65-baseline-bank-light.jpg) · [Build 2026120712](round-65/iphone-r65-fare-get-off-iphone-light.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 3. 11/11 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Ash voted out (not Mafia) · 👻 Round 2, night: Tony Meatball was caught · 👻 Round 3, night: Big Sal was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-65/iphone-r65-mafia-1-Fern-result.jpg) · [iPad](round-65/ipad-r65-mafia-1-Pip-result.jpg) · [iPad](round-65/ipad-r65-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 3. 14/14 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Tony Meatball voted out (Mafia!) · 👻 Round 2, night: Paulie Pasta was caught · 👻 Round 3, night: Fern was caught · 🗳️ Round 3, vote: Lucky Lucia voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-65/iphone-r65-mafia-2-Fern-result.jpg) · [iPad](round-65/ipad-r65-mafia-2-Pip-result.jpg) · [iPad](round-65/ipad-r65-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Townsfolk | No | 🏮 Townsfolk · ✅ Waiting… |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Night | Doctor | No | 🩺 Doctor · ⚖️ The verdict |
| Night | Detective | No | 🔍 Detective · ⚖️ The verdict |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-65/ipad-r65-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-65/iphone-r65-mafia-2-Fern-eyes.jpg) · [iPad](round-65/ipad-r65-mafia-1-Ash-ghost-vote.jpg) · [Sideways iPhone](round-65/iphone-r65-mafia-2-Fern-ghost-vote.jpg) · [iPad](round-65/ipad-r65-mafia-1-Ash-vote-body.jpg) · [iPad](round-65/ipad-r65-mafia-1-Pip-night-body.jpg) · [iPad](round-65/ipad-r65-mafia-1-Pip-vote-body.jpg) · [iPad](round-65/ipad-r65-mafia-2-Ash-night-body.jpg) · [iPad](round-65/ipad-r65-mafia-2-Ash-vote-body.jpg) · [iPad](round-65/ipad-r65-mafia-2-Pip-night-body.jpg) · [iPad](round-65/ipad-r65-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-65/iphone-r65-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-65/iphone-r65-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-65/iphone-r65-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-65/iphone-r65-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| School | Taught English through a paid result and marked all six homework papers. Walked the front entrance and inspected classroom desks, boards and the hall. | [Sideways iPhone](round-65/iphone-r65-school-english-lesson-0.jpg) · [iPad](round-65/ipad-r65-school-english-outside-0.jpg) · [Sideways iPhone](round-65/iphone-r65-school-english-graded-0.jpg) · [Sideways iPhone](round-65/iphone-r65-school-english-paid.jpg) · [PC](round-65/pc-r65-walked-school-1.jpg) · [PC](round-65/pc-r65-walked-school-2.jpg) |
| Playground | Pumped and left the swing, rode the slide and compared the watcher’s view. The camera inspected the chains, side and underside in snow. | [iPad](round-65/ipad-r65-winter-swing-watcher.jpg) · [Sideways iPhone](round-65/iphone-r65-winter-swing-rider.jpg) · [iPad](round-65/ipad-r65-winter-slide-watcher.jpg) · [Sideways iPhone](round-65/iphone-r65-winter-slide-rider.jpg) · [PC](round-65/pc-r65-walk-playground-slide-top-side-night.jpg) · [PC](round-65/pc-r65-walk-playground-slide-under-night.jpg) · [PC](round-65/pc-r65-walk-playground-swing-from-path-night.jpg) |
| Pet Shop | Bought supplies and adopted a kitten. Followed both stairs past the atrium and viewed the big-pet area. | [Sideways iPhone](round-65/iphone-r65-pet-shop-paid.jpg) · [Sideways iPhone](round-65/iphone-r65-pet-shop-adopt-paid.jpg) · [iPad](round-65/ipad-r65-pet-stairs-west-top-watcher.jpg) · [Sideways iPhone](round-65/iphone-r65-pet-stairs-west-top.jpg) · [iPad](round-65/ipad-r65-pet-stairs-east-top-watcher.jpg) · [Sideways iPhone](round-65/iphone-r65-pet-stairs-east-top.jpg) · [iPad](round-65/ipad-r65-pet-stairs-east-arrival-watcher.jpg) · [Sideways iPhone](round-65/iphone-r65-pet-stairs-east-arrival.jpg) |
| Dog agility | Started the yard course from the game action and compared the owner and watcher views through the run. | [iPad](round-65/ipad-r65-agility-run-1-watcher.jpg) · [Sideways iPhone](round-65/iphone-r65-agility-run-1-player.jpg) · [Sideways iPhone](round-65/iphone-r65-agility-finish.jpg) |
| Apartments by the park | Entered the park building, knocked at flat 11, used the stairs in both directions and entered flat 24 on a Designer job. The halls expose stair actions on all three floors. Native Leave taps returned to the hall and closed the editor. | [iPad](round-65/ipad-r65-apartment-flat11-watcher.jpg) · [Sideways iPhone](round-65/iphone-r65-apartment-flat11-knock.jpg) · [Sideways iPhone](round-65/iphone-r65-apartment-up-2-top-turn.jpg) · [Sideways iPhone](round-65/iphone-r65-apartment-up-2-arrival.jpg) · [Sideways iPhone](round-65/iphone-r65-apartment-up-3-top-turn.jpg) · [Sideways iPhone](round-65/iphone-r65-apartment-up-3-arrival.jpg) · [Sideways iPhone](round-65/iphone-r65-apartment-flat24-inside.jpg) · [iPad](round-65/ipad-r65-flat24-after-leave-light.jpg) · [Sideways iPhone](round-65/iphone-r65-flat24-after-leave-dark.jpg) · [Sideways iPhone](round-65/iphone-r65-flat24-after-leave-light.jpg) |
| Market Street | Bought groceries at the Market, then walked the street in winter snow at night with a watcher. Checked the curb, lamps and shopfront from several heights. | [Sideways iPhone](round-65/iphone-r65-market-paid-apple.jpg) · [Sideways iPhone](round-65/iphone-r65-market-paid-bread.jpg) · [Sideways iPhone](round-65/iphone-r65-market-paid-milk.jpg) · [Sideways iPhone](round-65/iphone-r65-market-snow-walk-0.jpg) · [Sideways iPhone](round-65/iphone-r65-market-snow-walk-1.jpg) · [Sideways iPhone](round-65/iphone-r65-market-snow-walk-2.jpg) · [iPad](round-65/ipad-r65-market-snow-watcher-0.jpg) · [iPad](round-65/ipad-r65-market-snow-watcher-1.jpg) · [iPad](round-65/ipad-r65-market-snow-watcher-2.jpg) · [PC](round-65/pc-r65-walk-market-street-curb-away-night.jpg) · [PC](round-65/pc-r65-walk-market-street-curb-near-night.jpg) · [PC](round-65/pc-r65-walk-market-street-road-lamp-night.jpg) · [PC](round-65/pc-r65-walk-market-street-shopfront-night.jpg) · [PC](round-65/pc-r65-walk-market-street-sign-on-night.jpg) |
| Club bar and darts | Used the Back Bar menu and played the darts round with the watcher outside. | [Sideways iPhone](round-65/iphone-r65-bar-menu47.jpg) · [Sideways iPhone](round-65/iphone-r65-bar-order47.jpg) · [Sideways iPhone](round-65/iphone-r65-darts-coolmath-finish.jpg) · [iPad](round-65/ipad-r65-darts-coolmath-watcher.jpg) |
| Pets, phone and dance | Played a pet-care action, toured the phone apps and played a home duet. | [Sideways iPhone](round-65/iphone-r65-pet-care-action.jpg) · [iPad](round-65/ipad-r65-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-65/iphone-r65-phone-map-iphone.jpg) · [iPad](round-65/ipad-r65-dance-duet-active.jpg) · [iPad](round-65/ipad-r65-dance-duet-result.jpg) · [Sideways iPhone](round-65/iphone-r65-dance-duet-active.jpg) · [Sideways iPhone](round-65/iphone-r65-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 0.0 m. The watcher saw alternating arm and leg swing, peaks of 0.00 and 0.00 radians, and 0.0 cm of body-height travel. [View](round-65/r65-side-player-iphone.webm) · [iPad](round-65/ipad-r65-r38-side-player-iphone-00.jpg) · [iPad](round-65/ipad-r65-r38-side-player-iphone-04.jpg) · [iPad](round-65/ipad-r65-r38-side-player-iphone-08.jpg) · [iPad](round-65/ipad-r65-r38-side-player-iphone-12.jpg) · [iPad](round-65/ipad-r65-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Park stop (−14.30, 4.85) · Phone → Bank in light mode | A fare refund appears as green text against a white transaction tile. On iPad and sideways iPhone the rendered +20 measured 3.44:1. The old build used the same colour. The dark-mode fixes passed separately. | [PC](round-65/pc-r65-fare-get-off-pc-light.jpg) · [iPad](round-65/ipad-r65-fare-get-off-ipad-light.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-get-off-iphone-light.jpg) |
| B02 | Scuff | 1 | Park stop (−14.30, 4.85) · Phone → Bank after reloading | The +20 refund appears under “Get on the bus (20 🪙)”, the same label as the debit. The normal Get off action credits the same amount under “Get off the bus”. Repeated on both touch layouts. | [iPad](round-65/ipad-r65-fare-reload-ipad-dark.jpg) · [iPad](round-65/ipad-r65-fare-get-off-ipad-dark.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-reload-iphone-dark.jpg) · [Sideways iPhone](round-65/iphone-r65-fare-get-off-iphone-dark.jpg) |
| B03 | Scuff | 1 | Home pet yard · dog agility course, town (-106.60, -24.76) | The course action and its busy caption are cut off on iPad and sideways iPhone. The ready label loses the end of “dog agility course” and the busy label can lose the course name. The touch button remains reachable and starts the run. | [Sideways iPhone](round-65/iphone-r65-agility-caption-idle.jpg) · [Sideways iPhone](round-65/iphone-r65-agility-caption-run.jpg) · [iPad](round-65/ipad-r65-agility-caption-idle.jpg) · [iPad](round-65/ipad-r65-agility-caption-run.jpg) |
| B04 | Scuff | 1 | Market Street (18.08, −5.85) and in flat 24 · sideways iPhone top HUD | The map chip’s divider extends above and below the HUD pill. It draws a vertical stroke into the sky or room behind it. Reproduced in light and dark mode. | [Dark](round-65/iphone-r65-map-divider-dark.jpg) · [Dark](round-65/iphone-r65-flat24-before-leave-dark.jpg) · [Light](round-65/iphone-r65-map-divider-light.jpg) · [Light](round-65/iphone-r65-flat24-before-leave-light.jpg) |

## Suggested fix order

1. **B01.** Use a deeper green for `.uibk .in` in light mode and compare the normal Bank text on white. [css/style-1.css](https://github.com/cute-games/cozy-town/blob/a22f6211e34b8f92cc73b2c0d48605008d93d764/css/style-1.css#L2639)
2. **B02.** Give the save-time credit a refund label. `saveJSON()` copies the last debit memo into the credit. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/a22f6211e34b8f92cc73b2c0d48605008d93d764/js/03-game.js#L114)
3. **B03.** Shorten the two snippets from `gearLabel()` so the activity name fits the action pill. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/a22f6211e34b8f92cc73b2c0d48605008d93d764/js/03-game.js#L874) [css/style-1.css](https://github.com/cute-games/cozy-town/blob/a22f6211e34b8f92cc73b2c0d48605008d93d764/css/style-1.css#L62)
4. **B04.** Keep the map button’s extended touch area and draw the divider only inside the pill. The 52 px button inherits the shared chip border. [css/style-1.css](https://github.com/cute-games/cozy-town/blob/a22f6211e34b8f92cc73b2c0d48605008d93d764/css/style-1.css#L623) [css/style-1.css](https://github.com/cute-games/cozy-town/blob/a22f6211e34b8f92cc73b2c0d48605008d93d764/css/style-1.css#L629)

## Self-review

- Light and dark Bank amounts were measured against the actual transaction tile. Both light-mode controls ran on the prior build.
- The local presence relay reproduced peer logic in six isolated profiles. All render timings use software rendering.
- Round 45 B01 already covers how the watcher sees the dog agility course. That behavior appears in the route evidence and is outside the new count.
- The Market sign was legible from a straight-on camera at winter night. [Market entrance](round-65/pc-r65-walk-market-street-sign-on-night.jpg)
- The initial scripted route needed one replay for the Pet Shop tabs and another for the actions after the Designer visit. Fresh local pairs replayed these controls.
- The six-client run captured no browser console errors.
- The park apartment floors exposed stairs and flat doors. The action list on each floor had no lift.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| School Entry Inside | PC | 2.29 | 5.23 | 12 | 5,374 | 30 | 34 | [View](round-65/pc-perf-r65-school-entry-inside-day.jpg) |
| School Desk Chair Detail | PC | 1.5 | 5.35 | 8 | 2,456 | 18 | 38 | [View](round-65/pc-perf-r65-school-desk-chair-detail-day.jpg) |
| Playground Swing From Path | PC | 0.16 | 6.07 | 1 | 554,598 | 491 | 61 | [View](round-65/pc-perf-r65-playground-swing-from-path-day.jpg) |
| Pets North Counter Detail | PC | 1.97 | 5.07 | 10 | 26,830 | 60 | 61 | [View](round-65/pc-perf-r65-pets-north-counter-detail-day.jpg) |
| Agility Player Side | PC | 0.98 | 6.10 | 6 | 132,480 | 84 | 62 | [View](round-65/pc-perf-r65-agility-player-side-day.jpg) |
| Apt F1 Rug North | PC | 1.56 | 5.13 | 8 | 5,800 | 148 | 69 | [View](round-65/pc-perf-r65-apt-f1-rug-north-day.jpg) |
| Market Street Curb Near | PC | 0.45 | 6.73 | 3 | 291,287 | 178 | 73 | [View](round-65/pc-perf-r65-market-street-curb-near-night.jpg) |
| Club Round Table | PC | 1.15 | 5.23 | 6 | 38,908 | 394 | 89 | [View](round-65/pc-perf-r65-club-round-table-day.jpg) |
| School English Teacher Side | iPad | 1.76 | 5.12 | 9 | 4,786 | 19 | 33 | [View](round-65/ipad-perf-r65-school-english-teacher-side-night.jpg) |
| Playground Slide Top Side | iPad | 0.69 | 5.83 | 4 | 225,362 | 119 | 39 | [View](round-65/ipad-perf-r65-playground-slide-top-side-night.jpg) |
| Pets Atrium Floor2 West | iPad | 1.39 | 5.05 | 7 | 48,178 | 176 | 41 | [View](round-65/ipad-perf-r65-pets-atrium-floor2-west-night.jpg) |
| Pets Floor3 Bear | iPad | 1.18 | 5.07 | 6 | 51,212 | 76 | 42 | [View](round-65/ipad-perf-r65-pets-floor3-bear-night.jpg) |
| Apt F2 Sign Approach | iPad | 2.55 | 5.10 | 13 | 4,796 | 97 | 48 | [View](round-65/ipad-perf-r65-apt-f2-sign-approach-night.jpg) |
| Apt F3 Window Sofa | iPad | 1.75 | 5.13 | 9 | 2,016 | 51 | 49 | [View](round-65/ipad-perf-r65-apt-f3-window-sofa-night.jpg) |
| Market Street Shopfront | iPad | 0.39 | 7.60 | 3 | 229,079 | 126 | 59 | [View](round-65/ipad-perf-r65-market-street-shopfront-night.jpg) |
| Club Back Bar | iPad | 1.95 | 5.13 | 10 | 30,496 | 107 | 72 | [View](round-65/ipad-perf-r65-club-back-bar-night.jpg) |
| School History Floor | Sideways iPhone | 5.18 | 5.02 | 26 | 2,490 | 18 | 33 | [View](round-65/iphone-perf-r65-school-history-floor-night.jpg) |
| School Hall Trophies | Sideways iPhone | 5.83 | 5.15 | 30 | 4,510 | 16 | 35 | [View](round-65/iphone-perf-r65-school-hall-trophies-night.jpg) |
| Playground Slide Under | Sideways iPhone | 0.45 | 6.67 | 3 | 578,715 | 413 | 70 | [View](round-65/iphone-perf-r65-playground-slide-under-night.jpg) |
| Pets Atrium Floor3 East | Sideways iPhone | 1.33 | 5.27 | 7 | 110,128 | 193 | 73 | [View](round-65/iphone-perf-r65-pets-atrium-floor3-east-night.jpg) |
| Agility Hurdle Close | Sideways iPhone | 1.49 | 5.38 | 8 | 124,621 | 64 | 73 | [View](round-65/iphone-perf-r65-agility-hurdle-close-night.jpg) |
| Apt F3 Landing Low | Sideways iPhone | 4.87 | 5.13 | 25 | 5,998 | 141 | 81 | [View](round-65/iphone-perf-r65-apt-f3-landing-low-night.jpg) |
| Market Street Road Lamp | Sideways iPhone | 0.59 | 5.12 | 3 | 281,714 | 153 | 81 | [View](round-65/iphone-perf-r65-market-street-road-lamp-night.jpg) |
| Club Darts Lane | Sideways iPhone | 5.02 | 5.18 | 26 | 2,400 | 22 | 85 | [View](round-65/iphone-perf-r65-club-darts-lane-night.jpg) |

The largest camera sample was **Playground Slide Under** on Sideways iPhone, with **578,715 triangles and 413 draws**. [Heaviest view](round-65/iphone-perf-r65-playground-slide-under-night.jpg)

The three slowest software-rendered samples were Playground Swing From Path (PC, 0.16 FPS), Market Street Shopfront (iPad, 0.39 FPS), Market Street Curb Near (PC, 0.45 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 580,126 from city, 42,268 from hills and far trees, 25,413 from holiday decorations and Santa, 23,348 from farm static. The main frustum included about 327,985 shadow-caster triangles. Its 20 glow or transparent meshes contributed about 1,638 triangles.

### Geometry candidates

- **School and playground.** Omit hidden ends of book stacks and locker rows. Use fewer segments on small fixed metal caps, keeping silhouettes on swing seats and the slide. Merge only static parts in each view zone.
- **Pet Shop and agility.** Try shorter static fixture runs behind pens and fewer segments on tiny food and fitting props. Compare ramp and atrium rail silhouettes from both floors. Keep agility geometry independent from the dog’s animation.
- **Apartment halls.** Compare a simpler ceiling-light housing and hidden wall-side faces. Keep the two open stairs, plate text and shadows unchanged.
- **Market Street and club.** Trim unseen backs or undersides of fixed street extras only after checking both winter views and pavement crossings. Bundle static interior finishes by room and material, leaving the Mafia table players and darts effects independent.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>School Entry Inside · PC · 5,374 triangles</summary>

View `school` (0.58, 2.83) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,448 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/pc-perf-r65-school-entry-inside-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Owl / buildActors · baked mesh | 0.60 × 0.51 × 0.55 | 552 | 1 | 552 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Owl / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Owl / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Owl / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Owl / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>School Desk Chair Detail · PC · 2,456 triangles</summary>

View `cl_math` (1.18, 0.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,604 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/pc-perf-r65-school-desk-chair-detail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 732 | 1 | 732 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 608 | 1 | 608 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Playground Swing From Path · PC · 554,598 triangles</summary>

View `city` (-28.78, 40.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 319,958 shadow-caster triangles. 15 transparent or glow meshes with 876 triangles. [Screenshot](round-65/pc-perf-r65-playground-swing-from-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,342 | 1 | 16,342 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,620 | 1 | 14,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,985 | 1 | 9,985 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,985 | 1 | 9,985 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,522 | 1 | 9,522 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets North Counter Detail · PC · 26,830 triangles</summary>

View `pets` (2.45, -1.82) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,050 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/pc-perf-r65-pets-north-counter-detail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 16,718 | 1 | 16,718 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 7,704 | 1 | 7,704 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 828 | 1 | 828 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 648 | 1 | 648 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Agility Player Side · PC · 132,480 triangles</summary>

View `city` (-104.25, -25.28) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,010 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/pc-perf-r65-agility-player-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,052 | 1 | 5,052 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 4,180 | 1 | 4,180 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Apt F1 Rug North · PC · 5,800 triangles</summary>

View `apt1` (-5.73, -0.84) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/pc-perf-r65-apt-f1-rug-north-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · baked mesh | 1.75 × 3.24 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Street Curb Near · PC · 291,287 triangles</summary>

View `city` (16.65, -7.54) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 191,703 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-65/pc-perf-r65-market-street-curb-near-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,580 | 1 | 8,580 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 8,516 | 1 | 8,516 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Round Table · PC · 38,908 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,848 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-65/pc-perf-r65-club-round-table-day.jpg)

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
<summary>School English Teacher Side · iPad · 4,786 triangles</summary>

View `cl_english` (-3.52, -2.52) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,360 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/ipad-perf-r65-school-english-teacher-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 1,920 | 1 | 1,920 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 1,748 | 1 | 1,748 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSchool / buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Playground Slide Top Side · iPad · 225,362 triangles</summary>

View `city` (-41.38, 29.24) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 160,068 shadow-caster triangles. 11 transparent or glow meshes with 862 triangles. [Screenshot](round-65/ipad-perf-r65-playground-slide-top-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,600 | 1 | 9,600 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 9,232 | 1 | 9,232 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pets Atrium Floor2 West · iPad · 48,178 triangles</summary>

View `pets` (-3.98, 1.30) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,294 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/ipad-perf-r65-pets-atrium-floor2-west-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,900 | 1 | 21,900 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,040 | 1 | 9,040 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,022 | 1 | 4,022 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 2,418 | 1 | 2,418 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | owl / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | owl / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Floor3 Bear · iPad · 51,212 triangles</summary>

View `pets` (-3.86, -1.16) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,052 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/ipad-perf-r65-pets-floor3-bear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 19,730 | 1 | 19,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,816 | 1 | 8,816 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Apt F2 Sign Approach · iPad · 4,796 triangles</summary>

View `apt2` (3.57, 0.96) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 48 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/ipad-perf-r65-apt-f2-sign-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 2 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apt F3 Window Sofa · iPad · 2,016 triangles</summary>

View `apt3` (7.40, -0.54) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 136 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/ipad-perf-r65-apt-f3-window-sofa-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · baked mesh | 1.75 × 3.04 × 4.90 | 216 | 1 | 216 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Street Shopfront · iPad · 229,079 triangles</summary>

View `city` (16.42, -9.37) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 123,547 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-65/ipad-perf-r65-market-street-shopfront-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,661 | 1 | 9,661 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,661 | 1 | 9,661 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,522 | 1 | 9,522 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Back Bar · iPad · 30,496 triangles</summary>

View `mafia` (8.55, 0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,940 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-65/ipad-perf-r65-club-back-bar-night.jpg)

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
<summary>School History Floor · Sideways iPhone · 2,490 triangles</summary>

View `cl_history` (-0.72, -1.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,958 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/iphone-perf-r65-school-history-floor-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 872 | 1 | 872 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 524 | 1 | 524 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>School Hall Trophies · Sideways iPhone · 4,510 triangles</summary>

View `school` (-3.15, 2.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,916 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/iphone-perf-r65-school-hall-trophies-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSchool / buildClassrooms, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 1,716 | 1 | 1,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildSchool / buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,196 | 1 | 1,196 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSchool / buildClassrooms, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 912 | 1 | 912 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSchool / buildClassrooms, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 468 | 1 | 468 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Playground Slide Under · Sideways iPhone · 578,715 triangles</summary>

View `city` (-40.22, 33.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 327,985 shadow-caster triangles. 20 transparent or glow meshes with 1,638 triangles. [Screenshot](round-65/iphone-perf-r65-playground-slide-under-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,676 | 1 | 19,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 18,038 | 1 | 18,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,418 | 1 | 15,418 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 13,145 | 1 | 13,145 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Pets Atrium Floor3 East · Sideways iPhone · 110,128 triangles</summary>

View `pets` (3.65, 1.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,756 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/iphone-perf-r65-pets-atrium-floor3-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,698 | 1 | 23,698 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,872 | 1 | 9,872 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | monkey / buildActors · baked mesh outline | 0.11 × 0.58 × 0.37 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | monkey / buildActors · baked mesh | 0.09 × 0.56 × 0.36 | 1,152 | 1 | 1,152 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,128 | 1 | 1,128 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Agility Hurdle Close · Sideways iPhone · 124,621 triangles</summary>

View `city` (-105.95, -24.52) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 46,596 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-65/iphone-perf-r65-agility-hurdle-close-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Apt F3 Landing Low · Sideways iPhone · 5,998 triangles</summary>

View `apt3` (8.55, 0.16) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-65/iphone-perf-r65-apt-f3-landing-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 5 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Street Road Lamp · Sideways iPhone · 281,714 triangles</summary>

View `city` (17.72, -4.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 143,358 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-65/iphone-perf-r65-market-street-road-lamp-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,320 | 1 | 17,320 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,590 | 1 | 8,590 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,524 | 1 | 8,524 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,400 triangles</summary>

View `mafia` (8.80, -7.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-65/iphone-perf-r65-club-darts-lane-night.jpg)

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

35 day views and 35 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Agility Hurdle Close | [Day](round-65/pc-r65-walk-agility-hurdle-close-day.jpg) | [Night](round-65/pc-r65-walk-agility-hurdle-close-night.jpg) |
| Agility Player Side | [Day](round-65/pc-r65-walk-agility-player-side-day.jpg) | [Night](round-65/pc-r65-walk-agility-player-side-night.jpg) |
| Apartments by the park · floor door31 | [Day](round-65/pc-r65-walk-apartments-door31-day.jpg) | [Night](round-65/pc-r65-walk-apartments-door31-night.jpg) |
| Apartments Park Entrance | [Day](round-65/pc-r65-walk-apartments-park-entrance-day.jpg) | [Night](round-65/pc-r65-walk-apartments-park-entrance-night.jpg) |
| Apt F1 Rug North | [Day](round-65/pc-r65-walk-apt-f1-rug-north-day.jpg) | [Night](round-65/pc-r65-walk-apt-f1-rug-north-night.jpg) |
| Apt F2 Sign Approach | [Day](round-65/pc-r65-walk-apt-f2-sign-approach-day.jpg) | [Night](round-65/pc-r65-walk-apt-f2-sign-approach-night.jpg) |
| Apt F3 Landing Low | [Day](round-65/pc-r65-walk-apt-f3-landing-low-day.jpg) | [Night](round-65/pc-r65-walk-apt-f3-landing-low-night.jpg) |
| Apt F3 Window Sofa | [Day](round-65/pc-r65-walk-apt-f3-window-sofa-day.jpg) | [Night](round-65/pc-r65-walk-apt-f3-window-sofa-night.jpg) |
| Apt First Landing | [Day](round-65/pc-r65-walk-apt-first-landing-day.jpg) | [Night](round-65/pc-r65-walk-apt-first-landing-night.jpg) |
| Club Back Bar | [Day](round-65/pc-r65-walk-club-back-bar-day.jpg) | [Night](round-65/pc-r65-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-65/pc-r65-walk-club-darts-lane-day.jpg) | [Night](round-65/pc-r65-walk-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-65/pc-r65-walk-club-round-table-day.jpg) | [Night](round-65/pc-r65-walk-club-round-table-night.jpg) |
| Market Aisle Egg Side | [Day](round-65/pc-r65-walk-market-aisle-egg-side-day.jpg) | [Night](round-65/pc-r65-walk-market-aisle-egg-side-night.jpg) |
| Market Freezer Aisle | [Day](round-65/pc-r65-walk-market-freezer-aisle-day.jpg) | [Night](round-65/pc-r65-walk-market-freezer-aisle-night.jpg) |
| Market Street Curb Away | [Day](round-65/pc-r65-walk-market-street-curb-away-day.jpg) | [Night](round-65/pc-r65-walk-market-street-curb-away-night.jpg) |
| Market Street Curb Near | [Day](round-65/pc-r65-walk-market-street-curb-near-day.jpg) | [Night](round-65/pc-r65-walk-market-street-curb-near-night.jpg) |
| Market Street Road Lamp | [Day](round-65/pc-r65-walk-market-street-road-lamp-day.jpg) | [Night](round-65/pc-r65-walk-market-street-road-lamp-night.jpg) |
| Market Street Shopfront | [Day](round-65/pc-r65-walk-market-street-shopfront-day.jpg) | [Night](round-65/pc-r65-walk-market-street-shopfront-night.jpg) |
| Market Street Sign On | [Day](round-65/pc-r65-walk-market-street-sign-on-day.jpg) | [Night](round-65/pc-r65-walk-market-street-sign-on-night.jpg) |
| Park Fountain Reflections | [Day](round-65/pc-r65-walk-park-fountain-reflections-day.jpg) | [Night](round-65/pc-r65-walk-park-fountain-reflections-night.jpg) |
| Pets Atrium Floor2 West | [Day](round-65/pc-r65-walk-pets-atrium-floor2-west-day.jpg) | [Night](round-65/pc-r65-walk-pets-atrium-floor2-west-night.jpg) |
| Pets Atrium Floor3 East | [Day](round-65/pc-r65-walk-pets-atrium-floor3-east-day.jpg) | [Night](round-65/pc-r65-walk-pets-atrium-floor3-east-night.jpg) |
| Pets Floor2 Capys | [Day](round-65/pc-r65-walk-pets-floor2-capys-day.jpg) | [Night](round-65/pc-r65-walk-pets-floor2-capys-night.jpg) |
| Pets Floor3 Bear | [Day](round-65/pc-r65-walk-pets-floor3-bear-day.jpg) | [Night](round-65/pc-r65-walk-pets-floor3-bear-night.jpg) |
| Pets North Counter Detail | [Day](round-65/pc-r65-walk-pets-north-counter-detail-day.jpg) | [Night](round-65/pc-r65-walk-pets-north-counter-detail-night.jpg) |
| Pets West Hill | [Day](round-65/pc-r65-walk-pets-west-hill-day.jpg) | [Night](round-65/pc-r65-walk-pets-west-hill-night.jpg) |
| Playground Slide Top Side | [Day](round-65/pc-r65-walk-playground-slide-top-side-day.jpg) | [Night](round-65/pc-r65-walk-playground-slide-top-side-night.jpg) |
| Playground Slide Under | [Day](round-65/pc-r65-walk-playground-slide-under-day.jpg) | [Night](round-65/pc-r65-walk-playground-slide-under-night.jpg) |
| Playground Swing From Path | [Day](round-65/pc-r65-walk-playground-swing-from-path-day.jpg) | [Night](round-65/pc-r65-walk-playground-swing-from-path-night.jpg) |
| School Desk Chair Detail | [Day](round-65/pc-r65-walk-school-desk-chair-detail-day.jpg) | [Night](round-65/pc-r65-walk-school-desk-chair-detail-night.jpg) |
| School English Teacher Side | [Day](round-65/pc-r65-walk-school-english-teacher-side-day.jpg) | [Night](round-65/pc-r65-walk-school-english-teacher-side-night.jpg) |
| School Entry Inside | [Day](round-65/pc-r65-walk-school-entry-inside-day.jpg) | [Night](round-65/pc-r65-walk-school-entry-inside-night.jpg) |
| School Hall Trophies | [Day](round-65/pc-r65-walk-school-hall-trophies-day.jpg) | [Night](round-65/pc-r65-walk-school-hall-trophies-night.jpg) |
| School History Floor | [Day](round-65/pc-r65-walk-school-history-floor-day.jpg) | [Night](round-65/pc-r65-walk-school-history-floor-night.jpg) |
| School Roof Over East | [Day](round-65/pc-r65-walk-school-roof-over-east-day.jpg) | [Night](round-65/pc-r65-walk-school-roof-over-east-night.jpg) |
