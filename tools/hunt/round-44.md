# Cozy Town bug hunt · Round 44

Played **2026120629**, commit **76d64d3f**. The later hunt-branch tip d5772354 changes the hunt log and lock only. Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays use both themes, daylight, night and winter snow. Test saves prepared the date, coins and eligibility. Input used the game controls. No game files were edited.

**New findings** · 0 lag · 1 scuff · 3 not working.

## VERIFY

Checks use the fixture and action that originally produced each problem. The placement check also loads a train saved at a position allowed by the old footprint.

| Round 43 row | Result |
| --- | --- |
| C01 · Close Duck Dock feed | Old far-goal behavior fixed in 36 paid feeds. 0 unchanged far goals and 0 unreachable goals. 2 ducks stopped in place. |
| B01 · Zip-line landing | Fixed. 9/9 runs ended at the cable tip. |
| B02 · Toy train wall clipping | Partial. The newly placed loop clears the wall by at least 6.0 cm in the tested turns. Existing placements are listed below. |
| A01 · Pet Shop fixture submissions | Fixed. 30/30 matched full-frame pairs were pixel-identical. Largest reduction 6,524 triangles. |

### R43 C01 · Close Duck Dock feeds

| Profile | Paid feeds | Reachable goals assigned | Unchanged far goals | Evidence |
| --- | --- | --- | --- | --- |
| PC light | 12 | 36/36 | 0 | [PC](round-44/pc-r44-duck-feed-0-light.jpg) · [PC](round-44/pc-r44-duck-feed-1-light.jpg) · [PC](round-44/pc-r44-duck-feed-2-light.jpg) · [PC](round-44/pc-r44-duck-feed-3-light.jpg) |
| iPad dark | 12 | 36/36 | 0 | [iPad](round-44/ipad-r44-duck-feed-0-dark.jpg) · [iPad](round-44/ipad-r44-duck-feed-1-dark.jpg) · [iPad](round-44/ipad-r44-duck-feed-2-dark.jpg) · [iPad](round-44/ipad-r44-duck-feed-3-dark.jpg) |
| Sideways iPhone dark | 12 | 36/36 including 2 stop-in-place goals | 0 | [Sideways iPhone](round-44/iphone-r44-duck-feed-3-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-duck-feed-5-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-duck-feed-0-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-duck-feed-1-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-duck-feed-2-dark.jpg) |

The fallback assigned the duck’s current position in 2 samples (1.91–2.21 m from the player). Each had been swimming toward a different, more distant destination. The other ducks received new swim targets.

### R43 B01 · Zip-line cable endpoints

The first-person replay advances the original ride using 25 ms steps. The endpoint error compares the final player position to the actual curve endpoint in x/z. A separate friend uses the ordinary presence updates and their own camera.

| Profile | Route | Last horizontal update | Endpoint error | Evidence |
| --- | --- | --- | --- | --- |
| PC light | Easy | 9.3 cm | 0.00 cm | [PC](round-44/pc-r44-frozen-zip-last-frame-easy-light.jpg) · [PC](round-44/pc-r44-frozen-zip-landed-exact-easy-light.jpg) |
| PC light | Medium | 13.1 cm | 0.00 cm | [PC](round-44/pc-r44-frozen-zip-last-frame-medium-light.jpg) · [PC](round-44/pc-r44-frozen-zip-landed-exact-medium-light.jpg) |
| PC light | Hard | 6.1 cm | 0.00 cm | [PC](round-44/pc-r44-frozen-zip-last-frame-hard-light.jpg) · [PC](round-44/pc-r44-frozen-zip-landed-exact-hard-light.jpg) |
| iPad dark | Easy | 9.3 cm | 0.00 cm | [iPad](round-44/ipad-r44-frozen-zip-last-frame-easy-dark.jpg) · [iPad](round-44/ipad-r44-frozen-zip-landed-exact-easy-dark.jpg) |
| iPad dark | Medium | 13.1 cm | 0.00 cm | [iPad](round-44/ipad-r44-frozen-zip-last-frame-medium-dark.jpg) · [iPad](round-44/ipad-r44-frozen-zip-landed-exact-medium-dark.jpg) |
| iPad dark | Hard | 6.1 cm | 0.00 cm | [iPad](round-44/ipad-r44-frozen-zip-last-frame-hard-dark.jpg) · [iPad](round-44/ipad-r44-frozen-zip-landed-exact-hard-dark.jpg) |
| Sideways iPhone dark | Easy | 9.3 cm | 0.00 cm | [Sideways iPhone](round-44/iphone-r44-frozen-zip-last-frame-easy-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-frozen-zip-landed-exact-easy-dark.jpg) |
| Sideways iPhone dark | Medium | 13.1 cm | 0.00 cm | [Sideways iPhone](round-44/iphone-r44-frozen-zip-last-frame-medium-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-frozen-zip-landed-exact-medium-dark.jpg) |
| Sideways iPhone dark | Hard | 6.1 cm | 0.00 cm | [Sideways iPhone](round-44/iphone-r44-frozen-zip-last-frame-hard-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-frozen-zip-landed-exact-hard-dark.jpg) |

| Route | Friend saw the avatar | Settled friend offset from cable tip | Evidence |
| --- | --- | --- | --- |
| Easy | 4/4 frames | 0.5 cm | [iPad](round-44/ipad-r44-zip-watcher-easy-0.jpg) · [iPad](round-44/ipad-r44-zip-watcher-easy-3.jpg) |
| Medium | 4/4 frames | 0.5 cm | [iPad](round-44/ipad-r44-zip-watcher-medium-0.jpg) · [iPad](round-44/ipad-r44-zip-watcher-medium-3.jpg) |
| Hard | 4/4 frames | 0.4 cm | [iPad](round-44/ipad-r44-zip-watcher-hard-0.jpg) · [iPad](round-44/ipad-r44-zip-watcher-hard-3.jpg) |

The paced camera pairs show the same friend approaching and landing. [iPad](round-44/ipad-r44-zip-watcher-easy-approach.jpg) · [iPad](round-44/ipad-r44-zip-watcher-easy-ground.jpg) · [iPad](round-44/ipad-r44-zip-watcher-medium-approach.jpg) · [iPad](round-44/ipad-r44-zip-watcher-medium-ground.jpg) · [iPad](round-44/ipad-r44-zip-watcher-hard-approach.jpg) · [iPad](round-44/ipad-r44-zip-watcher-hard-ground.jpg)


### R43 B02 · Toy train wall clearance

| Profile | Quarter turns | Loop clearance | Whole model clearance | Evidence |
| --- | --- | --- | --- | --- |
| PC light | 0 | 6.0 cm | 6.0 cm | [PC](round-44/pc-r44-train-wall-light-0-0.jpg) · [PC](round-44/pc-r44-train-wall-light-0-1.jpg) |
| PC light | 1 | 14.0 cm | 1.0 cm | [PC](round-44/pc-r44-train-wall-light-1-0.jpg) · [PC](round-44/pc-r44-train-wall-light-1-1.jpg) |
| iPad dark | 0 | 6.0 cm | 6.0 cm | [iPad](round-44/ipad-r44-train-wall-dark-0-0.jpg) · [iPad](round-44/ipad-r44-train-wall-dark-0-1.jpg) |
| iPad dark | 1 | 14.0 cm | 1.0 cm | [iPad](round-44/ipad-r44-train-wall-dark-1-0.jpg) · [iPad](round-44/ipad-r44-train-wall-dark-1-1.jpg) |
| Sideways iPhone dark | 0 | 6.0 cm | 6.0 cm | [Sideways iPhone](round-44/iphone-r44-train-wall-dark-0-0.jpg) · [Sideways iPhone](round-44/iphone-r44-train-wall-dark-0-1.jpg) |
| Sideways iPhone dark | 1 | 14.0 cm | 1.0 cm | [Sideways iPhone](round-44/iphone-r44-train-wall-dark-1-0.jpg) · [Sideways iPhone](round-44/iphone-r44-train-wall-dark-1-1.jpg) |
| Sideways iPhone dark | 2 | 6.0 cm | -3.0 cm | [Sideways iPhone](round-44/iphone-r44-train-wall-dark-2-0.jpg) · [Sideways iPhone](round-44/iphone-r44-train-wall-dark-2-1.jpg) |
| PC light | 2 | 6.0 cm | -3.0 cm | [PC](round-44/pc-r44-train-wall-light-2-0.jpg) · [PC](round-44/pc-r44-train-wall-light-2-1.jpg) |
| PC light | 0 · old save | -6.0 cm | -6.0 cm | [PC](round-44/pc-r44-train-saved-before-fix-light.jpg) |
| Sideways iPhone dark | 0 · old save | -6.0 cm | -6.0 cm | [Sideways iPhone](round-44/iphone-r44-train-saved-before-fix-dark.jpg) |

The loop also clears the wall at 180°. The yellow carriage still extends 3.0 cm into it at that turn. [Sideways iPhone](round-44/iphone-r44-train-wall-dark-2-0.jpg) · [Sideways iPhone](round-44/iphone-r44-train-wall-dark-2-1.jpg) · [PC](round-44/pc-r44-train-wall-light-2-0.jpg) · [PC](round-44/pc-r44-train-wall-light-2-1.jpg)

### R43 A01 · Pet Shop fixture spans

Each matched pair renders the same frozen scene at the full profile size. The first render of the current build uses its normal spans. The control restores full ranges for the same fixture objects. The HUD is omitted from pixel comparisons and the shadow map stays fixed for each pair. The independent builds are compared below.

