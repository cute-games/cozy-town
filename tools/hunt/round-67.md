# Cozy Town Bug Hunt · Round 67

Tested **2026120714**, `claude/hunt-fixes` at `adcc7110`. Local Playwright Chromium profiles were PC 1367 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Captures include light and dark themes, day, night and winter. Six separate player saves shared a local presence relay. Calendar dates, role deals and repeatable camera poses were staged for coverage.

**New findings** · 0 lag · 1 scuff · 0 not working.

## VERIFY

### r66 B02 · Peer pet accessory colours

Dog, cat and bunny outfits were equipped with the ordinary Dress up controls. The watcher’s model and owner’s model were checked after the outfit key arrived. The close-ups use the live rendered pet from the two clients.

| Pet and outfit | Place | Owner → watcher | Result | Colour check | Evidence |
| --- | --- | --- | --- | --- | --- |
| Dog · No accessory | Clothes Shop | Sideways iPhone dark → iPad light | Pass | 0 owner / 0 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [Sideways iPhone](round-67/iphone-r67-outfit-clothes-dog-none-owner.jpg) · [iPad](round-67/ipad-r67-outfit-clothes-dog-none-watcher.jpg) |
| Dog · No accessory | Friends Lane | Sideways iPhone dark → iPad light | Pass | 0 owner / 0 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [Sideways iPhone](round-67/iphone-r67-outfit-lane-dog-none-owner.jpg) · [iPad](round-67/ipad-r67-outfit-lane-dog-none-watcher.jpg) |
| Dog · Party hat | Clothes Shop | Sideways iPhone dark → iPad light | Pass | 4 owner / 4 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [Sideways iPhone](round-67/iphone-r67-outfit-clothes-dog-hat-owner.jpg) · [iPad](round-67/ipad-r67-outfit-clothes-dog-hat-watcher.jpg) |
| Dog · Party hat | Friends Lane | Sideways iPhone dark → iPad light | Pass | 4 owner / 4 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [Sideways iPhone](round-67/iphone-r67-outfit-lane-dog-hat-owner.jpg) · [iPad](round-67/ipad-r67-outfit-lane-dog-hat-watcher.jpg) |
| Dog · Pink bow | Clothes Shop | Sideways iPhone dark → iPad light | Pass | 3 owner / 3 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [Sideways iPhone](round-67/iphone-r67-outfit-clothes-dog-bow-owner.jpg) · [iPad](round-67/ipad-r67-outfit-clothes-dog-bow-watcher.jpg) |
| Dog · Pink bow | Friends Lane | Sideways iPhone dark → iPad light | Pass | 3 owner / 3 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [Sideways iPhone](round-67/iphone-r67-outfit-lane-dog-bow-owner.jpg) · [iPad](round-67/ipad-r67-outfit-lane-dog-bow-watcher.jpg) |
| Cat · Pink bow | Clothes Shop | PC light → Sideways iPhone dark | Pass | 3 owner / 3 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [PC](round-67/pc-r67-outfit-clothes-cat-bow-owner.jpg) · [Sideways iPhone](round-67/iphone-r67-outfit-clothes-cat-bow-watcher.jpg) |
| Cat · Pink bow | Friends Lane | PC light → Sideways iPhone dark | Pass | 3 owner / 3 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [PC](round-67/pc-r67-outfit-lane-cat-bow-owner.jpg) · [Sideways iPhone](round-67/iphone-r67-outfit-lane-cat-bow-watcher.jpg) |
| Bunny · Party hat | Clothes Shop | iPad dark → Sideways iPhone light | Pass | 4 owner / 4 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [iPad](round-67/ipad-r67-outfit-clothes-bunny-hat-owner.jpg) · [Sideways iPhone](round-67/iphone-r67-outfit-clothes-bunny-hat-watcher.jpg) |
| Bunny · Party hat | Friends Lane | iPad dark → Sideways iPhone light | Pass | 4 owner / 4 watcher accessory vertex colours. 0 watcher head draws missing a colour attribute. | [iPad](round-67/ipad-r67-outfit-lane-bunny-hat-owner.jpg) · [Sideways iPhone](round-67/iphone-r67-outfit-lane-bunny-hat-watcher.jpg) |

### r66 B01 · Wide names on pet yard gear

The gear test used a legal 14-letter name, WWWWWWWWWWWWWW. The player opened each piece of gear through the regular action prompt. Measurements are for the busy caption on the HUD.

