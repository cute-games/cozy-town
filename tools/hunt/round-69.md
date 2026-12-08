# Cozy Town Bug Hunt · Round 69

Tested **2026120714**, `claude/hunt-fixes` at `8fc97575`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, eligible job bookings, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 1 scuff · 0 not working.

## VERIFY

### r67 B01 · Claw retry after spending the last 10 coins

The replay started with 10 coins. Native Stop and Drop applied the entry fee. Both a toy win and a miss reached a zero balance. This is the existing r67 row.

| Profile | Result | Zero-balance win | Zero-balance miss | Evidence |
| --- | --- | --- | --- | --- |
| PC · light | Still present | 1 toy win left Play again disabled without the balance explanation. | 1 losing result showed “Not enough coins for another try.” | [PC](round-69/pc-r69-claw-r69-last-coin-light-win-0.jpg) · [PC](round-69/pc-r69-claw-r69-last-coin-light-win-1.jpg) |
| iPad · light | Still present | 2 toy wins left Play again disabled without the balance explanation. | 1 losing result showed “Not enough coins for another try.” | [iPad](round-69/ipad-r69-claw-r69-last-coin-light-win-0.jpg) · [iPad](round-69/ipad-r69-claw-r69-last-coin-light-win-1.jpg) · [iPad](round-69/ipad-r69-claw-r69-last-coin-light-miss-2.jpg) |
| Sideways iPhone · dark | Still present | 2 toy wins left Play again disabled without the balance explanation. | 1 losing result showed “Not enough coins for another try.” | [Sideways iPhone](round-69/iphone-r69-claw-r69-last-coin-dark-win-0.jpg) · [Sideways iPhone](round-69/iphone-r69-claw-r69-last-coin-dark-win-1.jpg) · [Sideways iPhone](round-69/iphone-r69-claw-r69-last-coin-dark-miss-2.jpg) |

### r68 B01 · Furniture magazine room-plan legend

| Profile | Result | 10 types | 12 types | 14 types | Evidence |
| --- | --- | --- | --- | --- | --- |
| PC · light | Still present | 10 of 10 fully visible. | 11 of 12 fully visible. | 2 numbered markers have no legend entry. | [PC](round-69/pc-r69-legend-10-light.jpg) · [PC](round-69/pc-r69-legend-12-light.jpg) · [PC](round-69/pc-r69-legend-14-light.jpg) |
| iPad · light | Still present | 10 of 10 fully visible. | 11 of 12 fully visible. | 2 numbered markers have no legend entry. | [iPad](round-69/ipad-r69-legend-10-light.jpg) · [iPad](round-69/ipad-r69-legend-12-light.jpg) · [iPad](round-69/ipad-r69-legend-14-light.jpg) |
| Sideways iPhone · dark | Still present | 10 of 10 fully visible. | 12 of 12 fully visible. | 2 numbered markers have no legend entry. | [Sideways iPhone](round-69/iphone-r69-legend-10-dark.jpg) · [Sideways iPhone](round-69/iphone-r69-legend-12-dark.jpg) · [Sideways iPhone](round-69/iphone-r69-legend-14-dark.jpg) |