| Profile | Camera | Full ranges → culled triangles | Changed pixels | Control and current |
| --- | --- | --- | --- | --- |
| PC light | entry | 20,630 → 15,848 | 0 | [Full ranges](round-44/pc-r44-petshop-light-entry-before.png) · [Culled](round-44/pc-r44-petshop-light-entry-after.png) |
| PC light | counter | 22,832 → 19,154 | 0 | [Full ranges](round-44/pc-r44-petshop-light-counter-before.png) · [Culled](round-44/pc-r44-petshop-light-counter-after.png) |
| PC light | capys | 63,486 → 56,962 | 0 | [Full ranges](round-44/pc-r44-petshop-light-capys-before.png) · [Culled](round-44/pc-r44-petshop-light-capys-after.png) |
| PC light | seal | 55,536 → 55,452 | 0 | [Full ranges](round-44/pc-r44-petshop-light-seal-before.png) · [Culled](round-44/pc-r44-petshop-light-seal-after.png) |
| PC light | atrium | 78,206 → 78,158 | 0 | [Full ranges](round-44/pc-r44-petshop-light-atrium-before.png) · [Culled](round-44/pc-r44-petshop-light-atrium-after.png) |
| PC dark | entry | 20,642 → 15,860 | 0 | [Full ranges](round-44/pc-r44-petshop-dark-entry-before.png) · [Culled](round-44/pc-r44-petshop-dark-entry-after.png) |
| PC dark | counter | 22,832 → 19,154 | 0 | [Full ranges](round-44/pc-r44-petshop-dark-counter-before.png) · [Culled](round-44/pc-r44-petshop-dark-counter-after.png) |
| PC dark | capys | 61,292 → 54,768 | 0 | [Full ranges](round-44/pc-r44-petshop-dark-capys-before.png) · [Culled](round-44/pc-r44-petshop-dark-capys-after.png) |
| PC dark | seal | 53,304 → 53,220 | 0 | [Full ranges](round-44/pc-r44-petshop-dark-seal-before.png) · [Culled](round-44/pc-r44-petshop-dark-seal-after.png) |
| PC dark | atrium | 73,994 → 73,946 | 0 | [Full ranges](round-44/pc-r44-petshop-dark-atrium-before.png) · [Culled](round-44/pc-r44-petshop-dark-atrium-after.png) |
| iPad light | entry | 20,618 → 15,836 | 0 | [Full ranges](round-44/ipad-r44-petshop-light-entry-before.png) · [Culled](round-44/ipad-r44-petshop-light-entry-after.png) |
| iPad light | counter | 22,820 → 18,206 | 0 | [Full ranges](round-44/ipad-r44-petshop-light-counter-before.png) · [Culled](round-44/ipad-r44-petshop-light-counter-after.png) |
| iPad light | capys | 59,582 → 53,058 | 0 | [Full ranges](round-44/ipad-r44-petshop-light-capys-before.png) · [Culled](round-44/ipad-r44-petshop-light-capys-after.png) |
| iPad light | seal | 55,456 → 55,060 | 0 | [Full ranges](round-44/ipad-r44-petshop-light-seal-before.png) · [Culled](round-44/ipad-r44-petshop-light-seal-after.png) |
| iPad light | atrium | 65,334 → 65,286 | 0 | [Full ranges](round-44/ipad-r44-petshop-light-atrium-before.png) · [Culled](round-44/ipad-r44-petshop-light-atrium-after.png) |
| iPad dark | entry | 20,618 → 15,836 | 0 | [Full ranges](round-44/ipad-r44-petshop-dark-entry-before.png) · [Culled](round-44/ipad-r44-petshop-dark-entry-after.png) |
| iPad dark | counter | 22,832 → 18,218 | 0 | [Full ranges](round-44/ipad-r44-petshop-dark-counter-before.png) · [Culled](round-44/ipad-r44-petshop-dark-counter-after.png) |
| iPad dark | capys | 62,486 → 55,962 | 0 | [Full ranges](round-44/ipad-r44-petshop-dark-capys-before.png) · [Culled](round-44/ipad-r44-petshop-dark-capys-after.png) |
| iPad dark | seal | 53,224 → 52,828 | 0 | [Full ranges](round-44/ipad-r44-petshop-dark-seal-before.png) · [Culled](round-44/ipad-r44-petshop-dark-seal-after.png) |
| iPad dark | atrium | 62,550 → 62,502 | 0 | [Full ranges](round-44/ipad-r44-petshop-dark-atrium-before.png) · [Culled](round-44/ipad-r44-petshop-dark-atrium-after.png) |
| Sideways iPhone light | entry | 20,642 → 16,362 | 0 | [Full ranges](round-44/iphone-r44-petshop-light-entry-before.png) · [Culled](round-44/iphone-r44-petshop-light-entry-after.png) |
| Sideways iPhone light | counter | 22,832 → 19,166 | 0 | [Full ranges](round-44/iphone-r44-petshop-light-counter-before.png) · [Culled](round-44/iphone-r44-petshop-light-counter-after.png) |
| Sideways iPhone light | capys | 59,420 → 52,896 | 0 | [Full ranges](round-44/iphone-r44-petshop-light-capys-before.png) · [Culled](round-44/iphone-r44-petshop-light-capys-after.png) |
| Sideways iPhone light | seal | 55,536 → 55,452 | 0 | [Full ranges](round-44/iphone-r44-petshop-light-seal-before.png) · [Culled](round-44/iphone-r44-petshop-light-seal-after.png) |
| Sideways iPhone light | atrium | 80,570 → 80,522 | 0 | [Full ranges](round-44/iphone-r44-petshop-light-atrium-before.png) · [Culled](round-44/iphone-r44-petshop-light-atrium-after.png) |
| Sideways iPhone dark | entry | 20,642 → 16,362 | 0 | [Full ranges](round-44/iphone-r44-petshop-dark-entry-before.png) · [Culled](round-44/iphone-r44-petshop-dark-entry-after.png) |
| Sideways iPhone dark | counter | 22,832 → 19,166 | 0 | [Full ranges](round-44/iphone-r44-petshop-dark-counter-before.png) · [Culled](round-44/iphone-r44-petshop-dark-counter-after.png) |
| Sideways iPhone dark | capys | 62,744 → 56,220 | 0 | [Full ranges](round-44/iphone-r44-petshop-dark-capys-before.png) · [Culled](round-44/iphone-r44-petshop-dark-capys-after.png) |
| Sideways iPhone dark | seal | 53,304 → 53,220 | 0 | [Full ranges](round-44/iphone-r44-petshop-dark-seal-before.png) · [Culled](round-44/iphone-r44-petshop-dark-seal-after.png) |
| Sideways iPhone dark | atrium | 77,198 → 77,150 | 0 | [Full ranges](round-44/iphone-r44-petshop-dark-atrium-before.png) · [Culled](round-44/iphone-r44-petshop-dark-atrium-after.png) |

Build-to-build comparison, 2026120628 → 2026120629. Both use the same seeded setup, camera and profile. The separate runs can differ around animated faces and pets. The matched render above isolates the geometry change without moving any actors.

| Profile | Camera | Before → after triangles | Changed pixels · shift greater than 4 | Before and after |
| --- | --- | --- | --- | --- |
| PC light | entry | 20,642 → 15,860 | 0 · 0 | [2026120628](round-44/pc-r44-petshop-build-light-entry-old.png) · [2026120629](round-44/pc-r44-petshop-build-light-entry-current.png) |
| PC light | counter | 22,832 → 19,154 | 1,508 · 1,207 | [2026120628](round-44/pc-r44-petshop-build-light-counter-old.png) · [2026120629](round-44/pc-r44-petshop-build-light-counter-current.png) |
| PC light | capys | 59,552 → 52,752 | 3,930 · 1,691 | [2026120628](round-44/pc-r44-petshop-build-light-capys-old.png) · [2026120629](round-44/pc-r44-petshop-build-light-capys-current.png) |
| PC dark | entry | 20,642 → 15,860 | 0 · 0 | [2026120628](round-44/pc-r44-petshop-build-dark-entry-old.png) · [2026120629](round-44/pc-r44-petshop-build-dark-entry-current.png) |
| PC dark | counter | 22,832 → 19,154 | 628 · 399 | [2026120628](round-44/pc-r44-petshop-build-dark-counter-old.png) · [2026120629](round-44/pc-r44-petshop-build-dark-counter-current.png) |
| PC dark | capys | 59,540 → 53,040 | 5,507 · 2,398 | [2026120628](round-44/pc-r44-petshop-build-dark-capys-old.png) · [2026120629](round-44/pc-r44-petshop-build-dark-capys-current.png) |
| iPad light | entry | 20,618 → 15,836 | 0 · 0 | [2026120628](round-44/ipad-r44-petshop-build-light-entry-old.png) · [2026120629](round-44/ipad-r44-petshop-build-light-entry-current.png) |
| iPad light | counter | 22,820 → 18,206 | 818 · 688 | [2026120628](round-44/ipad-r44-petshop-build-light-counter-old.png) · [2026120629](round-44/ipad-r44-petshop-build-light-counter-current.png) |
| iPad light | capys | 63,088 → 56,385 | 8,278 · 3,772 | [2026120628](round-44/ipad-r44-petshop-build-light-capys-old.png) · [2026120629](round-44/ipad-r44-petshop-build-light-capys-current.png) |
| iPad dark | entry | 20,618 → 15,836 | 0 · 0 | [2026120628](round-44/ipad-r44-petshop-build-dark-entry-old.png) · [2026120629](round-44/ipad-r44-petshop-build-dark-entry-current.png) |
| iPad dark | counter | 22,832 → 18,206 | 112 · 65 | [2026120628](round-44/ipad-r44-petshop-build-dark-counter-old.png) · [2026120629](round-44/ipad-r44-petshop-build-dark-counter-current.png) |
| iPad dark | capys | 59,618 → 55,962 | 3,783 · 1,522 | [2026120628](round-44/ipad-r44-petshop-build-dark-capys-old.png) · [2026120629](round-44/ipad-r44-petshop-build-dark-capys-current.png) |
| Sideways iPhone light | entry | 20,642 → 16,362 | 0 · 0 | [2026120628](round-44/iphone-r44-petshop-build-light-entry-old.png) · [2026120629](round-44/iphone-r44-petshop-build-light-entry-current.png) |
| Sideways iPhone light | counter | 22,832 → 19,166 | 207 · 174 | [2026120628](round-44/iphone-r44-petshop-build-light-counter-old.png) · [2026120629](round-44/iphone-r44-petshop-build-light-counter-current.png) |
| Sideways iPhone light | capys | 59,768 → 53,244 | 788 · 360 | [2026120628](round-44/iphone-r44-petshop-build-light-capys-old.png) · [2026120629](round-44/iphone-r44-petshop-build-light-capys-current.png) |
| Sideways iPhone dark | entry | 20,642 → 16,362 | 0 · 0 | [2026120628](round-44/iphone-r44-petshop-build-dark-entry-old.png) · [2026120629](round-44/iphone-r44-petshop-build-dark-entry-current.png) |
| Sideways iPhone dark | counter | 22,832 → 19,166 | 181 · 124 | [2026120628](round-44/iphone-r44-petshop-build-dark-counter-old.png) · [2026120629](round-44/iphone-r44-petshop-build-dark-counter-current.png) |
| Sideways iPhone dark | capys | 59,789 → 54,706 | 1,309 · 593 | [2026120628](round-44/iphone-r44-petshop-build-dark-capys-old.png) · [2026120629](round-44/iphone-r44-petshop-build-dark-capys-current.png) |