| Profile | Gear | Result | Busy label | Text width / available | Evidence |
| --- | --- | --- | --- | --- | --- |
| iPad · dark | dog | Pass | WWWWWWWWW… is playing! 🐕 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-dog-dark-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-dog-dark-wide-busy.jpg) |
| iPad · dark | seal | Pass | WWWWWWWWW… is playing! 🦭 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-seal-dark-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-seal-dark-wide-busy.jpg) |
| iPad · dark | dog | Pass | Marmalade… is playing! 🐕 | 218 / 246 px | [iPad](round-67/ipad-r67-gear-dog-dark-control-ready.jpg) · [iPad](round-67/ipad-r67-gear-dog-dark-control-busy.jpg) |
| iPad · dark | seal | Pass | Marmalade… is playing! 🦭 | 218 / 246 px | [iPad](round-67/ipad-r67-gear-seal-dark-control-ready.jpg) · [iPad](round-67/ipad-r67-gear-seal-dark-control-busy.jpg) |
| Sideways iPhone · light | dog | Pass | WWWWWWWWW… is playing! 🐕 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-dog-light-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-dog-light-wide-busy.jpg) |
| Sideways iPhone · light | seal | Pass | WWWWWWWWW… is playing! 🦭 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-seal-light-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-seal-light-wide-busy.jpg) |
| Sideways iPhone · light | dog | Pass | Marmalade… is playing! 🐕 | 218 / 246 px | [Sideways iPhone](round-67/iphone-r67-gear-dog-light-control-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-dog-light-control-busy.jpg) |
| Sideways iPhone · light | seal | Pass | Marmalade… is playing! 🦭 | 218 / 246 px | [Sideways iPhone](round-67/iphone-r67-gear-seal-light-control-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-seal-light-control-busy.jpg) |
| iPad · light | dog | Pass | WWWWWWWWW… is playing! 🐕 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-dog-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-dog-light-wide-busy.jpg) |
| iPad · light | dog2 | Pass | WWWWWWWWW… is playing! 🐕 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-dog2-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-dog2-light-wide-busy.jpg) |
| iPad · light | cat | Pass | WWWWWWWWW… is playing! 🐈 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-cat-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-cat-light-wide-busy.jpg) |
| iPad · light | cat2 | Pass | WWWWWWWWW… is playing! 🐈 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-cat2-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-cat2-light-wide-busy.jpg) |
| iPad · light | bunny | Pass | WWWWWWWWW… is playing! 🐇 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-bunny-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-bunny-light-wide-busy.jpg) |
| iPad · light | bunny2 | Pass | WWWWWWWWW… is playing! 🐇 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-bunny2-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-bunny2-light-wide-busy.jpg) |
| iPad · light | hamster | Pass | WWWWWWWWW… is playing! 🐹 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-hamster-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-hamster-light-wide-busy.jpg) |
| iPad · light | duck | Pass | WWWWWWWWW… is playing! 🦆 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-duck-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-duck-light-wide-busy.jpg) |
| iPad · light | owl | Pass | WWWWWWWWW… is playing! 🦉 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-owl-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-owl-light-wide-busy.jpg) |
| iPad · light | capy | Pass | WWWWWWWWW… is playing! ♨️ | 266 / 294 px | [iPad](round-67/ipad-r67-gear-capy-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-capy-light-wide-busy.jpg) |
| iPad · light | monkey | Pass | WWWWWWWWW… is playing! 🐒 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-monkey-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-monkey-light-wide-busy.jpg) |
| iPad · light | monkey2 | Pass | WWWWWWWWW… is playing! 🐒 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-monkey2-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-monkey2-light-wide-busy.jpg) |
| iPad · light | seal | Pass | WWWWWWWWW… is playing! 🦭 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-seal-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-seal-light-wide-busy.jpg) |
| iPad · light | bear | Pass | WWWWWWWWW… is playing! 🐻 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-bear-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-bear-light-wide-busy.jpg) |
| iPad · light | snake | Pass | WWWWWWWWW… is playing! 🎶 | 266 / 294 px | [iPad](round-67/ipad-r67-gear-snake-light-wide-ready.jpg) · [iPad](round-67/ipad-r67-gear-snake-light-wide-busy.jpg) |
| iPad · light | dog | Pass | Marmalade… is playing! 🐕 | 218 / 246 px | [iPad](round-67/ipad-r67-gear-dog-light-control-ready.jpg) · [iPad](round-67/ipad-r67-gear-dog-light-control-busy.jpg) |
| iPad · light | seal | Pass | Marmalade… is playing! 🦭 | 218 / 246 px | [iPad](round-67/ipad-r67-gear-seal-light-control-ready.jpg) · [iPad](round-67/ipad-r67-gear-seal-light-control-busy.jpg) |
| Sideways iPhone · dark | dog | Pass | WWWWWWWWW… is playing! 🐕 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-dog-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-dog-dark-wide-busy.jpg) |
| Sideways iPhone · dark | dog2 | Pass | WWWWWWWWW… is playing! 🐕 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-dog2-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-dog2-dark-wide-busy.jpg) |
| Sideways iPhone · dark | cat | Pass | WWWWWWWWW… is playing! 🐈 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-cat-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-cat-dark-wide-busy.jpg) |
| Sideways iPhone · dark | cat2 | Pass | WWWWWWWWW… is playing! 🐈 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-cat2-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-cat2-dark-wide-busy.jpg) |
| Sideways iPhone · dark | bunny | Pass | WWWWWWWWW… is playing! 🐇 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-bunny-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-bunny-dark-wide-busy.jpg) |
| Sideways iPhone · dark | bunny2 | Pass | WWWWWWWWW… is playing! 🐇 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-bunny2-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-bunny2-dark-wide-busy.jpg) |
| Sideways iPhone · dark | hamster | Pass | WWWWWWWWW… is playing! 🐹 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-hamster-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-hamster-dark-wide-busy.jpg) |
| Sideways iPhone · dark | duck | Pass | WWWWWWWWW… is playing! 🦆 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-duck-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-duck-dark-wide-busy.jpg) |
| Sideways iPhone · dark | owl | Pass | WWWWWWWWW… is playing! 🦉 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-owl-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-owl-dark-wide-busy.jpg) |
| Sideways iPhone · dark | capy | Pass | WWWWWWWWW… is playing! ♨️ | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-capy-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-capy-dark-wide-busy.jpg) |
| Sideways iPhone · dark | monkey | Pass | WWWWWWWWW… is playing! 🐒 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-monkey-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-monkey-dark-wide-busy.jpg) |
| Sideways iPhone · dark | monkey2 | Pass | WWWWWWWWW… is playing! 🐒 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-monkey2-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-monkey2-dark-wide-busy.jpg) |
| Sideways iPhone · dark | seal | Pass | WWWWWWWWW… is playing! 🦭 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-seal-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-seal-dark-wide-busy.jpg) |
| Sideways iPhone · dark | bear | Pass | WWWWWWWWW… is playing! 🐻 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-bear-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-bear-dark-wide-busy.jpg) |
| Sideways iPhone · dark | snake | Pass | WWWWWWWWW… is playing! 🎶 | 266 / 294 px | [Sideways iPhone](round-67/iphone-r67-gear-snake-dark-wide-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-snake-dark-wide-busy.jpg) |
| Sideways iPhone · dark | dog | Pass | Marmalade… is playing! 🐕 | 218 / 246 px | [Sideways iPhone](round-67/iphone-r67-gear-dog-dark-control-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-dog-dark-control-busy.jpg) |
| Sideways iPhone · dark | seal | Pass | Marmalade… is playing! 🦭 | 218 / 246 px | [Sideways iPhone](round-67/iphone-r67-gear-seal-dark-control-ready.jpg) · [Sideways iPhone](round-67/iphone-r67-gear-seal-dark-control-busy.jpg) |