The two open rows above are prior findings.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (not Mafia) · 👻 Round 2, night: Vinny Cannoli was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-69/iphone-r69-mafia-1-Fern-result.jpg) · [iPad](round-69/ipad-r69-mafia-1-Pip-result.jpg) · [iPad](round-69/ipad-r69-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 9/9 logged body taps selected their targets. 👻 Round 1, night: Vinny Cannoli was caught · 🗳️ Round 1, vote: Lucky Lucia voted out (Mafia!) · 👻 Round 2, night: Pip was caught · 🗳️ Round 2, vote: Nonna Rosa voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-69/iphone-r69-mafia-2-Fern-result.jpg) · [iPad](round-69/ipad-r69-mafia-2-Pip-result.jpg) · [iPad](round-69/ipad-r69-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Night | Doctor | No | 🩺You are the Doctor!Each night, pick someone to protect (yourself too). |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Voted |
| Vote | Detective | No | 🔍 Detective · ✅ Voted |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [Sideways iPhone](round-69/iphone-r69-mafia-2-Fern-eyes.jpg) · [iPad](round-69/ipad-r69-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-69/ipad-r69-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-69/ipad-r69-mafia-1-Pip-night-body.jpg) · [iPad](round-69/ipad-r69-mafia-1-Pip-vote-body.jpg) · [iPad](round-69/ipad-r69-mafia-2-Ash-night-body.jpg) · [iPad](round-69/ipad-r69-mafia-2-Ash-vote-body.jpg) · [iPad](round-69/ipad-r69-mafia-2-Pip-night-body.jpg) · [iPad](round-69/ipad-r69-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-69/iphone-r69-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-69/iphone-r69-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-69/iphone-r69-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-69/iphone-r69-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

The players used the door 31 action at the Apartments by the park before sitting at the Mafia table. [Sideways iPhone](round-69/iphone-r69-door31-player.jpg)

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Flower Shop and Flower Corner | Used the flower counter, checked the purchase in My stuff and the Quest app, and compared Flower Corner in summer and winter. Walked through the open December gate. | [Sideways iPhone](round-69/iphone-r69-flowers-receipt.jpg) · [iPad](round-69/ipad-team-a-Watcher-r21-flowers-watcher.jpg) · [Sideways iPhone](round-69/iphone-r69-flower-corner-summer.jpg) · [Sideways iPhone](round-69/iphone-r69-flower-corner-winter.jpg) · [PC](round-69/pc-r69-flower-corner-native-gate-0.jpg) · [PC](round-69/pc-r69-flower-corner-native-gate-1.jpg) · [PC](round-69/pc-r69-flower-corner-native-gate-2.jpg) |
| Cozy Park | Pumped the swing and rode the slide, with both actions recorded from the watcher’s side. | [Sideways iPhone](round-69/iphone-r69-winter-swing-rider.jpg) · [iPad](round-69/ipad-r69-winter-swing-watcher.jpg) · [Sideways iPhone](round-69/iphone-r69-winter-slide-rider.jpg) · [iPad](round-69/ipad-r69-winter-slide-watcher.jpg) |
| Duck Pond | Used Feed the ducks with bread and compared the shoreline and watcher view. | [Sideways iPhone](round-69/iphone-r69-pond-feed.jpg) · [PC](round-69/pc-r69-pond-feed.jpg) · [iPad](round-69/ipad-r69-pond-feed-watcher.jpg) · [PC](round-69/pc-r69-walked-pond-path-1.jpg) · [PC](round-69/pc-r69-walked-pond-path-2.jpg) |
| Photographer job | Used the viewfinder, selected Wave for both clients and earned five stars and 120 coins for the shoot. | [iPad](round-69/ipad-r69-pond-photo-watcher.jpg) · [PC](round-69/pc-r69-pond-photo-result.jpg) · [PC](round-69/pc-r69-pond-photo-viewfinder.jpg) |
| Market Street in daylight | Walked to the Market entrance and compared the shopfronts at street level. | [PC](round-69/pc-r69-day-shopfront-bakery-front.jpg) · [PC](round-69/pc-r69-day-shopfront-cafe-front.jpg) · [PC](round-69/pc-r69-day-shopfront-flower-corner-sign-front.jpg) · [PC](round-69/pc-r69-day-shopfront-flower-shop-front.jpg) · [PC](round-69/pc-r69-day-shopfront-icecream-front.jpg) · [PC](round-69/pc-r69-day-market-walk-0.jpg) · [PC](round-69/pc-r69-day-market-walk-1.jpg) · [PC](round-69/pc-r69-walked-market-street-day-1.jpg) · [PC](round-69/pc-r69-walked-market-street-day-2.jpg) |
| Market | Used the category tabs and page controls and checked the wallet and bag after buying apples, bread and milk. | [Sideways iPhone](round-69/iphone-r69-market-menu.jpg) · [Sideways iPhone](round-69/iphone-r69-market-paid-apple.jpg) · [Sideways iPhone](round-69/iphone-r69-market-paid-bread.jpg) · [Sideways iPhone](round-69/iphone-r69-market-paid-milk.jpg) · [iPad](round-69/ipad-r69-market-checkout-watcher.jpg) |
| Bakery and Ice Cream Shop | Bought a croissant and cookie at the Bakery and ice cream and a popsicle at the Ice Cream Shop. | [iPad](round-69/ipad-r69-bakery-shop-watcher.jpg) · [Sideways iPhone](round-69/iphone-r69-bakery-shop-open.jpg) · [Sideways iPhone](round-69/iphone-r69-bakery-shop-purchased.jpg) · [iPad](round-69/ipad-r69-icecream-shop-watcher.jpg) · [Sideways iPhone](round-69/iphone-r69-icecream-shop-open.jpg) · [Sideways iPhone](round-69/iphone-r69-icecream-shop-purchased.jpg) |
| Café | Matched the board and shop price, then bought hot cocoa for 6 coins. | [PC](round-69/pc-r69-cafe-checkout-board.jpg) · [PC](round-69/pc-r69-cafe-checkout-paid.jpg) · [PC](round-69/pc-r69-cafe-checkout-price.jpg) |
| Toy Store claw | Paid for a try, used Stop and Drop and checked the watcher’s view of the lift. | [Sideways iPhone](round-69/iphone-r69-claw-price.jpg) · [iPad](round-69/ipad-r69-claw-lift-watcher.jpg) · [Sideways iPhone](round-69/iphone-r69-claw-lift.jpg) · [Sideways iPhone](round-69/iphone-r69-claw-result.jpg) · [iPad](round-69/ipad-r69-claw-watches-done.jpg) |
| Velvet Room and Back Bar | Opened the bar menu and played the darts lanes with a watcher. | [Sideways iPhone](round-69/iphone-r69-velvet-dance-availability.jpg) · [Sideways iPhone](round-69/iphone-r69-bar-menu47.jpg) · [Sideways iPhone](round-69/iphone-r69-bar-order47.jpg) · [iPad](round-69/ipad-r69-bar-serve-watcher47.jpg) · [Sideways iPhone](round-69/iphone-r69-darts-coolmath-finish.jpg) · [iPad](round-69/ipad-r69-darts-coolmath-watcher.jpg) |

This build offers the Dance! interaction on a home disco floor and puts the claw machine in the Toy Store. The Velvet Room visit covered the Mafia table, bar and darts. [js/09-mainloop.js](https://github.com/cute-games/cozy-town/blob/8fc975750b1672e11299b189c0c0142166b85848/js/09-mainloop.js#L751)
| Pets, phone and dance | Used pet care and opened Map, Contacts, Messages and Vet. The watcher saw the phone-use pose and phone badge. Played the home duet to the results on both profiles. | [Sideways iPhone](round-69/iphone-r69-pet-care-action.jpg) · [iPad](round-69/ipad-r69-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-69/iphone-r69-phone-map-iphone.jpg) · [iPad](round-69/ipad-r69-dance-duet-active.jpg) · [iPad](round-69/ipad-r69-dance-duet-result.jpg) · [Sideways iPhone](round-69/iphone-r69-dance-duet-active.jpg) · [Sideways iPhone](round-69/iphone-r69-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 4.7 m. The watcher saw alternating arm and leg swing with peaks of 0.44 and 0.55 radians, and 3.3 cm of body-height travel. The avatar turned with the player and kept swinging its arms and legs after the turn. [View](round-69/r69-side-player-iphone.webm) · [iPad](round-69/ipad-r69-r38-side-player-iphone-00.jpg) · [iPad](round-69/ipad-r69-r38-side-player-iphone-04.jpg) · [iPad](round-69/ipad-r69-r38-side-player-iphone-08.jpg) · [iPad](round-69/ipad-r69-r38-side-player-iphone-12.jpg) · [iPad](round-69/ipad-r69-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Toy Store claw, local (−3.85, −0.90) | Leave the first claw card open overnight after winning ten prizes. After the shop reopens at 07:00, the old “You won 10 prizes today … Come back tomorrow” note remains beside enabled Play. The new day has zero wins. A real click or tap starts a paid try, and reopening the card clears the note. | [PC](round-69/pc-r69-clawday-morning-stale.jpg) · [PC](round-69/pc-r69-clawday-morning-play.jpg) · [PC](round-69/pc-r69-clawday-morning-reopened.jpg) · [Sideways iPhone](round-69/iphone-r69-clawday-morning-stale.jpg) · [Sideways iPhone](round-69/iphone-r69-clawday-morning-play.jpg) · [Sideways iPhone](round-69/iphone-r69-clawday-morning-reopened.jpg) |

## Suggested fix order

1. **B01.** Refresh the cap note alongside the Play state when the game day or shop hours change. The opening card currently writes its note once in clawOpen, while dayTick updates only the button and the hours note. [js/07-designer.js](https://github.com/cute-games/cozy-town/blob/8fc975750b1672e11299b189c0c0142166b85848/js/07-designer.js#L638) · [js/03-game.js](https://github.com/cute-games/cozy-town/blob/8fc975750b1672e11299b189c0c0142166b85848/js/03-game.js#L220)

## Self-review

- Six isolated profiles used the game’s normal presence receiver with a local relay. Mafia cameras drew on demand so the six clients could share the host. The game timers used elapsed time. The lag pass used a separate continuously rendered client.
- The six-client run captured no browser console errors.
- The overnight claw replay used fresh PC and sideways iPhone profiles with ten earned wins staged in each save. Each profile retained the same opening card through closing, midnight and reopening. The Play control deducted exactly 10 coins and entered Stop. Reopening the card removed the old text.
- The room-plan replay waited for the page turn to finish and compared 10, 12 and 14 furniture types on every profile. The low-balance claw check compared an ordinary toy win with a miss at the same balance. Both rows are included in VERIFY.
- The Flower Shop fixture cost and heavy outdoor Duck Pond views have earlier findings and stay in the current measurements. [Round 17](round-17.md) · [Round 56](round-56.md)
- The first Flower Corner walk went toward the signpost and met the fence. The gate replay approached the actual opening at x = −17.0, confirmed it was open in December and walked three waypoints inside.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Flower Shop Entry Back | PC | 1.19 | 5.05 | 6 | 49,214 | 39 | 30 | [View](round-69/pc-perf-r69-flower-shop-entry-back-day.jpg) |
| Flower Shop Counter Angle | PC | 1.08 | 5.53 | 6 | 49,468 | 35 | 31 | [View](round-69/pc-perf-r69-flower-shop-counter-angle-day.jpg) |
| Flower Corner Side Gate | PC | 0.65 | 6.15 | 4 | 311,751 | 244 | 38 | [View](round-69/pc-perf-r69-flower-corner-side-gate-day.jpg) |
| Cozy Park Slide Side | PC | 0.22 | 8.90 | 2 | 595,719 | 497 | 67 | [View](round-69/pc-perf-r69-cozy-park-slide-side-day.jpg) |
| Cozy Park Fountain Back | PC | 0.81 | 6.18 | 5 | 258,200 | 147 | 71 | [View](round-69/pc-perf-r69-cozy-park-fountain-back-day.jpg) |
| Duck Pond Shore Path | PC | 0.4 | 7.45 | 3 | 282,936 | 215 | 71 | [View](round-69/pc-perf-r69-duck-pond-bridge-join-day.jpg) |
| Club Velvet Door To Table | PC | 0.44 | 6.75 | 3 | 40,026 | 394 | 86 | [View](round-69/pc-perf-r69-club-velvet-door-to-table-day.jpg) |
| Club Back Bar Menu Front | PC | 0.91 | 5.50 | 5 | 25,104 | 88 | 98 | [View](round-69/pc-perf-r69-club-back-bar-menu-front-day.jpg) |
| Toy Claw Tray Top | PC | 1.27 | 5.53 | 7 | 12,742 | 67 | 102 | [View](round-69/pc-perf-r69-toy-claw-tray-top-day.jpg) |
| Market Street Crossing Daytime | PC | 0.34 | 8.80 | 3 | 281,392 | 211 | 103 | [View](round-69/pc-perf-r69-market-street-crossing-daytime-day.jpg) |
| Market Baskets Entry | PC | 0.79 | 6.30 | 5 | 33,858 | 39 | 105 | [View](round-69/pc-perf-r69-market-baskets-entry-day.jpg) |
| Bakery Side Of Case | PC | 2.05 | 5.37 | 11 | 6,646 | 28 | 107 | [View](round-69/pc-perf-r69-bakery-side-of-case-day.jpg) |
| Flower Shop Low Pots | iPad | 0.91 | 5.52 | 5 | 48,224 | 15 | 29 | [View](round-69/ipad-perf-r69-flower-shop-low-pots-night.jpg) |
| Flower Shop Window Aisle | iPad | 0.95 | 5.28 | 5 | 49,198 | 29 | 30 | [View](round-69/ipad-perf-r69-flower-shop-window-aisle-night.jpg) |
| Flower Corner Hedge Inside | iPad | 0.16 | 6.40 | 1 | 250,499 | 147 | 38 | [View](round-69/ipad-perf-r69-flower-corner-hedge-inside-night.jpg) |
| Cozy Park Swing Reverse | iPad | 0.1 | 10.42 | 1 | 418,309 | 327 | 47 | [View](round-69/ipad-perf-r69-cozy-park-swing-reverse-night.jpg) |
| Cozy Park Walk South | iPad | 0.2 | 14.65 | 3 | 515,468 | 391 | 73 | [View](round-69/ipad-perf-r69-cozy-park-walk-south-night.jpg) |
| Duck Pond Reed Edge | iPad | 0.36 | 8.25 | 3 | 155,294 | 74 | 73 | [View](round-69/ipad-perf-r69-duck-pond-reed-edge-night.jpg) |
| Club Velvet Booth Low | iPad | 0.67 | 5.95 | 4 | 77,367 | 579 | 110 | [View](round-69/ipad-perf-r69-club-velvet-booth-low-night.jpg) |
| Club Darts Side Return | iPad | 1.83 | 5.45 | 10 | 5,420 | 44 | 110 | [View](round-69/ipad-perf-r69-club-darts-side-return-night.jpg) |
| Toy Claw Chute Front | iPad | 1.38 | 5.08 | 7 | 19,350 | 36 | 112 | [View](round-69/ipad-perf-r69-toy-claw-chute-front-night.jpg) |
| Market Street Storefront Edge | iPad | 0.87 | 5.72 | 5 | 229,765 | 152 | 112 | [View](round-69/ipad-perf-r69-market-street-storefront-edge-day.jpg) |
| Market Aisle Behind Freezer | iPad | 1.89 | 5.30 | 10 | 8,614 | 28 | 114 | [View](round-69/ipad-perf-r69-market-aisle-behind-freezer-day.jpg) |
| Ice Cream Front Of Case | iPad | 2.35 | 5.12 | 12 | 4,700 | 48 | 117 | [View](round-69/ipad-perf-r69-icecream-front-of-case-day.jpg) |
| Flower Shop Exit Eye | Sideways iPhone | 2.77 | 5.42 | 15 | 49,238 | 28 | 32 | [View](round-69/iphone-perf-r69-flower-shop-exit-eye-night.jpg) |
| Flower Corner East Gap | Sideways iPhone | 0.58 | 6.90 | 4 | 317,953 | 232 | 45 | [View](round-69/iphone-perf-r69-flower-corner-east-gap-night.jpg) |
| Flower Corner West Rail | Sideways iPhone | 0.37 | 8.10 | 3 | 496,543 | 331 | 75 | [View](round-69/iphone-perf-r69-flower-corner-west-rail-night.jpg) |
| Duck Pond East Bank | Sideways iPhone | 0.43 | 6.98 | 3 | 622,956 | 456 | 77 | [View](round-69/iphone-perf-r69-duck-pond-east-bank-night.jpg) |
| Duck Pond Bench Reverse | Sideways iPhone | 1.09 | 5.50 | 6 | 263,463 | 157 | 77 | [View](round-69/iphone-perf-r69-duck-pond-bench-reverse-night.jpg) |
| Club Velvet Piano Wing | Sideways iPhone | 2.61 | 5.37 | 14 | 15,830 | 125 | 80 | [View](round-69/iphone-perf-r69-club-velvet-piano-wing-night.jpg) |
| Toy Claw Watcher Aisle | Sideways iPhone | 3.75 | 5.07 | 19 | 24,546 | 66 | 84 | [View](round-69/iphone-perf-r69-toy-claw-watcher-aisle-night.jpg) |
| Market Shelves Opposite | Sideways iPhone | 3.9 | 5.13 | 20 | 32,186 | 15 | 86 | [View](round-69/iphone-perf-r69-market-shelves-opposite-day.jpg) |
| Café Tables To Counter | Sideways iPhone | 4.75 | 5.27 | 25 | 12,576 | 43 | 89 | [View](round-69/iphone-perf-r69-cafe-tables-to-counter-day.jpg) |
| Market Street Café Terrace | Sideways iPhone | 0.93 | 5.40 | 5 | 238,427 | 142 | 89 | [View](round-69/iphone-perf-r69-market-street-cafe-terrace-day.jpg) |
| Market Street Bakery Approach | Sideways iPhone | 1.17 | 5.12 | 6 | 117,025 | 65 | 89 | [View](round-69/iphone-perf-r69-market-street-bakery-approach-day.jpg) |

The largest camera sample was **Duck Pond East Bank** on Sideways iPhone, with **622,956 triangles and 456 draws**. [Heaviest view](round-69/iphone-perf-r69-duck-pond-east-bank-night.jpg)

The three slowest software-rendered samples were Cozy Park Swing Reverse (iPad, 0.1 FPS), Flower Corner Hedge Inside (iPad, 0.16 FPS), Cozy Park Walk South (iPad, 0.2 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 570,289 from city, 48,988 from hills and far trees, 28,730 from farm static, 19,973 from holiday decorations and Santa. The main frustum included about 298,753 shadow-caster triangles. Its 26 glow or transparent meshes contributed about 1,780 triangles.

The largest draw-call sample was Club Velvet Booth Low on iPad at 579 calls. Its active lights were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight, with about 21,476 main-frustum shadow-caster triangles. [Most draws](round-69/ipad-perf-r69-club-velvet-booth-low-night.jpg)

### Geometry candidates

- **Flower Shop and Flower Corner.** Split displays by bay and static garden decorations by hedge section. Trim covered pot bases and fence joins. Keep the existing petal silhouettes and seasonal lights.
- **Cozy Park and Duck Pond.** Use smaller terrain and hedge batches around the shoreline. Keep the bridge and shadow silhouettes. Test fewer segments on the smallest distant lily flowers against the close views.
- **Market Street shops.** Trim faces hidden by attached counters and displays. Group small distant trim by storefront. Keep the operation of doors, readable boards and the case-glass reflections in the comparison.
- **Velvet Room and Toy Store.** Batch static rail and shelf faces by room or aisle. Keep the darts, players, claw and capsules independent for animation and watcher state.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh only. Matching rows can refer to the same set of copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Flower Shop Entry Back · PC · 49,214 triangles</summary>

View `flowers` (-0.40, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,368 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/pc-perf-r69-flower-shop-entry-back-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | flowerCorner / holCheck, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | flowerCorner / holCheck, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | flowerCorner / holCheck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | flowerCorner / holCheck, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | flowerCorner / holCheck scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | flowerCorner / holCheck scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | flowerCorner / holCheck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | flowerCorner / holCheck scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | flowerCorner / holCheck scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | flowerCorner / holCheck scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Shop Counter Angle · PC · 49,468 triangles</summary>

View `flowers` (1.80, 1.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,572 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/pc-perf-r69-flower-shop-counter-angle-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | flowerCorner / holCheck, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | flowerCorner / holCheck, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | flowerCorner / holCheck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | flowerCorner / holCheck, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | flowerCorner / holCheck scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | flowerCorner / holCheck scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Petal / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 10 | Ms. Petal / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 3 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Corner Side Gate · PC · 311,751 triangles</summary>

View `city` (-20.64, -5.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 207,871 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/pc-perf-r69-flower-corner-side-gate-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Cozy Park Slide Side · PC · 595,719 triangles</summary>

View `city` (-43.40, 34.30) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 304,297 shadow-caster triangles. 15 transparent or glow meshes with 876 triangles. [Screenshot](round-69/pc-perf-r69-cozy-park-slide-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,210 | 1 | 19,210 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 14,730 | 1 | 14,730 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Fountain Back · PC · 258,200 triangles</summary>

View `city` (-27.00, 28.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 138,907 shadow-caster triangles. 4 transparent or glow meshes with 30 triangles. [Screenshot](round-69/pc-perf-r69-cozy-park-fountain-back-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 16,716 | 1 | 16,716 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,780 | 1 | 12,780 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 9,942 | 1 | 9,942 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 9,938 | 1 | 9,938 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Pond Shore Path · PC · 282,936 triangles</summary>

View `city` (33.15, -38.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 157,885 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/pc-perf-r69-duck-pond-bridge-join-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 15,706 | 1 | 15,706 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,052 | 1 | 9,052 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 8,854 | 1 | 8,854 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 50.00 × 13.18 × 45.20 | 7,954 | 1 | 7,954 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Velvet Door To Table · PC · 40,026 triangles</summary>

View `mafia` (0.60, 2.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,884 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-69/pc-perf-r69-club-velvet-door-to-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 5 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Back Bar Menu Front · PC · 25,104 triangles</summary>

View `mafia` (9.85, 0.86) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,440 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-69/pc-perf-r69-club-back-bar-menu-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 7,384 | 1 | 7,384 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 5,506 | 1 | 5,506 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Toy Claw Tray Top · PC · 12,742 triangles</summary>

View `toys` (-3.52, -2.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,130 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/pc-perf-r69-toy-claw-tray-top-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Market Street Crossing Daytime · PC · 281,392 triangles</summary>

View `city` (17.20, -4.85) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 185,853 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/pc-perf-r69-market-street-crossing-daytime-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,985 | 1 | 9,985 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,985 | 1 | 9,985 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Baskets Entry · PC · 33,858 triangles</summary>

View `market` (-0.68, 1.94) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 20,260 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/pc-perf-r69-market-baskets-entry-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 19,220 | 1 | 19,220 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,492 | 1 | 12,492 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMarket scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMarket scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery Side Of Case · PC · 6,646 triangles</summary>

View `bakery` (0.80, 0.11) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/pc-perf-r69-bakery-side-of-case-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,108 | 1 | 3,108 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,980 | 1 | 1,980 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBakery scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildBakery scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Shop Low Pots · iPad · 48,224 triangles</summary>

View `flowers` (-2.85, -0.95) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/ipad-perf-r69-flower-shop-low-pots-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | flowerCorner / holCheck, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | flowerCorner / holCheck, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | flowerCorner / holCheck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | flowerCorner / holCheck, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | flowerCorner / holCheck, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Flower Shop Window Aisle · iPad · 49,198 triangles</summary>

View `flowers` (2.40, -1.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,448 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/ipad-perf-r69-flower-shop-window-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | flowerCorner / holCheck, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | flowerCorner / holCheck, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | flowerCorner / holCheck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | flowerCorner / holCheck, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Petal / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Petal / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Corner Hedge Inside · iPad · 250,499 triangles</summary>

View `city` (-21.70, -11.10) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 166,321 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-69/ipad-perf-r69-flower-corner-hedge-inside-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,083 | 1 | 8,083 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,083 | 1 | 8,083 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,998 | 1 | 7,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Swing Reverse · iPad · 418,309 triangles</summary>

View `city` (-27.62, 38.67) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 236,789 shadow-caster triangles. 9 transparent or glow meshes with 1,142 triangles. [Screenshot](round-69/ipad-perf-r69-cozy-park-swing-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,752 | 1 | 15,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,112 | 1 | 14,112 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,336 | 1 | 9,336 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Cozy Park Walk South · iPad · 515,468 triangles</summary>

View `city` (-36.10, 38.15) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 281,551 shadow-caster triangles. 16 transparent or glow meshes with 1,590 triangles. [Screenshot](round-69/ipad-perf-r69-cozy-park-walk-south-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,482 | 1 | 17,482 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,482 | 1 | 17,482 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 16,028 | 1 | 16,028 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,052 | 1 | 12,052 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Duck Pond Reed Edge · iPad · 155,294 triangles</summary>

View `city` (34.70, -34.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 115,309 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-69/ipad-perf-r69-duck-pond-reed-edge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,499 | 1 | 9,499 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,499 | 1 | 9,499 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 8,786 | 1 | 8,786 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,682 | 1 | 8,682 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,196 | 1 | 7,196 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 18.00 × 5.42 × 15.77 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Velvet Booth Low · iPad · 77,367 triangles</summary>

View `mafia` (-4.10, 1.86) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 21,476 shadow-caster triangles. 16 transparent or glow meshes with 103 triangles. [Screenshot](round-69/ipad-perf-r69-club-velvet-booth-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts Side Return · iPad · 5,420 triangles</summary>

View `mafia` (10.70, -6.18) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-69/ipad-perf-r69-club-darts-side-return-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildMafia / mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | buildMafia / mfBuildRooms, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 1 · Sphere | 0.84 × 0.42 × 0.84 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfBuildRooms, batch 1 · Sphere | 0.10 × 0.10 × 0.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 1 · Torus | 0.30 × 0.30 × 0.02 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Claw Chute Front · iPad · 19,350 triangles</summary>

View `toys` (-4.21, -0.57) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,238 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/ipad-perf-r69-toy-claw-chute-front-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Market Street Storefront Edge · iPad · 229,765 triangles</summary>

View `city` (18.80, -7.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 136,428 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/ipad-perf-r69-market-street-storefront-edge-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,284 | 1 | 9,284 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 8,944 | 1 | 8,944 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 8,498 | 1 | 8,498 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 50.00 × 13.18 × 45.20 | 7,954 | 1 | 7,954 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Aisle Behind Freezer · iPad · 8,614 triangles</summary>

View `market` (3.65, -2.25) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 20,164 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/ipad-perf-r69-market-aisle-behind-freezer-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 3,528 | 1 | 3,528 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 3,204 | 1 | 3,204 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Ice Cream Front Of Case · iPad · 4,700 triangles</summary>

View `icecream` (1.18, 1.23) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,662 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/ipad-perf-r69-icecream-front-of-case-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,002 | 1 | 2,002 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 966 | 1 | 966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 3 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 3 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildIceCream scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 3 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildIceCream scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 3 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 3 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildIceCream scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 3 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Flower Shop Exit Eye · Sideways iPhone · 49,238 triangles</summary>

View `flowers` (1.07, -1.98) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,320 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/iphone-perf-r69-flower-shop-exit-eye-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | flowerCorner / holCheck, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | flowerCorner / holCheck, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | flowerCorner / holCheck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | flowerCorner / holCheck, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | flowerCorner / holCheck, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Petal / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Ms. Petal / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Petal / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Corner East Gap · Sideways iPhone · 317,953 triangles</summary>

View `city` (-11.35, -11.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 209,695 shadow-caster triangles. 5 transparent or glow meshes with 778 triangles. [Screenshot](round-69/iphone-perf-r69-flower-corner-east-gap-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,336 | 1 | 9,336 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,706 | 1 | 8,706 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 35.07 × 5.86 × 45.20 | 7,976 | 1 | 7,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Flower Corner West Rail · Sideways iPhone · 496,543 triangles</summary>

View `city` (-24.65, -20.37) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 237,103 shadow-caster triangles. 7 transparent or glow meshes with 874 triangles. [Screenshot](round-69/iphone-perf-r69-flower-corner-west-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Duck Pond East Bank · Sideways iPhone · 622,956 triangles</summary>

View `city` (41.40, -37.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 298,753 shadow-caster triangles. 26 transparent or glow meshes with 1,780 triangles. [Screenshot](round-69/iphone-perf-r69-duck-pond-east-bank-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,342 | 1 | 16,342 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,620 | 1 | 14,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Pond Bench Reverse · Sideways iPhone · 263,463 triangles</summary>

View `city` (32.60, -39.73) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 162,122 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-69/iphone-perf-r69-duck-pond-bench-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,000 | 1 | 20,000 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,614 | 1 | 9,614 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 9,084 | 1 | 9,084 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 8,998 | 1 | 8,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 8,700 | 1 | 8,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Velvet Piano Wing · Sideways iPhone · 15,830 triangles</summary>

View `mafia` (-2.47, -2.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,092 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/iphone-perf-r69-club-velvet-piano-wing-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 2,720 | 1 | 2,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 2,268 | 1 | 2,268 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfBuildRooms, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfBuildRooms, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfBuildRooms, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.60 × 0.51 × 0.54 | 368 | 1 | 368 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildMafia / mfBuildRooms, batch 0 · Torus | 0.19 × 0.19 × 0.00 | 288 | 1 | 288 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfBuildRooms, batch 0 · Torus | 0.24 × 0.24 × 0.00 | 288 | 1 | 288 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfBuildRooms, batch 0 · Torus | 0.29 × 0.29 × 0.00 | 288 | 1 | 288 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Toy Claw Watcher Aisle · Sideways iPhone · 24,546 triangles</summary>

View `toys` (-2.83, -0.18) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,066 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/iphone-perf-r69-toy-claw-watcher-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Market Shelves Opposite · Sideways iPhone · 32,186 triangles</summary>

View `market` (-3.28, 0.75) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,468 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/iphone-perf-r69-market-shelves-opposite-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 18,928 | 1 | 18,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 12,504 | 1 | 12,504 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Café Tables To Counter · Sideways iPhone · 12,576 triangles</summary>

View `cafe` (-1.60, 2.07) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,346 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/iphone-perf-r69-cafe-tables-to-counter-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 4,990 | 1 | 4,990 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 4,086 | 1 | 4,086 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCafe scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Market Street Café Terrace · Sideways iPhone · 238,427 triangles</summary>

View `city` (30.50, -8.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 126,996 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/iphone-perf-r69-market-street-cafe-terrace-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 12,983 | 1 | 12,983 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,922 | 1 | 8,922 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 8,752 | 1 | 8,752 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street Bakery Approach · Sideways iPhone · 117,025 triangles</summary>

View `city` (55.95, -13.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 88,257 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-69/iphone-perf-r69-market-street-bakery-approach-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,352 | 1 | 19,352 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 30.00 × 5.30 × 34.12 | 7,788 | 1 | 7,788 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 30.03 × 5.34 × 34.18 | 7,638 | 1 | 7,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.61 × 30.69 | 7,016 | 1 | 7,016 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.57 × 30.63 | 6,988 | 1 | 6,988 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 5,252 | 1 | 5,252 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 38.30 × 12.61 × 45.20 | 5,160 | 1 | 5,160 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

## Photographer’s patrol

36 day views and 36 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Side Of Case | [Day](round-69/pc-r69-walk-bakery-side-of-case-day.jpg) | [Night](round-69/pc-r69-walk-bakery-side-of-case-night.jpg) |
| Café Tables To Counter | [Day](round-69/pc-r69-walk-cafe-tables-to-counter-day.jpg) | [Night](round-69/pc-r69-walk-cafe-tables-to-counter-night.jpg) |
| Club Back Bar Menu Front | [Day](round-69/pc-r69-walk-club-back-bar-menu-front-day.jpg) | [Night](round-69/pc-r69-walk-club-back-bar-menu-front-night.jpg) |
| Club Darts Side Return | [Day](round-69/pc-r69-walk-club-darts-side-return-day.jpg) | [Night](round-69/pc-r69-walk-club-darts-side-return-night.jpg) |
| Club Velvet Booth Low | [Day](round-69/pc-r69-walk-club-velvet-booth-low-day.jpg) | [Night](round-69/pc-r69-walk-club-velvet-booth-low-night.jpg) |
| Club Velvet Door To Table | [Day](round-69/pc-r69-walk-club-velvet-door-to-table-day.jpg) | [Night](round-69/pc-r69-walk-club-velvet-door-to-table-night.jpg) |
| Club Velvet Piano Wing | [Day](round-69/pc-r69-walk-club-velvet-piano-wing-day.jpg) | [Night](round-69/pc-r69-walk-club-velvet-piano-wing-night.jpg) |
| Cozy Park Bench Approach | [Day](round-69/pc-r69-walk-cozy-park-bench-approach-day.jpg) | [Night](round-69/pc-r69-walk-cozy-park-bench-approach-night.jpg) |
| Cozy Park Slide Side | [Day](round-69/pc-r69-walk-cozy-park-slide-side-day.jpg) | [Night](round-69/pc-r69-walk-cozy-park-slide-side-night.jpg) |
| Cozy Park Swing Reverse | [Day](round-69/pc-r69-walk-cozy-park-swing-reverse-day.jpg) | [Night](round-69/pc-r69-walk-cozy-park-swing-reverse-night.jpg) |
| Cozy Park Walk South | [Day](round-69/pc-r69-walk-cozy-park-walk-south-day.jpg) | [Night](round-69/pc-r69-walk-cozy-park-walk-south-night.jpg) |
| Duck Pond Bench Reverse | [Day](round-69/pc-r69-walk-duck-pond-bench-reverse-day.jpg) | [Night](round-69/pc-r69-walk-duck-pond-bench-reverse-night.jpg) |
| Duck Pond East Bank | [Day](round-69/pc-r69-walk-duck-pond-east-bank-day.jpg) | [Night](round-69/pc-r69-walk-duck-pond-east-bank-night.jpg) |
| Duck Pond Reed Edge | [Day](round-69/pc-r69-walk-duck-pond-reed-edge-day.jpg) | [Night](round-69/pc-r69-walk-duck-pond-reed-edge-night.jpg) |
| Duck Pond Shore Path | [Day](round-69/pc-r69-walk-duck-pond-shore-path-day.jpg) | [Night](round-69/pc-r69-walk-duck-pond-shore-path-night.jpg) |
| Flower Corner Bench Rim | [Day](round-69/pc-r69-walk-flower-corner-bench-rim-day.jpg) | [Night](round-69/pc-r69-walk-flower-corner-bench-rim-night.jpg) |
| Flower Corner East Gap | [Day](round-69/pc-r69-walk-flower-corner-east-gap-day.jpg) | [Night](round-69/pc-r69-walk-flower-corner-east-gap-night.jpg) |
| Flower Corner Hedge Inside | [Day](round-69/pc-r69-walk-flower-corner-hedge-inside-day.jpg) | [Night](round-69/pc-r69-walk-flower-corner-hedge-inside-night.jpg) |
| Flower Corner Sign And Fence | [Day](round-69/pc-r69-walk-flower-corner-sign-and-fence-day.jpg) | [Night](round-69/pc-r69-walk-flower-corner-sign-and-fence-night.jpg) |
| Flower Corner West Rail | [Day](round-69/pc-r69-walk-flower-corner-west-rail-day.jpg) | [Night](round-69/pc-r69-walk-flower-corner-west-rail-night.jpg) |
| Flower Shop Counter Angle | [Day](round-69/pc-r69-walk-flower-shop-counter-angle-day.jpg) | [Night](round-69/pc-r69-walk-flower-shop-counter-angle-night.jpg) |
| Flower Shop Entry Back | [Day](round-69/pc-r69-walk-flower-shop-entry-back-day.jpg) | [Night](round-69/pc-r69-walk-flower-shop-entry-back-night.jpg) |
| Flower Shop Exit Eye | [Day](round-69/pc-r69-walk-flower-shop-exit-eye-day.jpg) | [Night](round-69/pc-r69-walk-flower-shop-exit-eye-night.jpg) |
| Flower Shop Low Pots | [Day](round-69/pc-r69-walk-flower-shop-low-pots-day.jpg) | [Night](round-69/pc-r69-walk-flower-shop-low-pots-night.jpg) |
| Flower Shop Window Aisle | [Day](round-69/pc-r69-walk-flower-shop-window-aisle-day.jpg) | [Night](round-69/pc-r69-walk-flower-shop-window-aisle-night.jpg) |
| Ice Cream Front Of Case | [Day](round-69/pc-r69-walk-icecream-front-of-case-day.jpg) | [Night](round-69/pc-r69-walk-icecream-front-of-case-night.jpg) |
| Market Aisle Behind Freezer | [Day](round-69/pc-r69-walk-market-aisle-behind-freezer-day.jpg) | [Night](round-69/pc-r69-walk-market-aisle-behind-freezer-night.jpg) |
| Market Baskets Entry | [Day](round-69/pc-r69-walk-market-baskets-entry-day.jpg) | [Night](round-69/pc-r69-walk-market-baskets-entry-night.jpg) |
| Market Shelves Opposite | [Day](round-69/pc-r69-walk-market-shelves-opposite-day.jpg) | [Night](round-69/pc-r69-walk-market-shelves-opposite-night.jpg) |
| Market Street Café From West | [Day](round-69/pc-r69-walk-market-street-cafe-from-west-day.jpg) | [Night](round-69/pc-r69-walk-market-street-cafe-from-west-night.jpg) |
| Market Street Crossing Daytime | [Day](round-69/pc-r69-walk-market-street-crossing-daytime-day.jpg) | [Night](round-69/pc-r69-walk-market-street-crossing-daytime-night.jpg) |
| Market Street Storefront Edge | [Day](round-69/pc-r69-walk-market-street-storefront-edge-day.jpg) | [Night](round-69/pc-r69-walk-market-street-storefront-edge-night.jpg) |
| Market Street Toward Pet Shop | [Day](round-69/pc-r69-walk-market-street-toward-pet-shop-day.jpg) | [Night](round-69/pc-r69-walk-market-street-toward-pet-shop-night.jpg) |
| Toy Claw Chute Front | [Day](round-69/pc-r69-walk-toy-claw-chute-front-day.jpg) | [Night](round-69/pc-r69-walk-toy-claw-chute-front-night.jpg) |
| Toy Claw Tray Top | [Day](round-69/pc-r69-walk-toy-claw-tray-top-day.jpg) | [Night](round-69/pc-r69-walk-toy-claw-tray-top-night.jpg) |
| Toy Claw Watcher Aisle | [Day](round-69/pc-r69-walk-toy-claw-watcher-aisle-day.jpg) | [Night](round-69/pc-r69-walk-toy-claw-watcher-aisle-night.jpg) |