## Six-client playtest

All six clients joined one local presence relay. Each saw 5 peers on the pinned build. Camera, Biscuit and Watcher worked in town. Fern, Pip and Ash played at the club table with the regulars.

**Mafia game 1.** Fern as Mafia, Pip as Townsfolk, Ash as Mafia. Mafia won in round 3. 7/7 logged body taps selected their targets. 👻 Round 1, night: Pip was caught · 🗳️ Round 1, vote: Ash voted out (Mafia!) · 👻 Round 2, night: Nonna Rosa was caught · 🗳️ Round 2, vote: Lucky Lucia voted out (not Mafia) · 👻 Round 3, night: Gina Gelato was caught. The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [iPad](round-44/ipad-r44-mafia-1-Fern-result.jpg) · [Sideways iPhone](round-44/iphone-r44-mafia-1-Pip-result.jpg) · [iPad](round-44/ipad-r44-mafia-1-Ash-result.jpg)

**Mafia game 2.** Fern as Doctor, Ash as Detective, Pip as Townsfolk. Mafia won in round 3. 11/11 logged body taps selected their targets. 🩺 Round 1, night: the Doctor saved someone · 🗳️ Round 1, vote: Nonna Rosa voted out (not Mafia) · 👻 Round 2, night: Fern was caught · 🗳️ Round 2, vote: Gina Gelato voted out (Mafia!) · 👻 Round 3, night: Tony Meatball was caught · 🗳️ Round 3, vote: Ash voted out (not Mafia). The Mafia wins! 1 Mafia is still hiding and only 1 town player is left, so the town can't outvote them. 🎩 [iPad](round-44/ipad-r44-mafia-2-Fern-result.jpg) · [iPad](round-44/ipad-r44-mafia-2-Ash-result.jpg) · [Sideways iPhone](round-44/iphone-r44-mafia-2-Pip-result.jpg)

| Phase | Role | Eyes shut | Player prompt |
| --- | --- | --- | --- |
| Night | Mafia | No | 🎩 Mafia · 👆 Tap who to catch |
| Night | Townsfolk | Yes | 🏮 Townsfolk · 😴 Eyes closed |
| Vote | Mafia | No | 🎩 Mafia · 👆 Tap who to vote out |
| Vote | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Eliminated player | No | 🩺 Doctor · 👻 Ghost: watch |
| Night | Doctor | No | 🩺 Doctor · 👆 Tap who to protect |
| Vote | Doctor | No | 🩺 Doctor · 👆 Tap who to vote out |
| Vote | Detective | No | 🔍 Detective · ✅ Waiting… |
| Vote | Townsfolk | No | 🏮 Townsfolk · 👆 Tap who to vote out |
| Night | Detective | No | 🔍 Detective · ✅ Done |

Picks used ray-confirmed body points and touch input. The table ran through night, dawn, day, voting and the result. [Sideways iPhone](round-44/iphone-r44-mafia-2-Pip-eyes.jpg) · [iPad](round-44/ipad-r44-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-44/ipad-r44-mafia-2-Fern-ghost-vote.jpg) · [Sideways iPhone](round-44/iphone-r44-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-44/ipad-r44-mafia-1-Ash-night-body.jpg) · [iPad](round-44/ipad-r44-mafia-1-Ash-vote-body.jpg) · [iPad](round-44/ipad-r44-mafia-1-Fern-night-body.jpg) · [iPad](round-44/ipad-r44-mafia-1-Fern-vote-body.jpg) · [iPad](round-44/ipad-r44-mafia-2-Ash-night-body.jpg) · [iPad](round-44/ipad-r44-mafia-2-Ash-vote-body.jpg) · [iPad](round-44/ipad-r44-mafia-2-Fern-night-body.jpg) · [iPad](round-44/ipad-r44-mafia-2-Fern-vote-body.jpg) · [Sideways iPhone](round-44/iphone-r44-mafia-2-Pip-vote-body.jpg) · [iPad](round-44/ipad-r44-door31-player.jpg)

The iPad and sideways iPhone both responded to a look-around drag from the chair during voting. The new-finding count excludes behavior already tracked in the earlier Mafia rounds.

**Browser console.** No game or HTTP errors on the valid routes in the six-client run. A retired QA camera destination triggered repeated errors in the browser that tried it. The fresh patrol used the current location.


The catch and vote-out phase photos include human-controlled ghosts. [Sideways iPhone](round-44/iphone-r44-mafia-1-Pip-ghost-vote.jpg) · [iPad](round-44/ipad-r44-mafia-1-Ash-ghost-vote.jpg) · [iPad](round-44/ipad-r44-mafia-2-Fern-ghost-vote.jpg)

## Routes and watcher

**Vet.** Visited the lobby, both upstairs rooms and the staff corner. The first exam pair shows the action, the watcher angle, then the end-of-exam balance and sick flag. [iPad](round-44/ipad-r44-vet-walkin-watcher.jpg) · [Sideways iPhone](round-44/iphone-r44-vet-walkin-complete.jpg) · [Sideways iPhone](round-44/iphone-r44-vet-walkin-exam.jpg) · [Sideways iPhone](round-44/iphone-r44-vet-stairs-arrival.jpg) · [Sideways iPhone](round-44/iphone-r44-vet-stairs-prompt.jpg)

**Flower Shop and Flower Corner.** Used the flower-buying controls and checked the display stands, seasonal gate and garden from both sides. [Sideways iPhone](round-44/iphone-r44-Biscuit-flowers-receipt.jpg) · [Sideways iPhone](round-44/iphone-r44-flower-corner-summer.jpg) · [Sideways iPhone](round-44/iphone-r44-flower-corner-winter.jpg) · [iPad](round-44/ipad-team-a-Watcher-r21-flowers-watcher.jpg)

**Velvet Room and Back Bar.** Inspected the main room, tables, bar booths and both darts lanes. Door 31 leads to the Velvet Room, Back Bar and Card Room. Confirmed the Velvet Room’s registered actions on both touch sizes. The separate dance-off takes place on a home disco floor. [PC](round-44/pc-r44-survey-club-jukebox-day.jpg) · [PC](round-44/pc-r44-survey-club-jukebox-night.jpg) · [PC](round-44/pc-r44-walk-club-jukebox-day.jpg) · [PC](round-44/pc-r44-survey-club-floor-south-day.jpg) · [PC](round-44/pc-r44-survey-club-floor-south-night.jpg) · [PC](round-44/pc-r44-walk-club-floor-south-day.jpg) · [iPad](round-44/ipad-r44-bar-serve-2-player.jpg) · [Sideways iPhone](round-44/iphone-r44-bar-serve-1-player.jpg) · [iPad](round-44/ipad-r44-bar-serve-1-watcher.jpg) · [Sideways iPhone](round-44/iphone-r44-bar-serve-2-watcher.jpg) · [Sideways iPhone](round-44/iphone-r44-darts-coolmath-finish.jpg)

**Cozy Park and the Pet Show.** Walked around the park and the show stage. Shared-show photos include the entry, advancing tricks, the result and the license check when captured. [iPad](round-44/ipad-r44-show-real-39-roster.jpg) · [Sideways iPhone](round-44/iphone-r44-show-real-39-roster.jpg) · [iPad](round-44/ipad-r44-show-complete.jpg) · [Sideways iPhone](round-44/iphone-r44-show-complete.jpg) · [iPad](round-44/ipad-r44-pet-show-cleared.jpg) · [Sideways iPhone](round-44/iphone-r44-pet-show-cleared.jpg) · [iPad](round-44/ipad-r44-survey-park-stage-sign-edge-day.jpg) · [iPad](round-44/ipad-r44-survey-park-stage-sign-edge-night.jpg) · [PC](round-44/pc-r44-survey-park-stage-sign-edge-day.jpg) · [PC](round-44/pc-r44-survey-park-stage-sign-edge-night.jpg) · [Sideways iPhone](round-44/iphone-r44-survey-pet-show-podium-day.jpg) · [Sideways iPhone](round-44/iphone-r44-survey-pet-show-podium-night.jpg) · [PC](round-44/pc-r44-survey-pet-show-podium-day.jpg) · [PC](round-44/pc-r44-survey-pet-show-podium-night.jpg) · [PC](round-44/pc-r44-walk-pet-show-podium-day.jpg)

**Phone and pet care.** Opened the Messages, Job, Quest, Skills, Pets, Calendar and Map screens and used the pet care card. [Sideways iPhone](round-44/iphone-r44-phone-cal.jpg) · [Sideways iPhone](round-44/iphone-r44-phone-job.jpg) · [Sideways iPhone](round-44/iphone-r44-phone-map.jpg) · [Sideways iPhone](round-44/iphone-r44-phone-msg.jpg) · [Sideways iPhone](round-44/iphone-r44-phone-pets.jpg) · [Sideways iPhone](round-44/iphone-r44-Biscuit-phone-quest-after-buy.jpg) · [Sideways iPhone](round-44/iphone-r44-phone-quest.jpg) · [Sideways iPhone](round-44/iphone-r44-phone-skills.jpg) · [Sideways iPhone](round-44/iphone-r44-pet-care.jpg)