Measured 34 wide-name gear checks and 8 standard-name controls.

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Mafia, Ash as Townsfolk. Mafia won in round 2. 5/5 logged body taps selected their targets. 👻 Round 1, night: Ash was caught · 🗳️ Round 1, vote: Paulie Pasta voted out (not Mafia) · 👻 Round 2, night: Big Sal was caught. The Mafia wins! 2 Mafia are still hiding and only 2 town players are left, so the town can't outvote them. 🎩 [Sideways iPhone](round-67/iphone-r67-mafia-1-Fern-result.jpg) · [iPad](round-67/ipad-r67-mafia-1-Pip-result.jpg) · [iPad](round-67/ipad-r67-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Townsfolk, Pip as Doctor, Ash as Detective. Town won in round 2. 9/9 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Paulie Pasta voted out (Mafia!) · 👻 Round 2, night: Pip was caught · 🗳️ Round 2, vote: Mama Mozzare… voted out (Mafia!). The town wins! Every Mafia is caught. 🏮 [Sideways iPhone](round-67/iphone-r67-mafia-2-Fern-result.jpg) · [iPad](round-67/ipad-r67-mafia-2-Pip-result.jpg) · [iPad](round-67/ipad-r67-mafia-2-Ash-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Night | Doctor | No | 🩺You are the Doctor!Each night, pick someone to protect (yourself too). |
| Night | Detective | No | 🔍You are the Detective!Each night, check someone: you learn if they are Mafia. |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result on the game’s normal phase timers. [Sideways iPhone](round-67/iphone-r67-mafia-2-Fern-eyes.jpg) · [iPad](round-67/ipad-r67-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-67/ipad-r67-mafia-2-Pip-ghost-vote.jpg) · [iPad](round-67/ipad-r67-mafia-1-Pip-night-body.jpg) · [iPad](round-67/ipad-r67-mafia-2-Ash-night-body.jpg) · [iPad](round-67/ipad-r67-mafia-2-Ash-vote-body.jpg) · [iPad](round-67/ipad-r67-mafia-2-Pip-night-body.jpg) · [iPad](round-67/ipad-r67-mafia-2-Pip-vote-body.jpg) · [Sideways iPhone](round-67/iphone-r67-mafia-1-Fern-night-body.jpg) · [Sideways iPhone](round-67/iphone-r67-mafia-1-Fern-vote-body.jpg) · [Sideways iPhone](round-67/iphone-r67-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-67/iphone-r67-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** The six-client run logged 0 WebGL context losses, 0 shader errors and 0 JavaScript page or HTTP errors.

## Team A · town play and watcher

I used the Pet Shop exhibits and farm enclosures for the Zoo request, the Toy Store model train and toy castle plus the beach sandcastle for Castle Hill, and the Toy Store claw for the Mall arcade.

| Area | Observed actions | Evidence |
| --- | --- | --- |
| Animal exhibits and farm | Inspected Pet Shop exhibits from all three storeys and toured the hen, sheep and piglet enclosures in snow. | [Sideways iPhone](round-67/iphone-r67-exhibit-pets-floor2-capys.jpg) · [Sideways iPhone](round-67/iphone-r67-exhibit-pets-floor2-ducks.jpg) · [Sideways iPhone](round-67/iphone-r67-exhibit-pets-floor3-bear.jpg) · [Sideways iPhone](round-67/iphone-r67-exhibit-pets-floor3-seal.jpg) · [Sideways iPhone](round-67/iphone-r67-exhibit-pets-west-hill.jpg) · [iPad](round-67/ipad-r67-zoo-farm-hens-rear-watcher.jpg) · [iPad](round-67/ipad-r67-zoo-farm-piglet-corner-watcher.jpg) · [iPad](round-67/ipad-r67-zoo-farm-sheep-snow-watcher.jpg) |
| Pet Shop stair tops | Walked both flights and looked from the last steps into the upper aisles. The watcher framed the player’s arrival. | [iPad](round-67/ipad-r67-pet-stairs-west-top-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-pet-stairs-west-top.jpg) · [iPad](round-67/ipad-r67-pet-stairs-west-arrival-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-pet-stairs-west-arrival.jpg) · [iPad](round-67/ipad-r67-pet-stairs-east-top-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-pet-stairs-east-top.jpg) · [iPad](round-67/ipad-r67-pet-stairs-east-arrival-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-pet-stairs-east-arrival.jpg) |
| Toy train and castle | Observed the moving shop train through its bends and checked the toy castle from both aisles. | [Sideways iPhone](round-67/iphone-r67-train-moving-0.jpg) · [Sideways iPhone](round-67/iphone-r67-train-moving-14.jpg) · [Sideways iPhone](round-67/iphone-r67-train-moving-7.jpg) · [iPad](round-67/ipad-r67-train-table-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-toy-castle-plinth-reverse.jpg) · [Sideways iPhone](round-67/iphone-r67-toy-castle-plinth-toyshop-door.jpg) |
| Toy sales | Bought the toy castle and checked the wallet and My stuff. | [Sideways iPhone](round-67/iphone-r67-toy-castle-purchase.jpg) |
| Beach sandcastle | Built and reset the sandcastle while the second player watched the stages. | [iPad](round-67/ipad-r67-sandcastle-watcher-0.jpg) · [iPad](round-67/ipad-r67-sandcastle-watcher-4.jpg) · [Sideways iPhone](round-67/iphone-r67-sandcastle-player-0.jpg) · [Sideways iPhone](round-67/iphone-r67-sandcastle-player-4.jpg) |
| Toy Store claw | Paid for an attempt, used Stop and Drop and observed the result and aisle view. | [Sideways iPhone](round-67/iphone-r67-claw-price.jpg) · [iPad](round-67/ipad-r67-claw-lift-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-claw-lift.jpg) · [Sideways iPhone](round-67/iphone-r67-claw-result.jpg) |
| Duck Dock and lake path | Walked the approach, deck and north shore in winter at night. Two replays with the players’ clocks aligned shared the feed at the dock tip and approach. | [PC](round-67/pc-r67-walked-duck-dock-1.jpg) · [PC](round-67/pc-r67-walked-duck-dock-2.jpg) · [PC](round-67/pc-r67-walked-duck-dock-3.jpg) · [PC](round-67/pc-r67-walked-duck-dock-4.jpg) · [PC](round-67/pc-r67-walked-lake-north-shore-1.jpg) · [PC](round-67/pc-r67-walked-lake-north-shore-2.jpg) · [PC](round-67/pc-r67-walked-lake-north-shore-3.jpg) · [iPad](round-67/ipad-r67-winter-dock-walk-watcher-0.jpg) · [iPad](round-67/ipad-r67-winter-dock-walk-watcher-1.jpg) · [iPad](round-67/ipad-r67-winter-dock-walk-watcher-2.jpg) · [Sideways iPhone](round-67/iphone-r67-winter-dock-walk-0.jpg) · [Sideways iPhone](round-67/iphone-r67-winter-dock-walk-1.jpg) · [Sideways iPhone](round-67/iphone-r67-winter-dock-walk-2.jpg) · [iPad](round-67/ipad-r67-duck-feed-synced-approach-player.jpg) · [iPad](round-67/ipad-r67-duck-feed-synced-tip-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-duck-feed-synced-approach-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-duck-feed-synced-tip-player.jpg) |
| Lake bench | Checked the two seats with serial input and with both players tapping during one presence interval. | [iPad](round-67/ipad-r67-bench-serial-after-b.jpg) · [Sideways iPhone](round-67/iphone-r67-bench-serial-after-watch.jpg) · [PC](round-67/pc-r67-bench-serial-after-a.jpg) · [Sideways iPhone](round-67/iphone-r67-bench-race-a-after-watch.jpg) · [PC](round-67/pc-r67-bench-race-b-after-watch.jpg) |
| Club bar and darts | Used the Back Bar menu and played the darts round with the watcher outside. | [Sideways iPhone](round-67/iphone-r67-bar-menu47.jpg) · [Sideways iPhone](round-67/iphone-r67-bar-order47.jpg) · [Sideways iPhone](round-67/iphone-r67-darts-coolmath-finish.jpg) · [iPad](round-67/ipad-r67-darts-coolmath-watcher.jpg) |
| Delivery job | Picked up a boxed pizza, delivered it at the customer’s door and saw the payment. The watcher checked the held box. | [iPad](round-67/ipad-r67-pizza-held-watcher.jpg) · [Sideways iPhone](round-67/iphone-r67-pizza-picked-up.jpg) · [Sideways iPhone](round-67/iphone-r67-pizza-wallet-after.jpg) · [Sideways iPhone](round-67/iphone-job-pizza-finished-r36.jpg) |
| Pets, phone and dance | Played a pet-care action, toured the phone apps and played a home duet. | [Sideways iPhone](round-67/iphone-r67-pet-care-action.jpg) · [iPad](round-67/ipad-r67-phone-held-watcher-iphone.jpg) · [Sideways iPhone](round-67/iphone-r67-phone-map-iphone.jpg) · [iPad](round-67/ipad-r67-dance-duet-active.jpg) · [iPad](round-67/ipad-r67-dance-duet-result.jpg) · [Sideways iPhone](round-67/iphone-r67-dance-duet-active.jpg) · [Sideways iPhone](round-67/iphone-r67-dance-duet-result.jpg) |

**Watcher’s side-on walk.** Over 18 captured views, the player traveled 19.8 m. The watcher saw alternating arm and leg swing with peaks of 0.44 and 0.55 radians, and 3.3 cm of body-height travel. [View](round-67/r67-side-player-iphone.webm) · [iPad](round-67/ipad-r67-r38-side-player-iphone-00.jpg) · [iPad](round-67/ipad-r67-r38-side-player-iphone-04.jpg) · [iPad](round-67/ipad-r67-r38-side-player-iphone-08.jpg) · [iPad](round-67/ipad-r67-r38-side-player-iphone-12.jpg) · [iPad](round-67/ipad-r67-r38-side-player-iphone-16.jpg)

## Confirmed findings

Severity 1 is minor, 2 affects a regular play flow, and 3 blocks play or loses progress. Each counted row reproduced in a second browser profile or a fresh run.

| ID | Kind | Severity | Where | What happens | Evidence |
| --- | --- | --- | --- | --- | --- |
| B01 | Scuff | 1 | Toy Store claw controls (−3.45, −1.75) | Use your last 10 coins and win a toy. The result disables Play again silently. A miss at the same zero balance explains “Not enough coins for another try.” Reproduced on PC and sideways iPhone. | [PC](round-67/pc-r67-claw-last-coin-light-win-1.jpg) · [PC](round-67/pc-r67-claw-last-coin-light-miss-2.jpg) · [Sideways iPhone](round-67/iphone-r67-claw-last-coin-dark-win-0.jpg) · [Sideways iPhone](round-67/iphone-r67-claw-last-coin-dark-miss-control.jpg) |

## Suggested fix order

1. **B01.** Use the same insufficient-funds note on winning and losing result cards in clawResult(). [js/07-designer.js](https://github.com/cute-games/cozy-town/blob/adcc7110fff5a3963f220e72c6aa91ece95d4698/js/07-designer.js#L712)

## Self-review

- Six isolated profiles used the game’s normal presence receiver with a local relay. All renderer timings use software rendering.
- Follow-up local replays checked interactions when the initial scripted route selected the wrong target or missed a control. The evidence above records each completed action.
- The six-client run captured no browser console errors.
- The claw result replay started with 10 coins and used the on-screen Stop and Drop controls. Both profiles won a toy and reached a zero balance. Each also reached a zero-balance miss control. The replay aligned the claw’s clock to aim. The prize outcome used the game’s normal random draw.
- The Duck Dock bench assigned separate seats on serial taps. When simultaneous taps briefly put both players in one seat, the game stood one up and displayed Taken by. A third player confirmed the settled pose.
- The life ring’s central details were checked from three angles on both day and night profiles. The railing and change in viewing angle account for the apparent interruption in the ring from the approach.
- The heavy turn back toward town at Duck Dock is the same view-dependent city cost tracked in r15 A01. The current renderer sample is in the Lag section. [Round 15](round-15.md)
- In the first Duck Dock feed the observer’s simulated clock lagged the feeder. With both clocks aligned, the player spent one bread and all three ducks reacted on both screens at the tip and at the approach.
- The first home-duet route missed the action prompt. A fresh host and guest used the ordinary Dance button, both loaded the song, and both reached the result after the full 85-second track.
- The six-client run captured no browser console errors. The follow-up duet ended on both profiles without browser console errors.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws are from the ranked main-camera frame in renderer.info.render. Texture counts are from renderer.info.memory. These emulated viewports shared CPU with recording and playtest clients. Use draw counts and ranked meshes for scene comparison. Timings describe this host. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Zoo Shop Front | PC | 0.19 | 10.52 | 2 | 188,460 | 187 | 37 | [View](round-67/pc-perf-r67-zoo-shop-front-day.jpg) |
| Zoo Front Puppy Case | PC | 0.46 | 6.50 | 3 | 44,836 | 185 | 40 | [View](round-67/pc-perf-r67-zoo-front-puppy-case-day.jpg) |
| Zoo Farm Sheep Snow | PC | 0.59 | 6.77 | 4 | 60,128 | 148 | 41 | [View](round-67/pc-perf-r67-zoo-farm-sheep-snow-day.jpg) |
| Train Track Tangent | PC | 1.14 | 5.25 | 6 | 2,016 | 23 | 42 | [View](round-67/pc-perf-r67-train-track-tangent-day.jpg) |
| Castle Plinth Reverse | PC | 0.34 | 5.92 | 2 | 18,938 | 104 | 45 | [View](round-67/pc-perf-r67-castle-plinth-reverse-day.jpg) |
| Arcade Claw Rail Hand | PC | 0.86 | 5.82 | 5 | 12,666 | 65 | 45 | [View](round-67/pc-perf-r67-arcade-claw-rail-hand-day.jpg) |
| Dock Path From Football | PC | 0.64 | 6.22 | 4 | 74,422 | 40 | 45 | [View](round-67/pc-perf-r67-dock-path-from-football-night.jpg) |
| Dock End Return Path | PC | 0.11 | 9.20 | 1 | 811,092 | 599 | 79 | [View](round-67/pc-perf-r67-dock-end-return-path-night.jpg) |
| Lake North Snowbank Path | PC | 0.55 | 5.42 | 3 | 57,856 | 40 | 79 | [View](round-67/pc-perf-r67-lake-north-snowbank-path-night.jpg) |
| Club Round Table | PC | 0.67 | 5.98 | 4 | 39,844 | 409 | 95 | [View](round-67/pc-perf-r67-club-round-table-day.jpg) |
| Zoo Atrium Middle Rail | iPad | 0.25 | 8.13 | 2 | 106,624 | 434 | 32 | [View](round-67/ipad-perf-r67-zoo-atrium-middle-rail-night.jpg) |
| Zoo Aviary High Side | iPad | 0.94 | 5.33 | 5 | 37,862 | 102 | 32 | [View](round-67/ipad-perf-r67-zoo-aviary-high-side-night.jpg) |
| Zoo Farm Hens Rear | iPad | 0.25 | 8.05 | 2 | 144,748 | 112 | 34 | [View](round-67/ipad-perf-r67-zoo-farm-hens-rear-night.jpg) |
| Train Track Bend East | iPad | 0.54 | 5.52 | 3 | 24,198 | 57 | 38 | [View](round-67/ipad-perf-r67-train-track-bend-east-night.jpg) |
| Castle Plinth Toyshop Door | iPad | 1.32 | 5.32 | 7 | 16,238 | 15 | 38 | [View](round-67/ipad-perf-r67-castle-plinth-toyshop-door-night.jpg) |
| Arcade Claw Chute Low | iPad | 0.97 | 5.17 | 5 | 18,922 | 34 | 38 | [View](round-67/ipad-perf-r67-arcade-claw-chute-low-night.jpg) |
| Dock Side First Plank | iPad | 0.96 | 5.22 | 5 | 48,348 | 36 | 40 | [View](round-67/ipad-perf-r67-dock-side-first-plank-night.jpg) |
| Dock End Toward Lake | iPad | 0.74 | 5.43 | 4 | 43,142 | 23 | 40 | [View](round-67/ipad-perf-r67-dock-end-toward-lake-night.jpg) |
| Lake East Snowbank Far | iPad | 0.33 | 9.00 | 3 | 457,633 | 321 | 52 | [View](round-67/ipad-perf-r67-lake-east-snowbank-far-night.jpg) |
| Clothes Outfit Regression | iPad | 2.01 | 5.48 | 11 | 3,452 | 17 | 53 | [View](round-67/ipad-perf-r67-clothes-outfit-regression-night.jpg) |
| Club Back Bar | iPad | 1.09 | 5.52 | 6 | 29,284 | 93 | 66 | [View](round-67/ipad-perf-r67-club-back-bar-night.jpg) |
| Zoo Wash Closer | Sideways iPhone | 0.98 | 5.10 | 5 | 58,496 | 305 | 29 | [View](round-67/iphone-perf-r67-zoo-wash-closer-night.jpg) |
| Zoo Farm Cows Gate | Sideways iPhone | 1.15 | 5.22 | 6 | 53,314 | 138 | 31 | [View](round-67/iphone-perf-r67-zoo-farm-cows-gate-night.jpg) |
| Zoo Farm Piglet Corner | Sideways iPhone | 2.45 | 5.32 | 13 | 44,400 | 25 | 31 | [View](round-67/iphone-perf-r67-zoo-farm-piglet-corner-night.jpg) |
| Train Track Around Table | Sideways iPhone | 4.19 | 5.02 | 21 | 15,654 | 25 | 33 | [View](round-67/iphone-perf-r67-train-track-around-table-night.jpg) |
| Castle Sand Build South | Sideways iPhone | 1.67 | 5.40 | 9 | 26,396 | 39 | 36 | [View](round-67/iphone-perf-r67-castle-sand-build-south-night.jpg) |
| Arcade Capsules Corner | Sideways iPhone | 2.56 | 5.08 | 13 | 12,710 | 68 | 39 | [View](round-67/iphone-perf-r67-arcade-capsules-corner-night.jpg) |
| Arcade Shelf To Exit | Sideways iPhone | 4.03 | 5.22 | 21 | 5,918 | 37 | 39 | [View](round-67/iphone-perf-r67-arcade-shelf-to-exit-night.jpg) |
| Dock Winter Sign Rear | Sideways iPhone | 1.35 | 5.18 | 7 | 116,962 | 70 | 43 | [View](round-67/iphone-perf-r67-dock-winter-sign-rear-night.jpg) |
| Lake Looking Back Trees | Sideways iPhone | 0.18 | 5.62 | 1 | 755,998 | 583 | 84 | [View](round-67/iphone-perf-r67-lake-looking-back-trees-night.jpg) |
| Friends Path Outfit Regression | Sideways iPhone | 0.9 | 5.57 | 5 | 117,030 | 86 | 84 | [View](round-67/iphone-perf-r67-friends-path-outfit-regression-night.jpg) |
| Club Darts Lane | Sideways iPhone | 4.49 | 5.35 | 24 | 2,400 | 22 | 88 | [View](round-67/iphone-perf-r67-club-darts-lane-night.jpg) |
| Bonus Pizzeria Interior | Sideways iPhone | 5.84 | 5.13 | 30 | 3,322 | 29 | 33 | [View](round-67/iphone-perf-r67-bonus-pizzeria-interior-day.jpg) |
| Bonus Home Living Space | Sideways iPhone | 2.68 | 5.22 | 14 | 5,660 | 77 | 39 | [View](round-67/iphone-perf-r67-bonus-home-living-space-day.jpg) |
| Arcade Claw Active | Sideways iPhone | 1.72 | 5.23 | 9 | 24,290 | 65 | 43 | [View](round-67/iphone-perf-r67-arcade-claw-active-day.jpg) |

The largest camera sample was **Dock End Return Path** on PC, with **811,092 triangles and 599 draws**. [Heaviest view](round-67/pc-perf-r67-dock-end-return-path-night.jpg)

The three slowest software-rendered samples were Dock End Return Path (PC, 0.11 FPS), Lake Looking Back Trees (Sideways iPhone, 0.18 FPS), Zoo Shop Front (PC, 0.19 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

Before draw-range culling, the largest in-frustum estimates were 758,349 from city, 49,660 from hills and far trees, 28,730 from farm static, 25,413 from holiday decorations and Santa. The main frustum included about 402,877 shadow-caster triangles. Its 29 glow or transparent meshes contributed about 1,786 triangles.

### Geometry candidates

- **Pet Shop and animal pens.** Test fewer segments on small bowls and rail fittings, keeping the visible animal silhouettes. Compare all three storeys before cutting fixture faces. Remove enclosed fence joins from farm prop batches.
- **Toy Store and arcade.** Keep the moving train cars and claw carriage separate. Static counter and display faces can share a material batch by aisle. Compare a lower segment count for small stationary caps. Preserve the active-camera tray silhouette and visible capsule colours.
- **Duck Dock and lake.** Test smaller world-space batches along the shore and approach. Use the same sign texture on both sides. Check whether distant posts can use fewer sides. Compare the rail shadows, board edges and glow before changing the pier silhouette.
- **Clothes Shop, Friends Lane and club.** Trim faces hidden inside wall and floor joins. Keep peer rigs, outfit materials, door signs and moving darts independent from the static batches.

### Ten largest meshes submitted in each view

Matching copies include equivalent geometry elsewhere in the frame and instancing. The triangle total is for the ranked mesh only. Matching rows can refer to the same set of copies. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Zoo Shop Front · PC · 188,460 triangles</summary>

View `city` (14.82, 9.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 130,989 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-67/pc-perf-r67-zoo-shop-front-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,894 | 1 | 9,894 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 7,884 | 1 | 7,884 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 7,768 | 1 | 7,768 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 7,676 | 1 | 7,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 7,448 | 1 | 7,448 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 6,636 | 1 | 6,636 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Zoo Front Puppy Case · PC · 44,836 triangles</summary>

View `pets` (-1.60, 2.75) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,950 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/pc-perf-r67-zoo-front-puppy-case-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildCity, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 22,126 | 1 | 22,126 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildCity, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,028 | 1 | 9,028 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildCity, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,428 | 1 | 1,428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / buildCity, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 852 | 1 | 852 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPetShop / buildCity scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 2 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 2 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPetShop / buildCity scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 2 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 2 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | bunny / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | bunny / buildActors · Sphere outline | 0.46 × 0.46 × 0.45 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Zoo Farm Sheep Snow · PC · 60,128 triangles</summary>

View `city` (-148.20, -102.00) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 10,154 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/pc-perf-r67-zoo-farm-sheep-snow-day.jpg)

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
| 9 | buildCity, batch 43 · baked mesh | 98.41 × 20.52 × 52.77 | 2,406 | 1 | 2,406 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Train Track Tangent · PC · 2,016 triangles</summary>

View `toys` (1.45, 2.05) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,034 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/pc-perf-r67-train-track-tangent-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 224 | 1 | 224 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Plinth Reverse · PC · 18,938 triangles</summary>

View `toys` (2.09, -2.42) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 14,278 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/pc-perf-r67-castle-plinth-reverse-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,838 | 1 | 2,838 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,402 | 1 | 1,402 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildToyStore / buildFurn scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildFurn scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 2 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildFurn scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildToyStore / buildFurn scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 2 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Claw Rail Hand · PC · 12,666 triangles</summary>

View `toys` (-3.50, -2.25) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,054 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/pc-perf-r67-arcade-claw-rail-hand-day.jpg)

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
<summary>Dock Path From Football · PC · 74,422 triangles</summary>

View `city` (56.80, 59.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 51,504 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-67/pc-perf-r67-dock-path-from-football-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,746 | 1 | 11,746 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,736 | 1 | 5,736 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,514 | 1 | 5,514 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 4,784 | 1 | 4,784 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 43 · baked mesh | 92.30 × 8.33 × 84.33 | 4,588 | 1 | 4,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 4,572 | 1 | 4,572 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock End Return Path · PC · 811,092 triangles</summary>

View `city` (67.55, 67.69) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 402,877 shadow-caster triangles. 29 transparent or glow meshes with 1,786 triangles. [Screenshot](round-67/pc-perf-r67-dock-end-return-path-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,356 | 1 | 14,356 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Lake North Snowbank Path · PC · 57,856 triangles</summary>

View `city` (70.10, 60.67) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 50,098 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-67/pc-perf-r67-lake-north-snowbank-path-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,215 | 1 | 7,215 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,215 | 1 | 7,215 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,736 | 1 | 5,736 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,514 | 1 | 5,514 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 4,020 | 1 | 4,020 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 43 · baked mesh | 92.30 × 8.33 × 84.33 | 3,664 | 1 | 3,664 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,316 | 1 | 3,316 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 43 · baked mesh | 96.64 × 9.61 × 32.26 | 2,368 | 1 | 2,368 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 96.59 × 9.41 × 32.99 | 1,816 | 1 | 1,816 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Club Round Table · PC · 39,844 triangles</summary>

View `mafia` (0.01, 2.27) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,096 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-67/pc-perf-r67-club-round-table-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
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
<summary>Zoo Atrium Middle Rail · iPad · 106,624 triangles</summary>

View `pets` (2.40, 3.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,884 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/ipad-perf-r67-zoo-atrium-middle-rail-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildCity, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 23,796 | 1 | 23,796 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildCity, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,872 | 1 | 9,872 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildCity, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 4,610 | 1 | 4,610 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildCity, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 1,666 | 1 | 1,666 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | 1,320 | 1 | 1,320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | bear / buildActors · Sphere outline | 0.83 × 0.83 × 0.83 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | bear / buildActors · Sphere | 0.80 × 0.80 × 0.80 | 1,064 | 1 | 1,064 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | bear / buildActors · Sphere outline | 1.03 × 1.03 × 1.02 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | bear / buildActors · Sphere | 1.00 × 1.00 × 0.99 | 884 | 1 | 884 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Zoo Aviary High Side · iPad · 37,862 triangles</summary>

View `pets` (-3.73, -0.71) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,730 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/ipad-perf-r67-zoo-aviary-high-side-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildCity, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 17,850 | 1 | 17,850 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildCity, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 8,336 | 1 | 8,336 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildCity, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,584 | 1 | 1,584 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPetShop / buildCity, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 876 | 1 | 876 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | seal / buildActors · Sphere outline | 0.20 × 0.20 × 0.19 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | seal / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | seal / buildActors · Sphere outline | 0.36 × 0.36 × 0.35 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | seal / buildActors · Sphere outline | 0.16 × 0.16 × 0.16 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | duck / buildActors · Sphere outline | 0.30 × 0.30 × 0.29 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | duck / buildActors · Sphere outline | 0.40 × 0.40 × 0.39 | 252 | 3 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Zoo Farm Hens Rear · iPad · 144,748 triangles</summary>

View `city` (-135.05, -106.14) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 33,302 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-67/ipad-perf-r67-zoo-farm-hens-rear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 18,704 | 1 | 18,704 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 18,704 | 1 | 18,704 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 5,992 | 1 | 5,992 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 4,860 | 1 | 4,860 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 4,398 | 1 | 4,398 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Train Track Bend East · iPad · 24,198 triangles</summary>

View `toys` (4.98, 2.92) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,038 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/ipad-perf-r67-train-track-bend-east-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,834 | 1 | 9,834 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,274 | 1 | 6,274 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | 400 | 2 | 400 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | 392 | 11 | 392 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Castle Plinth Toyshop Door · iPad · 16,238 triangles</summary>

View `toys` (1.24, 2.25) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,034 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/ipad-perf-r67-castle-plinth-toyshop-door-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildFurn, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,414 | 1 | 9,414 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildFurn, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 6,238 | 1 | 6,238 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / buildFurn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildToyStore / buildFurn, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Arcade Claw Chute Low · iPad · 18,922 triangles</summary>

View `toys` (-4.10, -0.66) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,214 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/ipad-perf-r67-arcade-claw-chute-low-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 7,716 | 1 | 7,716 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,224 | 1 | 5,224 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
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
<summary>Dock Side First Plank · iPad · 48,348 triangles</summary>

View `city` (61.45, 62.30) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 51,336 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-67/ipad-perf-r67-dock-side-first-plank-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,260 | 1 | 11,260 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,260 | 1 | 11,260 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 3,096 | 1 | 3,096 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 3,062 | 1 | 3,062 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 3,012 | 1 | 3,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 2,308 | 1 | 2,308 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 1,218 | 1 | 1,218 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 1,188 | 1 | 1,188 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Dock End Toward Lake · iPad · 43,142 triangles</summary>

View `city` (67.28, 67.37) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 32,578 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-67/ipad-perf-r67-dock-end-toward-lake-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 43 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 3,392 | 1 | 3,392 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 2,796 | 1 | 2,796 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 43 · baked mesh | 24.41 × 9.27 × 81.93 | 1,628 | 1 | 1,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 43 · baked mesh | 96.64 × 9.61 × 32.26 | 1,332 | 1 | 1,332 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 23.95 × 9.00 × 28.19 | 962 | 1 | 962 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Lake East Snowbank Far · iPad · 457,633 triangles</summary>

View `city` (78.85, 66.53) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 226,923 shadow-caster triangles. 26 transparent or glow meshes with 1,750 triangles. [Screenshot](round-67/ipad-perf-r67-lake-east-snowbank-far-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Clothes Outfit Regression · iPad · 3,452 triangles</summary>

View `clothes` (0.77, 1.54) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 836 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/ipad-perf-r67-clothes-outfit-regression-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Club Back Bar · iPad · 29,284 triangles</summary>

View `mafia` (8.55, 0.80) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,428 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-67/ipad-perf-r67-club-back-bar-night.jpg)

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
<summary>Zoo Wash Closer · Sideways iPhone · 58,496 triangles</summary>

View `pets` (-2.67, 1.62) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 28,882 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/iphone-perf-r67-zoo-wash-closer-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / buildCity, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 21,370 | 1 | 21,370 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / buildCity, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 9,028 | 1 | 9,028 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / buildCity, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildPetShop / buildCity, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 984 | 1 | 984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 5 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 5 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 5 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 5 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.98 | 660 | 5 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | capybara / buildActors · Sphere | 2.00 × 2.00 × 1.98 | 660 | 5 | 660 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Zoo Farm Cows Gate · Sideways iPhone · 53,314 triangles</summary>

View `city` (-124.60, -112.20) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 22,275 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-67/iphone-perf-r67-zoo-farm-cows-gate-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 3 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 3,060 | 1 | 3,060 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 1,960 | 1 | 1,960 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Zoo Farm Piglet Corner · Sideways iPhone · 44,400 triangles</summary>

View `city` (-146.40, -128.60) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 5,334 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/iphone-perf-r67-zoo-farm-piglet-corner-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 5,752 | 1 | 5,752 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 43 · baked mesh | 87.61 × 21.26 × 32.51 | 1,850 | 1 | 1,850 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 43 · baked mesh | 38.19 × 11.67 × 28.64 | 1,332 | 1 | 1,332 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Train Track Around Table · Sideways iPhone · 15,654 triangles</summary>

View `toys` (3.24, 3.86) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,202 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/iphone-perf-r67-train-track-around-table-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / frame, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 9,050 | 1 | 9,050 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / frame, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 5,730 | 1 | 5,730 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildToyStore / frame, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / frame, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Toy Store display train / buildToyStore · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Castle Sand Build South · Sideways iPhone · 26,396 triangles</summary>

View `beach` (-0.63, 5.62) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 14,964 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-67/iphone-perf-r67-castle-sand-build-south-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach / sandcastle, batch 4 · baked mesh outline | 174.49 × 21.51 × 476.80 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach / sandcastle, batch 4 · baked mesh | 173.58 × 21.13 × 475.03 | 4,788 | 1 | 4,788 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach / sandcastle, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 3,436 | 1 | 3,436 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach / sandcastle, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 3,302 | 1 | 3,302 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach / sandcastle, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach / sandcastle, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach / sandcastle, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 1,462 | 1 | 1,462 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBeach / sandcastle, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildBeach / sandcastle, batch 0 · baked mesh outline | 33.34 × 3.17 × 15.03 | 1,024 | 1 | 1,024 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Arcade Capsules Corner · Sideways iPhone · 12,710 triangles</summary>

View `toys` (-3.38, -2.53) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,194 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/iphone-perf-r67-arcade-capsules-corner-night.jpg)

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
<summary>Arcade Shelf To Exit · Sideways iPhone · 5,918 triangles</summary>

View `toys` (-0.92, -2.82) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,706 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/iphone-perf-r67-arcade-shelf-to-exit-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,118 | 1 | 2,118 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,050 | 1 | 1,050 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | 716 | 1 | 716 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildToyStore / buildClaw, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mr. Toby / buildActors · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Toby / buildActors · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildToyStore / buildClaw, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildToyStore / buildClaw, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Toby / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Dock Winter Sign Rear · Sideways iPhone · 116,962 triangles</summary>

View `city` (63.35, 62.16) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 95,126 shadow-caster triangles. 8 transparent or glow meshes with 742 triangles. [Screenshot](round-67/iphone-perf-r67-dock-winter-sign-rear-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 7,989 | 1 | 7,989 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 7,989 | 1 | 7,989 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 6,108 | 1 | 6,108 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 6,108 | 1 | 6,108 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 5,900 | 1 | 5,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 31.33 × 4.88 × 30.01 | 5,690 | 1 | 5,690 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 26.12 × 4.79 × 30.04 | 5,680 | 1 | 5,680 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 30.07 × 4.74 × 30.01 | 5,518 | 1 | 5,518 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 43 · baked mesh | 87.62 × 8.65 × 56.22 | 4,364 | 1 | 4,364 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Lake Looking Back Trees · Sideways iPhone · 755,998 triangles</summary>

View `city` (71.26, 62.07) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 383,341 shadow-caster triangles. 20 transparent or glow meshes with 1,738 triangles. [Screenshot](round-67/iphone-perf-r67-lake-looking-back-trees-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,194 | 1 | 14,194 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 12,322 | 1 | 12,322 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,206 | 1 | 11,206 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,910 | 1 | 10,910 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Path Outfit Regression · Sideways iPhone · 117,030 triangles</summary>

View `city` (-96.90, -8.70) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 71,890 shadow-caster triangles. 2 transparent or glow meshes with 560 triangles. [Screenshot](round-67/iphone-perf-r67-friends-path-outfit-regression-night.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 43 · baked mesh | 96.92 × 20.14 × 57.63 | 6,696 | 1 | 6,696 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 43 · baked mesh | 92.57 × 25.06 × 55.29 | 5,106 | 1 | 5,106 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 30.07 × 4.74 × 30.01 | 4,802 | 1 | 4,802 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 30.04 × 8.66 × 30.31 | 4,464 | 1 | 4,464 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 30.01 × 8.77 × 30.25 | 4,288 | 1 | 4,288 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 4,104 | 1 | 4,104 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts Lane · Sideways iPhone · 2,400 triangles</summary>

View `mafia` (8.80, -7.02) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,488 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-67/iphone-perf-r67-club-darts-lane-night.jpg)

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
<summary>Bonus Pizzeria Interior · Sideways iPhone · 3,322 triangles</summary>

View `pizza` (0.45, 1.22) at 12:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,084 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/iphone-perf-r67-bonus-pizzeria-interior-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizza, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 1,132 | 1 | 1,132 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizza, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 520 | 1 | 520 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPizza, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPizza, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Bonus Home Living Space · Sideways iPhone · 5,660 triangles</summary>

View `home` (1.72, 2.40) at 12:19. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,514 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-67/iphone-perf-r67-bonus-home-living-space-day.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Matching copies in view | Triangles for ranked mesh | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | homeShell / buildFurn, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,806 | 1 | 1,806 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | homeShell / buildFurn, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,380 | 1 | 1,380 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | homeShell / buildFurn, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | homeShell / buildFurn, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | 56 | 1 | 56 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Arcade Claw Active · Sideways iPhone · 24,290 triangles</summary>

View `toys` (-3.45, -1.75) at 12:20. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,170 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-67/iphone-perf-r67-arcade-claw-active-day.jpg)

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

## Photographer’s patrol

37 day views and 37 winter-night views. The patrol uses the PC profile. Touch action and watcher screenshots are linked in the playtest sections.

| View | Day | Night |
| --- | --- | --- |
| Arcade Capsules Corner | [Day](round-67/pc-r67-walk-arcade-capsules-corner-day.jpg) | [Night](round-67/pc-r67-walk-arcade-capsules-corner-night.jpg) |
| Arcade Claw Chute Low | [Day](round-67/pc-r67-walk-arcade-claw-chute-low-day.jpg) | [Night](round-67/pc-r67-walk-arcade-claw-chute-low-night.jpg) |
| Arcade Claw Rail Hand | [Day](round-67/pc-r67-walk-arcade-claw-rail-hand-day.jpg) | [Night](round-67/pc-r67-walk-arcade-claw-rail-hand-night.jpg) |
| Arcade Shelf To Exit | [Day](round-67/pc-r67-walk-arcade-shelf-to-exit-day.jpg) | [Night](round-67/pc-r67-walk-arcade-shelf-to-exit-night.jpg) |
| Arcade Window Street | [Day](round-67/pc-r67-walk-arcade-window-street-day.jpg) | [Night](round-67/pc-r67-walk-arcade-window-street-night.jpg) |
| Castle Plinth Reverse | [Day](round-67/pc-r67-walk-castle-plinth-reverse-day.jpg) | [Night](round-67/pc-r67-walk-castle-plinth-reverse-night.jpg) |
| Castle Plinth Toyshop Door | [Day](round-67/pc-r67-walk-castle-plinth-toyshop-door-day.jpg) | [Night](round-67/pc-r67-walk-castle-plinth-toyshop-door-night.jpg) |
| Castle Sand Build South | [Day](round-67/pc-r67-walk-castle-sand-build-south-day.jpg) | [Night](round-67/pc-r67-walk-castle-sand-build-south-night.jpg) |
| Castle Sand Dune Line | [Day](round-67/pc-r67-walk-castle-sand-dune-line-day.jpg) | [Night](round-67/pc-r67-walk-castle-sand-dune-line-night.jpg) |
| Club Back Bar | [Day](round-67/pc-r67-walk-club-back-bar-day.jpg) | [Night](round-67/pc-r67-walk-club-back-bar-night.jpg) |
| Club Darts Lane | [Day](round-67/pc-r67-walk-club-darts-lane-day.jpg) | [Night](round-67/pc-r67-walk-club-darts-lane-night.jpg) |
| Club Round Table | [Day](round-67/pc-r67-walk-club-round-table-day.jpg) | [Night](round-67/pc-r67-walk-club-round-table-night.jpg) |
| Dock End Return Path | [Day](round-67/pc-r67-walk-dock-end-return-path-day.jpg) | [Night](round-67/pc-r67-walk-dock-end-return-path-night.jpg) |
| Dock End Toward Lake | [Day](round-67/pc-r67-walk-dock-end-toward-lake-day.jpg) | [Night](round-67/pc-r67-walk-dock-end-toward-lake-night.jpg) |
| Dock Path From Football | [Day](round-67/pc-r67-walk-dock-path-from-football-day.jpg) | [Night](round-67/pc-r67-walk-dock-path-from-football-night.jpg) |
| Dock Side First Plank | [Day](round-67/pc-r67-walk-dock-side-first-plank-day.jpg) | [Night](round-67/pc-r67-walk-dock-side-first-plank-night.jpg) |
| Dock Waterline Close | [Day](round-67/pc-r67-walk-dock-waterline-close-day.jpg) | [Night](round-67/pc-r67-walk-dock-waterline-close-night.jpg) |
| Dock Winter Sign Rear | [Day](round-67/pc-r67-walk-dock-winter-sign-rear-day.jpg) | [Night](round-67/pc-r67-walk-dock-winter-sign-rear-night.jpg) |
| Duck Pond Snow Flowers | [Day](round-67/pc-r67-walk-duck-pond-snow-flowers-day.jpg) | [Night](round-67/pc-r67-walk-duck-pond-snow-flowers-night.jpg) |
| Lake East Snowbank Far | [Day](round-67/pc-r67-walk-lake-east-snowbank-far-day.jpg) | [Night](round-67/pc-r67-walk-lake-east-snowbank-far-night.jpg) |
| Lake Looking Back Trees | [Day](round-67/pc-r67-walk-lake-looking-back-trees-day.jpg) | [Night](round-67/pc-r67-walk-lake-looking-back-trees-night.jpg) |
| Lake North Snowbank Path | [Day](round-67/pc-r67-walk-lake-north-snowbank-path-day.jpg) | [Night](round-67/pc-r67-walk-lake-north-snowbank-path-night.jpg) |
| Lake South Bank Look Back | [Day](round-67/pc-r67-walk-lake-south-bank-look-back-day.jpg) | [Night](round-67/pc-r67-walk-lake-south-bank-look-back-night.jpg) |
| Train And Castle Wide | [Day](round-67/pc-r67-walk-train-and-castle-wide-day.jpg) | [Night](round-67/pc-r67-walk-train-and-castle-wide-night.jpg) |
| Train Track Around Table | [Day](round-67/pc-r67-walk-train-track-around-table-day.jpg) | [Night](round-67/pc-r67-walk-train-track-around-table-night.jpg) |
| Train Track Bend East | [Day](round-67/pc-r67-walk-train-track-bend-east-day.jpg) | [Night](round-67/pc-r67-walk-train-track-bend-east-night.jpg) |
| Train Track Tangent | [Day](round-67/pc-r67-walk-train-track-tangent-day.jpg) | [Night](round-67/pc-r67-walk-train-track-tangent-night.jpg) |
| Zoo Atrium Middle Rail | [Day](round-67/pc-r67-walk-zoo-atrium-middle-rail-day.jpg) | [Night](round-67/pc-r67-walk-zoo-atrium-middle-rail-night.jpg) |
| Zoo Aviary High Side | [Day](round-67/pc-r67-walk-zoo-aviary-high-side-day.jpg) | [Night](round-67/pc-r67-walk-zoo-aviary-high-side-night.jpg) |
| Zoo Farm Cows Gate | [Day](round-67/pc-r67-walk-zoo-farm-cows-gate-day.jpg) | [Night](round-67/pc-r67-walk-zoo-farm-cows-gate-night.jpg) |
| Zoo Farm Hens Rear | [Day](round-67/pc-r67-walk-zoo-farm-hens-rear-day.jpg) | [Night](round-67/pc-r67-walk-zoo-farm-hens-rear-night.jpg) |
| Zoo Farm Piglet Corner | [Day](round-67/pc-r67-walk-zoo-farm-piglet-corner-day.jpg) | [Night](round-67/pc-r67-walk-zoo-farm-piglet-corner-night.jpg) |
| Zoo Farm Sheep Snow | [Day](round-67/pc-r67-walk-zoo-farm-sheep-snow-day.jpg) | [Night](round-67/pc-r67-walk-zoo-farm-sheep-snow-night.jpg) |
| Zoo Front Puppy Case | [Day](round-67/pc-r67-walk-zoo-front-puppy-case-day.jpg) | [Night](round-67/pc-r67-walk-zoo-front-puppy-case-night.jpg) |
| Zoo Shop East Sign | [Day](round-67/pc-r67-walk-zoo-shop-east-sign-day.jpg) | [Night](round-67/pc-r67-walk-zoo-shop-east-sign-night.jpg) |
| Zoo Shop Front | [Day](round-67/pc-r67-walk-zoo-shop-front-day.jpg) | [Night](round-67/pc-r67-walk-zoo-shop-front-night.jpg) |
| Zoo Wash Closer | [Day](round-67/pc-r67-walk-zoo-wash-closer-day.jpg) | [Night](round-67/pc-r67-walk-zoo-wash-closer-night.jpg) |
