# Cozy Town Bug Hunt · Round 66

Tested **2026120713**, `claude/hunt-fixes` at `ecd82be7`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 2 scuff · 0 not working.

## VERIFY

### Bank and bus

| Round 65 ID | Profile | Result | What was replayed | Evidence |
| --- | --- | --- | --- | --- |
| B02 · Named bus refund | PC · light | Pass | A paid boarding moved 8,000 to 7,980 coins. A reload restored 8,000 and showed one +20 Get off the bus row. The second reload and the normal Get off control checked the memo and wallet again. | [PC](round-66/pc-r66-fare-paid-pc-light.jpg) · [PC](round-66/pc-r66-fare-reload-pc-light.jpg) · [PC](round-66/pc-r66-fare-second-reload-pc-light.jpg) · [PC](round-66/pc-r66-fare-get-off-pc-light.jpg) |
| B01 · Light credit contrast | PC · light | Pass | Credit #167a45 measured 5.38:1 on the transaction tile. | [PC](round-66/pc-r66-fare-get-off-pc-light.jpg) |
| B02 · Named bus refund | iPad · dark | Pass | A paid boarding moved 8,000 to 7,980 coins. A reload restored 8,000 and showed one +20 Get off the bus row. The second reload and the normal Get off control checked the memo and wallet again. | [iPad](round-66/ipad-r66-fare-paid-ipad-dark.jpg) · [iPad](round-66/ipad-r66-fare-reload-ipad-dark.jpg) · [iPad](round-66/ipad-r66-fare-second-reload-ipad-dark.jpg) · [iPad](round-66/ipad-r66-fare-get-off-ipad-dark.jpg) |
| B02 · Named bus refund | Sideways iPhone · dark | Pass | A paid boarding moved 8,000 to 7,980 coins. A reload restored 8,000 and showed one +20 Get off the bus row. The second reload and the normal Get off control checked the memo and wallet again. | [Sideways iPhone](round-66/iphone-r66-fare-paid-iphone-dark.jpg) · [Sideways iPhone](round-66/iphone-r66-fare-reload-iphone-dark.jpg) · [Sideways iPhone](round-66/iphone-r66-fare-second-reload-iphone-dark.jpg) · [Sideways iPhone](round-66/iphone-r66-fare-get-off-iphone-dark.jpg) |
| B02 · Named bus refund | iPad · light | Pass | A paid boarding moved 8,000 to 7,980 coins. A reload restored 8,000 and showed one +20 Get off the bus row. The second reload and the normal Get off control checked the memo and wallet again. | [iPad](round-66/ipad-r66-fare-paid-ipad-light.jpg) · [iPad](round-66/ipad-r66-fare-reload-ipad-light.jpg) · [iPad](round-66/ipad-r66-fare-second-reload-ipad-light.jpg) · [iPad](round-66/ipad-r66-fare-get-off-ipad-light.jpg) |
| B01 · Light credit contrast | iPad · light | Pass | Credit #167a45 measured 5.38:1 on the transaction tile. | [iPad](round-66/ipad-r66-fare-get-off-ipad-light.jpg) |
| B02 · Named bus refund | Sideways iPhone · light | Pass | A paid boarding moved 8,000 to 7,980 coins. A reload restored 8,000 and showed one +20 Get off the bus row. The second reload and the normal Get off control checked the memo and wallet again. | [Sideways iPhone](round-66/iphone-r66-fare-paid-iphone-light.jpg) · [Sideways iPhone](round-66/iphone-r66-fare-reload-iphone-light.jpg) · [Sideways iPhone](round-66/iphone-r66-fare-second-reload-iphone-light.jpg) · [Sideways iPhone](round-66/iphone-r66-fare-get-off-iphone-light.jpg) |
| B01 · Light credit contrast | Sideways iPhone · light | Pass | Credit #167a45 measured 5.38:1 on the transaction tile. | [Sideways iPhone](round-66/iphone-r66-fare-get-off-iphone-light.jpg) |

### Yard gear captions

The player used the on-screen action from beside each gear model. The replay measured the visible ready and playing captions against their pill widths. Pets and installed gear were supplied by local saves.

| Gear model | iPad landscape | Sideways iPhone | Evidence |
| --- | --- | --- | --- |
| Dog agility course | Pass | Pass | [iPad](round-66/ipad-r66-gear-dog-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-dog-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-dog-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-dog-normal-busy.jpg) |
| Dog agility course (style 2) | Pass | Pass | [iPad](round-66/ipad-r66-gear-dog2-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-dog2-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-dog2-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-dog2-normal-busy.jpg) |
| Cat tower with feather wand | Pass | Pass | [iPad](round-66/ipad-r66-gear-cat-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-cat-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-cat-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-cat-normal-busy.jpg) |
| Cat tower with feather wand (style 2) | Pass | Pass | [iPad](round-66/ipad-r66-gear-cat2-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-cat2-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-cat2-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-cat2-normal-busy.jpg) |
| Bunny hop hurdles | Pass | Pass | [iPad](round-66/ipad-r66-gear-bunny-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-bunny-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-bunny-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-bunny-normal-busy.jpg) |
| Bunny hop hurdles (style 2) | Pass | Pass | [iPad](round-66/ipad-r66-gear-bunny2-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-bunny2-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-bunny2-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-bunny2-normal-busy.jpg) |
| Hamster wheel and tube maze | Pass | Pass | [iPad](round-66/ipad-r66-gear-hamster-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-hamster-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-hamster-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-hamster-normal-busy.jpg) |
| Duck ramp and splash tub | Pass | Pass | [iPad](round-66/ipad-r66-gear-duck-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-duck-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-duck-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-duck-normal-busy.jpg) |
| Owl perch with flight hoops | Pass | Pass | [iPad](round-66/ipad-r66-gear-owl-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-owl-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-owl-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-owl-normal-busy.jpg) |
| Capybara zen bath | Pass | Pass | [iPad](round-66/ipad-r66-gear-capy-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-capy-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-capy-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-capy-normal-busy.jpg) |
| Monkey climbing bars and rings | Pass | Pass | [iPad](round-66/ipad-r66-gear-monkey-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-monkey-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-monkey-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-monkey-normal-busy.jpg) |
| Monkey climbing bars and rings (style 2) | Pass | Pass | [iPad](round-66/ipad-r66-gear-monkey2-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-monkey2-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-monkey2-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-monkey2-normal-busy.jpg) |
| Seal beach ball | Pass | Pass | [iPad](round-66/ipad-r66-gear-seal-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-seal-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-seal-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-seal-normal-busy.jpg) |
| Bear log and tyre swing | Pass | Pass | [iPad](round-66/ipad-r66-gear-bear-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-bear-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-bear-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-bear-normal-busy.jpg) |
| Snake flute and basket | Pass | Pass | [iPad](round-66/ipad-r66-gear-snake-normal-ready.jpg) · [iPad](round-66/ipad-r66-gear-snake-normal-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-snake-normal-ready.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-snake-normal-busy.jpg) |