Walk-in outcome. Dr. Rūta treated 1 pet. The wallet moved from 8,000 to 7,950 coins. [Sideways iPhone](round-44/iphone-r44-vet-walkin-exam.jpg) · [iPad](round-44/ipad-r44-vet-walkin-watcher.jpg) · [Sideways iPhone](round-44/iphone-r44-vet-walkin-complete.jpg)

**Shared Pet Show.** Both entrants reached the paid results and saw the same scores for all four pets. Wrinkles 26 stars, Waffles 19 stars, Mochi 15 stars, Peach 19 stars. [iPad](round-44/ipad-r44-show-complete.jpg) · [Sideways iPhone](round-44/iphone-r44-show-complete.jpg) · [iPad](round-44/ipad-r44-pet-show-cleared.jpg) · [Sideways iPhone](round-44/iphone-r44-pet-show-cleared.jpg)

**Dance-off.** Joined through the front door and reached the two-player result. [Sideways iPhone](round-44/iphone-r44-dance-duet-result.jpg) · [iPad](round-44/ipad-r44-dance-duet-result.jpg)

**Darts.** The player completed 3 rounds for 73 points. [Sideways iPhone](round-44/iphone-r44-darts-coolmath-finish.jpg) · [iPad](round-44/ipad-r44-darts-coolmath-watcher.jpg)

**Side-on movement.** The watcher saw 0.44 rad alternating arm swing, 0.55 rad alternating leg swing and 3.3 cm of torso bob. [View](round-44/r44-side-player-iphone.webm)

## Confirmed new findings

Severity 1 is limited. Severity 2 affects a regular play action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | --- | --- | --- | --- |
| C01 | Not working | 2 | Cozy Park Pet Show spectator point near (−32.45, 22.65) | Choosing **Just watch** locks the spectator into the countdown and show. The cards offer no leave button, and Escape does nothing. The two sampled shows reserved about 167 seconds for the stage, on top of the 45-second join window. | [iPad](round-44/ipad-r44-show-spectator-awake-wait-dark.jpg) · [iPad](round-44/ipad-r44-show-spectator-awake-active-dark.jpg) · [iPad](round-44/ipad-r44-show-spectator-awake-escape-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-show-spectator-awake-wait-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-show-spectator-awake-active-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-show-spectator-awake-escape-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-show-spectator-awake-wait-light.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-active-light-normal.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-escape-light-normal.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-active-dark-normal.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-escape-dark-normal.jpg) |
| C02 | Not working | 1 | Cozy Park Pet Show entrance (−32.55, 22.00) | A friend with no pet can choose **Just watch** from the automatic invite. After declining the first invite, pressing **Enter the Pet Show!** during that same open countdown tells them to adopt a pet and offers no Watch button. | [iPad](round-44/ipad-r44-show-reopen-invite-dark.jpg) · [iPad](round-44/ipad-r44-show-reopen-after-decline-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-show-reopen-invite-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-show-reopen-after-decline-dark.jpg) |
| C03 | Not working | 1 | Flower Corner · (-15.00, -15.60), (-14.20, -9.60) | A straight walk hits an invisible obstacle in the open December garden. The player stops about 42 cm before a bare Halloween lamp location. An offset walk goes through the same section. | [PC](round-44/pc-r44-flower-lamp-winter-0-light.jpg) · [PC](round-44/pc-r44-flower-lamp-winter-0-light-bypass.jpg) · [PC](round-44/pc-r44-flower-lamp-winter-1-light.jpg) · [PC](round-44/pc-r44-flower-lamp-winter-1-light-bypass.jpg) · [Sideways iPhone](round-44/iphone-r44-flower-lamp-winter-0-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-flower-lamp-winter-0-dark-bypass.jpg) · [Sideways iPhone](round-44/iphone-r44-flower-lamp-winter-1-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-flower-lamp-winter-1-dark-bypass.jpg) · [PC](round-44/pc-r44-flower-lamp-halloween-0-light.jpg) · [PC](round-44/pc-r44-flower-lamp-halloween-1-light.jpg) · [Sideways iPhone](round-44/iphone-r44-flower-lamp-halloween-0-dark.jpg) · [Sideways iPhone](round-44/iphone-r44-flower-lamp-halloween-1-dark.jpg) |
| B01 | Scuff | 2 | Cozy Park Pet Show watcher camera near (−32.90, 22.60), sideways iPhone | The spectator’s roster card hides the pet that is doing the trick. In the matched samples the card covers 100% of the pet’s projected vertices. A same-frame capture with the card hidden shows the pet underneath it. | [Sideways iPhone](round-44/iphone-r44-show-card-layout-active-light-normal.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-active-light-hidden-control.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-escape-light-normal.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-escape-light-hidden-control.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-active-dark-normal.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-active-dark-hidden-control.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-escape-dark-normal.jpg) · [Sideways iPhone](round-44/iphone-r44-show-card-layout-escape-dark-hidden-control.jpg) |

**Existing R43 B02 edge case.** New placements clear the back wall. A train placed at the old legal coordinate (0.00, −4.58) stays there when loaded and the ring still extends 6 cm into the wall. This is the original overlap on existing furniture, so it is tracked as a partial pass rather than a new finding. [PC](round-44/pc-r44-train-saved-before-fix-light.jpg) · [Sideways iPhone](round-44/iphone-r44-train-saved-before-fix-dark.jpg)


## Suggested fix order

1. **C01.** Give spectators a Leave control during the countdown and the show. Route it through the same cleanup used by the results exit in psWaitCard and psPanel in js/07-designer.js.
2. **B01.** Use the card’s top edge to frame the active pet in psCut in js/07-designer.js, or compact the .psc roster on short landscape screens. Preserve the show title and trick score.
3. **C02.** In openShow in js/07-designer.js, check for a friend’s open gathering before the solo-entry pet requirement. Let the join card decide whether to offer competitors and the spectator option.
4. **C03.** Move the permanent lamp colC calls out of flowerCorner in js/02-world.js. Register the blockers with spookBuild and holiday cleanup in js/09-mainloop.js so they last as long as the lamp models.

## Self-review

- **C01.** Both iPad and sideways iPhone accepted the real Join action. Both could decline the initial invitation. After selecting Just watch, countdown and live-stage Escape inputs left the watcher in the same flow.
- **C02.** Used No, thanks and then the stage’s ordinary action on iPad and sideways iPhone. The host was still accepting entrants on both tries.
- **C03.** The same points blocked keyboard and touch movement. Raycasts found zero above-ground meshes on the lamp footprint in December. The Halloween view shows the real lamp. Walks 0.72 m to one side crossed the same section.
- **B01.** Measured the actual card and the animated model in two theme runs at 844 × 390. The comparison hides the card for a frame after the camera and model are frozen. The ordinary iPad view still shows the performer.

