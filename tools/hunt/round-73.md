# Cozy Town Bug Hunt · Round 73

Tested **2026120803**, `claude/hunt-fixes` at `ae877e16`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six isolated player saves shared a local presence relay. Calendar dates, cash, eligible interactions, role deals and repeatable camera poses were staged for coverage.

The full six-client session, 12-shop audit and lag matrix used build 2026120803. Build **2026120804**, `7ad50e20`, arrived during that session. On the newer build, the wardrobe covered the guest’s camera again and five floor-lamp moves again left ten shader references. Its game changes are limited to pet-adoption name handling and shop-thumbnail disposal. The shop accent styles are unchanged. [Build comparison](https://github.com/cute-games/cozy-town/compare/ae877e164ce33a005be39af872edcd0d0b6fc54e...7ad50e209dc683f23c484e5aea73b53f279cbaff)

**New findings** · 1 lag · 1 scuff · 0 not working.

## Shop contrast audit

No newly fixed items were due when this round began. The owner has r72 B01 open, and the 2026120804 handoff now tracks all 12 shop colours under that item. The 12 measurements below are excluded from the new-find count. [Round 72 handling](https://github.com/cute-games/cozy-town/blob/7ad50e209dc683f23c484e5aea73b53f279cbaff/tools/hunt/HANDLED.md#round-72-handled-8-dec-164x-vilnius-stamp-2026120804)

Measured rendered white text against the flat part of the computed shop accent in the open card. A selected single-category shop heading uses the normal ink colour. For shops where a shelf tile buys directly, the purchase measurement uses its white price badge. A furniture or clothing detail shows a separate Buy button. Sampled all 12 on sideways iPhone dark, with iPad light control checks. All sampled white text is below the large-text cutoff. The reference for ordinary text is 4.5:1.

| Shop | Accent | White on accent | Selected category | Purchase text | Evidence |
| --- | --- | --- | --- | --- | --- |
| Market | `#3f9a56` | 3.52:1 | Fruit · 3.52:1 | Shelf price 3.52:1 | [Sideways iPhone](round-73/iphone-r73-palette-market-dark.jpg) · [iPad](round-73/ipad-r73-palette-market-light.jpg) |
| Pizzeria | `#d9483b` | 4.25:1 | Pizza · plain heading | Shelf price 4.25:1 | [Sideways iPhone](round-73/iphone-r73-palette-pizza-dark.jpg) |
| Bakery | `#b8742e` | 3.77:1 | Bread & cakes · plain heading | Shelf price 3.77:1 | [Sideways iPhone](round-73/iphone-r73-palette-bakery-dark.jpg) |
| Ice Cream Shop | `#e0609a` | 3.33:1 | Ice cream · plain heading | Shelf price 3.33:1 | [Sideways iPhone](round-73/iphone-r73-palette-icecream-dark.jpg) · [iPad](round-73/ipad-r73-palette-icecream-light.jpg) |
| Toy Store | `#7d5ce0` | 4.69:1 | Toys · plain heading | Shelf price 4.69:1, Buy 4.69:1 | [Sideways iPhone](round-73/iphone-r73-palette-toys-dark.jpg) · [Sideways iPhone](round-73/iphone-r73-palette-toys-buy-dark.jpg) |
| Café | `#8a5a3c` | 5.82:1 | Coffee & treats · plain heading | Shelf price 5.82:1 | [Sideways iPhone](round-73/iphone-r73-palette-cafe-dark.jpg) |
| Pet Shop | `#21a08f` | 3.24:1 | Food · 3.24:1 | Shelf price 3.24:1, Buy 3.24:1 | [Sideways iPhone](round-73/iphone-r73-palette-pets-dark.jpg) · [Sideways iPhone](round-73/iphone-r73-palette-pets-buy-dark.jpg) · [iPad](round-73/ipad-r73-palette-pets-light.jpg) |
| Flower Shop | `#d94f86` | 3.88:1 | Plants · plain heading | Shelf price 3.88:1, Buy 3.88:1 | [Sideways iPhone](round-73/iphone-r73-palette-flowers-dark.jpg) · [Sideways iPhone](round-73/iphone-r73-palette-flowers-buy-dark.jpg) |
| Seed box | `#6f9a2e` | 3.31:1 | Seeds · plain heading | Shelf price 3.31:1 | [Sideways iPhone](round-73/iphone-r73-palette-seeds-dark.jpg) · [iPad](round-73/ipad-r73-palette-seeds-light.jpg) |
| Beach snacks | `#2e94d0` | 3.35:1 | Snacks · plain heading | Shelf price 3.35:1 | [Sideways iPhone](round-73/iphone-r73-palette-beach-dark.jpg) · [iPad](round-73/ipad-r73-palette-beach-light.jpg) |
| Food truck | `#e0761c` | 3.10:1 | Street food · plain heading | Shelf price 3.10:1 | [Sideways iPhone](round-73/iphone-r73-palette-truck-dark.jpg) · [iPad](round-73/ipad-r73-palette-truck-light.jpg) |
| Clothes Shop | `#c0509f` | 4.30:1 | Hats · 4.30:1 | Shelf price 4.30:1, Buy 4.30:1 | [Sideways iPhone](round-73/iphone-r73-palette-clothes-dark.jpg) · [Sideways iPhone](round-73/iphone-r73-palette-clothes-buy-dark.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 6/6 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Gina Gelato voted out (not Mafia) · 👻 Round 2, night: Nonna Rosa was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-73/iphone-r73-mafia-1-Fern-result.jpg) · [iPad](round-73/ipad-r73-mafia-1-Pip-result.jpg) · [iPad](round-73/ipad-r73-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Mafia won in round 3. 10/10 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Mama Mozzare… voted out (not Mafia) · 👻 Round 2, night: Pip was caught · 👻 Round 3, night: Ash was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-73/iphone-r73-mafia-2-Fern-result.jpg) · [iPad](round-73/ipad-r73-mafia-2-Pip-result.jpg) · [iPad](round-73/ipad-r73-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Eliminated player | No | 🏮 Townsfolk · 👻 Ghost: watch |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Night | Detective | No | 🔍 Detective · ✅ Done |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [iPad](round-73/ipad-r73-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-73/iphone-r73-mafia-2-Fern-eyes.jpg) · [iPad](round-73/ipad-r73-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-73/ipad-r73-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-73/ipad-r73-mafia-1-Pip-night-body.jpg) · [iPad](round-73/ipad-r73-mafia-1-Pip-vote-body.jpg) · [iPad](round-73/ipad-r73-mafia-2-Ash-night-body.jpg) · [iPad](round-73/ipad-r73-mafia-2-Ash-vote-body.jpg) · [iPad](round-73/ipad-r73-mafia-2-Pip-night-body.jpg) · [iPad](round-73/ipad-r73-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-73/iphone-r73-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-73/iphone-r73-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-73/iphone-r73-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-73/iphone-r73-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Farm yard | Used the farm prompts for hens, pig, cow, milk, eggs. Recorded the feed or pickup, saved farm produce, and the watcher’s external view. | [iPad](round-73/ipad-r73-farm-native-chicken-watcher.jpg) · [iPad](round-73/ipad-r73-farm-native-cow-watcher.jpg) · [iPad](round-73/ipad-r73-farm-native-eggs-watcher.jpg) · [iPad](round-73/ipad-r73-farm-native-milk-watcher.jpg) · [iPad](round-73/ipad-r73-farm-native-pig-watcher.jpg) · [Sideways iPhone](round-73/iphone-r73-farm-native-chicken.jpg) · [Sideways iPhone](round-73/iphone-r73-farm-native-cow.jpg) · [Sideways iPhone](round-73/iphone-r73-farm-native-eggs.jpg) · [Sideways iPhone](round-73/iphone-r73-farm-native-milk.jpg) · [Sideways iPhone](round-73/iphone-r73-farm-native-pig.jpg) |
| Stables and riding field | Paid Stan, mounted, rode to both flags, jumped the rail and finished back at Stan. Captured the rider from a second page. | [Sideways iPhone](round-73/iphone-r73-lesson-offer.jpg) · [Sideways iPhone](round-73/iphone-r73-lesson-mount.jpg) · [Sideways iPhone](round-73/iphone-r73-lesson-red.jpg) · [Sideways iPhone](round-73/iphone-r73-lesson-jump-1.jpg) · [Sideways iPhone](round-73/iphone-r73-lesson-finish.jpg) · [iPad](round-73/ipad-r73-lesson-watcher-end.jpg) |
| Home winter garden | Bought kale, snowdrops and Brussels sprouts, used the beds to plant and water, advanced crop growth after watering, and picked them. Read back XP, bag and My stuff. | [Sideways iPhone](round-73/iphone-r73-garden-winter-seed-box.jpg) · [Sideways iPhone](round-73/iphone-r73-garden-plant-0.jpg) · [Sideways iPhone](round-73/iphone-r73-garden-plant-1.jpg) · [Sideways iPhone](round-73/iphone-r73-garden-plant-2.jpg) · [Sideways iPhone](round-73/iphone-r73-garden-water-0.jpg) · [Sideways iPhone](round-73/iphone-r73-garden-water-1.jpg) · [Sideways iPhone](round-73/iphone-r73-garden-water-2.jpg) · [Sideways iPhone](round-73/iphone-perf-r73-garden-ripe-three-winter-seed-types-night.jpg) · [Sideways iPhone](round-73/iphone-r73-garden-ripe-three.jpg) · [Sideways iPhone](round-73/iphone-r73-garden-harvested.jpg) |
| Home stairs and magazine | Completed both flights on PC and exercised the upstairs arrival on sideways iPhone. The arrival faces into the upper room. Continued to use the magazine and its Seats spread. | [Sideways iPhone](round-73/iphone-r73-home-upstairs-last-step-native.jpg) · [Sideways iPhone](round-73/iphone-r73-home-upstairs-last-step.jpg) · [PC](round-73/pc-r73-home-upstairs-last-step-native.jpg) · [Sideways iPhone](round-73/iphone-r73-home-upstairs-arrival.jpg) · [PC](round-73/pc-r73-home-upstairs-arrival-native.jpg) · [PC](round-73/pc-r73-home-two-magazine-seats-native.jpg) · [PC](round-73/pc-r73-home-downstairs-arrival-native.jpg) |
| Home decorating | Used the magazine to take a sofa from My stuff. Exercised Turn, Cancel, Place, Move, Colour, Sell and Put away on the decoration bar. | [Sideways iPhone](round-73/iphone-r73-bar-ready-iphone-f2.jpg) · [PC](round-73/pc-r73-bar-ready-pc-f1.jpg) · [Sideways iPhone](round-73/iphone-r73-bar-placed-iphone-f2.jpg) · [PC](round-73/pc-r73-bar-placed-pc-f1.jpg) · [Sideways iPhone](round-73/iphone-r73-bar-move-restored-iphone-f2.jpg) · [PC](round-73/pc-r73-bar-move-restored-pc-f1.jpg) · [Sideways iPhone](round-73/iphone-r73-bar-stored-iphone-f2.jpg) · [PC](round-73/pc-r73-bar-stored-pc-f1.jpg) · [Sideways iPhone](round-73/iphone-r73-bar-sold-iphone-f2.jpg) · [PC](round-73/pc-r73-bar-sold-pc-f1.jpg) |
| Magazine purchase | The sofa cost 250 coins, entered the placement preview and retained its item ID when placed. | [PC](round-73/pc-r73-home-magazine-sofa-new-buy.jpg) · [PC](round-73/pc-r73-home-magazine-sofa-after-paid-placement.jpg) |
| Bus and pier | Both friends boarded, sat, watched from a second page, and arrived on the outbound, return trips. The beach photos cover the entry step, rail and shore. | [iPad](round-73/ipad-r73-bus-park-watches-board.jpg) · [iPad](round-73/ipad-r73-bus-park-window.jpg) · [Sideways iPhone](round-73/iphone-r73-bus-park-window.jpg) · [Sideways iPhone](round-73/iphone-r73-bus-park-in-transit.jpg) · [iPad](round-73/ipad-r73-bus-park-arrival.jpg) · [Sideways iPhone](round-73/iphone-r73-bus-park-arrival.jpg) · [Sideways iPhone](round-73/iphone-r73-beach-pier-look.jpg) · [iPad](round-73/ipad-r73-bus-beach-window.jpg) · [Sideways iPhone](round-73/iphone-r73-bus-beach-window.jpg) · [iPad](round-73/ipad-r73-bus-beach-arrival.jpg) · [Sideways iPhone](round-73/iphone-r73-bus-beach-arrival.jpg) |
| Friends Lane | The guest knocked, the host accepted, and the guest entered by the door, tried the sofa and used the exit. | [Sideways iPhone](round-73/iphone-r73-friends-lane-knock.jpg) · [iPad](round-73/ipad-r73-friend-home-arrival.jpg) · [Sideways iPhone](round-73/iphone-r73-home-sees-visitor.jpg) · [iPad](round-73/ipad-r73-friends-race-knock.jpg) · [Sideways iPhone](round-73/iphone-r73-friends-race-knock.jpg) · [PC](round-73/pc-r73-friends-race-knock.jpg) · [Sideways iPhone](round-73/iphone-r73-friends-race-before-guest-pc.jpg) |
| Darts | Played through the three throws and checked the watcher’s view. | [Sideways iPhone](round-73/iphone-r73-darts-coolmath-finish.jpg) · [iPad](round-73/ipad-r73-darts-coolmath-watcher.jpg) |
| Back Bar | Opened the menu and ordered a drink. Compared the watcher’s view of the service. | [Sideways iPhone](round-73/iphone-r73-bar-menu47.jpg) · [Sideways iPhone](round-73/iphone-r73-bar-order47.jpg) · [iPad](round-73/ipad-r73-bar-serve-watcher47.jpg) |
| Pets, phone and dance | Opened pet care and used its controls. Opened phone apps. The watcher compared the held-phone pose. Played the home duet to the results on both profiles. | [Sideways iPhone](round-73/iphone-r73-pet-care-action.jpg) · [iPad](round-73/ipad-r73-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-73/iphone-r73-phone-map-iphone.jpg) · [iPad](round-73/ipad-r73-dance-duet-active.jpg) · [iPad](round-73/ipad-r73-dance-duet-result.jpg) · [Sideways iPhone](round-73/iphone-r73-dance-duet-active.jpg) · [Sideways iPhone](round-73/iphone-r73-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 4.7 m. The watcher saw alternating arm and leg swing with peaks of 0.44 and 0.55 radians, and 3.4 cm of body-height travel. [View](round-73/r73-side-player-iphone.webm) · [iPad](round-73/ipad-r73-r38-side-player-iphone-00.jpg) · [iPad](round-73/ipad-r73-r38-side-player-iphone-04.jpg) · [iPad](round-73/ipad-r73-r38-side-player-iphone-08.jpg) · [iPad](round-73/ipad-r73-r38-side-player-iphone-12.jpg) · [iPad](round-73/ipad-r73-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 2 | A friend’s house on Friends Lane, ground floor near (0.00, −1.50). | The host can place a solid wardrobe over a stationary guest. After the placement reaches the guest, they remain inside its footprint until they walk. The guest’s camera goes dark inside the wardrobe in 3/3 replays. | [Sideways iPhone](round-73/iphone-r73-guest-wardrobe-before-0.jpg) · [PC](round-73/pc-r73-guest-wardrobe-host-preview-0.jpg) · [Sideways iPhone](round-73/iphone-r73-guest-wardrobe-trapped-view-0.jpg) · [Sideways iPhone](round-73/iphone-r73-guest-wardrobe-after-walking-0.jpg) · [PC](round-73/pc-r73-guest-wardrobe-before-1.jpg) · [iPad](round-73/ipad-r73-guest-wardrobe-host-preview-1.jpg) · [PC](round-73/pc-r73-guest-wardrobe-trapped-view-1.jpg) · [PC](round-73/pc-r73-guest-wardrobe-after-walking-1.jpg) · [iPad](round-73/ipad-r73-0804-guest-wardrobe-before-2.jpg) · [Sideways iPhone](round-73/iphone-r73-0804-guest-wardrobe-host-preview-2.jpg) · [iPad](round-73/ipad-r73-0804-guest-wardrobe-trapped-view-2.jpg) · [iPad](round-73/ipad-r73-0804-guest-wardrobe-after-walking-2.jpg) |
| A01 | Lag | 1 | Own home, ground floor. Player around (0.00, 1.36), lit floor lamp at (1.00, −1.40). | In Decorate, select the lit floor lamp and use Move, then Cancel. The lamp returns to its original place, but each cycle leaves two extra shader-program material references. Five cycles left Sideways iPhone 106 → 116 on build 2026120804, iPad 86 → 96, Sideways iPhone 92 → 102. Settled geometry and texture counts stayed flat. | [Sideways iPhone](round-73/iphone-r73-0804-lamp-native-before-0.jpg) · [Sideways iPhone](round-73/iphone-r73-0804-lamp-native-restored-0.jpg) · [Sideways iPhone](round-73/iphone-r73-0804-lamp-native-before-4.jpg) · [Sideways iPhone](round-73/iphone-r73-0804-lamp-native-restored-4.jpg) · [iPad](round-73/ipad-r73-lamp-native-before-0.jpg) · [iPad](round-73/ipad-r73-lamp-native-restored-0.jpg) · [iPad](round-73/ipad-r73-lamp-native-before-4.jpg) · [iPad](round-73/ipad-r73-lamp-native-restored-4.jpg) · [Sideways iPhone](round-73/iphone-r73-lamp-native-before-0.jpg) · [Sideways iPhone](round-73/iphone-r73-lamp-native-restored-0.jpg) · [Sideways iPhone](round-73/iphone-r73-lamp-native-before-4.jpg) · [Sideways iPhone](round-73/iphone-r73-lamp-native-restored-4.jpg) |

## Suggested fix order

1. **B01.** Treat a standing guest’s collision footprint as occupied in the placement preview. Also move a stationary guest to the nearest free tile when a solid furniture update arrives around them. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/ae877e164ce33a005be39af872edcd0d0b6fc54e/js/03-game.js#L2828) · [js/03-game.js](https://github.com/cute-games/cozy-town/blob/ae877e164ce33a005be39af872edcd0d0b6fc54e/js/03-game.js#L1932)
2. **A01.** Release the unique emissive shade and floor-pool materials on the own-home removal path. Preserve the shared radial texture and shared toon materials. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/ae877e164ce33a005be39af872edcd0d0b6fc54e/js/03-game.js#L2207) · [js/03-game.js](https://github.com/cute-games/cozy-town/blob/ae877e164ce33a005be39af872edcd0d0b6fc54e/js/03-game.js#L2222)

## Self-review

- Six isolated profiles used the game’s presence receiver with a local relay. Mafia used the normal elapsed-time phase timers and touch on projected character bodies. The lag pass used a separate continuously rendered client.
- The first magazine chapter shortcut timed out during the main session. A settled contents tap and the normal page controls were used in the replays. The first Friends Lane fixture lacked a sofa, so the sit and leave checks used a furnished house.
- **B01.** Used native magazine Place and walked the guest into the target before committing the position. Repeated in separate presence rooms on iPad, sideways iPhone and PC. Normal movement freed the guest, so the report treats it as a camera and collision scuff.
- **A01.** Tracked each old shade, floor pool and halo by material ID through five native Move and Cancel cycles. Only the halo emitted dispose. This playback uses the player’s own room and its removeHomeItem path.
- In 2/2 same-presence-interval sofa attempts, one player kept the seat after delivery and the other got Taken by. A sequential control also rejected the second player. This was excluded from new findings. [iPad](round-73/ipad-r73-friends-seat-same-window-host-iphone.jpg) · [Sideways iPhone](round-73/iphone-r73-friends-seat-same-window-guest-ipad.jpg) · [Sideways iPhone](round-73/iphone-r73-friends-seat-later-control-ipad.jpg)
- Browser logging captured no JavaScript page errors, request failures or game console errors from the six-client session.
- Screenshots staged very close to a prop or wall were checked against playable angles. A staged near-wall frame was excluded as evidence of a collision or floating object.
- The active garden and a real boarded bus were separately sampled. Known farm-facing triangle costs and the already reported magazine room-plan limitation are outside the new counts.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe the SwiftShader test host. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Bus Interior Park Seat | PC | 0.15 | 6.62 | 1 | 435,664 | 288 | 54 | [View](round-73/pc-perf-r73-bus-interior-park-seat-day.jpg) |
| Bus Interior Park Seat | Sideways iPhone | 0.38 | 7.88 | 3 | 308,825 | 270 | 42 | [View](round-73/iphone-perf-r73-bus-interior-park-seat-day.jpg) |
| Garden Ripe Three Winter Seed Types | Sideways iPhone | 0.84 | 5.95 | 5 | 165,692 | 104 | 47 | [View](round-73/iphone-perf-r73-garden-ripe-three-winter-seed-types-night.jpg) |
| Friends Visit Active Room | Sideways iPhone | 3.36 | 5.35 | 18 | 4,220 | 38 | 33 | [View](round-73/iphone-perf-r73-friends-visit-active-room-day.jpg) |
| Farm Hen Yard South Gate | PC | 0.89 | 5.60 | 5 | 109,609 | 217 | 29 | [View](round-73/pc-perf-r73-farm-hen-yard-south-gate-day.jpg) |
| Farm Cow Pasture North Rail | PC | 0.78 | 5.13 | 4 | 53,136 | 69 | 29 | [View](round-73/pc-perf-r73-farm-cow-pasture-north-rail-day.jpg) |
| Farm Tractor From Path | PC | 0.59 | 5.05 | 3 | 66,816 | 104 | 29 | [View](round-73/pc-perf-r73-farm-tractor-from-path-day.jpg) |
| Stables Paddock Low Rail | PC | 0.31 | 6.35 | 2 | 67,605 | 352 | 29 | [View](round-73/pc-perf-r73-stables-paddock-low-rail-day.jpg) |
| Stables Lesson Offer From West | PC | 0.96 | 5.18 | 5 | 50,078 | 75 | 30 | [View](round-73/pc-perf-r73-stables-lesson-offer-from-west-day.jpg) |
| Garden Beds From Entry | PC | 0.82 | 6.07 | 5 | 116,600 | 64 | 30 | [View](round-73/pc-perf-r73-garden-beds-from-entry-day.jpg) |
| Garden Bed Reverse | PC | 0.17 | 17.67 | 3 | 438,173 | 454 | 51 | [View](round-73/pc-perf-r73-garden-bed-reverse-day.jpg) |
| Home Magazine Corner Shelf | PC | 1.49 | 5.38 | 8 | 3,714 | 14 | 53 | [View](round-73/pc-perf-r73-home-magazine-corner-shelf-day.jpg) |
| Home Floor 2 Arrival Reverse | PC | 1.62 | 5.55 | 9 | 3,640 | 12 | 53 | [View](round-73/pc-perf-r73-home-f2-arrival-reverse-day.jpg) |
| Friends Lane Front Path | PC | 0.45 | 6.65 | 3 | 196,672 | 109 | 53 | [View](round-73/pc-perf-r73-friends-lane-front-path-day.jpg) |
| Bus Town Boardwalk Approach | PC | 0.33 | 9.00 | 3 | 335,737 | 269 | 62 | [View](round-73/pc-perf-r73-bus-town-boardwalk-approach-day.jpg) |
| Bus Beach Shelter First Plank | PC | 1.09 | 5.52 | 6 | 20,342 | 35 | 64 | [View](round-73/pc-perf-r73-bus-beach-shelter-first-plank-day.jpg) |
| Beach West Waterline Along Shore | PC | 2.29 | 5.25 | 12 | 23,138 | 45 | 65 | [View](round-73/pc-perf-r73-beach-west-waterline-along-shore-day.jpg) |
| Beach Pier Step Sand Side | PC | 1.53 | 5.88 | 9 | 17,582 | 48 | 65 | [View](round-73/pc-perf-r73-beach-pier-step-sand-side-day.jpg) |
| Club Table Door Side | PC | 0.63 | 6.35 | 4 | 36,662 | 366 | 80 | [View](round-73/pc-perf-r73-club-table-door-side-day.jpg) |
| Farm Hen Trough Oblique | iPad | 0.9 | 5.55 | 5 | 62,430 | 124 | 28 | [View](round-73/ipad-perf-r73-farm-hen-trough-oblique-night.jpg) |
| Farm Sheep Wool Left | iPad | 1.57 | 5.75 | 9 | 51,196 | 99 | 28 | [View](round-73/ipad-perf-r73-farm-sheep-wool-left-night.jpg) |
| Stables Paddock Side Approach | iPad | 0.22 | 8.90 | 2 | 213,956 | 475 | 36 | [View](round-73/ipad-perf-r73-stables-paddock-side-approach-night.jpg) |
| Stables Lesson Jump Reverse | iPad | 0.17 | 6.05 | 1 | 918,529 | 748 | 77 | [View](round-73/ipad-perf-r73-stables-lesson-jump-reverse-night.jpg) |
| Stables Riding Path Apex | iPad | 1 | 5.02 | 5 | 60,670 | 75 | 77 | [View](round-73/ipad-perf-r73-stables-riding-path-apex-night.jpg) |
| Garden Beds Low Sidewall | iPad | 1.18 | 5.07 | 6 | 102,424 | 63 | 77 | [View](round-73/ipad-perf-r73-garden-beds-low-sidewall-night.jpg) |
| Garden Kennel Back Gate | iPad | 0.33 | 9.20 | 3 | 161,637 | 81 | 77 | [View](round-73/ipad-perf-r73-garden-kennel-back-gate-night.jpg) |
| Home Sofa Wall Low | iPad | 1.31 | 5.35 | 7 | 5,330 | 67 | 81 | [View](round-73/ipad-perf-r73-home-sofa-wall-low-night.jpg) |
| Home Floor 2 Window Across | iPad | 1.16 | 5.17 | 6 | 3,628 | 11 | 81 | [View](round-73/ipad-perf-r73-home-f2-window-across-night.jpg) |
| Friends Lane Mailbox Side | iPad | 0.54 | 5.53 | 3 | 112,710 | 58 | 81 | [View](round-73/ipad-perf-r73-friends-lane-mailbox-side-night.jpg) |
| Friends Lane Back Yard Fence | iPad | 0.68 | 5.90 | 4 | 110,943 | 52 | 81 | [View](round-73/ipad-perf-r73-friends-lane-back-yard-fence-night.jpg) |
| Bus Beach Return From Sand | iPad | 1.58 | 5.05 | 8 | 20,390 | 34 | 83 | [View](round-73/ipad-perf-r73-bus-beach-return-from-sand-night.jpg) |
| Beach Pier Rail Low | iPad | 1.9 | 5.27 | 10 | 18,254 | 48 | 83 | [View](round-73/ipad-perf-r73-beach-pier-rail-low-night.jpg) |
| Beach Pier Tip Reverse | iPad | 1.15 | 5.23 | 6 | 29,678 | 42 | 85 | [View](round-73/ipad-perf-r73-beach-pier-tip-reverse-night.jpg) |
| Club Back Bar Counter Reverse | iPad | 0.73 | 5.52 | 4 | 61,531 | 521 | 103 | [View](round-73/ipad-perf-r73-club-back-bar-counter-reverse-night.jpg) |
| Farm Milking Shed East | Sideways iPhone | 0.49 | 6.07 | 3 | 90,444 | 162 | 30 | [View](round-73/iphone-perf-r73-farm-milking-shed-east-night.jpg) |
| Farm Piglet Fence South | Sideways iPhone | 3.18 | 5.03 | 16 | 42,258 | 70 | 31 | [View](round-73/iphone-perf-r73-farm-piglet-fence-south-night.jpg) |
| Farm Entrance Reverse Crosspath | Sideways iPhone | 0.17 | 11.83 | 2 | 846,925 | 632 | 79 | [View](round-73/iphone-perf-r73-farm-entrance-reverse-crosspath-night.jpg) |
| Stables Lesson Return Gate | Sideways iPhone | 0.1 | 9.58 | 1 | 918,029 | 791 | 80 | [View](round-73/iphone-perf-r73-stables-lesson-return-gate-night.jpg) |
| Stables Lesson Mount Angle | Sideways iPhone | 1.26 | 5.57 | 7 | 52,092 | 55 | 80 | [View](round-73/iphone-perf-r73-stables-lesson-mount-angle-night.jpg) |
| Garden Mailbox To Yard | Sideways iPhone | 0.44 | 6.87 | 3 | 219,475 | 136 | 80 | [View](round-73/iphone-perf-r73-garden-mailbox-to-yard-night.jpg) |
| Home Book Spine Side | Sideways iPhone | 0.04 | 23.13 | 1 | 3,714 | 14 | 82 | [View](round-73/iphone-perf-r73-home-book-spine-side-night.jpg) |
| Home Ceiling Night Reverse | Sideways iPhone | 1.52 | 5.25 | 8 | 5,516 | 65 | 86 | [View](round-73/iphone-perf-r73-home-ceiling-night-reverse-night.jpg) |
| Home Stair Origin | Sideways iPhone | 1 | 5.02 | 5 | 3,894 | 24 | 86 | [View](round-73/iphone-perf-r73-home-stair-origin-night.jpg) |
| Home Floor 2 Rail Low | Sideways iPhone | 0.79 | 5.08 | 4 | 3,790 | 21 | 90 | [View](round-73/iphone-perf-r73-home-f2-rail-low-night.jpg) |
| Home Floor 2 Ceiling From Door | Sideways iPhone | 4.03 | 5.22 | 21 | 3,636 | 16 | 90 | [View](round-73/iphone-perf-r73-home-f2-ceiling-from-door-night.jpg) |
| Friends Lane West Verge | Sideways iPhone | 0.67 | 6.00 | 4 | 140,540 | 88 | 90 | [View](round-73/iphone-perf-r73-friends-lane-west-verge-night.jpg) |
| Bus Town Shelter Reverse | Sideways iPhone | 0.39 | 7.77 | 3 | 360,223 | 248 | 90 | [View](round-73/iphone-perf-r73-bus-town-shelter-reverse-night.jpg) |
| Beach Surf Low Reverse | Sideways iPhone | 3.58 | 5.03 | 18 | 17,160 | 36 | 90 | [View](round-73/iphone-perf-r73-beach-surf-low-reverse-night.jpg) |
| Beach Pier Seaward From Mid | Sideways iPhone | 2.5 | 5.20 | 13 | 16,782 | 44 | 90 | [View](round-73/iphone-perf-r73-beach-pier-seaward-from-mid-night.jpg) |
| Club Darts Side Return | Sideways iPhone | 4.84 | 5.17 | 25 | 5,432 | 45 | 95 | [View](round-73/iphone-perf-r73-club-darts-side-return-night.jpg) |
| Home Floor 2 Magazine Open | Sideways iPhone | 1.58 | 5.07 | 8 | 3,768 | 15 | 96 | [View](round-73/iphone-perf-r73-home-f2-magazine-open-night.jpg) |

The largest camera sample was **Stables Lesson Jump Reverse** on iPad, with **918,529 triangles and 748 draws**. [Heaviest view](round-73/ipad-perf-r73-stables-lesson-jump-reverse-night.jpg)

The three slowest software-rendered samples were Home Book Spine Side (Sideways iPhone, 0.04 FPS), Stables Lesson Return Gate (Sideways iPhone, 0.1 FPS), Bus Interior Park Seat (PC, 0.15 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 742,912 from city, 59,438 from farm animals and riders, 50,836 from hills and far trees, 28,730 from farm static. The main frustum included about 430,611 shadow-caster triangles. Its 25 glow or transparent meshes contributed about 1,738 triangles.

The largest draw-call sample was Stables Lesson Return Gate on Sideways iPhone at 791 calls. Its active lights were 1 HemisphereLight, 1 DirectionalLight shadow, with about 437,993 main-frustum shadow-caster triangles. [Most draws](round-73/iphone-perf-r73-stables-lesson-return-gate-night.jpg)

### Geometry candidates

- Split stables and farm-yard batches along the fences and sheds. Keep the hero horse and near silhouettes. Try fewer loops on distant fleece and small pipe caps.
- Crop submeshes can share materials and merge by bed. Test hidden soil faces under stems and the smallest forms in the distance. Keep budding and ripe shapes distinct.
- Split the bus and shelter along major view boundaries. Preserve the glass, deck and roof profile. Remove buried overlaps between planks and trim only after paired image checks.
- Home and club can keep small opaque props in floor or room batches. Check hidden faces behind wall-facing furniture, closed bottoms, lamp trim and shadows. Compare at guest eye height and at the Mafia table.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh. Multiple rows can refer to the same set of matching copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Bus Interior Park Seat · PC · 435,664 triangles</summary>

View `city` (-17.75, 2.78) at 09:54. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 219,579 shadow-caster triangles. 1 transparent or glow meshes with 22 triangles. [Screenshot](round-73/pc-perf-r73-bus-interior-park-seat-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Bus Interior Park Seat · Sideways iPhone · 308,825 triangles</summary>

View `city` (-17.75, 2.78) at 09:54. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 202,614 shadow-caster triangles. 22 transparent or glow meshes with 910 triangles. [Screenshot](round-73/iphone-perf-r73-bus-interior-park-seat-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Garden Ripe Three Winter Seed Types · Sideways iPhone · 165,692 triangles</summary>

View `city` (-110.03, -19.90) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,246 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/iphone-perf-r73-garden-ripe-three-winter-seed-types-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | 6,800 | 1 | 6,800 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | garden crop / buildWinterCrop · baked mesh outline | 1.48 × 0.19 × 1.06 | 6,512 | 1 | 6,512 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,116 | 1 | 5,116 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Friends Visit Active Room · Sideways iPhone · 4,220 triangles</summary>

View `visit` (1.30, 3.20) at 12:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 668 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/iphone-perf-r73-friends-visit-active-room-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | visitShell / visFill / laneBuild, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,644 | 1 | 1,644 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | visitShell / visFill / laneBuild, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Hazel / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | visitShell / visFill / laneBuild, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Hazel / peer avatar · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | visitShell / visFill / laneBuild, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Hazel / peer avatar · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | Hazel / peer avatar · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Hazel / peer avatar · baked mesh | 0.13 × 0.51 × 0.15 | 24 | 2 | 24 | Already low polygon. |
| 10 | Hazel / peer avatar · baked mesh | 0.13 × 0.51 × 0.15 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Farm Hen Yard South Gate · PC · 109,609 triangles</summary>

View `city` (-139.08, -103.86) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 39,102 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-farm-hen-yard-south-gate-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 16,514 | 1 | 16,514 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,550 | 1 | 9,550 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,550 | 1 | 9,550 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,504 | 1 | 5,504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,744 | 1 | 2,744 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Cow Pasture North Rail · PC · 53,136 triangles</summary>

View `city` (-123.28, -110.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 21,538 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-farm-cow-pasture-north-rail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 3,801 | 1 | 3,801 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 3,801 | 1 | 3,801 | Use fewer segments on far hill and tree silhouettes. |
| 8 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 3,060 | 1 | 3,060 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 1,960 | 1 | 1,960 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Tractor From Path · PC · 66,816 triangles</summary>

View `city` (-129.10, -101.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 30,000 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-farm-tractor-from-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,400 | 1 | 10,400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,288 | 1 | 4,288 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,112 | 1 | 2,112 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 1,942 | 1 | 1,942 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Paddock Low Rail · PC · 67,605 triangles</summary>

View `city` (-114.05, -103.01) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 26,898 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-stables-paddock-low-rail-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,504 | 1 | 5,504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 5,440 | 1 | 5,440 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,280 | 1 | 2,280 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Lesson Offer From West · PC · 50,078 triangles</summary>

View `city` (-166.27, -96.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,618 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-stables-lesson-offer-from-west-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,294 | 1 | 3,294 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,072 | 1 | 3,072 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 43 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Garden Beds From Entry · PC · 116,600 triangles</summary>

View `city` (-110.05, -16.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 35,946 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-garden-beds-from-entry-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,634 | 1 | 19,634 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Garden Bed Reverse · PC · 438,173 triangles</summary>

View `city` (-112.70, -23.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 244,964 shadow-caster triangles. 22 transparent or glow meshes with 912 triangles. [Screenshot](round-73/pc-perf-r73-garden-bed-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Home Magazine Corner Shelf · PC · 3,714 triangles</summary>

View `home` (1.68, 1.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-home-magazine-corner-shelf-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Floor 2 Arrival Reverse · PC · 3,640 triangles</summary>

View `home` (-2.95, 40.31) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 72 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-home-f2-arrival-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Friends Lane Front Path · PC · 196,672 triangles</summary>

View `city` (-91.24, -13.63) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 129,091 shadow-caster triangles. 5 transparent or glow meshes with 10 triangles. [Screenshot](round-73/pc-perf-r73-friends-lane-front-path-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,976 | 1 | 15,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,040 | 1 | 12,040 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 7,524 | 1 | 7,524 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bus Town Boardwalk Approach · PC · 335,737 triangles</summary>

View `city` (-16.11, 5.51) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 204,566 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/pc-perf-r73-bus-town-boardwalk-approach-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,808 | 1 | 8,808 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Bus Beach Shelter First Plank · PC · 20,342 triangles</summary>

View `beach` (-26.72, -0.06) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,610 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/pc-perf-r73-bus-beach-shelter-first-plank-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busTick, batch 4 · baked mesh outline | 172.14 × 24.27 × 480.13 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busTick, batch 4 · baked mesh | 171.23 × 23.90 × 478.36 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBus / busTick, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,278 | 1 | 3,278 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBus / busTick, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,272 | 1 | 3,272 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBus / busTick, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBus / busTick, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBus / busTick, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBus / busTick, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 332 | 1 | 332 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBus / busTick, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 200 | 1 | 200 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach West Waterline Along Shore · PC · 23,138 triangles</summary>

View `beach` (-15.80, 7.75) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 15,636 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/pc-perf-r73-beach-west-waterline-along-shore-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachCull, batch 4 · baked mesh outline | 172.14 × 24.27 × 480.13 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachCull, batch 4 · baked mesh | 171.23 × 23.90 × 478.36 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachCull, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,126 | 1 | 3,126 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / beachCull, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,120 | 1 | 3,120 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / beachCull, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / beachCull, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / beachCull, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / beachCull, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / beachCull, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Step Sand Side · PC · 17,582 triangles</summary>

View `beach` (10.38, -13.80) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/pc-perf-r73-beach-pier-step-sand-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachCull, batch 4 · baked mesh outline | 172.14 × 24.27 × 480.13 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachCull, batch 4 · baked mesh | 171.23 × 23.90 × 478.36 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachCull, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / beachCull, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 940 | 1 | 940 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / beachCull, batch 7 · baked mesh | 36.89 × 10.31 × 15.42 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / beachCull, batch 10 · baked mesh | 38.43 × 11.52 × 16.80 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach / beachCull, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 508 | 1 | 508 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / beachCull, batch 8 · baked mesh | 25.27 × 9.52 × 18.06 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / beachCull, batch 5 · baked mesh | 26.93 × 12.22 × 18.80 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Table Door Side · PC · 36,662 triangles</summary>

View `mafia` (0.24, 2.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,656 shadow-caster triangles. 11 transparent or glow meshes with 68 triangles. [Screenshot](round-73/pc-perf-r73-club-table-door-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Farm Hen Trough Oblique · iPad · 62,430 triangles</summary>

View `city` (-135.46, -103.84) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 30,384 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/ipad-perf-r73-farm-hen-trough-oblique-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 8,900 | 1 | 8,900 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 2,240 | 1 | 2,240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Farm Sheep Wool Left · iPad · 51,196 triangles</summary>

View `city` (-150.43, -101.48) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 9,026 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/ipad-perf-r73-farm-sheep-wool-left-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 2,816 | 1 | 2,816 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 1,086 | 1 | 1,086 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Stables Paddock Side Approach · iPad · 213,956 triangles</summary>

View `city` (-125.86, -103.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 111,211 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/ipad-perf-r73-stables-paddock-side-approach-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 12,983 | 1 | 12,983 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,968 | 1 | 10,968 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,414 | 1 | 9,414 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 18.00 × 5.42 × 15.77 | 7,048 | 1 | 7,048 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 6,930 | 1 | 6,930 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables Lesson Jump Reverse · iPad · 918,529 triangles</summary>

View `city` (-184.20, -108.75) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 430,611 shadow-caster triangles. 25 transparent or glow meshes with 1,738 triangles. [Screenshot](round-73/ipad-perf-r73-stables-lesson-jump-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,586 | 1 | 19,586 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables Riding Path Apex · iPad · 60,670 triangles</summary>

View `city` (-150.80, -97.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,466 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/ipad-perf-r73-stables-riding-path-apex-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,840 | 1 | 3,840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 3,480 | 1 | 3,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Garden Beds Low Sidewall · iPad · 102,424 triangles</summary>

View `city` (-109.67, -20.22) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 36,228 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/ipad-perf-r73-garden-beds-low-sidewall-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,116 | 1 | 5,116 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Garden Kennel Back Gate · iPad · 161,637 triangles</summary>

View `city` (-108.18, -21.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 87,528 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/ipad-perf-r73-garden-kennel-back-gate-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,784 | 1 | 8,784 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,678 | 1 | 8,678 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,760 | 1 | 5,760 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Home Sofa Wall Low · iPad · 5,330 triangles</summary>

View `home` (-0.83, 0.78) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,238 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/ipad-perf-r73-home-sofa-wall-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | discoball / buildFurn · Sphere | 0.05 × 0.05 × 0.05 | 30 | 3 | 30 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | discoball / buildFurn · Sphere | 0.05 × 0.05 × 0.05 | 30 | 3 | 30 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Floor 2 Window Across · iPad · 3,628 triangles</summary>

View `home` (0.81, 39.52) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 60 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/ipad-perf-r73-home-f2-window-across-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildHome / buildFurn, batch 3 · Plane | 12.00 × 10.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Friends Lane Mailbox Side · iPad · 112,710 triangles</summary>

View `city` (-93.25, -7.74) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 86,714 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/ipad-perf-r73-friends-lane-mailbox-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 7,900 | 1 | 7,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,548 | 1 | 6,548 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.07 × 4.74 × 30.01 | 6,314 | 1 | 6,314 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 26.12 × 4.79 × 30.04 | 5,960 | 1 | 5,960 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 8.66 × 30.31 | 4,768 | 1 | 4,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Back Yard Fence · iPad · 110,943 triangles</summary>

View `city` (-104.04, -24.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 30,530 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/ipad-perf-r73-friends-lane-back-yard-fence-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Bus Beach Return From Sand · iPad · 20,390 triangles</summary>

View `beach` (-26.24, 2.17) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,456 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/ipad-perf-r73-bus-beach-return-from-sand-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBus / busTick, batch 4 · baked mesh outline | 173.86 × 22.24 × 478.56 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBus / busTick, batch 4 · baked mesh | 172.94 × 21.87 × 476.78 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBus / busTick, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,278 | 1 | 3,278 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBus / busTick, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,272 | 1 | 3,272 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBus / busTick, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildBus / busTick, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 464 | 1 | 464 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBus / busTick, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBus / busTick, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBus / busTick, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 388 | 1 | 388 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Rail Low · iPad · 18,254 triangles</summary>

View `beach` (18.57, -15.03) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,354 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/ipad-perf-r73-beach-pier-rail-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachCull, batch 4 · baked mesh outline | 173.86 × 22.24 × 478.56 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachCull, batch 4 · baked mesh | 172.94 × 21.87 × 476.78 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachCull, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / beachCull, batch 10 · baked mesh | 39.54 × 13.05 × 19.61 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / beachCull, batch 7 · baked mesh | 39.44 × 11.26 × 16.33 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / beachCull, batch 6 · baked mesh | 35.22 × 11.55 × 17.33 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / beachCull, batch 9 · baked mesh | 31.90 × 10.30 × 18.67 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / beachCull, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / beachCull, batch 8 · baked mesh | 27.01 × 12.06 × 17.35 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Tip Reverse · iPad · 29,678 triangles</summary>

View `beach` (23.13, -13.82) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 16,292 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/ipad-perf-r73-beach-pier-tip-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachCull, batch 4 · baked mesh outline | 173.86 × 22.24 × 478.56 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachCull, batch 4 · baked mesh | 172.94 × 21.87 × 476.78 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachCull, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / beachCull, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / beachCull, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 3,296 | 1 | 3,296 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / beachCull, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 3,280 | 1 | 3,280 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / beachCull, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / beachCull, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / beachCull, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Back Bar Counter Reverse · iPad · 61,531 triangles</summary>

View `mafia` (10.75, -0.24) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 16,520 shadow-caster triangles. 13 transparent or glow meshes with 97 triangles. [Screenshot](round-73/ipad-perf-r73-club-back-bar-counter-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 8,936 | 1 | 8,936 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 6,974 | 1 | 6,974 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 2 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Milking Shed East · Sideways iPhone · 90,444 triangles</summary>

View `city` (-114.40, -117.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 31,836 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/iphone-perf-r73-farm-milking-shed-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 10,960 | 1 | 10,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,096 | 1 | 4,096 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Farm Piglet Fence South · Sideways iPhone · 42,258 triangles</summary>

View `city` (-148.95, -126.30) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 1,309 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/iphone-perf-r73-farm-piglet-fence-south-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 1,458 | 1 | 1,458 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 1,458 | 1 | 1,458 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Farm Entrance Reverse Crosspath · Sideways iPhone · 846,925 triangles</summary>

View `city` (-111.20, -102.00) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 399,123 shadow-caster triangles. 27 transparent or glow meshes with 1,718 triangles. [Screenshot](round-73/iphone-perf-r73-farm-entrance-reverse-crosspath-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 14,038 | 1 | 14,038 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stables Lesson Return Gate · Sideways iPhone · 918,029 triangles</summary>

View `city` (-173.55, -98.23) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 437,993 shadow-caster triangles. 28 transparent or glow meshes with 1,774 triangles. [Screenshot](round-73/iphone-perf-r73-stables-lesson-return-gate-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,972 | 1 | 20,972 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,972 | 1 | 20,972 | Use fewer segments on far hill and tree silhouettes. |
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
<summary>Stables Lesson Mount Angle · Sideways iPhone · 52,092 triangles</summary>

View `city` (-169.05, -95.31) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,958 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/iphone-perf-r73-stables-lesson-mount-angle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 3,966 | 1 | 3,966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 3,072 | 1 | 3,072 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 43 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Garden Mailbox To Yard · Sideways iPhone · 219,475 triangles</summary>

View `city` (-110.28, -7.12) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 140,952 shadow-caster triangles. 3 transparent or glow meshes with 742 triangles. [Screenshot](round-73/iphone-perf-r73-garden-mailbox-to-yard-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,872 | 1 | 9,872 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 6,862 | 1 | 6,862 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.56 × 7.34 × 33.10 | 6,734 | 1 | 6,734 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Book Spine Side · Sideways iPhone · 3,714 triangles</summary>

View `home` (2.45, 3.16) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/iphone-perf-r73-home-book-spine-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Ceiling Night Reverse · Sideways iPhone · 5,516 triangles</summary>

View `home` (2.47, 2.38) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,298 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-73/iphone-perf-r73-home-ceiling-night-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Stair Origin · Sideways iPhone · 3,894 triangles</summary>

View `home` (-2.85, 0.78) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 220 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-73/iphone-perf-r73-home-stair-origin-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder outline | 0.07 × 1.38 × 0.08 | 24 | 1 | 24 | Already low polygon. |
| 10 | lamp / buildFurn · Cylinder | 0.04 × 1.35 × 0.05 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Home Floor 2 Rail Low · Sideways iPhone · 3,790 triangles</summary>

View `home` (-2.51, 37.14) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/iphone-perf-r73-home-f2-rail-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Home Floor 2 Ceiling From Door · Sideways iPhone · 3,636 triangles</summary>

View `home` (0.43, 41.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 48 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/iphone-perf-r73-home-f2-ceiling-from-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildHome / buildFurn, batch 3 · Box outline | 4.20 × 3.20 × 0.85 | 6 | 2 | 6 | Already low polygon. |
| 10 | buildHome / buildFurn, batch 3 · Box outline | 4.20 × 3.20 × 0.85 | 6 | 2 | 6 | Already low polygon. |

</details>

<details>
<summary>Friends Lane West Verge · Sideways iPhone · 140,540 triangles</summary>

View `city` (-105.42, -3.62) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 20,136 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-73/iphone-perf-r73-friends-lane-west-verge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,838 | 1 | 19,838 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,156 | 1 | 4,156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bus Town Shelter Reverse · Sideways iPhone · 360,223 triangles</summary>

View `city` (-19.32, 5.86) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 215,672 shadow-caster triangles. 12 transparent or glow meshes with 904 triangles. [Screenshot](round-73/iphone-perf-r73-bus-town-shelter-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,597 | 1 | 18,597 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,000 | 1 | 11,000 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,532 | 1 | 10,532 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,982 | 1 | 9,982 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Beach Surf Low Reverse · Sideways iPhone · 17,160 triangles</summary>

View `beach` (2.73, -9.21) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,352 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/iphone-perf-r73-beach-surf-low-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachCull, batch 4 · baked mesh outline | 169.19 × 23.00 × 472.16 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachCull, batch 4 · baked mesh | 168.28 × 22.63 × 470.38 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachCull, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,300 | 1 | 1,300 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / beachCull, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / beachCull, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 868 | 1 | 868 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / beachCull, batch 6 · baked mesh | 31.05 × 10.58 × 16.70 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBeach / beachCull, batch 9 · baked mesh | 32.53 × 10.75 × 17.88 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach / beachCull, batch 8 · baked mesh | 25.55 × 10.62 × 16.11 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / beachCull, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Beach Pier Seaward From Mid · Sideways iPhone · 16,782 triangles</summary>

View `beach` (16.65, -14.17) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 6,226 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-73/iphone-perf-r73-beach-pier-seaward-from-mid-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / beachCull, batch 4 · baked mesh outline | 169.19 × 23.00 × 472.16 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / beachCull, batch 4 · baked mesh | 168.28 × 22.63 × 470.38 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / beachCull, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBeach / beachCull, batch 10 · baked mesh | 38.20 × 10.79 × 18.13 | 840 | 1 | 840 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBeach / beachCull, batch 6 · baked mesh | 31.05 × 10.58 × 16.70 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildBeach / beachCull, batch 9 · baked mesh | 32.53 × 10.75 × 17.88 | 672 | 1 | 672 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildBeach / beachCull, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 536 | 1 | 536 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / beachCull, batch 8 · baked mesh | 25.55 × 10.62 × 16.11 | 504 | 1 | 504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach / beachCull, batch 0 · baked mesh | 0.94 × 2.00 × 2.40 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts Side Return · Sideways iPhone · 5,432 triangles</summary>

View `mafia` (9.59, -5.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-73/iphone-perf-r73-club-darts-side-return-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | mfBuildRooms / mfNpcs, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 1 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 1 · Sphere outline | 0.90 × 0.45 × 0.90 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs, batch 1 · Sphere | 0.84 × 0.42 × 0.84 | 380 | 1 | 380 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs, batch 1 · Sphere | 0.10 × 0.10 × 0.10 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 1 · Torus | 0.30 × 0.30 × 0.02 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Home Floor 2 Magazine Open · Sideways iPhone · 3,768 triangles</summary>

View `home` (0.00, 42.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 200 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-73/iphone-perf-r73-home-f2-magazine-open-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildHome / buildFurn, batch 3 · baked mesh | 17.84 × 9.10 × 10.08 | 1,776 | 1 | 1,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildHome / buildFurn, batch 3 · baked mesh outline | 16.29 × 7.40 × 10.10 | 1,248 | 1 | 1,248 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildHome / buildFurn, batch 3 · baked mesh | 18.20 × 9.60 × 10.60 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildHome / buildFurn, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 120 | 1 | 120 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

## Photographer’s patrol

46 day views and 46 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Beach Pier Rail Low | [Day](round-73/pc-r73-walk-beach-pier-rail-low-day.jpg) | [Night](round-73/pc-r73-walk-beach-pier-rail-low-night.jpg) |
| Beach Pier Seaward From Mid | [Day](round-73/pc-r73-walk-beach-pier-seaward-from-mid-day.jpg) | [Night](round-73/pc-r73-walk-beach-pier-seaward-from-mid-night.jpg) |
| Beach Pier Step Sand Side | [Day](round-73/pc-r73-walk-beach-pier-step-sand-side-day.jpg) | [Night](round-73/pc-r73-walk-beach-pier-step-sand-side-night.jpg) |
| Beach Pier Tip Reverse | [Day](round-73/pc-r73-walk-beach-pier-tip-reverse-day.jpg) | [Night](round-73/pc-r73-walk-beach-pier-tip-reverse-night.jpg) |
| Beach Surf Low Reverse | [Day](round-73/pc-r73-walk-beach-surf-low-reverse-day.jpg) | [Night](round-73/pc-r73-walk-beach-surf-low-reverse-night.jpg) |
| Beach West Waterline Along Shore | [Day](round-73/pc-r73-walk-beach-west-waterline-along-shore-day.jpg) | [Night](round-73/pc-r73-walk-beach-west-waterline-along-shore-night.jpg) |
| Bus Beach Return From Sand | [Day](round-73/pc-r73-walk-bus-beach-return-from-sand-day.jpg) | [Night](round-73/pc-r73-walk-bus-beach-return-from-sand-night.jpg) |
| Bus Beach Shelter First Plank | [Day](round-73/pc-r73-walk-bus-beach-shelter-first-plank-day.jpg) | [Night](round-73/pc-r73-walk-bus-beach-shelter-first-plank-night.jpg) |
| Bus Town Boardwalk Approach | [Day](round-73/pc-r73-walk-bus-town-boardwalk-approach-day.jpg) | [Night](round-73/pc-r73-walk-bus-town-boardwalk-approach-night.jpg) |
| Bus Town Shelter Reverse | [Day](round-73/pc-r73-walk-bus-town-shelter-reverse-day.jpg) | [Night](round-73/pc-r73-walk-bus-town-shelter-reverse-night.jpg) |
| Club Back Bar Counter Reverse | [Day](round-73/pc-r73-walk-club-back-bar-counter-reverse-day.jpg) | [Night](round-73/pc-r73-walk-club-back-bar-counter-reverse-night.jpg) |
| Club Darts Side Return | [Day](round-73/pc-r73-walk-club-darts-side-return-day.jpg) | [Night](round-73/pc-r73-walk-club-darts-side-return-night.jpg) |
| Club Table Door Side | [Day](round-73/pc-r73-walk-club-table-door-side-day.jpg) | [Night](round-73/pc-r73-walk-club-table-door-side-night.jpg) |
| Farm Cow Pasture North Rail | [Day](round-73/pc-r73-walk-farm-cow-pasture-north-rail-day.jpg) | [Night](round-73/pc-r73-walk-farm-cow-pasture-north-rail-night.jpg) |
| Farm Entrance Reverse Crosspath | [Day](round-73/pc-r73-walk-farm-entrance-reverse-crosspath-day.jpg) | [Night](round-73/pc-r73-walk-farm-entrance-reverse-crosspath-night.jpg) |
| Farm Hen Trough Oblique | [Day](round-73/pc-r73-walk-farm-hen-trough-oblique-day.jpg) | [Night](round-73/pc-r73-walk-farm-hen-trough-oblique-night.jpg) |
| Farm Hen Yard South Gate | [Day](round-73/pc-r73-walk-farm-hen-yard-south-gate-day.jpg) | [Night](round-73/pc-r73-walk-farm-hen-yard-south-gate-night.jpg) |
| Farm Milking Shed East | [Day](round-73/pc-r73-walk-farm-milking-shed-east-day.jpg) | [Night](round-73/pc-r73-walk-farm-milking-shed-east-night.jpg) |
| Farm Piglet Fence South | [Day](round-73/pc-r73-walk-farm-piglet-fence-south-day.jpg) | [Night](round-73/pc-r73-walk-farm-piglet-fence-south-night.jpg) |
| Farm Sheep Wool Left | [Day](round-73/pc-r73-walk-farm-sheep-wool-left-day.jpg) | [Night](round-73/pc-r73-walk-farm-sheep-wool-left-night.jpg) |
| Farm Tractor From Path | [Day](round-73/pc-r73-walk-farm-tractor-from-path-day.jpg) | [Night](round-73/pc-r73-walk-farm-tractor-from-path-night.jpg) |
| Friends Lane Back Yard Fence | [Day](round-73/pc-r73-walk-friends-lane-back-yard-fence-day.jpg) | [Night](round-73/pc-r73-walk-friends-lane-back-yard-fence-night.jpg) |
| Friends Lane Front Path | [Day](round-73/pc-r73-walk-friends-lane-front-path-day.jpg) | [Night](round-73/pc-r73-walk-friends-lane-front-path-night.jpg) |
| Friends Lane Mailbox Side | [Day](round-73/pc-r73-walk-friends-lane-mailbox-side-day.jpg) | [Night](round-73/pc-r73-walk-friends-lane-mailbox-side-night.jpg) |
| Friends Lane West Verge | [Day](round-73/pc-r73-walk-friends-lane-west-verge-day.jpg) | [Night](round-73/pc-r73-walk-friends-lane-west-verge-night.jpg) |
| Garden Bed Reverse | [Day](round-73/pc-r73-walk-garden-bed-reverse-day.jpg) | [Night](round-73/pc-r73-walk-garden-bed-reverse-night.jpg) |
| Garden Beds From Entry | [Day](round-73/pc-r73-walk-garden-beds-from-entry-day.jpg) | [Night](round-73/pc-r73-walk-garden-beds-from-entry-night.jpg) |
| Garden Beds Low Sidewall | [Day](round-73/pc-r73-walk-garden-beds-low-sidewall-day.jpg) | [Night](round-73/pc-r73-walk-garden-beds-low-sidewall-night.jpg) |
| Garden Kennel Back Gate | [Day](round-73/pc-r73-walk-garden-kennel-back-gate-day.jpg) | [Night](round-73/pc-r73-walk-garden-kennel-back-gate-night.jpg) |
| Garden Mailbox To Yard | [Day](round-73/pc-r73-walk-garden-mailbox-to-yard-day.jpg) | [Night](round-73/pc-r73-walk-garden-mailbox-to-yard-night.jpg) |
| Home Book Spine Side | [Day](round-73/pc-r73-walk-home-book-spine-side-day.jpg) | [Night](round-73/pc-r73-walk-home-book-spine-side-night.jpg) |
| Home Ceiling Night Reverse | [Day](round-73/pc-r73-walk-home-ceiling-night-reverse-day.jpg) | [Night](round-73/pc-r73-walk-home-ceiling-night-reverse-night.jpg) |
| Home Floor 2 Arrival Reverse | [Day](round-73/pc-r73-walk-home-f2-arrival-reverse-day.jpg) | [Night](round-73/pc-r73-walk-home-f2-arrival-reverse-night.jpg) |
| Home Floor 2 Ceiling From Door | [Day](round-73/pc-r73-walk-home-f2-ceiling-from-door-day.jpg) | [Night](round-73/pc-r73-walk-home-f2-ceiling-from-door-night.jpg) |
| Home Floor 2 Rail Low | [Day](round-73/pc-r73-walk-home-f2-rail-low-day.jpg) | [Night](round-73/pc-r73-walk-home-f2-rail-low-night.jpg) |
| Home Floor 2 Window Across | [Day](round-73/pc-r73-walk-home-f2-window-across-day.jpg) | [Night](round-73/pc-r73-walk-home-f2-window-across-night.jpg) |
| Home Magazine Corner Shelf | [Day](round-73/pc-r73-walk-home-magazine-corner-shelf-day.jpg) | [Night](round-73/pc-r73-walk-home-magazine-corner-shelf-night.jpg) |
| Home Sofa Wall Low | [Day](round-73/pc-r73-walk-home-sofa-wall-low-day.jpg) | [Night](round-73/pc-r73-walk-home-sofa-wall-low-night.jpg) |
| Home Stair Origin | [Day](round-73/pc-r73-walk-home-stair-origin-day.jpg) | [Night](round-73/pc-r73-walk-home-stair-origin-night.jpg) |
| Stables Lesson Jump Reverse | [Day](round-73/pc-r73-walk-stables-lesson-jump-reverse-day.jpg) | [Night](round-73/pc-r73-walk-stables-lesson-jump-reverse-night.jpg) |
| Stables Lesson Mount Angle | [Day](round-73/pc-r73-walk-stables-lesson-mount-angle-day.jpg) | [Night](round-73/pc-r73-walk-stables-lesson-mount-angle-night.jpg) |
| Stables Lesson Offer From West | [Day](round-73/pc-r73-walk-stables-lesson-offer-from-west-day.jpg) | [Night](round-73/pc-r73-walk-stables-lesson-offer-from-west-night.jpg) |
| Stables Lesson Return Gate | [Day](round-73/pc-r73-walk-stables-lesson-return-gate-day.jpg) | [Night](round-73/pc-r73-walk-stables-lesson-return-gate-night.jpg) |
| Stables Paddock Low Rail | [Day](round-73/pc-r73-walk-stables-paddock-low-rail-day.jpg) | [Night](round-73/pc-r73-walk-stables-paddock-low-rail-night.jpg) |
| Stables Paddock Side Approach | [Day](round-73/pc-r73-walk-stables-paddock-side-approach-day.jpg) | [Night](round-73/pc-r73-walk-stables-paddock-side-approach-night.jpg) |
| Stables Riding Path Apex | [Day](round-73/pc-r73-walk-stables-riding-path-apex-day.jpg) | [Night](round-73/pc-r73-walk-stables-riding-path-apex-night.jpg) |