**B03.** 30/30 standard-name profile-and-gear pairs fit both states.

At the 14-character name limit, the wide-letter test measured iPad dog 360 px in 294 px, iPad seal 360 px in 294 px, Sideways iPhone dog 360 px in 294 px, Sideways iPhone seal 360 px in 294 px. [iPad](round-66/ipad-r66-gear-dog-wide-busy.jpg) · [iPad](round-66/ipad-r66-gear-seal-wide-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-dog-wide-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-seal-wide-busy.jpg)

### Sideways iPhone map divider

| Round 65 ID | Profile | Result | What was replayed | Evidence |
| --- | --- | --- | --- | --- |
| B04 · Map divider | Sideways iPhone · light | Pass | The centered divider spans y 8–38 within the HUD bounds y 6–40. A native tap opened the big map. | [Sideways iPhone](round-66/iphone-r66-hud-map-divider-light.jpg) · [Sideways iPhone](round-66/iphone-r66-hud-map-open-light.jpg) |
| B04 · Map divider | Sideways iPhone · dark | Pass | The centered divider spans y 8–38 within the HUD bounds y 6–40. A native tap opened the big map. | [Sideways iPhone](round-66/iphone-r66-hud-map-divider-dark.jpg) · [Sideways iPhone](round-66/iphone-r66-hud-map-open-dark.jpg) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Town won in round 3. 9/9 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 👻 Round 2, night: Lucky Lucia was caught · 🗳️ Round 2, vote: Fern voted out (Mafia!) · 👻 Round 3, night: Tony Meatball was caught · 🗳️ Round 3, vote: Pip voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-66/iphone-r66-mafia-1-Fern-result.jpg) · [iPad](round-66/ipad-r66-mafia-1-Pip-result.jpg) · [iPad](round-66/ipad-r66-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 3. 11/11 logged body taps selected their targets. 👻 Round 1, night: Vinny Cannoli was caught · 👻 Round 2, night: Pip was caught · 🗳️ Round 2, vote: Nonna Rosa voted out (Mafia!) · 👻 Round 3, night: Lucky Lucia was caught · 🗳️ Round 3, vote: Gina Gelato voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-66/iphone-r66-mafia-2-Fern-result.jpg) · [iPad](round-66/ipad-r66-mafia-2-Pip-result.jpg) · [iPad](round-66/ipad-r66-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 Doctor · ✅ Done |
| Night | Detective | No | 🔍 Detective · ✅ Done |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Doctor | No | 🩺 Doctor · ✅ Waiting… |
| Vote | Detective | No | 🔍 Detective · 👆 Tap who to vote out |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [iPad](round-66/ipad-r66-mafia-1-Ash-eyes.jpg) · [Sideways iPhone](round-66/iphone-r66-mafia-2-Fern-eyes.jpg) · [iPad](round-66/ipad-r66-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-66/ipad-r66-mafia-2-Pip-ghost-vote.jpg) · [Sideways iPhone](round-66/iphone-r66-mafia-1-Fern-ghost-vote.jpg) · [iPad](round-66/ipad-r66-mafia-1-Pip-night-body.jpg) · [iPad](round-66/ipad-r66-mafia-1-Pip-vote-body.jpg) · [iPad](round-66/ipad-r66-mafia-2-Ash-night-body.jpg) · [iPad](round-66/ipad-r66-mafia-2-Ash-vote-body.jpg) · [iPad](round-66/ipad-r66-mafia-2-Pip-night-body.jpg) · [iPad](round-66/ipad-r66-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-66/iphone-r66-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-66/iphone-r66-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-66/iphone-r66-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-66/iphone-r66-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Library | Read books from four sides, checked the Bookworm card, tried after-hours reading, and sat where the watcher could see. | [Sideways iPhone](round-66/iphone-r66-library-book-0.jpg) · [Sideways iPhone](round-66/iphone-r66-library-book-1.jpg) · [Sideways iPhone](round-66/iphone-r66-library-book-2.jpg) · [Sideways iPhone](round-66/iphone-r66-library-book-3.jpg) · [Sideways iPhone](round-66/iphone-r66-library-bookworm-reward.jpg) · [iPad](round-66/ipad-r66-library-friend-seat.jpg) · [Sideways iPhone](round-66/iphone-r66-library-night-closed.jpg) |
| Café row | Bought from the counters and compared the receipts with the price on each button. The watcher framed the shopper in the aisles. | [Sideways iPhone](round-66/iphone-r66-bakery-purchase-receipt.jpg) · [Sideways iPhone](round-66/iphone-r66-cafe-purchase-receipt.jpg) · [Sideways iPhone](round-66/iphone-r66-icecream-purchase-receipt.jpg) · [iPad](round-66/ipad-r66-bakery-purchase-watcher.jpg) · [iPad](round-66/ipad-r66-cafe-purchase-watcher.jpg) · [iPad](round-66/ipad-r66-icecream-purchase-watcher.jpg) |
| Cooking | Opened the stove after shopping and cooked a recipe with the ingredients in the bag. | [Sideways iPhone](round-66/iphone-r66-cooking-result.jpg) · [Sideways iPhone](round-66/iphone-r66-cooking-shop-milk.jpg) |
| Clothes Shop and Dress up | Bought a cap, checked the owned colour, used the fitting mirror, and checked a prepared pet outfit at home. | [iPad](round-66/ipad-r66-clothes-cap-watcher.jpg) · [Sideways iPhone](round-66/iphone-r66-clothes-cap-mirror.jpg) · [Sideways iPhone](round-66/iphone-r66-clothes-cap-new.jpg) · [Sideways iPhone](round-66/iphone-r66-clothes-cap-owned.jpg) · [Sideways iPhone](round-66/iphone-r66-dress-head-hat.jpg) |
| Tree Park zip-lines | Used the ride prompt from the Easy, Medium and Hard platforms. The watcher checked the rider and cable grip after allowing presence to catch up. | [iPad](round-66/ipad-r66-zip-replay-easy-1-watcher.jpg) · [iPad](round-66/ipad-r66-zip-replay-hard-0-watcher.jpg) · [iPad](round-66/ipad-r66-zip-replay-hard-3-watcher.jpg) · [iPad](round-66/ipad-r66-zip-replay-medium-2-watcher.jpg) · [Sideways iPhone](round-66/iphone-r66-zip-landed-easy-ipad.jpg) · [Sideways iPhone](round-66/iphone-r66-zip-landed-hard-ipad.jpg) · [Sideways iPhone](round-66/iphone-r66-zip-landed-medium-ipad.jpg) |
| Riding trail | Mounted a paddock horse, rode marked trail legs, jumped in the farm yard and dismounted. The watcher checked the rider from the side. | [iPad](round-66/ipad-r66-trail-mount-watch.jpg) · [iPad](round-66/ipad-r66-actual-trail-observer-1.jpg) · [iPad](round-66/ipad-r66-actual-trail-observer-3.jpg) · [iPad](round-66/ipad-r66-actual-trail-observer-5.jpg) · [Sideways iPhone](round-66/iphone-r66-actual-trail-dismount.jpg) · [iPad](round-66/ipad-r66-trail-jump-watch.jpg) · [Sideways iPhone](round-66/iphone-r66-trail-jump-player.jpg) · [Sideways iPhone](round-66/iphone-r66-trail-dismount.jpg) |
| Friends Lane | Knocked on a friend’s door. The host accepted, saw the guest arrive and sit, and the guest left through the house action. | [Sideways iPhone](round-66/iphone-r66-friends-lane-knock-paired.jpg) · [Sideways iPhone](round-66/iphone-r66-friends-lane-knock.jpg) · [iPad](round-66/ipad-r66-friend-home-arrival-paired.jpg) · [iPad](round-66/ipad-r66-friend-home-arrival.jpg) · [Sideways iPhone](round-66/iphone-r66-home-sees-visitor-paired.jpg) · [Sideways iPhone](round-66/iphone-r66-home-sees-visitor.jpg) · [Sideways iPhone](round-66/iphone-r66-friends-guest-seat-paired.jpg) · [iPad](round-66/ipad-r66-friends-leave-paired.jpg) · [PC](round-66/pc-r66-walked-friends-lane-1.jpg) · [PC](round-66/pc-r66-walked-friends-lane-2.jpg) |
| Club bar and darts | Used the Back Bar menu and played the darts round with the watcher outside. | [Sideways iPhone](round-66/iphone-r66-bar-menu47.jpg) · [Sideways iPhone](round-66/iphone-r66-bar-order47.jpg) · [Sideways iPhone](round-66/iphone-r66-darts-coolmath-finish.jpg) · [iPad](round-66/ipad-r66-darts-coolmath-watcher.jpg) |
| Delivery job | Picked up a boxed pizza, delivered it at the customer’s door and saw the payment. The watcher checked the held box. | [iPad](round-66/ipad-r66-pizza-held-watcher.jpg) · [Sideways iPhone](round-66/iphone-r66-pizza-picked-up.jpg) · [Sideways iPhone](round-66/iphone-r66-pizza-wallet-after.jpg) · [Sideways iPhone](round-66/iphone-job-pizza-finished-r36.jpg) |
| Pets, phone and dance | Played a pet-care action, toured the phone apps and played a home duet. | [Sideways iPhone](round-66/iphone-r66-pet-care-action.jpg) · [iPad](round-66/ipad-r66-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-66/iphone-r66-phone-map-iphone.jpg) · [iPad](round-66/ipad-r66-dance-duet-active.jpg) · [iPad](round-66/ipad-r66-dance-duet-result.jpg) · [Sideways iPhone](round-66/iphone-r66-dance-duet-active.jpg) · [Sideways iPhone](round-66/iphone-r66-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 35.6 m. The watcher saw alternating arm and leg swing with peaks of 0.43 and 0.54 radians, and 2.8 cm of body-height travel. [View](round-66/r66-side-player-iphone.webm) · [iPad](round-66/ipad-r66-r38-side-player-iphone-00.jpg) · [iPad](round-66/ipad-r66-r38-side-player-iphone-04.jpg) · [iPad](round-66/ipad-r66-r38-side-player-iphone-08.jpg) · [iPad](round-66/ipad-r66-r38-side-player-iphone-12.jpg) · [iPad](round-66/ipad-r66-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Friends Lane pet yard · dog course (−106.60, −24.55), seal beach ball (−106.85, −19.75) | Start a dog or seal playing with a 14-letter wide name. The busy caption needs 360 px and has 294 px, so it ends in “is p…” and hides the playing state and gear icon. The ready caption fits. Reproduced on iPad and sideways iPhone. | [iPad](round-66/ipad-r66-gear-dog-wide-busy.jpg) · [iPad](round-66/ipad-r66-gear-seal-wide-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-dog-wide-busy.jpg) · [Sideways iPhone](round-66/iphone-r66-gear-seal-wide-busy.jpg) |
| B02 | Scuff | 1 | Clothes Shop aisle near (0.50, 2.10) and Friends Lane near (−98.00, −8.00) | Equip a dog with the party hat or pink bow and let a friend watch it follow you. The owner sees the outfit colours, while the friend sees the accessory turn black. Both profiles received the correct outfit key. Repeated with both accessories in the Clothes Shop and on Friends Lane. | [Sideways iPhone](round-66/iphone-r66-pet-owner-accessory-hat.jpg) · [iPad](round-66/ipad-r66-pet-watcher-accessory-hat.jpg) · [Sideways iPhone](round-66/iphone-r66-pet-owner-accessory-bow.jpg) · [iPad](round-66/ipad-r66-pet-watcher-accessory-bow.jpg) · [iPad](round-66/ipad-r66-trail-jump-watch.jpg) |

## Suggested fix order

1. **B02.** Preserve the accessory groups during the second bake in `mpPetsBuild()`. The observer material requests vertex colours while its accessory geometry lacks the colour attribute. The Pet Show builder already preserves these groups. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/ecd82be7c07665e7a9be2b1a0d8ddceeaecc4d3e/js/03-game.js#L2042) · [js/07-designer.js](https://github.com/cute-games/cozy-town/blob/ecd82be7c07665e7a9be2b1a0d8ddceeaecc4d3e/js/07-designer.js#L244)
2. **B01.** In `gearLabel()`, shorten or truncate the name independently so “is playing!” remains visible. The 14-character input limit does not bound rendered width. [js/03-game.js](https://github.com/cute-games/cozy-town/blob/ecd82be7c07665e7a9be2b1a0d8ddceeaecc4d3e/js/03-game.js#L875)

## Self-review

- The bus result compared two reloads with the normal Get off action. Credit contrast used the computed row background.
- The local presence relay reproduced peer logic in six isolated profiles. All render timings use software rendering.
- Follow-up local replays checked interactions when the initial scripted route selected the wrong target or missed a control. The evidence above records each completed action.
- The six-client run captured no browser console errors.
- Both Mafia games finished on the normal timers. Twenty character-body taps registered during active phases. One extra tap landed as voting switched to the verdict and was excluded from the input-failure count.
- An early Hard zip-line watcher frame still showed the previous route after the camera reset. On separate replays of all three routes, the rider and grip matched once the next presence update arrived. A second Hard replay confirmed the result.
- The first Friends Lane fixture had no sofa. A furnished replay verified arrival, sitting, standing and leaving on both screens.
- Tree Park’s high view still submits distant farm geometry. The existing r34 A01 row covers that cost. [Round 34](round-34.md)

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Library Desk Tape | PC | 0.88 | 5.70 | 5 | 13,522 | 27 | 30 | [View](round-66/pc-perf-r66-library-desk-tape-day.jpg) |
| Café Counter Low | PC | 0.54 | 5.55 | 3 | 7,148 | 41 | 34 | [View](round-66/pc-perf-r66-cafe-counter-low-day.jpg) |
| Bakery Pastry Reverse | PC | 1.1 | 5.43 | 6 | 7,576 | 41 | 37 | [View](round-66/pc-perf-r66-bakery-pastry-reverse-day.jpg) |
| Ice Cream Tub South | PC | 0.97 | 6.20 | 6 | 5,180 | 39 | 40 | [View](round-66/pc-perf-r66-icecream-tub-south-day.jpg) |
| Clothes Mirror Door | PC | 1.75 | 5.15 | 9 | 3,136 | 14 | 42 | [View](round-66/pc-perf-r66-clothes-mirror-door-day.jpg) |
| Tree Zip Tower Side | PC | 0.71 | 5.60 | 4 | 49,908 | 32 | 45 | [View](round-66/pc-perf-r66-tree-zip-tower-side-day.jpg) |
| Trail Paddock Entrance | PC | 0.29 | 6.98 | 2 | 78,828 | 391 | 46 | [View](round-66/pc-perf-r66-trail-paddock-entrance-day.jpg) |
| Friends Front Gate Low | PC | 0.29 | 7.00 | 2 | 199,566 | 112 | 50 | [View](round-66/pc-perf-r66-friends-front-gate-low-day.jpg) |
| Friends Living Sofa | PC | 0.91 | 5.50 | 5 | 5,648 | 73 | 53 | [View](round-66/pc-perf-r66-friends-living-sofa-day.jpg) |
| Club Round Table | PC | 0.31 | 6.43 | 2 | 38,956 | 396 | 68 | [View](round-66/pc-perf-r66-club-round-table-day.jpg) |
| Library Beanbag Seam | iPad | 1 | 6.00 | 6 | 7,232 | 15 | 30 | [View](round-66/ipad-perf-r66-library-beanbag-seam-night.jpg) |
| Café Chair Leg Close | iPad | 0.89 | 5.60 | 5 | 8,552 | 16 | 32 | [View](round-66/ipad-perf-r66-cafe-chair-leg-close-night.jpg) |
| Bakery Counter Edge | iPad | 0.55 | 5.43 | 3 | 4,584 | 31 | 35 | [View](round-66/ipad-perf-r66-bakery-counter-edge-night.jpg) |
| Ice Cream Booth Side | iPad | 1.64 | 5.48 | 9 | 4,300 | 14 | 36 | [View](round-66/ipad-perf-r66-icecream-booth-side-night.jpg) |
| Clothes Rack Along Aisle | iPad | 1.5 | 5.35 | 8 | 3,208 | 14 | 37 | [View](round-66/ipad-perf-r66-clothes-rack-along-aisle-night.jpg) |
| Tree Zip Look Back | iPad | 0.14 | 7.10 | 1 | 428,288 | 284 | 57 | [View](round-66/ipad-perf-r66-tree-zip-look-back-night.jpg) |
| Trail Larch Corner | iPad | 0.66 | 6.08 | 4 | 109,774 | 84 | 58 | [View](round-66/ipad-perf-r66-trail-larch-corner-night.jpg) |
| Friends Neighbour Road | iPad | 0.45 | 6.68 | 3 | 124,934 | 78 | 58 | [View](round-66/ipad-perf-r66-friends-neighbour-road-night.jpg) |
| Friends Window Side | iPad | 1.59 | 5.02 | 8 | 3,586 | 12 | 59 | [View](round-66/ipad-perf-r66-friends-window-side-night.jpg) |
| Club Back Bar | iPad | 0.71 | 5.67 | 4 | 28,884 | 86 | 72 | [View](round-66/ipad-perf-r66-club-back-bar-night.jpg) |
| Library Shelf Label Side | Sideways iPhone | 1.17 | 5.12 | 6 | 8,520 | 12 | 29 | [View](round-66/iphone-perf-r66-library-shelf-label-side-night.jpg) |
| Library Under Table | Sideways iPhone | 1.58 | 5.70 | 9 | 17,518 | 17 | 30 | [View](round-66/iphone-perf-r66-library-under-table-night.jpg) |
| Café Row Street | Sideways iPhone | 0.29 | 10.35 | 3 | 275,576 | 181 | 40 | [View](round-66/iphone-perf-r66-cafe-row-street-night.jpg) |
| Bakery Pastry Reverse | Sideways iPhone | 2.17 | 5.07 | 11 | 6,520 | 29 | 43 | [View](round-66/iphone-perf-r66-bakery-pastry-reverse-night.jpg) |
| Clothes Floor Pink Fold | Sideways iPhone | 3.36 | 5.07 | 17 | 3,264 | 16 | 45 | [View](round-66/iphone-perf-r66-clothes-floor-pink-fold-night.jpg) |
| Tree Zip Cables North | Sideways iPhone | 0.59 | 5.07 | 3 | 67,004 | 34 | 48 | [View](round-66/iphone-perf-r66-tree-zip-cables-north-night.jpg) |
| Trail Ridge Reverse | Sideways iPhone | 0.08 | 25.02 | 2 | 836,839 | 666 | 76 | [View](round-66/iphone-perf-r66-trail-ridge-reverse-night.jpg) |
| Friends Back Garden Snow | Sideways iPhone | 0.99 | 5.05 | 5 | 140,667 | 66 | 76 | [View](round-66/iphone-perf-r66-friends-back-garden-snow-night.jpg) |
| Friends Door Path Side | Sideways iPhone | 0.48 | 6.28 | 3 | 178,782 | 101 | 77 | [View](round-66/iphone-perf-r66-friends-door-path-side-night.jpg) |
| Club Darts Lane | Sideways iPhone | 1.99 | 5.03 | 10 | 2,388 | 21 | 81 | [View](round-66/iphone-perf-r66-club-darts-lane-night.jpg) |
| Trail Outer Route | iPad | 0.22 | 13.58 | 3 | 312,046 | 280 | 43 | [View](round-66/ipad-perf-r66-trail-outer-route-day.jpg) |
| Friends Visitor Living | iPad | 1.97 | 5.07 | 10 | 5,408 | 40 | 34 | [View](round-66/ipad-perf-r66-friends-visitor-living-night.jpg) |

The largest camera sample was **Trail Ridge Reverse** on Sideways iPhone, with **836,839 triangles and 666 draws**. [Heaviest view](round-66/iphone-perf-r66-trail-ridge-reverse-night.jpg)

The three slowest software-rendered samples were Trail Ridge Reverse (Sideways iPhone, 0.08 FPS), Tree Zip Look Back (iPad, 0.14 FPS), Trail Outer Route (iPad, 0.22 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 635,872 from city, 108,728 from farm animals and riders, 48,316 from hills and far trees, 25,413 from holiday decorations and Santa. The main frustum included about 402,281 shadow-caster triangles. Its 18 glow or transparent meshes contributed about 1,702 triangles.

### Geometry candidates

- **Library and café row.** Compare lower segment counts on tiny cup rims, cake decorations and chair hardware. Omit interior shelf joins and batch the backs of fixed shop displays by aisle. Keep the labels and silhouettes visible from the customer side.
- **Clothes Shop.** Merge adjacent fixed shelving and trim per material. Remove covered joins inside display backs. Keep fitting-room and wearable models separate because their poses and materials change.
- **Tree Park and the riding trail.** Split the static spans around corners and under high platforms. Try fewer segments on small cable clamps and other distant fittings. Compare the cables, route markers, horses and their shadows from both ends.
- **Friends Lane and club.** Trim faces hidden inside wall and floor joins. Compare nearby vs distant render spans for fences and garden borders. Keep furniture, peer rigs, tags and darts pieces independent from the shell.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh only. Matching rows can refer to the same set of copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Library Desk Tape · PC · 13,522 triangles</summary>

View `library` (2.30, -1.15) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,676 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/pc-perf-r66-library-desk-tape-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 6,396 | 1 | 6,396 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 6,108 | 1 | 6,108 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildLibrary scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Café Counter Low · PC · 7,148 triangles</summary>

View `cafe` (-0.90, -0.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,434 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/pc-perf-r66-cafe-counter-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / buildCity, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,914 | 1 | 2,914 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / buildCity, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,250 | 1 | 2,250 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / buildCity, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / buildCity, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe / buildCity scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe / buildCity, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe / buildCity scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery Pastry Reverse · PC · 7,576 triangles</summary>

View `bakery` (3.65, -1.18) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/pc-perf-r66-bakery-pastry-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 2,856 | 1 | 2,856 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,728 | 1 | 1,728 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Tub South · PC · 5,180 triangles</summary>

View `icecream` (1.05, -0.21) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,850 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/pc-perf-r66-icecream-tub-south-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 966 | 1 | 966 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildIceCream scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Mirror Door · PC · 3,136 triangles</summary>

View `clothes` (4.30, 0.16) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 528 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/pc-perf-r66-clothes-mirror-door-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Zip Tower Side · PC · 49,908 triangles</summary>

View `city` (97.90, -41.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,926 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/pc-perf-r66-tree-zip-tower-side-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 12,173 | 1 | 12,173 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 12,173 | 1 | 12,173 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,314 | 1 | 10,314 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 43 · baked mesh | 26.29 × 9.05 × 78.17 | 1,812 | 1 | 1,812 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Trail Paddock Entrance · PC · 78,828 triangles</summary>

View `city` (-110.20, -104.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 34,744 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/pc-perf-r66-trail-paddock-entrance-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,504 | 1 | 5,504 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 3,164 | 1 | 3,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Friends Front Gate Low · PC · 199,566 triangles</summary>

View `city` (-90.60, -14.50) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 129,091 shadow-caster triangles. 7 transparent or glow meshes with 36 triangles. [Screenshot](round-66/pc-perf-r66-friends-front-gate-low-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 16,480 | 1 | 16,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 12,544 | 1 | 12,544 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 8,250 | 1 | 8,250 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 7,136 | 1 | 7,136 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Living Sofa · PC · 5,648 triangles</summary>

View `home` (-2.37, 2.64) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,514 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-66/pc-perf-r66-friends-living-sofa-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | laneLot / homeShell, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | laneLot / homeShell, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | laneLot / homeShell, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | laneLot / homeShell, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Round Table · PC · 38,956 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,872 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-66/pc-perf-r66-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Library Beanbag Seam · iPad · 7,232 triangles</summary>

View `library` (-3.20, 2.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,580 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/ipad-perf-r66-library-beanbag-seam-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 3,352 | 1 | 3,352 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 3,128 | 1 | 3,128 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Café Chair Leg Close · iPad · 8,552 triangles</summary>

View `cafe` (1.45, 2.65) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,090 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/ipad-perf-r66-cafe-chair-leg-close-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / buildCity, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 3,894 | 1 | 3,894 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / buildCity, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 3,546 | 1 | 3,546 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / buildCity, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / buildCity, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe / buildCity, batch 0 · baked mesh | 12.06 × 1.30 × 3.00 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Bakery Counter Edge · iPad · 4,584 triangles</summary>

View `bakery` (-1.42, -0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/ipad-perf-r66-bakery-counter-edge-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,812 | 1 | 1,812 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 708 | 1 | 708 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Ice Cream Booth Side · iPad · 4,300 triangles</summary>

View `icecream` (-3.71, 2.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,022 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/ipad-perf-r66-icecream-booth-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,450 | 1 | 2,450 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,266 | 1 | 1,266 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes Rack Along Aisle · iPad · 3,208 triangles</summary>

View `clothes` (-3.83, -0.06) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 592 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/ipad-perf-r66-clothes-rack-along-aisle-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Tree Zip Look Back · iPad · 428,288 triangles</summary>

View `city` (110.90, -37.95) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 245,495 shadow-caster triangles. 4 transparent or glow meshes with 766 triangles. [Screenshot](round-66/ipad-perf-r66-tree-zip-look-back-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,985 | 1 | 9,985 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,985 | 1 | 9,985 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 8,946 | 1 | 8,946 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Trail Larch Corner · iPad · 109,774 triangles</summary>

View `city` (-137.40, -99.75) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 27,588 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-66/ipad-perf-r66-trail-larch-corner-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 13,546 | 1 | 13,546 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 13,546 | 1 | 13,546 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 11,974 | 1 | 11,974 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Neighbour Road · iPad · 124,934 triangles</summary>

View `city` (-106.15, -3.45) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 18,840 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-66/ipad-perf-r66-friends-neighbour-road-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 4,588 | 1 | 4,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 26 · baked mesh | 10.20 × 9.86 × 8.80 | 3,524 | 1 | 3,524 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Window Side · iPad · 3,586 triangles</summary>

View `home` (2.35, 1.46) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 60 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/ipad-perf-r66-friends-window-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | laneLot / homeShell, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | laneLot / homeShell, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | laneLot / homeShell, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | laneLot / homeShell, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | discofloor / buildFurn · Box outline | 2.43 × 0.05 × 2.43 | 12 | 1 | 12 | Already low polygon. |
| 10 | discofloor / buildFurn · Box | 2.40 × 0.02 × 2.40 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar · iPad · 28,884 triangles</summary>

View `mafia` (8.55, 0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,392 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-66/ipad-perf-r66-club-back-bar-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Library Shelf Label Side · Sideways iPhone · 8,520 triangles</summary>

View `library` (4.47, -1.14) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,284 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/iphone-perf-r66-library-shelf-label-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 4,104 | 1 | 4,104 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 3,960 | 1 | 3,960 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Library Under Table · Sideways iPhone · 17,518 triangles</summary>

View `library` (0.70, 1.64) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,592 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/iphone-perf-r66-library-under-table-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 8,544 | 1 | 8,544 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,208 | 1 | 8,208 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Café Row Street · Sideways iPhone · 275,576 triangles</summary>

View `city` (-10.55, 8.40) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 170,375 shadow-caster triangles. 26 transparent or glow meshes with 1,738 triangles. [Screenshot](round-66/iphone-perf-r66-cafe-row-street-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 12,040 | 1 | 12,040 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 9,804 | 1 | 9,804 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,040 | 1 | 9,040 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,586 | 1 | 8,586 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Bakery Pastry Reverse · Sideways iPhone · 6,520 triangles</summary>

View `bakery` (3.65, -1.18) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,128 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/iphone-perf-r66-bakery-pastry-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 2,856 | 1 | 2,856 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,728 | 1 | 1,728 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Crumb / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mrs. Crumb / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Clothes Floor Pink Fold · Sideways iPhone · 3,264 triangles</summary>

View `clothes` (4.32, -1.50) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 656 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/iphone-perf-r66-clothes-floor-pink-fold-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Tree Zip Cables North · Sideways iPhone · 67,004 triangles</summary>

View `city` (100.20, -44.30) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,926 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/iphone-perf-r66-tree-zip-cables-north-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,190 | 1 | 19,190 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,070 | 1 | 10,070 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 6,054 | 1 | 6,054 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 43 · baked mesh | 26.29 × 9.05 × 78.17 | 1,666 | 1 | 1,666 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildTreePark · baked mesh | 35.15 × 9.28 × 22.91 | 1,090 | 1 | 1,090 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildSky, distant hills and trees · baked mesh | 40.10 × 12.32 × 17.24 | 840 | 1 | 840 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 30.18 × 11.35 × 18.63 | 672 | 1 | 672 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Trail Ridge Reverse · Sideways iPhone · 836,839 triangles</summary>

View `city` (-151.00, -96.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 402,281 shadow-caster triangles. 18 transparent or glow meshes with 1,702 triangles. [Screenshot](round-66/iphone-perf-r66-trail-ridge-reverse-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,972 | 1 | 20,972 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,972 | 1 | 20,972 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,144 | 1 | 18,144 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,982 | 1 | 13,982 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,056 | 1 | 11,056 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Back Garden Snow · Sideways iPhone · 140,667 triangles</summary>

View `city` (-104.78, -23.48) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 59,262 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-66/iphone-perf-r66-friends-back-garden-snow-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 9,205 | 1 | 9,205 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 6,032 | 1 | 6,032 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 5,134 | 1 | 5,134 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,012 | 1 | 5,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 5,012 | 1 | 5,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Door Path Side · Sideways iPhone · 178,782 triangles</summary>

View `city` (-93.45, -8.32) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 126,379 shadow-caster triangles. 5 transparent or glow meshes with 566 triangles. [Screenshot](round-66/iphone-perf-r66-friends-door-path-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 12,058 | 1 | 12,058 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 9,172 | 1 | 9,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 26.12 × 4.79 × 30.04 | 6,464 | 1 | 6,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,388 triangles</summary>

View `mafia` (8.80, -7.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,476 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-66/iphone-perf-r66-club-darts-lane-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Trail Outer Route · iPad · 312,046 triangles</summary>

View `city` (-202.63, -145.79) at 12:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 165,953 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-66/ipad-perf-r66-trail-outer-route-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 17,806 | 1 | 17,806 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 17,806 | 1 | 17,806 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 9,512 | 1 | 9,512 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 9,300 | 1 | 9,300 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 8,309 | 1 | 8,309 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 8,099 | 1 | 8,099 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Visitor Living · iPad · 5,408 triangles</summary>

View `visit` (2.55, 1.40) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,418 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-66/ipad-perf-r66-friends-visitor-living-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | laneLot / homeShell, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,644 | 1 | 1,644 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | laneLot / homeShell, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | visit furniture · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | visit furniture · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | laneLot / homeShell, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Poppy / peer avatar · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | laneLot / homeShell, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | visit furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | visit furniture · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## Photographer’s patrol

32 day views and 32 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Bakery Counter Edge | [Day](round-66/pc-r66-walk-bakery-counter-edge-day.jpg) | [Night](round-66/pc-r66-walk-bakery-counter-edge-night.jpg) |
| Bakery Pastry Reverse | [Day](round-66/pc-r66-walk-bakery-pastry-reverse-day.jpg) | [Night](round-66/pc-r66-walk-bakery-pastry-reverse-night.jpg) |
| Café Chair Leg Close | [Day](round-66/pc-r66-walk-cafe-chair-leg-close-day.jpg) | [Night](round-66/pc-r66-walk-cafe-chair-leg-close-night.jpg) |
| Café Counter Low | [Day](round-66/pc-r66-walk-cafe-counter-low-day.jpg) | [Night](round-66/pc-r66-walk-cafe-counter-low-night.jpg) |
| Café Row Street | [Day](round-66/pc-r66-walk-cafe-row-street-day.jpg) | [Night](round-66/pc-r66-walk-cafe-row-street-night.jpg) |
| Clothes Counter Corner | [Day](round-66/pc-r66-walk-clothes-counter-corner-day.jpg) | [Night](round-66/pc-r66-walk-clothes-counter-corner-night.jpg) |
| Clothes Floor Pink Fold | [Day](round-66/pc-r66-walk-clothes-floor-pink-fold-day.jpg) | [Night](round-66/pc-r66-walk-clothes-floor-pink-fold-night.jpg) |
| Clothes Mirror Door | [Day](round-66/pc-r66-walk-clothes-mirror-door-day.jpg) | [Night](round-66/pc-r66-walk-clothes-mirror-door-night.jpg) |
| Clothes Rack Along Aisle | [Day](round-66/pc-r66-walk-clothes-rack-along-aisle-day.jpg) | [Night](round-66/pc-r66-walk-clothes-rack-along-aisle-night.jpg) |
| Club Back Bar | [Day](round-66/pc-r66-walk-club-back-bar-day.jpg) | [Night](round-66/pc-r66-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-66/pc-r66-walk-club-darts-lane-day.jpg) | [Night](round-66/pc-r66-walk-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-66/pc-r66-walk-club-round-table-day.jpg) | [Night](round-66/pc-r66-walk-club-round-table-night.jpg) |
| Friends Back Garden Snow | [Day](round-66/pc-r66-walk-friends-back-garden-snow-day.jpg) | [Night](round-66/pc-r66-walk-friends-back-garden-snow-night.jpg) |
| Friends Door Path Side | [Day](round-66/pc-r66-walk-friends-door-path-side-day.jpg) | [Night](round-66/pc-r66-walk-friends-door-path-side-night.jpg) |
| Friends Front Gate Low | [Day](round-66/pc-r66-walk-friends-front-gate-low-day.jpg) | [Night](round-66/pc-r66-walk-friends-front-gate-low-night.jpg) |
| Friends Living Sofa | [Day](round-66/pc-r66-walk-friends-living-sofa-day.jpg) | [Night](round-66/pc-r66-walk-friends-living-sofa-night.jpg) |
| Friends Neighbour Road | [Day](round-66/pc-r66-walk-friends-neighbour-road-day.jpg) | [Night](round-66/pc-r66-walk-friends-neighbour-road-night.jpg) |
| Friends Window Side | [Day](round-66/pc-r66-walk-friends-window-side-day.jpg) | [Night](round-66/pc-r66-walk-friends-window-side-night.jpg) |
| Ice Cream Booth Side | [Day](round-66/pc-r66-walk-icecream-booth-side-day.jpg) | [Night](round-66/pc-r66-walk-icecream-booth-side-night.jpg) |
| Ice Cream Tub South | [Day](round-66/pc-r66-walk-icecream-tub-south-day.jpg) | [Night](round-66/pc-r66-walk-icecream-tub-south-night.jpg) |
| Library Beanbag Seam | [Day](round-66/pc-r66-walk-library-beanbag-seam-day.jpg) | [Night](round-66/pc-r66-walk-library-beanbag-seam-night.jpg) |
| Library Desk Tape | [Day](round-66/pc-r66-walk-library-desk-tape-day.jpg) | [Night](round-66/pc-r66-walk-library-desk-tape-night.jpg) |
| Library Shelf Label Side | [Day](round-66/pc-r66-walk-library-shelf-label-side-day.jpg) | [Night](round-66/pc-r66-walk-library-shelf-label-side-night.jpg) |
| Library Under Table | [Day](round-66/pc-r66-walk-library-under-table-day.jpg) | [Night](round-66/pc-r66-walk-library-under-table-night.jpg) |
| Trail Larch Corner | [Day](round-66/pc-r66-walk-trail-larch-corner-day.jpg) | [Night](round-66/pc-r66-walk-trail-larch-corner-night.jpg) |
| Trail Lesson Wall Low | [Day](round-66/pc-r66-walk-trail-lesson-wall-low-day.jpg) | [Night](round-66/pc-r66-walk-trail-lesson-wall-low-night.jpg) |
| Trail Paddock Entrance | [Day](round-66/pc-r66-walk-trail-paddock-entrance-day.jpg) | [Night](round-66/pc-r66-walk-trail-paddock-entrance-night.jpg) |
| Trail Ridge Reverse | [Day](round-66/pc-r66-walk-trail-ridge-reverse-day.jpg) | [Night](round-66/pc-r66-walk-trail-ridge-reverse-night.jpg) |
| Tree Zip Bottom Low | [Day](round-66/pc-r66-walk-tree-zip-bottom-low-day.jpg) | [Night](round-66/pc-r66-walk-tree-zip-bottom-low-night.jpg) |
| Tree Zip Cables North | [Day](round-66/pc-r66-walk-tree-zip-cables-north-day.jpg) | [Night](round-66/pc-r66-walk-tree-zip-cables-north-night.jpg) |
| Tree Zip Look Back | [Day](round-66/pc-r66-walk-tree-zip-look-back-day.jpg) | [Night](round-66/pc-r66-walk-tree-zip-look-back-night.jpg) |
| Tree Zip Tower Side | [Day](round-66/pc-r66-walk-tree-zip-tower-side-day.jpg) | [Night](round-66/pc-r66-walk-tree-zip-tower-side-night.jpg) |