Previous rounds track the vet ceiling and staircase wall, the exam pet’s unmatched watcher pose, and the Mafia lobby issues. These counts cover confirmed new behavior. The first six-client camera route tried a retired test location called club. That caused page errors from the QA teleport, so the valid room sweep was captured separately. A shared-show timeout in that first run also left the cutscene active and affected later actions. Fresh clients replayed those actions.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Vet Lobby Front | PC | 1.2 | 5.85 | 7 | 11,554 | 21 | 33 | [View](round-44/pc-perf-r44-vet-lobby-front.jpg) |
| Vet Up Exam Table | PC | 0.38 | 5.22 | 2 | 14,690 | 45 | 38 | [View](round-44/pc-perf-r44-vet-up-exam-table.jpg) |
| Vet Up Bear Back | PC | 0.49 | 6.12 | 3 | 16,238 | 54 | 40 | [View](round-44/pc-perf-r44-vet-up-bear-back.jpg) |
| Vet Up Hallway | PC | 1.27 | 5.53 | 7 | 15,624 | 50 | 40 | [View](round-44/pc-perf-r44-vet-up-hallway.jpg) |
| Flowers Entry | PC | 1.12 | 5.37 | 6 | 49,718 | 38 | 42 | [View](round-44/pc-perf-r44-flowers-entry.jpg) |
| Flowers West Stand | PC | 0.91 | 5.50 | 5 | 48,602 | 26 | 42 | [View](round-44/pc-perf-r44-flowers-west-stand.jpg) |
| Flower Corner Side | PC | 0.15 | 6.53 | 1 | 467,189 | 307 | 68 | [View](round-44/pc-perf-r44-flower-corner-side.jpg) |
| Club Table | PC | 0.22 | 8.95 | 2 | 37,760 | 382 | 84 | [View](round-44/pc-perf-r44-club-table.jpg) |
| Velvet Room west wall | PC | 0.55 | 5.42 | 3 | 22,622 | 130 | 85 | [View](round-44/pc-perf-r44-club-velvet-west-wall.jpg) |
| Club Bar Head | PC | 0.18 | 5.45 | 1 | 33,416 | 132 | 104 | [View](round-44/pc-perf-r44-club-bar-head.jpg) |
| Club Darts | PC | 0.58 | 6.85 | 4 | 2,376 | 20 | 104 | [View](round-44/pc-perf-r44-club-darts.jpg) |
| Velvet Room window wall | PC | 0.09 | 10.57 | 1 | 14,685 | 117 | 104 | [View](round-44/pc-perf-r44-club-velvet-window-wall.jpg) |
| Park Crosswalk | PC | 0.33 | 9.18 | 3 | 286,849 | 258 | 109 | [View](round-44/pc-perf-r44-park-crosswalk.jpg) |
| Pet Show Stage | PC | 0.2 | 5.02 | 1 | 325,388 | 250 | 113 | [View](round-44/pc-perf-r44-pet-show-stage.jpg) |
| Park Judges Side | PC | 0.36 | 5.53 | 2 | 275,072 | 220 | 113 | [View](round-44/pc-perf-r44-park-judges-side.jpg) |
| Vet Lobby Ceiling | iPad | 1.95 | 5.13 | 10 | 4,460 | 18 | 32 | [View](round-44/ipad-perf-r44-vet-lobby-ceiling.jpg) |
| Vet Upper Arrival | iPad | 0.9 | 5.55 | 5 | 15,248 | 47 | 38 | [View](round-44/ipad-perf-r44-vet-upper-arrival.jpg) |
| Vet Upper Bear | iPad | 1.52 | 5.27 | 8 | 3,734 | 21 | 38 | [View](round-44/ipad-perf-r44-vet-upper-bear.jpg) |
| Flowers Counter | iPad | 0.11 | 9.38 | 1 | 49,188 | 29 | 41 | [View](round-44/ipad-perf-r44-flowers-counter.jpg) |
| Flower Corner Gate | iPad | 0.12 | 8.35 | 1 | 279,275 | 166 | 48 | [View](round-44/ipad-perf-r44-flower-corner-gate.jpg) |
| Club Velvet Piano | iPad | 0.79 | 6.30 | 5 | 22,298 | 148 | 53 | [View](round-44/ipad-perf-r44-club-velvet-piano.jpg) |
| Club Booth Near | iPad | 0.47 | 6.45 | 3 | 27,113 | 107 | 63 | [View](round-44/ipad-perf-r44-club-booth-near.jpg) |
| Club Ceiling | iPad | 0.75 | 5.37 | 4 | 17,395 | 103 | 64 | [View](round-44/ipad-perf-r44-club-ceiling.jpg) |
| Park Fountain North | iPad | 0.17 | 5.97 | 1 | 223,028 | 150 | 67 | [View](round-44/ipad-perf-r44-park-fountain-north.jpg) |
| Park Stage Under | iPad | 0.15 | 6.58 | 1 | 449,662 | 290 | 93 | [View](round-44/ipad-perf-r44-park-stage-under.jpg) |
| Vet Nurse Counter | Sideways iPhone | 1.76 | 5.12 | 9 | 10,638 | 32 | 32 | [View](round-44/iphone-perf-r44-vet-nurse-counter.jpg) |
| Vet Upper Small | Sideways iPhone | 1.34 | 5.23 | 7 | 15,474 | 51 | 37 | [View](round-44/iphone-perf-r44-vet-upper-small.jpg) |
| Flowers East Stand | Sideways iPhone | 1.35 | 5.20 | 7 | 48,538 | 17 | 39 | [View](round-44/iphone-perf-r44-flowers-east-stand.jpg) |
| Flowers Looking Back | Sideways iPhone | 0.16 | 6.37 | 1 | 49,240 | 29 | 40 | [View](round-44/iphone-perf-r44-flowers-looking-back.jpg) |
| Flower Corner Fence | Sideways iPhone | 0.21 | 14.33 | 3 | 441,455 | 277 | 49 | [View](round-44/iphone-perf-r44-flower-corner-fence.jpg) |
| Club Velvet Low Table | Sideways iPhone | 0.74 | 5.42 | 4 | 74,017 | 564 | 86 | [View](round-44/iphone-perf-r44-club-velvet-low-table.jpg) |
| Club Booth Far | Sideways iPhone | 1.64 | 5.50 | 9 | 42,165 | 235 | 87 | [View](round-44/iphone-perf-r44-club-booth-far.jpg) |
| Club Back Bar Window | Sideways iPhone | 2.75 | 5.10 | 14 | 19,610 | 47 | 87 | [View](round-44/iphone-perf-r44-club-back-bar-window.jpg) |
| Velvet Room south aisle | Sideways iPhone | 1.75 | 5.15 | 9 | 27,986 | 177 | 90 | [View](round-44/iphone-perf-r44-club-velvet-south-aisle.jpg) |
| Pet Show Podium | Sideways iPhone | 0.7 | 5.72 | 4 | 195,808 | 112 | 90 | [View](round-44/iphone-perf-r44-pet-show-podium.jpg) |
| Park Green From Stage | Sideways iPhone | 0.23 | 13.13 | 3 | 533,897 | 347 | 113 | [View](round-44/iphone-perf-r44-park-green-from-stage.jpg) |
| Pet Food Counter | PC | 0.06 | 16.08 | 1 | 19,154 | 24 | 35 | [View](round-44/pc-perf-r44-pet-food-counter.jpg) |
| Close Duck Deck | PC | 0.27 | 7.35 | 2 | 45,234 | 30 | 35 | [View](round-44/pc-perf-r44-close-duck-deck.jpg) |
| Duck Deck Town | PC | 0.07 | 15.13 | 1 | 821,494 | 671 | 73 | [View](round-44/pc-perf-r44-duck-deck-town.jpg) |
| Home Train Corner | PC | 1.06 | 5.67 | 6 | 4,608 | 52 | 73 | [View](round-44/pc-perf-r44-home-train-corner.jpg) |
| Tree Easy Tip | Sideways iPhone | 0.1 | 9.75 | 1 | 887,250 | 630 | 74 | [View](round-44/iphone-perf-r44-tree-easy-tip.jpg) |
| Tree Mid Hard | Sideways iPhone | 0.14 | 7.00 | 1 | 899,695 | 635 | 74 | [View](round-44/iphone-perf-r44-tree-mid-hard.jpg) |
| Home Dance Active | Sideways iPhone | 0.95 | 5.28 | 5 | 8,376 | 97 | 40 | [View](round-44/iphone-perf-r39-home-dance-active.jpg) |

The largest camera sample was **Tree Mid Hard** on Sideways iPhone, with **899,695 triangles and 635 draws**. [Heaviest view](round-44/iphone-perf-r44-tree-mid-hard.jpg)

The three slowest software-rendered samples were Pet Food Counter (PC, 0.06 FPS), Duck Deck Town (PC, 0.07 FPS), Velvet Room window wall (PC, 0.09 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

The Flower Shop entry’s two largest fixture batches submit 47,280 of its 49,718 triangles, including the outline hulls. From the Flower Corner side view, the two largest distant-scenery meshes submit 20,162 each and the frame has an estimated 232,209 shadow-caster triangles in its frustum. The Pet Show entry adds local props and actors to the wide park view, with an estimated 182,523 shadow-caster triangles. The table view in the Velvet Room has 382 draws for 37,760 triangles, five active point lights and ten transparent or glow meshes totaling 66 triangles. Those transparent triangles are a small share of the geometry.

### Geometry candidates

- **Vet.** Keep the exam table and bear ramp silhouettes. Lower radial segments on the small bottle and cap shapes on the three cabinet assemblies where the shelf is distant. Drop faces buried in solid shelf backs and furniture joins. Ahead of any batching changes, replay the walk-in and upper-floor shadow views.
- **Flower Shop and Flower Corner.** Keep the front-row pots used for close-up checks, then reuse the existing spatial spans for distant displays. Remove overlaps within the display tier bases and use lower subdivisions for the small stems and distant blossoms. Compare winter and non-winter views for the outdoor foliage.
- **Velvet Room and Back Bar.** Keep the standalone outlines and visible curves of the fireplace, piano and jukebox. Inspect back faces behind booth bases, moulding intersections and the underside of the bar shelving. Compare the close bar and dark room before simplifying the glow meshes.
- **Cozy Park and Pet Show.** Town and farm instances in both the station and fountain views need per-view bounds before geometry cuts. Merge the repeating ropes and post components by material where useful for draws. Keep silhouettes of nearby stage props and use fewer round segments for far groundskeeping details.
- **Pet Shop.** The matched fixture images above quantify what the current spatial spans already skip. Keep the seal and atrium controls because geometry on the far storeys can be visible through the opening.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Vet Lobby Front · PC · 11,554 triangles</summary>

View `vet` (0.06, 2.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-vet-lobby-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 5,646 | 1 | 5,646 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,056 | 1 | 4,056 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Up Exam Table · PC · 14,690 triangles</summary>

View `vet` (-4.10, 39.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,092 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-vet-up-exam-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,500 | 1 | 2,500 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,520 | 1 | 1,520 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Up Bear Back · PC · 16,238 triangles</summary>

View `vet` (4.70, 37.58) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,512 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-vet-up-bear-back.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,872 | 1 | 2,872 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,740 | 1 | 1,740 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Up Hallway · PC · 15,624 triangles</summary>

View `vet` (3.30, 41.59) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,372 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-vet-up-hallway.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,584 | 1 | 2,584 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,556 | 1 | 1,556 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Flowers Entry · PC · 49,718 triangles</summary>

View `flowers` (0.00, 3.20) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,608 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-flowers-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 4 | 24 | Already low polygon. |

</details>

<details>
<summary>Flowers West Stand · PC · 48,602 triangles</summary>

View `flowers` (-4.05, 1.60) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,092 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-flowers-west-stand.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildFlowerShop / flowerStand scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 9 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | buildFlowerShop / flowerStand scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Corner Side · PC · 467,189 triangles</summary>

View `city` (-29.00, -9.50) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 232,209 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-flower-corner-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,162 | 1 | 20,162 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,012 | 1 | 15,012 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,480 | 1 | 13,480 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Club Table · PC · 37,760 triangles</summary>

View `mafia` (0.01, 2.27) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,120 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-44/pc-perf-r44-club-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Velvet Room west wall · PC · 22,622 triangles</summary>

View `mafia` (-0.70, 2.10) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,616 shadow-caster triangles. 3 transparent or glow meshes with 52 triangles. [Screenshot](round-44/pc-perf-r44-club-velvet-west-wall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,120 | 1 | 5,120 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,316 | 1 | 4,316 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Bar Head · PC · 33,416 triangles</summary>

View `mafia` (10.70, -2.20) at 12:15. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 16,900 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-44/pc-perf-r44-club-bar-head.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 7,924 | 1 | 7,924 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 5,724 | 1 | 5,724 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 3 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 3 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 3 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 1 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 4 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Darts · PC · 2,376 triangles</summary>

View `mafia` (8.80, -7.12) at 12:16. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-44/pc-perf-r44-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Velvet Room window wall · PC · 14,685 triangles</summary>

View `mafia` (-0.18, -2.40) at 12:16. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,564 shadow-caster triangles. 6 transparent or glow meshes with 12 triangles. [Screenshot](round-44/pc-perf-r44-club-velvet-window-wall.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 4,928 | 1 | 4,928 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 1,244 | 1 | 1,244 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Sphere | 0.10 × 0.10 × 0.10 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Sphere | 0.10 × 0.10 × 0.10 | 252 | 2 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Park Crosswalk · PC · 286,849 triangles</summary>

View `city` (-26.90, 6.40) at 12:16. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 156,643 shadow-caster triangles. 4 transparent or glow meshes with 30 triangles. [Screenshot](round-44/pc-perf-r44-park-crosswalk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,600 | 1 | 15,600 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 15,382 | 1 | 15,382 | Use fewer segments on far hill and tree silhouettes. |
| 5 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 15,382 | 1 | 15,382 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,972 | 1 | 13,972 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 9,942 | 1 | 9,942 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 9,938 | 1 | 9,938 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Pet Show Stage · PC · 325,388 triangles</summary>

View `city` (-30.65, 21.98) at 12:17. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 182,523 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-44/pc-perf-r44-pet-show-stage.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 20,486 | 1 | 20,486 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 15,750 | 1 | 15,750 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 13,226 | 1 | 13,226 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,036 | 1 | 10,036 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 9,900 | 1 | 9,900 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 8,642 | 1 | 8,642 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Park Judges Side · PC · 275,072 triangles</summary>

View `city` (-31.60, 18.30) at 12:17. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 140,049 shadow-caster triangles. 1 transparent or glow meshes with 24 triangles. [Screenshot](round-44/pc-perf-r44-park-judges-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,676 | 1 | 19,676 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,514 | 1 | 19,514 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,116 | 1 | 10,116 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 7,270 | 1 | 7,270 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 16.17 × 5.47 × 17.33 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Lobby Ceiling · iPad · 4,460 triangles</summary>

View `vet` (2.45, 0.38) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,582 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/ipad-perf-r44-vet-lobby-ceiling.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 1,624 | 1 | 1,624 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 1,020 | 1 | 1,020 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Upper Arrival · iPad · 15,248 triangles</summary>

View `vet` (-3.10, 39.65) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,680 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/ipad-perf-r44-vet-upper-arrival.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,904 | 1 | 2,904 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Bear · iPad · 3,734 triangles</summary>

View `vet` (3.65, 41.02) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,924 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/ipad-perf-r44-vet-upper-bear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 1,016 | 1 | 1,016 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 0.14 × 0.14 × 0.14 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Tomas / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 10 | Dr. Tomas / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Flowers Counter · iPad · 49,188 triangles</summary>

View `flowers` (-0.45, -0.50) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,448 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/ipad-perf-r44-flowers-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFlowerShop / flowerStand, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 23,720 | 1 | 23,720 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFlowerShop / flowerStand, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 23,560 | 1 | 23,560 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildFlowerShop / flowerStand, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Ms. Petal / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Petal / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildFlowerShop / flowerStand, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Ms. Petal / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Petal / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Flower Corner Gate · iPad · 279,275 triangles</summary>

View `city` (-21.00, -5.70) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 184,946 shadow-caster triangles. 4 transparent or glow meshes with 754 triangles. [Screenshot](round-44/ipad-perf-r44-flower-corner-gate.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,538 | 1 | 8,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 8,083 | 1 | 8,083 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 8,083 | 1 | 8,083 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Club Velvet Piano · iPad · 22,298 triangles</summary>

View `mafia` (0.28, -2.82) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,628 shadow-caster triangles. 3 transparent or glow meshes with 6 triangles. [Screenshot](round-44/ipad-perf-r44-club-velvet-piano.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 3,984 | 1 | 3,984 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 3,228 | 1 | 3,228 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | buildMafia / mfNpcs / Velvet Room models, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Booth Near · iPad · 27,113 triangles</summary>

View `mafia` (6.90, 2.00) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 16,912 shadow-caster triangles. 3 transparent or glow meshes with 31 triangles. [Screenshot](round-44/ipad-perf-r44-club-booth-near.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 6,428 | 1 | 6,428 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,708 | 1 | 4,708 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 480 | 1 | 480 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 2 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Club Ceiling · iPad · 17,395 triangles</summary>

View `mafia` (1.54, 1.55) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,644 shadow-caster triangles. 5 transparent or glow meshes with 56 triangles. [Screenshot](round-44/ipad-perf-r44-club-ceiling.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 3,600 | 1 | 3,600 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 3,036 | 1 | 3,036 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 3 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Park Fountain North · iPad · 223,028 triangles</summary>

View `city` (-31.00, 10.00) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 125,451 shadow-caster triangles. 8 transparent or glow meshes with 856 triangles. [Screenshot](round-44/ipad-perf-r44-park-fountain-north.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,556 | 1 | 18,556 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,600 | 1 | 15,600 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 14,460 | 1 | 14,460 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,972 | 1 | 13,972 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 10,936 | 1 | 10,936 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,772 | 1 | 10,772 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 10 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |

</details>

<details>
<summary>Park Stage Under · iPad · 449,662 triangles</summary>

View `city` (-37.10, 22.00) at 21:29. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 239,685 shadow-caster triangles. 19 transparent or glow meshes with 1,714 triangles. [Screenshot](round-44/ipad-perf-r44-park-stage-under.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 19,676 | 1 | 19,676 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,860 | 1 | 13,860 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,418 | 1 | 10,418 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Vet Nurse Counter · Sideways iPhone · 10,638 triangles</summary>

View `vet` (1.31, -0.34) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,258 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/iphone-perf-r44-vet-nurse-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 3,776 | 1 | 3,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 2,300 | 1 | 2,300 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetShelf / vetCounter, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Nurse Penny / buildActors · baked mesh | 0.30 × 0.72 × 0.24 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Small · Sideways iPhone · 15,474 triangles</summary>

View `vet` (-1.42, 40.44) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,512 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/iphone-perf-r44-vet-upper-small.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,500 | 1 | 2,500 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,520 | 1 | 1,520 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / vetTable / vetBigTable, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Flowers East Stand · Sideways iPhone · 48,538 triangles</summary>

View `flowers` (3.50, 0.40) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 23,920 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/iphone-perf-r44-flowers-east-stand.jpg)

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

View `flowers` (-2.10, -3.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 24,320 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/iphone-perf-r44-flowers-looking-back.jpg)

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
<summary>Flower Corner Fence · Sideways iPhone · 441,455 triangles</summary>

View `city` (-14.40, -9.05) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 231,895 shadow-caster triangles. 5 transparent or glow meshes with 862 triangles. [Screenshot](round-44/iphone-perf-r44-flower-corner-fence.jpg)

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
<summary>Club Velvet Low Table · Sideways iPhone · 74,017 triangles</summary>

View `mafia` (-2.02, 0.58) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 21,296 shadow-caster triangles. 15 transparent or glow meshes with 101 triangles. [Screenshot](round-44/iphone-perf-r44-club-velvet-low-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 11,416 | 1 | 11,416 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMafia / mfNpcs / Velvet Room models, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 8,988 | 1 | 8,988 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildMafia / mfNpcs / Velvet Room models, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Booth Far · Sideways iPhone · 42,165 triangles</summary>

View `mafia` (11.52, 2.00) at 21:27. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 18,888 shadow-caster triangles. 8 transparent or glow meshes with 87 triangles. [Screenshot](round-44/iphone-perf-r44-club-booth-far.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 8,428 | 1 | 8,428 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 6,228 | 1 | 6,228 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 4 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 640 | 1 | 640 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 528 | 1 | 528 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 480 | 1 | 480 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Back Bar Window · Sideways iPhone · 19,610 triangles</summary>

View `mafia` (10.75, 2.36) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 13,392 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-44/iphone-perf-r44-club-back-bar-window.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 6,368 | 1 | 6,368 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,708 | 1 | 4,708 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 1,088 | 1 | 1,088 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 3 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 3 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 3 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 7 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 416 | 2 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 8 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.30 × 0.10 | 416 | 3 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 416 | 3 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 416 | 3 | 416 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Velvet Room south aisle · Sideways iPhone · 27,986 triangles</summary>

View `mafia` (2.68, 2.20) at 21:28. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 12,180 shadow-caster triangles. 6 transparent or glow meshes with 58 triangles. [Screenshot](round-44/iphone-perf-r44-club-velvet-south-aisle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,132 | 1 | 5,132 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,328 | 1 | 4,328 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfBuildRooms / mfNpcs / dtSpots, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 1 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 10 | mfBuildRooms / mfNpcs / dtSpots, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 400 | 4 | 400 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |

</details>

<details>
<summary>Pet Show Podium · Sideways iPhone · 195,808 triangles</summary>

View `city` (-33.00, 19.50) at 21:29. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 127,115 shadow-caster triangles. 8 transparent or glow meshes with 856 triangles. [Screenshot](round-44/iphone-perf-r44-pet-show-podium.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,416 | 1 | 15,416 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 10,936 | 1 | 10,936 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,772 | 1 | 10,772 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,004 | 1 | 10,004 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 9,912 | 1 | 9,912 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 7,306 | 1 | 7,306 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 16.23 × 5.53 × 17.39 | 7,172 | 1 | 7,172 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Park Green From Stage · Sideways iPhone · 533,897 triangles</summary>

View `city` (-34.22, 23.80) at 21:29. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 291,923 shadow-caster triangles. 9 transparent or glow meshes with 1,130 triangles. [Screenshot](round-44/iphone-perf-r44-park-green-from-stage.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 18,120 | 1 | 18,120 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 15,164 | 1 | 15,164 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,982 | 1 | 13,982 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 13,620 | 1 | 13,620 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 11,130 | 1 | 11,130 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 11,130 | 1 | 11,130 | Use fewer segments on far hill and tree silhouettes. |
| 9 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 10,554 | 1 | 10,554 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |

</details>

<details>
<summary>Pet Food Counter · PC · 19,154 triangles</summary>

View `pets` (4.24, 2.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 29,294 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-pet-food-counter.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPetShop / pet model meshes, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 9,776 | 1 | 9,776 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildPetShop / pet model meshes, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 4,368 | 1 | 4,368 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildPetShop / pet model meshes, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 3,638 | 1 | 3,638 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | Ms. Paws / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Paws / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPetShop / pet model meshes, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | Ms. Paws / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Ms. Paws / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Ms. Paws / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Close Duck Deck · PC · 45,234 triangles</summary>

View `city` (66.60, 66.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 38,408 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-close-duck-deck.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 10,166 | 1 | 10,166 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 42 · baked mesh | 92.30 × 8.33 × 84.33 | 4,070 | 1 | 4,070 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 17.22 × 5.71 × 19.43 | 3,700 | 1 | 3,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 15.53 × 5.75 × 17.74 | 3,104 | 1 | 3,104 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, world mesh · baked mesh | 0.64 × 0.18 × 0.44 | 1,680 | 1 | 1,680 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCity, batch 1 · Sphere | 0.10 × 0.10 × 0.08 | 48 | 34 (34 instanced here) | 1,632 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 42 · baked mesh | 24.41 × 9.27 × 81.93 | 1,628 | 1 | 1,628 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 42 · baked mesh | 96.64 × 9.61 × 32.26 | 1,332 | 1 | 1,332 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 42 · baked mesh | 23.95 × 9.00 × 28.19 | 962 | 1 | 962 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Duck Deck Town · PC · 821,494 triangles</summary>

View `city` (67.60, 67.60) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 408,859 shadow-caster triangles. 22 transparent or glow meshes with 910 triangles. [Screenshot](round-44/pc-perf-r44-duck-deck-town.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 36.12 × 601.50 | 14,678 | 1 | 14,678 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildSky, distant hills and trees · baked mesh | 638.10 × 35.67 × 599.73 | 14,678 | 1 | 14,678 | Use fewer segments on far hill and tree silhouettes. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 12,198 | 1 | 12,198 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Train Corner · PC · 4,608 triangles</summary>

View `home` (1.22, -3.30) at 12:14. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,292 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-44/pc-perf-r44-home-train-corner.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFurn / toytrain, batch 6 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildFurn / toytrain, batch 6 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | toytrain / buildFurn · Torus | 0.96 × 0.96 × 0.05 | 288 | 2 | 288 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | toytrain / buildFurn · Torus | 0.96 × 0.96 × 0.05 | 288 | 2 | 288 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | buildFurn / toytrain, batch 6 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildFurn / toytrain, batch 6 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | toytrain / buildFurn · Cylinder | 0.05 × 0.10 × 0.06 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Tree Easy Tip · Sideways iPhone · 887,250 triangles</summary>

View `city` (138.10, -36.55) at 21:25. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 405,971 shadow-caster triangles. 28 transparent or glow meshes with 1,774 triangles. [Screenshot](round-44/iphone-perf-r44-tree-easy-tip.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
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
<summary>Tree Mid Hard · Sideways iPhone · 899,695 triangles</summary>

View `city` (128.00, -52.70) at 21:26. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 406,199 shadow-caster triangles. 28 transparent or glow meshes with 1,774 triangles. [Screenshot](round-44/iphone-perf-r44-tree-mid-hard.jpg)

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
<summary>Home Dance Active · Sideways iPhone · 8,376 triangles</summary>

View `home` (0.00, 1.48) at 22:54. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 3,114 shadow-caster triangles. 7 transparent or glow meshes with 388 triangles. [Screenshot](round-44/iphone-perf-r39-home-dance-active.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | dnFloor / dnLaneDraw, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | dnFloor / dnLaneDraw, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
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

81 daylight views and 81 winter-night views.

| View | Profile | Day | Night |
| --- | --- | --- | --- |
| Club Booth Far | iPad | [Day](round-44/ipad-r44-survey-club-booth-far-day.jpg) | [Night](round-44/ipad-r44-survey-club-booth-far-night.jpg) |
| Club Darts | iPad | [Day](round-44/ipad-r44-survey-club-darts-day.jpg) | [Night](round-44/ipad-r44-survey-club-darts-night.jpg) |
| Club Entry | iPad | [Day](round-44/ipad-r44-survey-club-entry-day.jpg) | [Night](round-44/ipad-r44-survey-club-entry-night.jpg) |
| Club Mafia Table | iPad | [Day](round-44/ipad-r44-survey-club-mafia-table-day.jpg) | [Night](round-44/ipad-r44-survey-club-mafia-table-night.jpg) |
| Velvet Room window wall | iPad | [Day](round-44/ipad-r44-survey-club-velvet-window-wall-day.jpg) | [Night](round-44/ipad-r44-survey-club-velvet-window-wall-night.jpg) |
| Flower Corner Gate | iPad | [Day](round-44/ipad-r44-survey-flower-corner-gate-day.jpg) | [Night](round-44/ipad-r44-survey-flower-corner-gate-night.jpg) |
| Flowers East Stand | iPad | [Day](round-44/ipad-r44-survey-flowers-east-stand-day.jpg) | [Night](round-44/ipad-r44-survey-flowers-east-stand-night.jpg) |
| Park Fountain North | iPad | [Day](round-44/ipad-r44-survey-park-fountain-north-day.jpg) | [Night](round-44/ipad-r44-survey-park-fountain-north-night.jpg) |
| Park Stage Sign Edge | iPad | [Day](round-44/ipad-r44-survey-park-stage-sign-edge-day.jpg) | [Night](round-44/ipad-r44-survey-park-stage-sign-edge-night.jpg) |
| Pet Show Return | iPad | [Day](round-44/ipad-r44-survey-pet-show-return-day.jpg) | [Night](round-44/ipad-r44-survey-pet-show-return-night.jpg) |
| Vet Lobby Front | iPad | [Day](round-44/ipad-r44-survey-vet-lobby-front-day.jpg) | [Night](round-44/ipad-r44-survey-vet-lobby-front-night.jpg) |
| Vet Up Equipment | iPad | [Day](round-44/ipad-r44-survey-vet-up-equipment-day.jpg) | [Night](round-44/ipad-r44-survey-vet-up-equipment-night.jpg) |
| Vet Upper Arrival | iPad | [Day](round-44/ipad-r44-survey-vet-upper-arrival-day.jpg) | [Night](round-44/ipad-r44-survey-vet-upper-arrival-night.jpg) |
| Club Bar Stools | Sideways iPhone | [Day](round-44/iphone-r44-survey-club-bar-stools-day.jpg) | [Night](round-44/iphone-r44-survey-club-bar-stools-night.jpg) |
| Club Booth Near | Sideways iPhone | [Day](round-44/iphone-r44-survey-club-booth-near-day.jpg) | [Night](round-44/iphone-r44-survey-club-booth-near-night.jpg) |
| Club Floor North | Sideways iPhone | [Day](round-44/iphone-r44-survey-club-floor-north-day.jpg) | [Night](round-44/iphone-r44-survey-club-floor-north-night.jpg) |
| Club Velvet Piano | Sideways iPhone | [Day](round-44/iphone-r44-survey-club-velvet-piano-day.jpg) | [Night](round-44/iphone-r44-survey-club-velvet-piano-night.jpg) |
| Flower Corner Side | Sideways iPhone | [Day](round-44/iphone-r44-survey-flower-corner-side-day.jpg) | [Night](round-44/iphone-r44-survey-flower-corner-side-night.jpg) |
| Flowers Counter | Sideways iPhone | [Day](round-44/iphone-r44-survey-flowers-counter-day.jpg) | [Night](round-44/iphone-r44-survey-flowers-counter-night.jpg) |
| Park Crosswalk | Sideways iPhone | [Day](round-44/iphone-r44-survey-park-crosswalk-day.jpg) | [Night](round-44/iphone-r44-survey-park-crosswalk-night.jpg) |
| Park Judges Side | Sideways iPhone | [Day](round-44/iphone-r44-survey-park-judges-side-day.jpg) | [Night](round-44/iphone-r44-survey-park-judges-side-night.jpg) |
| Pet Show Podium | Sideways iPhone | [Day](round-44/iphone-r44-survey-pet-show-podium-day.jpg) | [Night](round-44/iphone-r44-survey-pet-show-podium-night.jpg) |
| Vet Lobby Out | Sideways iPhone | [Day](round-44/iphone-r44-survey-vet-lobby-out-day.jpg) | [Night](round-44/iphone-r44-survey-vet-lobby-out-night.jpg) |
| Vet Stair Door | Sideways iPhone | [Day](round-44/iphone-r44-survey-vet-stair-door-day.jpg) | [Night](round-44/iphone-r44-survey-vet-stair-door-night.jpg) |
| Vet Up Hallway | Sideways iPhone | [Day](round-44/iphone-r44-survey-vet-up-hallway-day.jpg) | [Night](round-44/iphone-r44-survey-vet-up-hallway-night.jpg) |
| Vet Upper Bear | Sideways iPhone | [Day](round-44/iphone-r44-survey-vet-upper-bear-day.jpg) | [Night](round-44/iphone-r44-survey-vet-upper-bear-night.jpg) |
| Club Back Bar | PC | [Day](round-44/pc-r44-walk-club-back-bar-day.jpg) | [Night](round-44/pc-r44-survey-club-back-bar-night.jpg) |
| Club Back Bar Window | PC | [Day](round-44/pc-r44-survey-club-back-bar-window-day.jpg) | [Night](round-44/pc-r44-survey-club-back-bar-window-night.jpg) |
| Club Bar Head | PC | [Day](round-44/pc-r44-survey-club-bar-head-day.jpg) | [Night](round-44/pc-r44-survey-club-bar-head-night.jpg) |
| Club Bar Stools | PC | [Day](round-44/pc-r44-survey-club-bar-stools-day.jpg) | [Night](round-44/pc-r44-survey-club-bar-stools-night.jpg) |
| Club Booth Far | PC | [Day](round-44/pc-r44-survey-club-booth-far-day.jpg) | [Night](round-44/pc-r44-survey-club-booth-far-night.jpg) |
| Club Booth Near | PC | [Day](round-44/pc-r44-survey-club-booth-near-day.jpg) | [Night](round-44/pc-r44-survey-club-booth-near-night.jpg) |
| Club Ceiling | PC | [Day](round-44/pc-r44-survey-club-ceiling-day.jpg) | [Night](round-44/pc-r44-survey-club-ceiling-night.jpg) |
| Velvet Room south aisle | PC | [Day](round-44/pc-r44-survey-club-velvet-south-aisle-day.jpg) | [Night](round-44/pc-r44-survey-club-velvet-south-aisle-night.jpg) |
| Club Darts | PC | [Day](round-44/pc-r44-walk-club-darts-day.jpg) | [Night](round-44/pc-r44-survey-club-darts-night.jpg) |
| Club Entry | PC | [Day](round-44/pc-r44-survey-club-entry-day.jpg) | [Night](round-44/pc-r44-survey-club-entry-night.jpg) |
| Club Floor North | PC | [Day](round-44/pc-r44-walk-club-floor-north-day.jpg) | [Night](round-44/pc-r44-survey-club-floor-north-night.jpg) |
| Club Floor South | PC | [Day](round-44/pc-r44-walk-club-floor-south-day.jpg) | [Night](round-44/pc-r44-survey-club-floor-south-night.jpg) |
| Club Jukebox | PC | [Day](round-44/pc-r44-walk-club-jukebox-day.jpg) | [Night](round-44/pc-r44-survey-club-jukebox-night.jpg) |
| Club Mafia Table | PC | [Day](round-44/pc-r44-survey-club-mafia-table-day.jpg) | [Night](round-44/pc-r44-survey-club-mafia-table-night.jpg) |
| Club Table | PC | [Day](round-44/pc-r44-walk-club-table-day.jpg) | [Night](round-44/pc-r44-survey-club-table-night.jpg) |
| Velvet Room window wall | PC | [Day](round-44/pc-r44-survey-club-velvet-window-wall-day.jpg) | [Night](round-44/pc-r44-survey-club-velvet-window-wall-night.jpg) |
| Velvet Room west wall | PC | [Day](round-44/pc-r44-survey-club-velvet-west-wall-day.jpg) | [Night](round-44/pc-r44-survey-club-velvet-west-wall-night.jpg) |
| Club Velvet Low Table | PC | [Day](round-44/pc-r44-survey-club-velvet-low-table-day.jpg) | [Night](round-44/pc-r44-survey-club-velvet-low-table-night.jpg) |
| Club Velvet Piano | PC | [Day](round-44/pc-r44-survey-club-velvet-piano-day.jpg) | [Night](round-44/pc-r44-survey-club-velvet-piano-night.jpg) |
| Flower Corner Fence | PC | [Day](round-44/pc-r44-survey-flower-corner-fence-day.jpg) | [Night](round-44/pc-r44-survey-flower-corner-fence-night.jpg) |
| Flower Corner Gate | PC | [Day](round-44/pc-r44-survey-flower-corner-gate-day.jpg) | [Night](round-44/pc-r44-survey-flower-corner-gate-night.jpg) |
| Flower Corner Side | PC | [Day](round-44/pc-r44-survey-flower-corner-side-day.jpg) | [Night](round-44/pc-r44-survey-flower-corner-side-night.jpg) |
| Flower Corner Toward Gate | PC | [Day](round-44/pc-r44-survey-flower-corner-toward-gate-day.jpg) | [Night](round-44/pc-r44-survey-flower-corner-toward-gate-night.jpg) |
| Flowers Ceiling | PC | [Day](round-44/pc-r44-survey-flowers-ceiling-day.jpg) | [Night](round-44/pc-r44-survey-flowers-ceiling-night.jpg) |
| Flowers Counter | PC | [Day](round-44/pc-r44-survey-flowers-counter-day.jpg) | [Night](round-44/pc-r44-survey-flowers-counter-night.jpg) |
| Flowers East Stand | PC | [Day](round-44/pc-r44-survey-flowers-east-stand-day.jpg) | [Night](round-44/pc-r44-survey-flowers-east-stand-night.jpg) |
| Flowers Entry | PC | [Day](round-44/pc-r44-survey-flowers-entry-day.jpg) | [Night](round-44/pc-r44-survey-flowers-entry-night.jpg) |
| Flowers Looking Back | PC | [Day](round-44/pc-r44-survey-flowers-looking-back-day.jpg) | [Night](round-44/pc-r44-survey-flowers-looking-back-night.jpg) |
| Flowers West Stand | PC | [Day](round-44/pc-r44-survey-flowers-west-stand-day.jpg) | [Night](round-44/pc-r44-survey-flowers-west-stand-night.jpg) |
| Park Crosswalk | PC | [Day](round-44/pc-r44-survey-park-crosswalk-day.jpg) | [Night](round-44/pc-r44-survey-park-crosswalk-night.jpg) |
| Park Fountain North | PC | [Day](round-44/pc-r44-survey-park-fountain-north-day.jpg) | [Night](round-44/pc-r44-survey-park-fountain-north-night.jpg) |
| Park Green From Stage | PC | [Day](round-44/pc-r44-survey-park-green-from-stage-day.jpg) | [Night](round-44/pc-r44-survey-park-green-from-stage-night.jpg) |
| Park Judges Side | PC | [Day](round-44/pc-r44-survey-park-judges-side-day.jpg) | [Night](round-44/pc-r44-survey-park-judges-side-night.jpg) |
| Park Slide Side | PC | [Day](round-44/pc-r44-survey-park-slide-side-day.jpg) | [Night](round-44/pc-r44-survey-park-slide-side-night.jpg) |
| Park Stage Sign Edge | PC | [Day](round-44/pc-r44-survey-park-stage-sign-edge-day.jpg) | [Night](round-44/pc-r44-survey-park-stage-sign-edge-night.jpg) |
| Park Stage Under | PC | [Day](round-44/pc-r44-survey-park-stage-under-day.jpg) | [Night](round-44/pc-r44-survey-park-stage-under-night.jpg) |
| Park West Exit | PC | [Day](round-44/pc-r44-survey-park-west-exit-day.jpg) | [Night](round-44/pc-r44-survey-park-west-exit-night.jpg) |
| Pet Show Podium | PC | [Day](round-44/pc-r44-walk-pet-show-podium-day.jpg) | [Night](round-44/pc-r44-survey-pet-show-podium-night.jpg) |
| Pet Show Return | PC | [Day](round-44/pc-r44-walk-pet-show-return-day.jpg) | [Night](round-44/pc-r44-survey-pet-show-return-night.jpg) |
| Pet Show Stage | PC | [Day](round-44/pc-r44-walk-pet-show-stage-day.jpg) | [Night](round-44/pc-r44-survey-pet-show-stage-night.jpg) |
| Vet lobby | PC | [Day](round-44/pc-r44-survey-vet-lobby-day.jpg) | [Night](round-44/pc-r44-survey-vet-lobby-night.jpg) |
| Vet Lobby Ceiling | PC | [Day](round-44/pc-r44-survey-vet-lobby-ceiling-day.jpg) | [Night](round-44/pc-r44-survey-vet-lobby-ceiling-night.jpg) |
| Vet Lobby Front | PC | [Day](round-44/pc-r44-survey-vet-lobby-front-day.jpg) | [Night](round-44/pc-r44-survey-vet-lobby-front-night.jpg) |
| Vet Lobby Out | PC | [Day](round-44/pc-r44-survey-vet-lobby-out-day.jpg) | [Night](round-44/pc-r44-survey-vet-lobby-out-night.jpg) |
| Vet Nurse Counter | PC | [Day](round-44/pc-r44-survey-vet-nurse-counter-day.jpg) | [Night](round-44/pc-r44-survey-vet-nurse-counter-night.jpg) |
| Vet Stair Door | PC | [Day](round-44/pc-r44-survey-vet-stair-door-day.jpg) | [Night](round-44/pc-r44-survey-vet-stair-door-night.jpg) |
| Vet Up Bear Back | PC | [Day](round-44/pc-r44-survey-vet-up-bear-back-day.jpg) | [Night](round-44/pc-r44-survey-vet-up-bear-back-night.jpg) |
| Vet Up Equipment | PC | [Day](round-44/pc-r44-survey-vet-up-equipment-day.jpg) | [Night](round-44/pc-r44-survey-vet-up-equipment-night.jpg) |
| Vet Up Exam Table | PC | [Day](round-44/pc-r44-survey-vet-up-exam-table-day.jpg) | [Night](round-44/pc-r44-survey-vet-up-exam-table-night.jpg) |
| Vet Up Hallway | PC | [Day](round-44/pc-r44-survey-vet-up-hallway-day.jpg) | [Night](round-44/pc-r44-survey-vet-up-hallway-night.jpg) |
| Vet upstairs | PC | [Day](round-44/pc-r44-survey-vet-upper-day.jpg) | [Night](round-44/pc-r44-survey-vet-upper-night.jpg) |
| Vet Upper Arrival | PC | [Day](round-44/pc-r44-survey-vet-upper-arrival-day.jpg) | [Night](round-44/pc-r44-survey-vet-upper-arrival-night.jpg) |
| Vet Upper Bear | PC | [Day](round-44/pc-r44-survey-vet-upper-bear-day.jpg) | [Night](round-44/pc-r44-survey-vet-upper-bear-night.jpg) |
| Vet Upper Ceiling | PC | [Day](round-44/pc-r44-survey-vet-upper-ceiling-day.jpg) | [Night](round-44/pc-r44-survey-vet-upper-ceiling-night.jpg) |
| Vet Upper Small | PC | [Day](round-44/pc-r44-survey-vet-upper-small-day.jpg) | [Night](round-44/pc-r44-survey-vet-upper-small-night.jpg) |
