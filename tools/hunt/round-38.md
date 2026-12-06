# Cozy Town bug hunt · Round 38

Tested **2026120622** at **`e88c5d53`** on `claude/hunt-fixes`. Local Playwright Chromium profiles were PC 1366 × 768 with keyboard and mouse, iPad landscape 1180 × 820 with touch and sideways iPhone 844 × 390 with touch. Replays use both themes and cover daylight, night and winter snow. Six separate saves shared the same local game presence relay during the team run. Diagnostic setups position the camera, supply eligible jobs or set the in-game clock.

**New findings** · 1 lag · 4 scuff · 2 not working. [Batch 14 manifest](https://github.com/cute-games/cozy-town/blob/e88c5d53bbbd75ac7f4840d30fe987bcb4a6008f/tools/hunt/fixes/batch-14.md)

## First-pass regressions

### r37 C01 · Swing claims

| Claimant and observer | Prompt before tapping the occupied swing | Notice after tapping | Both briefly sat in the synchronized claim | Winner by ID | Evidence |
| --- | --- | --- | --- | --- | --- |
| PC light and iPad dark | Go on the swing | 🎠 Taken by Player! | Yes | Smaller ID | [iPad](round-38/ipad-r38-swing-dark-claimed-before.jpg) · [iPad](round-38/ipad-r38-swing-dark-claimed-after.jpg) · [PC](round-38/pc-r38-swing-light-race.jpg) · [iPad](round-38/ipad-r38-swing-dark-race.jpg) |
| iPad dark and PC light | Go on the swing | 🎠 Taken by Watcher! | Yes | Smaller ID | [PC](round-38/pc-r38-swing-light-claimed-before.jpg) · [PC](round-38/pc-r38-swing-light-claimed-after.jpg) · [iPad](round-38/ipad-r38-swing-dark-race.jpg) · [PC](round-38/pc-r38-swing-light-race.jpg) |
| iPad light and Sideways iPhone dark | Go on the swing | 🎠 Taken by Player! | Yes | Smaller ID | [Sideways iPhone](round-38/iphone-r38-swing-dark-claimed-before.jpg) · [Sideways iPhone](round-38/iphone-r38-swing-dark-claimed-after.jpg) · [iPad](round-38/ipad-r38-swing-light-race.jpg) · [Sideways iPhone](round-38/iphone-r38-swing-dark-race.jpg) |
| Sideways iPhone dark and iPad light | Go on the swing | 🎠 Taken by Watcher! | Yes | Smaller ID | [iPad](round-38/ipad-r38-swing-light-claimed-before.jpg) · [iPad](round-38/ipad-r38-swing-light-claimed-after.jpg) · [Sideways iPhone](round-38/iphone-r38-swing-dark-race.jpg) · [iPad](round-38/ipad-r38-swing-light-race.jpg) |
| Sideways iPhone light and PC dark | Go on the swing | 🎠 Taken by Player! | Yes | Smaller ID | [PC](round-38/pc-r38-swing-dark-claimed-before.jpg) · [PC](round-38/pc-r38-swing-dark-claimed-after.jpg) · [Sideways iPhone](round-38/iphone-r38-swing-light-race.jpg) · [PC](round-38/pc-r38-swing-dark-race.jpg) |
| PC dark and Sideways iPhone light | Go on the swing | 🎠 Taken by Watcher! | Yes | Smaller ID | [Sideways iPhone](round-38/iphone-r38-swing-light-claimed-before.jpg) · [Sideways iPhone](round-38/iphone-r38-swing-light-claimed-after.jpg) · [PC](round-38/pc-r38-swing-dark-race.jpg) · [Sideways iPhone](round-38/iphone-r38-swing-light-race.jpg) |

The occupied swing still offers **Go on the swing**. An attempt shows **Taken by** and leaves the second player standing. The same-interval trials delayed delivery of the two presence updates until both input actions ran.

### r37 C02 · Flower house

| Profile | Fern placed | Same fern moved | After Put away | Gardening skill after place → move | Evidence |
| --- | ---: | ---: | ---: | --- | --- |
| PC light | 1/2 | 1/2 | 1/2 | level 1, 6 XP → level 1, 6 XP | [PC](round-38/pc-r38-decor-fern-placed.jpg) · [PC](round-38/pc-r38-decor-fern-moved.jpg) · [PC](round-38/pc-r38-decor-flower-quest-after-move.jpg) |
| iPad dark | 1/2 | 1/2 | 1/2 | level 1, 6 XP → level 1, 6 XP | [iPad](round-38/ipad-r38-decor-fern-placed.jpg) · [iPad](round-38/ipad-r38-decor-fern-moved.jpg) · [iPad](round-38/ipad-r38-decor-flower-quest-after-move.jpg) |
| iPad light | 1/2 | 1/2 | 1/2 | level 1, 6 XP → level 1, 6 XP | [iPad](round-38/ipad-r38-decor-fern-placed.jpg) · [iPad](round-38/ipad-r38-decor-fern-moved.jpg) · [iPad](round-38/ipad-r38-decor-flower-quest-after-move.jpg) |
| Sideways iPhone dark | 1/2 | 1/2 | 1/2 | level 1, 6 XP → level 1, 6 XP | [Sideways iPhone](round-38/iphone-r38-decor-fern-placed.jpg) · [Sideways iPhone](round-38/iphone-r38-decor-fern-moved.jpg) · [Sideways iPhone](round-38/iphone-r38-decor-flower-quest-after-move.jpg) |
| Sideways iPhone light | 1/2 | 1/2 | 1/2 | level 1, 6 XP → level 1, 6 XP | [Sideways iPhone](round-38/iphone-r38-decor-fern-placed.jpg) · [Sideways iPhone](round-38/iphone-r38-decor-fern-moved.jpg) · [Sideways iPhone](round-38/iphone-r38-decor-flower-quest-after-move.jpg) |
| PC dark | 1/2 | 1/2 | 1/2 | level 1, 6 XP → level 1, 6 XP | [PC](round-38/pc-r38-decor-fern-placed.jpg) · [PC](round-38/pc-r38-decor-fern-moved.jpg) · [PC](round-38/pc-r38-decor-flower-quest-after-move.jpg) |

The same-day place, Move and Put away path passes. C02 below covers the different next-day signup with an already used plant.

### Batch 14 · Paid claw exits

| Player profile | Input and stage | Debited | Returned to floor | Buttons reachable while aiming | Evidence |
| --- | --- | ---: | --- | --- | --- |
| PC light | Escape On Stop | 10 coins | Yes | Yes | [PC](round-38/pc-r38-claw-light-escape-stop.jpg) · [PC](round-38/pc-r38-claw-light-escape-stop-returned.jpg) |
| PC light | Button On Drop | 10 coins | Yes | Yes | [PC](round-38/pc-r38-claw-light-button-drop.jpg) · [PC](round-38/pc-r38-claw-light-button-drop-returned.jpg) |
| iPad dark | Escape On Stop | 10 coins | Yes | Yes | [iPad](round-38/ipad-r38-claw-dark-escape-stop.jpg) · [iPad](round-38/ipad-r38-claw-dark-escape-stop-returned.jpg) |
| iPad dark | Button On Drop | 10 coins | Yes | Yes | [iPad](round-38/ipad-r38-claw-dark-button-drop.jpg) · [iPad](round-38/ipad-r38-claw-dark-button-drop-returned.jpg) |
| iPad light | Escape On Stop | 10 coins | Yes | Yes | [iPad](round-38/ipad-r38-claw-light-escape-stop.jpg) · [iPad](round-38/ipad-r38-claw-light-escape-stop-returned.jpg) |
| iPad light | Button On Drop | 10 coins | Yes | Yes | [iPad](round-38/ipad-r38-claw-light-button-drop.jpg) · [iPad](round-38/ipad-r38-claw-light-button-drop-returned.jpg) |
| Sideways iPhone dark | Escape On Stop | 10 coins | Yes | Yes | [Sideways iPhone](round-38/iphone-r38-claw-dark-escape-stop.jpg) · [Sideways iPhone](round-38/iphone-r38-claw-dark-escape-stop-returned.jpg) |
| Sideways iPhone dark | Button On Drop | 10 coins | Yes | Yes | [Sideways iPhone](round-38/iphone-r38-claw-dark-button-drop.jpg) · [Sideways iPhone](round-38/iphone-r38-claw-dark-button-drop-returned.jpg) |
| Sideways iPhone light | Escape On Stop | 10 coins | Yes | Yes | [Sideways iPhone](round-38/iphone-r38-claw-light-escape-stop.jpg) · [Sideways iPhone](round-38/iphone-r38-claw-light-escape-stop-returned.jpg) |
| Sideways iPhone light | Button On Drop | 10 coins | Yes | Yes | [Sideways iPhone](round-38/iphone-r38-claw-light-button-drop.jpg) · [Sideways iPhone](round-38/iphone-r38-claw-light-button-drop-returned.jpg) |
| PC dark | Escape On Stop | 10 coins | Yes | Yes | [PC](round-38/pc-r38-claw-dark-escape-stop.jpg) · [PC](round-38/pc-r38-claw-dark-escape-stop-returned.jpg) |
| PC dark | Button On Drop | 10 coins | Yes | Yes | [PC](round-38/pc-r38-claw-dark-button-drop.jpg) · [PC](round-38/pc-r38-claw-dark-button-drop-returned.jpg) |

### Batch 14 · Rider and fire engine

| Check | Profiles | Result | Evidence |
| --- | --- | --- | --- |
| r36 B04 · Friend rides, then dismounts | PC light rider · iPad dark watcher | 4/4 mounted poses and 2/2 normal after dismount | [iPad](round-38/ipad-r38-horse-dark-pc-idle--1.jpg) · [iPad](round-38/ipad-r38-horse-dark-pc-idle-1.jpg) · [iPad](round-38/ipad-r38-horse-dark-pc-moving--1.jpg) · [iPad](round-38/ipad-r38-horse-dark-pc-moving-1.jpg) · [iPad](round-38/ipad-r38-horse-dark-pc-off--1.jpg) · [iPad](round-38/ipad-r38-horse-dark-pc-off-1.jpg) |
| r36 B04 · Friend rides, then dismounts | iPad light rider · Sideways iPhone dark watcher | 4/4 mounted poses and 2/2 normal after dismount | [Sideways iPhone](round-38/iphone-r38-horse-dark-ipad-idle--1.jpg) · [Sideways iPhone](round-38/iphone-r38-horse-dark-ipad-idle-1.jpg) · [Sideways iPhone](round-38/iphone-r38-horse-dark-ipad-moving--1.jpg) · [Sideways iPhone](round-38/iphone-r38-horse-dark-ipad-moving-1.jpg) · [Sideways iPhone](round-38/iphone-r38-horse-dark-ipad-off--1.jpg) · [Sideways iPhone](round-38/iphone-r38-horse-dark-ipad-off-1.jpg) |
| r36 B04 · Friend rides, then dismounts | Sideways iPhone light rider · PC dark watcher | 4/4 mounted poses and 2/2 normal after dismount | [PC](round-38/pc-r38-horse-dark-iphone-idle--1.jpg) · [PC](round-38/pc-r38-horse-dark-iphone-idle-1.jpg) · [PC](round-38/pc-r38-horse-dark-iphone-moving--1.jpg) · [PC](round-38/pc-r38-horse-dark-iphone-moving-1.jpg) · [PC](round-38/pc-r38-horse-dark-iphone-off--1.jpg) · [PC](round-38/pc-r38-horse-dark-iphone-off-1.jpg) |
| r36 B03 · Tyre outline | PC light | 4 cast rim faces at the outer wheel edge, 28 triangles each. Wheel-face probes hit the rim on 78/80 rays. | [PC](round-38/pc-r38-tyre-light-0.jpg) · [PC](round-38/pc-r38-tyre-light-1.jpg) |
| r36 B03 · Tyre outline | iPad dark | 4 cast rim faces at the outer wheel edge, 28 triangles each. Wheel-face probes hit the rim on 78/80 rays. | [iPad](round-38/ipad-r38-tyre-dark-0.jpg) · [iPad](round-38/ipad-r38-tyre-dark-1.jpg) |
| r36 B03 · Tyre outline | iPad light | 4 cast rim faces at the outer wheel edge, 28 triangles each. Wheel-face probes hit the rim on 78/80 rays. | [iPad](round-38/ipad-r38-tyre-light-0.jpg) · [iPad](round-38/ipad-r38-tyre-light-1.jpg) |
| r36 B03 · Tyre outline | Sideways iPhone dark | 4 cast rim faces at the outer wheel edge, 28 triangles each. Wheel-face probes hit the rim on 78/80 rays. | [Sideways iPhone](round-38/iphone-r38-tyre-dark-0.jpg) · [Sideways iPhone](round-38/iphone-r38-tyre-dark-1.jpg) |
| r36 B03 · Tyre outline | Sideways iPhone light | 4 cast rim faces at the outer wheel edge, 28 triangles each. Wheel-face probes hit the rim on 78/80 rays. | [Sideways iPhone](round-38/iphone-r38-tyre-light-0.jpg) · [Sideways iPhone](round-38/iphone-r38-tyre-light-1.jpg) |
| r36 B03 · Tyre outline | PC dark | 4 cast rim faces at the outer wheel edge, 28 triangles each. Wheel-face probes hit the rim on 78/80 rays. | [PC](round-38/pc-r38-tyre-dark-0.jpg) · [PC](round-38/pc-r38-tyre-dark-1.jpg) |

## Batch 14 · Rendering replay

The same scene was rendered with the normal draw ranges and with the full ranges enabled. Both renders used the same camera, animations and weather. 192 camera comparisons produced 0 pairs with changed pixels and 0 shortened submissions in the shadow pass. The isolated Christmas and beach rows disable only the relevant holiday or beach range hooks.

| View | Profile | First angle, triangles with culling / full ranges | Largest reduction | Maximum changed pixels | Matched stills |
| --- | --- | ---: | ---: | ---: | --- |
| Fire Exit | PC light | 468 / 3,080 | 2,612 | 0 | [After](round-38/pc-r38-cull-fire-exit-0-after.png) · [Before](round-38/pc-r38-cull-fire-exit-0-before.png) · [After turn](round-38/pc-r38-cull-fire-exit-1-after.png) · [Before turn](round-38/pc-r38-cull-fire-exit-1-before.png) |
| Pizza Exit | PC light | 468 / 4,292 | 3,824 | 0 | [After](round-38/pc-r38-cull-pizza-exit-0-after.png) · [Before](round-38/pc-r38-cull-pizza-exit-0-before.png) · [After turn](round-38/pc-r38-cull-pizza-exit-1-after.png) · [Before turn](round-38/pc-r38-cull-pizza-exit-1-before.png) |
| Christmas Gate | PC light | 291,551 / 427,717 | 136,166 | 0 | [After](round-38/pc-r38-cull-xmas-gate-0-after.png) · [Before](round-38/pc-r38-cull-xmas-gate-0-before.png) · [After turn](round-38/pc-r38-cull-xmas-gate-1-after.png) · [Before turn](round-38/pc-r38-cull-xmas-gate-1-before.png) |
| Christmas Santa | PC light | 279,987 / 396,945 | 116,958 | 0 | [After](round-38/pc-r38-cull-xmas-santa-0-after.png) · [Before](round-38/pc-r38-cull-xmas-santa-0-before.png) · [After turn](round-38/pc-r38-cull-xmas-santa-1-after.png) · [Before turn](round-38/pc-r38-cull-xmas-santa-1-before.png) |
| Beach Camp | PC light | 24,456 / 35,924 | 14,086 | 0 | [After](round-38/pc-r38-cull-beach-camp-0-after.png) · [Before](round-38/pc-r38-cull-beach-camp-0-before.png) · [After turn](round-38/pc-r38-cull-beach-camp-1-after.png) · [Before turn](round-38/pc-r38-cull-beach-camp-1-before.png) |
| Beach Close | PC light | 24,456 / 35,644 | 14,086 | 0 | [After](round-38/pc-r38-cull-beach-close-0-after.png) · [Before](round-38/pc-r38-cull-beach-close-0-before.png) · [After turn](round-38/pc-r38-cull-beach-close-1-after.png) · [Before turn](round-38/pc-r38-cull-beach-close-1-before.png) |
| Beach Pier | PC light | 25,126 / 32,764 | 10,732 | 0 | [After](round-38/pc-r38-cull-beach-pier-0-after.png) · [Before](round-38/pc-r38-cull-beach-pier-0-before.png) · [After turn](round-38/pc-r38-cull-beach-pier-1-after.png) · [Before turn](round-38/pc-r38-cull-beach-pier-1-before.png) |
| Fire Exit | iPad dark | 456 / 3,068 | 2,612 | 0 | [After](round-38/ipad-r38-cull-fire-exit-0-after.png) · [Before](round-38/ipad-r38-cull-fire-exit-0-before.png) · [After turn](round-38/ipad-r38-cull-fire-exit-1-after.png) · [Before turn](round-38/ipad-r38-cull-fire-exit-1-before.png) |
| Pizza Exit | iPad dark | 456 / 4,280 | 3,824 | 0 | [After](round-38/ipad-r38-cull-pizza-exit-0-after.png) · [Before](round-38/ipad-r38-cull-pizza-exit-0-before.png) · [After turn](round-38/ipad-r38-cull-pizza-exit-1-after.png) · [Before turn](round-38/ipad-r38-cull-pizza-exit-1-before.png) |
| Christmas Gate | iPad dark | 273,365 / 395,097 | 125,101 | 0 | [After](round-38/ipad-r38-cull-xmas-gate-0-after.png) · [Before](round-38/ipad-r38-cull-xmas-gate-0-before.png) · [After turn](round-38/ipad-r38-cull-xmas-gate-1-after.png) · [Before turn](round-38/ipad-r38-cull-xmas-gate-1-before.png) |
| Christmas Santa | iPad dark | 268,155 / 378,853 | 131,603 | 0 | [After](round-38/ipad-r38-cull-xmas-santa-0-after.png) · [Before](round-38/ipad-r38-cull-xmas-santa-0-before.png) · [After turn](round-38/ipad-r38-cull-xmas-santa-1-after.png) · [Before turn](round-38/ipad-r38-cull-xmas-santa-1-before.png) |
| Beach Camp | iPad dark | 24,436 / 35,904 | 14,086 | 0 | [After](round-38/ipad-r38-cull-beach-camp-0-after.png) · [Before](round-38/ipad-r38-cull-beach-camp-0-before.png) · [After turn](round-38/ipad-r38-cull-beach-camp-1-after.png) · [Before turn](round-38/ipad-r38-cull-beach-camp-1-before.png) |
| Beach Close | iPad dark | 24,448 / 35,636 | 14,086 | 0 | [After](round-38/ipad-r38-cull-beach-close-0-after.png) · [Before](round-38/ipad-r38-cull-beach-close-0-before.png) · [After turn](round-38/ipad-r38-cull-beach-close-1-after.png) · [Before turn](round-38/ipad-r38-cull-beach-close-1-before.png) |
| Beach Pier | iPad dark | 25,282 / 32,920 | 10,570 | 0 | [After](round-38/ipad-r38-cull-beach-pier-0-after.png) · [Before](round-38/ipad-r38-cull-beach-pier-0-before.png) · [After turn](round-38/ipad-r38-cull-beach-pier-1-after.png) · [Before turn](round-38/ipad-r38-cull-beach-pier-1-before.png) |
| Fire Exit | Sideways iPhone light | 468 / 3,080 | 2,612 | 0 | [After](round-38/iphone-r38-cull-fire-exit-0-after.png) · [Before](round-38/iphone-r38-cull-fire-exit-0-before.png) · [After turn](round-38/iphone-r38-cull-fire-exit-1-after.png) · [Before turn](round-38/iphone-r38-cull-fire-exit-1-before.png) |
| Pizza Exit | Sideways iPhone light | 468 / 4,292 | 3,824 | 0 | [After](round-38/iphone-r38-cull-pizza-exit-0-after.png) · [Before](round-38/iphone-r38-cull-pizza-exit-0-before.png) · [After turn](round-38/iphone-r38-cull-pizza-exit-1-after.png) · [Before turn](round-38/iphone-r38-cull-pizza-exit-1-before.png) |
| Christmas Gate | Sideways iPhone light | 323,907 / 449,827 | 125,920 | 0 | [After](round-38/iphone-r38-cull-xmas-gate-0-after.png) · [Before](round-38/iphone-r38-cull-xmas-gate-0-before.png) · [After turn](round-38/iphone-r38-cull-xmas-gate-1-after.png) · [Before turn](round-38/iphone-r38-cull-xmas-gate-1-before.png) |
| Christmas Santa | Sideways iPhone light | 306,911 / 421,065 | 114,154 | 0 | [After](round-38/iphone-r38-cull-xmas-santa-0-after.png) · [Before](round-38/iphone-r38-cull-xmas-santa-0-before.png) · [After turn](round-38/iphone-r38-cull-xmas-santa-1-after.png) · [Before turn](round-38/iphone-r38-cull-xmas-santa-1-before.png) |
| Beach Camp | Sideways iPhone light | 24,728 / 36,196 | 16,284 | 0 | [After](round-38/iphone-r38-cull-beach-camp-0-after.png) · [Before](round-38/iphone-r38-cull-beach-camp-0-before.png) · [After turn](round-38/iphone-r38-cull-beach-camp-1-after.png) · [Before turn](round-38/iphone-r38-cull-beach-camp-1-before.png) |
| Beach Close | Sideways iPhone light | 24,728 / 35,916 | 16,262 | 0 | [After](round-38/iphone-r38-cull-beach-close-0-after.png) · [Before](round-38/iphone-r38-cull-beach-close-0-before.png) · [After turn](round-38/iphone-r38-cull-beach-close-1-after.png) · [Before turn](round-38/iphone-r38-cull-beach-close-1-before.png) |
| Beach Pier | Sideways iPhone light | 25,654 / 32,104 | 10,636 | 0 | [After](round-38/iphone-r38-cull-beach-pier-0-after.png) · [Before](round-38/iphone-r38-cull-beach-pier-0-before.png) · [After turn](round-38/iphone-r38-cull-beach-pier-1-after.png) · [Before turn](round-38/iphone-r38-cull-beach-pier-1-before.png) |
| Isolated Christmas Gate | PC light | 292,945 / 295,533 | 7,688 | 0 | [After](round-38/pc-r38-cull-isolated-xmas-gate-0-after.png) · [Before](round-38/pc-r38-cull-isolated-xmas-gate-0-before.png) · [After turn](round-38/pc-r38-cull-isolated-xmas-gate-1-after.png) · [Before turn](round-38/pc-r38-cull-isolated-xmas-gate-1-before.png) |
| Isolated Christmas Santa | PC light | 281,393 / 286,047 | 8,588 | 0 | [After](round-38/pc-r38-cull-isolated-xmas-santa-0-after.png) · [Before](round-38/pc-r38-cull-isolated-xmas-santa-0-before.png) · [After turn](round-38/pc-r38-cull-isolated-xmas-santa-1-after.png) · [Before turn](round-38/pc-r38-cull-isolated-xmas-santa-1-before.png) |
| Isolated Beach Camp | PC light | 24,456 / 35,924 | 14,086 | 0 | [After](round-38/pc-r38-cull-isolated-beach-camp-0-after.png) · [Before](round-38/pc-r38-cull-isolated-beach-camp-0-before.png) · [After turn](round-38/pc-r38-cull-isolated-beach-camp-1-after.png) · [Before turn](round-38/pc-r38-cull-isolated-beach-camp-1-before.png) |
| Isolated Beach Pier | PC light | 23,614 / 31,252 | 10,732 | 0 | [After](round-38/pc-r38-cull-isolated-beach-pier-0-after.png) · [Before](round-38/pc-r38-cull-isolated-beach-pier-0-before.png) · [After turn](round-38/pc-r38-cull-isolated-beach-pier-1-after.png) · [Before turn](round-38/pc-r38-cull-isolated-beach-pier-1-before.png) |
| Isolated Christmas Gate | iPad dark | 271,905 / 275,753 | 9,400 | 0 | [After](round-38/ipad-r38-cull-isolated-xmas-gate-0-after.png) · [Before](round-38/ipad-r38-cull-isolated-xmas-gate-0-before.png) · [After turn](round-38/ipad-r38-cull-isolated-xmas-gate-1-after.png) · [Before turn](round-38/ipad-r38-cull-isolated-xmas-gate-1-before.png) |
| Isolated Christmas Santa | iPad dark | 267,295 / 272,159 | 8,920 | 0 | [After](round-38/ipad-r38-cull-isolated-xmas-santa-0-after.png) · [Before](round-38/ipad-r38-cull-isolated-xmas-santa-0-before.png) · [After turn](round-38/ipad-r38-cull-isolated-xmas-santa-1-after.png) · [Before turn](round-38/ipad-r38-cull-isolated-xmas-santa-1-before.png) |
| Isolated Beach Camp | iPad dark | 36,338 / 47,806 | 14,086 | 0 | [After](round-38/ipad-r38-cull-isolated-beach-camp-0-after.png) · [Before](round-38/ipad-r38-cull-isolated-beach-camp-0-before.png) · [After turn](round-38/ipad-r38-cull-isolated-beach-camp-1-after.png) · [Before turn](round-38/ipad-r38-cull-isolated-beach-camp-1-before.png) |
| Isolated Beach Pier | iPad dark | 23,266 / 30,904 | 10,570 | 0 | [After](round-38/ipad-r38-cull-isolated-beach-pier-0-after.png) · [Before](round-38/ipad-r38-cull-isolated-beach-pier-0-before.png) · [After turn](round-38/ipad-r38-cull-isolated-beach-pier-1-after.png) · [Before turn](round-38/ipad-r38-cull-isolated-beach-pier-1-before.png) |
| Isolated Christmas Gate | Sideways iPhone dark | 326,457 / 327,785 | 7,478 | 0 | [After](round-38/iphone-r38-cull-isolated-xmas-gate-0-after.png) · [Before](round-38/iphone-r38-cull-isolated-xmas-gate-0-before.png) · [After turn](round-38/iphone-r38-cull-isolated-xmas-gate-1-after.png) · [Before turn](round-38/iphone-r38-cull-isolated-xmas-gate-1-before.png) |
| Isolated Christmas Santa | Sideways iPhone dark | 309,461 / 312,505 | 8,256 | 0 | [After](round-38/iphone-r38-cull-isolated-xmas-santa-0-after.png) · [Before](round-38/iphone-r38-cull-isolated-xmas-santa-0-before.png) · [After turn](round-38/iphone-r38-cull-isolated-xmas-santa-1-after.png) · [Before turn](round-38/iphone-r38-cull-isolated-xmas-santa-1-before.png) |
| Isolated Beach Camp | Sideways iPhone dark | 36,350 / 47,818 | 16,284 | 0 | [After](round-38/iphone-r38-cull-isolated-beach-camp-0-after.png) · [Before](round-38/iphone-r38-cull-isolated-beach-camp-0-before.png) · [After turn](round-38/iphone-r38-cull-isolated-beach-camp-1-after.png) · [Before turn](round-38/iphone-r38-cull-isolated-beach-camp-1-before.png) |
| Isolated Beach Pier | Sideways iPhone dark | 26,494 / 32,944 | 10,636 | 0 | [After](round-38/iphone-r38-cull-isolated-beach-pier-0-after.png) · [Before](round-38/iphone-r38-cull-isolated-beach-pier-0-before.png) · [After turn](round-38/iphone-r38-cull-isolated-beach-pier-1-after.png) · [Before turn](round-38/iphone-r38-cull-isolated-beach-pier-1-before.png) |
| Fire Exit Dark | PC dark | 468 / 3,080 | 2,612 | 0 | [After](round-38/pc-r38-cull-fire-exit-dark-0-after.png) · [Before](round-38/pc-r38-cull-fire-exit-dark-0-before.png) · [After turn](round-38/pc-r38-cull-fire-exit-dark-1-after.png) · [Before turn](round-38/pc-r38-cull-fire-exit-dark-1-before.png) |
| Pizza Exit Dark | PC dark | 468 / 4,292 | 3,824 | 0 | [After](round-38/pc-r38-cull-pizza-exit-dark-0-after.png) · [Before](round-38/pc-r38-cull-pizza-exit-dark-0-before.png) · [After turn](round-38/pc-r38-cull-pizza-exit-dark-1-after.png) · [Before turn](round-38/pc-r38-cull-pizza-exit-dark-1-before.png) |
| Christmas Gate Dark | PC dark | 294,589 / 430,755 | 136,166 | 0 | [After](round-38/pc-r38-cull-xmas-gate-dark-0-after.png) · [Before](round-38/pc-r38-cull-xmas-gate-dark-0-before.png) · [After turn](round-38/pc-r38-cull-xmas-gate-dark-1-after.png) · [Before turn](round-38/pc-r38-cull-xmas-gate-dark-1-before.png) |
| Christmas Santa Dark | PC dark | 283,037 / 399,995 | 116,958 | 0 | [After](round-38/pc-r38-cull-xmas-santa-dark-0-after.png) · [Before](round-38/pc-r38-cull-xmas-santa-dark-0-before.png) · [After turn](round-38/pc-r38-cull-xmas-santa-dark-1-after.png) · [Before turn](round-38/pc-r38-cull-xmas-santa-dark-1-before.png) |
| Beach Camp Dark | PC dark | 36,350 / 47,818 | 14,086 | 0 | [After](round-38/pc-r38-cull-beach-camp-dark-0-after.png) · [Before](round-38/pc-r38-cull-beach-camp-dark-0-before.png) · [After turn](round-38/pc-r38-cull-beach-camp-dark-1-after.png) · [Before turn](round-38/pc-r38-cull-beach-camp-dark-1-before.png) |
| Fire Exit Light | iPad light | 456 / 3,068 | 2,612 | 0 | [After](round-38/ipad-r38-cull-fire-exit-light-0-after.png) · [Before](round-38/ipad-r38-cull-fire-exit-light-0-before.png) · [After turn](round-38/ipad-r38-cull-fire-exit-light-1-after.png) · [Before turn](round-38/ipad-r38-cull-fire-exit-light-1-before.png) |
| Pizza Exit Light | iPad light | 456 / 4,280 | 3,824 | 0 | [After](round-38/ipad-r38-cull-pizza-exit-light-0-after.png) · [Before](round-38/ipad-r38-cull-pizza-exit-light-0-before.png) · [After turn](round-38/ipad-r38-cull-pizza-exit-light-1-after.png) · [Before turn](round-38/ipad-r38-cull-pizza-exit-light-1-before.png) |
| Christmas Gate Light | iPad light | 271,577 / 393,309 | 125,101 | 0 | [After](round-38/ipad-r38-cull-xmas-gate-light-0-after.png) · [Before](round-38/ipad-r38-cull-xmas-gate-light-0-before.png) · [After turn](round-38/ipad-r38-cull-xmas-gate-light-1-after.png) · [Before turn](round-38/ipad-r38-cull-xmas-gate-light-1-before.png) |
| Christmas Santa Light | iPad light | 266,379 / 377,077 | 131,603 | 0 | [After](round-38/ipad-r38-cull-xmas-santa-light-0-after.png) · [Before](round-38/ipad-r38-cull-xmas-santa-light-0-before.png) · [After turn](round-38/ipad-r38-cull-xmas-santa-light-1-after.png) · [Before turn](round-38/ipad-r38-cull-xmas-santa-light-1-before.png) |
| Beach Camp Light | iPad light | 36,308 / 47,776 | 14,086 | 0 | [After](round-38/ipad-r38-cull-beach-camp-light-0-after.png) · [Before](round-38/ipad-r38-cull-beach-camp-light-0-before.png) · [After turn](round-38/ipad-r38-cull-beach-camp-light-1-after.png) · [Before turn](round-38/ipad-r38-cull-beach-camp-light-1-before.png) |
| Fire Exit Dark | Sideways iPhone dark | 468 / 3,080 | 2,612 | 0 | [After](round-38/iphone-r38-cull-fire-exit-dark-0-after.png) · [Before](round-38/iphone-r38-cull-fire-exit-dark-0-before.png) · [After turn](round-38/iphone-r38-cull-fire-exit-dark-1-after.png) · [Before turn](round-38/iphone-r38-cull-fire-exit-dark-1-before.png) |
| Pizza Exit Dark | Sideways iPhone dark | 468 / 4,292 | 3,824 | 0 | [After](round-38/iphone-r38-cull-pizza-exit-dark-0-after.png) · [Before](round-38/iphone-r38-cull-pizza-exit-dark-0-before.png) · [After turn](round-38/iphone-r38-cull-pizza-exit-dark-1-after.png) · [Before turn](round-38/iphone-r38-cull-pizza-exit-dark-1-before.png) |
| Christmas Gate Dark | Sideways iPhone dark | 325,409 / 451,329 | 125,920 | 0 | [After](round-38/iphone-r38-cull-xmas-gate-dark-0-after.png) · [Before](round-38/iphone-r38-cull-xmas-gate-dark-0-before.png) · [After turn](round-38/iphone-r38-cull-xmas-gate-dark-1-after.png) · [Before turn](round-38/iphone-r38-cull-xmas-gate-dark-1-before.png) |
| Christmas Santa Dark | Sideways iPhone dark | 308,413 / 422,567 | 114,154 | 0 | [After](round-38/iphone-r38-cull-xmas-santa-dark-0-after.png) · [Before](round-38/iphone-r38-cull-xmas-santa-dark-0-before.png) · [After turn](round-38/iphone-r38-cull-xmas-santa-dark-1-after.png) · [Before turn](round-38/iphone-r38-cull-xmas-santa-dark-1-before.png) |
| Beach Camp Dark | Sideways iPhone dark | 36,622 / 48,090 | 16,284 | 0 | [After](round-38/iphone-r38-cull-beach-camp-dark-0-after.png) · [Before](round-38/iphone-r38-cull-beach-camp-dark-0-before.png) · [After turn](round-38/iphone-r38-cull-beach-camp-dark-1-after.png) · [Before turn](round-38/iphone-r38-cull-beach-camp-dark-1-before.png) |

## Owner’s staircase and ceiling check

| Destination | Profile | View at the top | Last step, top and arrival |
| --- | --- | --- | --- |
| Own home · floor 2 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-38/pc-r38-stairs-home-2-last-steps.jpg) · [Top](round-38/pc-r38-stairs-home-2-top.jpg) · [Arrival](round-38/pc-r38-stairs-home-2-arrival.jpg) |
| Vet · floor 2 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-38/pc-r38-stairs-vet-2-last-steps.jpg) · [Top](round-38/pc-r38-stairs-vet-2-top.jpg) · [Arrival](round-38/pc-r38-stairs-vet-2-arrival.jpg) |
| Apartments by the park · floor 2 | PC | Turns toward a blank wall before the fade | [Last-Steps](round-38/pc-r38-stairs-apartments-2-last-steps.jpg) · [Top](round-38/pc-r38-stairs-apartments-2-top.jpg) · [Arrival](round-38/pc-r38-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 3 | PC | Turns toward a blank wall before the fade | [Last-Steps](round-38/pc-r38-stairs-apartments-3-last-steps.jpg) · [Top](round-38/pc-r38-stairs-apartments-3-top.jpg) · [Arrival](round-38/pc-r38-stairs-apartments-3-arrival.jpg) |
| Friend’s house · floor 2 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-38/pc-r38-stairs-guest-home-2-last-steps.jpg) · [Top](round-38/pc-r38-stairs-guest-home-2-top.jpg) · [Arrival](round-38/pc-r38-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 3 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-38/pc-r38-stairs-guest-home-3-last-steps.jpg) · [Top](round-38/pc-r38-stairs-guest-home-3-top.jpg) · [Arrival](round-38/pc-r38-stairs-guest-home-3-arrival.jpg) |
| Own home · floor 2 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-38/ipad-r38-stairs-home-2-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-home-2-top.jpg) · [Arrival](round-38/ipad-r38-stairs-home-2-arrival.jpg) |
| Vet · floor 2 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-38/ipad-r38-stairs-vet-2-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-vet-2-top.jpg) · [Arrival](round-38/ipad-r38-stairs-vet-2-arrival.jpg) |
| Apartments by the park · floor 2 | iPad | Turns toward a blank wall before the fade | [Last-Steps](round-38/ipad-r38-stairs-apartments-2-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-apartments-2-top.jpg) · [Arrival](round-38/ipad-r38-stairs-apartments-2-arrival.jpg) |
| Apartments by the park · floor 3 | iPad | Turns toward a blank wall before the fade | [Last-Steps](round-38/ipad-r38-stairs-apartments-3-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-apartments-3-top.jpg) · [Arrival](round-38/ipad-r38-stairs-apartments-3-arrival.jpg) |
| Friend’s house · floor 2 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-38/ipad-r38-stairs-guest-home-2-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-guest-home-2-top.jpg) · [Arrival](round-38/ipad-r38-stairs-guest-home-2-arrival.jpg) |
| Friend’s house · floor 3 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-38/ipad-r38-stairs-guest-home-3-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-guest-home-3-top.jpg) · [Arrival](round-38/ipad-r38-stairs-guest-home-3-arrival.jpg) |
| Own home · floor 3 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-38/pc-r38-stairs-home-3-last-steps.jpg) · [Top](round-38/pc-r38-stairs-home-3-top.jpg) · [Arrival](round-38/pc-r38-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-38/pc-r38-stairs-home-4-last-steps.jpg) · [Top](round-38/pc-r38-stairs-home-4-top.jpg) · [Arrival](round-38/pc-r38-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-38/pc-r38-stairs-home-5-last-steps.jpg) · [Top](round-38/pc-r38-stairs-home-5-top.jpg) · [Arrival](round-38/pc-r38-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | PC | Wall and upstairs sign before the fade | [Last-Steps](round-38/pc-r38-stairs-home-6-last-steps.jpg) · [Top](round-38/pc-r38-stairs-home-6-top.jpg) · [Arrival](round-38/pc-r38-stairs-home-6-arrival.jpg) |
| Pet Shop 2 | PC | Open ramp landing with the next floor in view | [Last-Steps](round-38/pc-r38-stairs-pet-shop-2-last-steps.jpg) · [Top](round-38/pc-r38-stairs-pet-shop-2-top.jpg) · [Arrival](round-38/pc-r38-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | PC | Open ramp landing with the next floor in view | [Last-Steps](round-38/pc-r38-stairs-pet-shop-3-last-steps.jpg) · [Top](round-38/pc-r38-stairs-pet-shop-3-top.jpg) · [Arrival](round-38/pc-r38-stairs-pet-shop-3-arrival.jpg) |
| Own home · floor 3 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-38/ipad-r38-stairs-home-3-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-home-3-top.jpg) · [Arrival](round-38/ipad-r38-stairs-home-3-arrival.jpg) |
| Own home · floor 4 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-38/ipad-r38-stairs-home-4-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-home-4-top.jpg) · [Arrival](round-38/ipad-r38-stairs-home-4-arrival.jpg) |
| Own home · floor 5 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-38/ipad-r38-stairs-home-5-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-home-5-top.jpg) · [Arrival](round-38/ipad-r38-stairs-home-5-arrival.jpg) |
| Own home · floor 6 | iPad | Wall and upstairs sign before the fade | [Last-Steps](round-38/ipad-r38-stairs-home-6-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-home-6-top.jpg) · [Arrival](round-38/ipad-r38-stairs-home-6-arrival.jpg) |
| Pet Shop 2 | iPad | Open ramp landing with the next floor in view | [Last-Steps](round-38/ipad-r38-stairs-pet-shop-2-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-pet-shop-2-top.jpg) · [Arrival](round-38/ipad-r38-stairs-pet-shop-2-arrival.jpg) |
| Pet Shop 3 | iPad | Open ramp landing with the next floor in view | [Last-Steps](round-38/ipad-r38-stairs-pet-shop-3-last-steps.jpg) · [Top](round-38/ipad-r38-stairs-pet-shop-3-top.jpg) · [Arrival](round-38/ipad-r38-stairs-pet-shop-3-arrival.jpg) |

At the club, door 31 opens directly from the third-floor hall. The visited one-storey shops have no staircase between rooms. The earlier staircase issue remains visible in the wall-facing last-step frames. [iPad](round-38/ipad-r38-door31-player.jpg)

The apartment hall, house and vet ceiling references use paired camera poses from the photographer’s sweep. [PC](round-38/pc-r38-walk-apartment-hall-ceiling-day.jpg) · [PC](round-38/pc-r38-walk-apartment-hall-ceiling-night.jpg) · [PC](round-38/pc-r38-walk-home-ceiling-night.jpg) · [iPad](round-38/ipad-r38-friends-night-ceiling.jpg) · [PC](round-38/pc-r38-walk-vet-upper-ceiling-night.jpg)

## Six-client play and field checks

The photographer, player and watcher shared the room with all three Mafia players. All 6 clients were online at once and each saw five peers. [iPad](round-38/ipad-r38-door31-player.jpg) · [PC](round-38/pc-r38-walk-market-street-crossing-day.jpg)

The replacement Mafia session also connected all six clients in one room. It ran alongside new day and winter views and town actions with the Salon tutorial flag set to completed. [PC](round-38/pc-r38-team-replay-vet-upper-small-sunny.jpg) · [PC](round-38/pc-r38-team-replay-market-street-crossing-snow.jpg)

The Mafia team entered via door 31 in the Apartments by the park and joined four regulars. The games used the live phase timers and repeatable deals for role coverage. **5/5** recorded taps on a character’s body chose that character. [iPad](round-38/ipad-r38-mafia-Fern-g1-vote-body.jpg)

**Mafia game 1.** Mafia won in round 2. Fern as Mafia · Pip as Mafia · Ash as Townsfolk. Round 1, night — Vinny Cannoli was caught. Round 1, vote — Lucky Lucia voted out (not Mafia). Round 2, night — Mama Mozzare… was caught. [iPad](round-38/ipad-r38-mafia-Fern-g1-end.jpg) · [Sideways iPhone](round-38/iphone-r38-mafia-Pip-g1-end.jpg)

The first rematch reached the fourth vote after three Doctor saves. Big Sal’s repeated checks accumulated in the Detective’s notes and Pip was caught on the fourth night. The QA timeout ended that attempt. The replacement session started a fresh deal. [Sideways iPhone](round-38/iphone-r38-detective-repeated-check-2.jpg)

**Completed replacement game.** Mafia won in round 2. Fern as Mafia · Pip as Mafia · Ash as Townsfolk. 9/9 body taps selected their targets. Round 1, night — Paulie Pasta was caught. Round 2, night — Big Sal was caught. Round 2, vote — Vinny Cannoli voted out (not Mafia). [iPad](round-38/ipad-r38-mafia-replay-Fern-g1-end.jpg) · [Sideways iPhone](round-38/iphone-r38-mafia-replay-Pip-g1-end.jpg) · [iPad](round-38/ipad-r38-mafia-replay-Ash-g1-eyes.jpg) · [iPad](round-38/ipad-r38-mafia-replay-Fern-g1-vote-body.jpg)

A ghost’s vote phase had no live target controls. The banner read “👻Pip was caught by the Mafia! 👻”. Night-active roles received their own prompts and Townsfolk received the closed-eyes cover. [iPad](round-38/ipad-r38-mafia-replay-Ash-g1-eyes.jpg) · [Sideways iPhone](round-38/iphone-r38-detective-repeated-check-2.jpg)

**Mafia look-around.** Fern turned 0.41 rad during vote on iPad. [iPad](round-38/ipad-r38-mafia-Fern-g1-vote-body.jpg)

**Side-on walk.** The watching client saw alternating arms and legs, with 0.44 rad arm swing and 0.55 rad leg swing from rest, 3.5 cm of torso bob and a 1.60 rad turn while walking. [View](round-38/r38-side-player-pc.webm) · [View](round-38/r38-side-player-iphone.webm) · [iPad](round-38/ipad-r38-side-player-pc-02.jpg)

**Side-on townsfolk.** 0.55 rad leg swing, 0.44 rad arm swing and 3.4 cm of torso bob across 17 poses. Heading changed 0.00 rad in this clip. [View](round-38/r38-side-townsfolk.webm)

**Side-on town friend.** 0.55 rad leg swing, 0.44 rad arm swing and 3.1 cm of torso bob across 17 poses. Heading changed 0.00 rad in this clip. [View](round-38/r38-side-town-friend.webm)

**Vet clinic.** Booked on the phone, checked in with Nurse Penny, took the stairs and stayed through Dr. Rūta’s pet check-up. [PC](round-38/pc-r38-vet-nurse-appointment.jpg) · [PC](round-38/pc-r38-vet-checkup-actor.jpg) · [iPad](round-38/ipad-r38-vet-checkup-watcher.jpg) · [PC](round-38/pc-r38-vet-visit-paid.jpg)

**Salon.** Changed the customer’s hair through the job card and collected 120 coins. The watcher followed the visit and the customer’s exit. [Sideways iPhone](round-38/iphone-r38-salon-style-request.jpg) · [Sideways iPhone](round-38/iphone-r38-salon-finished-hair.jpg) · [Sideways iPhone](round-38/iphone-r38-salon-payment.jpg) · [iPad](round-38/ipad-r38-salon-watch-customer-leaves.jpg)

**Market and food row.** Market 23 coins for flour, eggs, milk, chocolate. Café 9 coins for cocoa, cookie. Bakery 14 coins for croissant, bread. Ice Cream Shop 18 coins for ice cream, ice pop. [Sideways iPhone](round-38/iphone-r38-market-paid.jpg) · [Sideways iPhone](round-38/iphone-r38-cafe-paid.jpg) · [Sideways iPhone](round-38/iphone-r38-bakery-paid.jpg) · [PC](round-38/pc-r38-icecream-paid.jpg)

**Cooking.** The Home stove produced chocolate cookies, hot chocolate, a cheese sandwich. The phone’s job list shows Pizza delivery, Interior designer, Teacher, Hairstylist and Photographer. The Café, Bakery and Ice Cream Shop function as retail counters and ingredient sources. [Sideways iPhone](round-38/iphone-r38-home-recipe-book.jpg) · [Sideways iPhone](round-38/iphone-r38-recipe-cookies.jpg) · [Sideways iPhone](round-38/iphone-r38-recipe-hotchoc.jpg) · [Sideways iPhone](round-38/iphone-r38-recipe-sandwich.jpg) · [Sideways iPhone](round-38/iphone-r38-food-row-job-app.jpg)

**Library.** Used four shelves, claimed Bookworm and compared a friend sitting in the reading area. [Sideways iPhone](round-38/iphone-r38-library-bookworm-reward.jpg) · [Sideways iPhone](round-38/iphone-r38-library-night-closed.jpg) · [iPad](round-38/ipad-r38-library-friend-seat.jpg)

**Clothes Shop.** Bought a cap, checked the owned-colour label and put it on through the mirror. The watcher saw the new cap. [Sideways iPhone](round-38/iphone-r38-clothes-cap-owned.jpg) · [Sideways iPhone](round-38/iphone-r38-clothes-cap-mirror.jpg) · [iPad](round-38/ipad-r38-clothes-cap-watcher.jpg)

**Friends Lane.** Knocked, accepted the guest, checked that decorating stayed unavailable to the guest and used the house exit. The host saw the guest’s arrival and seated pose. [Sideways iPhone](round-38/iphone-r38-friends-lane-knock.jpg) · [iPad](round-38/ipad-r38-friend-home-arrival.jpg) · [Sideways iPhone](round-38/iphone-r38-friends-guest-seat.jpg) · [iPad](round-38/ipad-r38-friends-leave.jpg)

**Darts.** Played a full nine-throw game and compared the score with the watching friend. [Sideways iPhone](round-38/iphone-r38-darts-coolmath-finish.jpg) · [iPad](round-38/ipad-r38-darts-coolmath-watcher.jpg)

**Pizza delivery.** Collected a shift order, checked the visible pizza box and delivered it for 40 coins. [PC](round-38/pc-r38-pizza-picked-up.jpg) · [iPad](round-38/ipad-r38-pizza-held-watcher.jpg) · [PC](round-38/pc-r38-pizza-wallet-after.jpg)

**Dance.** Played a home practice round through the result, with a friend watching from the guest copy of the room. [Sideways iPhone](round-38/iphone-r38-dance-practice-done.jpg) · [iPad](round-38/ipad-r38-dance-practice-observer.jpg)

**Pet and phone.** Used the pet card and opened the Job, Messages, Map, Skills, Calendar and Quest screens. [Sideways iPhone](round-38/iphone-r38-pet-care.jpg) · [Sideways iPhone](round-38/iphone-r38-phone-job.jpg) · [Sideways iPhone](round-38/iphone-r38-phone-map.jpg) · [Sideways iPhone](round-38/iphone-r38-phone-msg.jpg) · [Sideways iPhone](round-38/iphone-r38-phone-quest.jpg)

The six-client run recorded zero page errors, browser console errors or failed HTTP requests. An eligible-job fixture started a Salon tutorial before the town player could act. The affected interactive routes were replayed with that tutorial completed in a two-client session.

## Confirmed new findings

Severity 1 is a limited presentation or performance defect. Severity 2 affects a normal player action. Severity 3 blocks play or loses progress.

| ID | Kind | Severity | Where | What | Evidence |
| --- | --- | ---: | --- | --- | --- |
| C01 | Not working | 2 | Vet Clinic floor 2, at Dr. Rūta’s examination point `(−3.44, −0.42)` on the upper floor | Two players bring different sick pets in during the same walk-in slot and tap Dr. Rūta before either walk-in reaches the other screen. Both exams start. Each screen subsequently sees the other doctor-slot claim and continues its own exam. Both pets are cured and both players pay 50 coins. Repeated with PC/iPad and sideways iPhone/iPad. With presence delivered before the second tap, the second patient correctly hears that the doctor is busy. | [PC walk-in](round-38/pc-r38-vet-walkin-same-interval-light.jpg) · [iPad walk-in](round-38/ipad-r38-vet-walkin-same-interval-dark.jpg) · [PC completes](round-38/pc-r38-vet-walkin-same-interval-light-end.jpg) · [iPad completes](round-38/ipad-r38-vet-walkin-same-interval-dark-end.jpg) · [Sequential control](round-38/ipad-r38-vet-walkin-followup-guard-dark.jpg) · [iPhone repeat](round-38/iphone-r38-vet-walkin-same-interval-dark.jpg) |
| C02 | Not working | 1 | Own home decorating `(1.75, −1.75)` and Phone → Quests | The daily Flower house card says to put two flowers or plants in your house. A fern placed and put away the previous day gives zero placement credit when taken out of My stuff after the new signup. First-ever placements of tulips and a bonsai bring the step to 1/2 and 2/2. Reproduced on PC light and sideways iPhone dark with fresh saves. | [PC fern](round-38/pc-r38-flower-newday-light-fern.jpg) · [PC tulips](round-38/pc-r38-flower-newday-light-tulips.jpg) · [Phone fern](round-38/iphone-r38-flower-newday-dark-fern.jpg) · [Phone ready](round-38/iphone-r38-flower-newday-dark-quest.jpg) |
| B01 | Scuff | 1 | Bakery, pastry case along `z=−3.40`, donuts near `x=−2.25, −0.75, 0.75` | Several pastries hover over the case base. Upward probes found about 40 mm of air under the donut rings at the sampled cross-section, and 17 mm under two of the oval pastries. The gap was visible along the tray in PC and sideways iPhone captures. | [PC counter](round-38/pc-r38-scuff-bakery-case-height.jpg) · [Phone counter](round-38/iphone-r38-scuff-bakery-case-height.jpg) |
| B02 | Scuff | 1 | Bakery and Ice Cream Shop, cases at `(0.0, −3.40)`, approached from either end | A dark purple band fills the back and top of each transparent display case. From normal approach angles it reads as an opaque panel behind the food and clips into the bright rim when looking obliquely. The isolated replay removed just the 12 outline triangles around the glass. The band disappears, while the tint, food and solid cabinet remain. | [Bakery](round-38/pc-r38-glass-bakery-0-normal.jpg) · [Outline diagnostic](round-38/pc-r38-glass-bakery-0-hull-removed.jpg) · [Ice Cream Shop](round-38/pc-r38-glass-icecream-0-normal.jpg) · [Outline diagnostic](round-38/pc-r38-glass-icecream-0-hull-removed.jpg) |
| B03 | Scuff | 1 | Vet lobby `(2.45, 0.38)`, Vet upper floor `(−0.76, 1.82)` and Salon `(−3.05, −2.25)` | The ceilings read like flat, bright panels even when the windows have gone dark. The same unobstructed ceiling pixel was RGB (246, 242, 255) on each vet floor at noon and again after 21:30. The Salon ceiling similarly stayed (254, 243, 249). Rays hit an unlit `MeshBasicMaterial` plane. The apartment hall uses a lit ceiling as a control. | [Vet lobby noon](round-38/pc-r38-walk-vet-lobby-ceiling-day.jpg) · [Vet lobby night](round-38/pc-r38-walk-vet-lobby-ceiling-night.jpg) · [Vet upstairs night](round-38/pc-r38-walk-vet-upper-ceiling-night.jpg) · [Salon night](round-38/pc-r38-walk-salon-mirror-ceiling-night.jpg) · [Apartment ceiling](round-38/pc-r38-walk-apartment-hall-ceiling-day.jpg) |
| A01 | Lag | 1 | Clothes Shop, west mannequin `(−4.60, 0.60)`, viewed from about `(−1.60, 1.19)` | The flower crown’s solid and outline are two draws totaling 9,184 triangles. Together they are about 69% of the PC rack view’s 13,364 triangles. A diagnostic rebuild with 8 × 5 petals and centres in place of 10 × 6 saved 3,024 triangles on PC and iPad from the aisle and used the same number of draws. The change was localized to 29 PC and 44 iPad pixels at 384 × 216 in those views. The close-up showed more variation, so it is a candidate for an aisle-distance level of detail. | [Ranked rack view](round-38/pc-perf-r38-clothes-racks.jpg) · [PC stock](round-38/pc-r38-hat-walk-stock.png) · [PC lower count](round-38/pc-r38-hat-walk-lower.png) · [iPad stock](round-38/ipad-r38-hat-walk-stock.png) · [iPad lower count](round-38/ipad-r38-hat-walk-lower.png) · [PC close-up stock](round-38/pc-r38-hat-near-stock.png) · [PC close-up lower count](round-38/pc-r38-hat-near-lower.png) |
| B04 | Scuff | 1 | Velvet Room Mafia table, Detective seat near `(0.00, −1.87)` | Investigating the same character on consecutive nights repeats the identical line in **My notes**. The second full-table attempt showed two entries for Big Sal. Separate body-tap replays on sideways iPhone and iPad left two Vinny Cannoli entries after two checks. A subsequent check of Tony Meatball added a separate line. The duplicate crowds the Detective’s phone HUD and looks like another piece of evidence. | [One check](round-38/iphone-r38-detective-repeated-check-1.jpg) · [Duplicate](round-38/iphone-r38-detective-repeated-check-2.jpg) · [Different target](round-38/iphone-r38-detective-repeated-check-3.jpg) · [iPad repeat](round-38/ipad-r38-detective-repeated-check-2.jpg) |

## Suggested fix order

1. **C01 · Resolve walk-in claims before committing to an exam.** In `js/03-game.js`, `vetStart` checks the slot already received from friends, while `vetTick` resolves overlapping booked appointments only before an exam starts. `mpStamp` broadcasts the walk-in time. Give walk-ins a distinct claim and resolve simultaneous starts against the shared slot before the exam, or show the later claimant a retry message before charging.
2. **B02 · Remove the solid outline hull from the glass only.** In `js/02-world.js`, `glassCase` creates a tinted box with an opaque ink hull. Keep the cabinet outline, and use the case’s existing edges or explicit thin trim to define the glass.
3. **B04 · Keep one investigative note per target.** In `js/09-mainloop.js`, `mfResolveNight` appends every Detective check and `mfUiShow` renders all matching rows. Keep repeat checks legal and update the row keyed by Detective and target. Use full or late-truncated character names where space permits.
4. **C02 · Align the Flower house copy with its eligibility.** In `js/03-game.js`, `decoPlace` uses each item’s lifetime `pq` to gate both the XP and the quest event. The card can explain the first-ever placement requirement. If existing plants should count toward a new signup, track eligible item IDs per signup and retain the lifetime XP guard.
5. **B01 · Lower the Bakery pastry meshes to the case surface.** In `js/02-world.js`, `buildBakery` sets each pastry’s height independently from the top of `glassCase`. Seat each pastry shape against the visible 0.85 m support.
6. **B03 · Use a lit surface for the shop and clinic ceilings.** In `js/02-world.js`, `shell` builds an unlit ceiling and `lampTick` in `js/03-game.js` reserves its night tint for home-like rooms. Match the upper wall lighting or apply a modest night tint while keeping the daytime palette.
7. **A01 · Give the display mannequin’s crown an aisle-distance mesh.** The Clothes Shop builds the full avatar accessory through `buildClothesShop` in `js/02-world.js` and `hatFor`, `flowerRing` and `flowerShape` in `js/01-models.js`. Keep the petal tips and leaf arrangement. Use the close-up mesh at the fitting camera and check both transition angles before reducing the shop fixture.

## Self-review

- **C01.** Compared concurrent and sequential inputs using the same two players and clinic slot. The relay held only the outgoing presence notifications while both actual actions were sent. Both cases used the game’s examination prompts and normal payment flow.
- **C02.** Repeated on fresh PC and sideways iPhone saves. A tulip placement that overlapped furniture in an early run was a placement setup error. In each retained run the fern, tulips and bonsai were all placed successfully, and the eligible placements advanced the quest in front of the player.
- **B01 and B02.** Rechecked the pastries with independent cameras and support-height probes. The full display case remained in place in normal images. The outline-only comparison used a temporary in-page mesh index and restored it immediately. Excluded the tiny Library book clearance and the correctly seated Café flower vases.
- The round 37 stair obstruction and round 34 farm submission costs are tracked in their own recheck sections and excluded from the new counts.
- **B03.** Compared identical camera poses across the two times on each vet floor and in the Salon. The ceiling stayed bright at both times and the window visibly changed. The materials confirm that lamp falloff cannot affect these ceiling surfaces.
- **A01.** The rank excludes shadow-camera draws. The mannequin-only rebuild repeated on PC and iPad. Pixel variation increased at close range. The unchanged meshes and draw counts control for other shop scenery.
- **Public seats.** In three synchronized trials in the Café and Library, both players briefly seated locally. The two clients resolved to one occupant after presence delivery. The sequential controls showed Taken by, so these seats were excluded from the new list.
- **B04.** The repeat used body taps on the same living character in separate night phases and the real night resolver. A different target served as the next-night control. The timer was advanced for this diagnostic only.

## Lag and geometry

Each FPS window counted rendered requestAnimationFrame callbacks for at least 5 seconds. Chromium used SwiftShader at pixel ratio 1 on a shared host. Triangles and draws below come from the ranked main-camera frame. Textures are the renderer’s loaded count. Recording and game clients shared four CPU cores during the timing pass, so device-sized FPS should be read as a software-renderer measurement. The sample frame counts show where a repeat on hardware would be most informative. Lights, shadow casters and transparent effects are listed for each view.

| View | Profile | FPS | Sample seconds | Frames | Triangles | Draws | Textures | Evidence |
| --- | --- | ---: | ---: | ---: | ---: | ---: | ---: | --- |
| Vet Lobby Front | PC | 0.94 | 5.30 | 5 | 11,554 | 21 | 32 | [View](round-38/pc-perf-r38-vet-lobby-front.jpg) |
| Vet Lobby Front | Sideways iPhone | 2.11 | 5.22 | 11 | 14,080 | 31 | 34 | [View](round-38/iphone-perf-r38-vet-lobby-front.jpg) |
| Vet Upper Arrival | PC | 1.9 | 5.25 | 10 | 15,272 | 49 | 38 | [View](round-38/pc-perf-r38-vet-upper-arrival.jpg) |
| Vet Upper Bear | PC | 1.28 | 5.47 | 7 | 11,342 | 38 | 38 | [View](round-38/pc-perf-r38-vet-upper-bear.jpg) |
| Vet Upper Bear | Sideways iPhone | 2.38 | 5.05 | 12 | 17,856 | 57 | 40 | [View](round-38/iphone-perf-r38-vet-upper-bear.jpg) |
| Salon Counter | PC | 2.42 | 5.37 | 13 | 4,946 | 16 | 40 | [View](round-38/pc-perf-r38-salon-counter.jpg) |
| Salon Mirror Ceiling | PC | 3.42 | 5.27 | 18 | 1,346 | 13 | 40 | [View](round-38/pc-perf-r38-salon-mirror-ceiling.jpg) |
| Market Centre | PC | 1.15 | 6.10 | 7 | 20,556 | 25 | 43 | [View](round-38/pc-perf-r38-market-centre.jpg) |
| Market East Aisle | PC | 1.36 | 5.15 | 7 | 9,006 | 22 | 43 | [View](round-38/pc-perf-r38-market-east-aisle.jpg) |
| Market Exit Up | PC | 4.95 | 5.05 | 25 | 612 | 9 | 43 | [View](round-38/pc-perf-r38-market-exit-up.jpg) |
| Market Street Crossing | PC | 0.45 | 6.72 | 3 | 376,468 | 344 | 60 | [View](round-38/pc-perf-r38-market-street-crossing.jpg) |
| Market Street Lamp | PC | 0.39 | 7.78 | 3 | 299,802 | 174 | 60 | [View](round-38/pc-perf-r38-market-street-lamp.jpg) |
| Market Street Lamp | Sideways iPhone | 0.2 | 10.07 | 2 | 325,846 | 190 | 49 | [View](round-38/iphone-perf-r38-market-street-lamp.jpg) |
| Library Entry | PC | 1.15 | 5.22 | 6 | 24,518 | 39 | 62 | [View](round-38/pc-perf-r38-library-entry.jpg) |
| Library West Table | PC | 0.88 | 5.67 | 5 | 21,672 | 49 | 63 | [View](round-38/pc-perf-r38-library-west-table.jpg) |
| Library West Table | Sideways iPhone | 1.36 | 5.13 | 7 | 23,520 | 53 | 52 | [View](round-38/iphone-perf-r38-library-west-table.jpg) |
| Cafe Tables | PC | 0.57 | 5.30 | 3 | 9,200 | 43 | 66 | [View](round-38/pc-perf-r38-cafe-tables.jpg) |
| Cafe Counter Plates | PC | 0.93 | 5.37 | 5 | 6,480 | 30 | 66 | [View](round-38/pc-perf-r38-cafe-counter-plates.jpg) |
| Cafe Counter Plates | Sideways iPhone | 2.43 | 5.35 | 13 | 8,928 | 42 | 55 | [View](round-38/iphone-perf-r38-cafe-counter-plates.jpg) |
| Bakery Entrance | PC | 0.65 | 6.13 | 4 | 9,472 | 54 | 69 | [View](round-38/pc-perf-r38-bakery-entrance.jpg) |
| Bakery Counter Trays | PC | 0.79 | 5.03 | 4 | 4,644 | 31 | 69 | [View](round-38/pc-perf-r38-bakery-counter-trays.jpg) |
| Bakery Counter Trays | Sideways iPhone | 3.6 | 5.83 | 21 | 4,644 | 31 | 58 | [View](round-38/iphone-perf-r38-bakery-counter-trays.jpg) |
| Icecream Entrance | PC | 1.39 | 5.05 | 7 | 8,252 | 40 | 72 | [View](round-38/pc-perf-r38-icecream-entrance.jpg) |
| Icecream Glass Tubs | PC | 0.94 | 5.30 | 5 | 4,184 | 29 | 72 | [View](round-38/pc-perf-r38-icecream-glass-tubs.jpg) |
| Icecream Glass Tubs | Sideways iPhone | 3.75 | 5.33 | 20 | 4,184 | 29 | 61 | [View](round-38/iphone-perf-r38-icecream-glass-tubs.jpg) |
| Clothes Racks | PC | 1.33 | 5.25 | 7 | 13,364 | 40 | 73 | [View](round-38/pc-perf-r38-clothes-racks.jpg) |
| Clothes Folded Display | PC | 0.8 | 6.25 | 5 | 13,308 | 36 | 73 | [View](round-38/pc-perf-r38-clothes-folded-display.jpg) |
| Clothes Folded Display | Sideways iPhone | 3.64 | 5.22 | 19 | 12,984 | 29 | 62 | [View](round-38/iphone-perf-r38-clothes-folded-display.jpg) |
| Friends Lane Front | PC | 0.24 | 12.52 | 3 | 211,231 | 110 | 76 | [View](round-38/pc-perf-r38-friends-lane-front.jpg) |
| Friends Lane Front | iPad | 0.16 | 6.23 | 1 | 190,883 | 95 | 72 | [View](round-38/ipad-perf-r38-friends-lane-front.jpg) |
| Home Ceiling | PC | 1.36 | 5.13 | 7 | 3,278 | 13 | 78 | [View](round-38/pc-perf-r38-home-ceiling.jpg) |
| Apartment Hall Ceiling | PC | 0.98 | 6.15 | 6 | 4,968 | 100 | 85 | [View](round-38/pc-perf-r38-apartment-hall-ceiling.jpg) |
| Club Mafia Table | PC | 0.31 | 6.45 | 2 | 42,308 | 431 | 101 | [View](round-38/pc-perf-r38-club-mafia-table.jpg) |
| Club Darts | PC | 0.87 | 5.72 | 5 | 2,376 | 20 | 101 | [View](round-38/pc-perf-r38-club-darts.jpg) |
| Xmas Santa Front | PC | 0.08 | 11.78 | 1 | 281,991 | 165 | 104 | [View](round-38/pc-perf-r38-xmas-santa-front.jpg) |
| Stable Road | PC | 0.28 | 7.12 | 2 | 70,631 | 343 | 105 | [View](round-38/pc-perf-r38-stable-road.jpg) |
| Fire Exit | PC | 1.24 | 5.67 | 7 | 468 | 11 | 105 | [View](round-38/pc-perf-r38-fire-exit.jpg) |
| Pizza Exit | PC | 1.41 | 5.68 | 8 | 468 | 11 | 106 | [View](round-38/pc-perf-r38-pizza-exit.jpg) |
| Beach Camp | PC | 0.54 | 5.60 | 3 | 23,966 | 26 | 108 | [View](round-38/pc-perf-r38-beach-camp.jpg) |
| Toy Claw | PC | 1.13 | 5.30 | 6 | 11,170 | 58 | 112 | [View](round-38/pc-perf-r38-toy-claw.jpg) |
| Vet Upper Small | iPad | 0.66 | 7.63 | 5 | 15,104 | 50 | 33 | [View](round-38/ipad-perf-r38-vet-upper-small.jpg) |
| Salon Pink Chair | iPad | 1.77 | 5.08 | 9 | 3,186 | 17 | 35 | [View](round-38/ipad-perf-r38-salon-pink-chair.jpg) |
| Market Street Walk | iPad | 0.23 | 13.17 | 3 | 361,464 | 261 | 56 | [View](round-38/ipad-perf-r38-market-street-walk.jpg) |
| Library Reading Corner | iPad | 1.18 | 5.08 | 6 | 12,476 | 15 | 57 | [View](round-38/ipad-perf-r38-library-reading-corner.jpg) |
| Cafe Entry | iPad | 0.3 | 9.90 | 3 | 11,992 | 53 | 60 | [View](round-38/ipad-perf-r38-cafe-entry.jpg) |
| Bakery Display Shelves | iPad | 0.8 | 5.02 | 4 | 5,042 | 14 | 62 | [View](round-38/ipad-perf-r38-bakery-display-shelves.jpg) |
| Icecream Booth | iPad | 0.65 | 7.67 | 5 | 4,624 | 15 | 63 | [View](round-38/ipad-perf-r38-icecream-booth.jpg) |
| Clothes Vanity | iPad | 0.72 | 5.55 | 4 | 5,066 | 21 | 66 | [View](round-38/ipad-perf-r38-clothes-vanity.jpg) |
| Salon Blue Chair | Sideways iPhone | 2.97 | 5.05 | 15 | 3,714 | 17 | 42 | [View](round-38/iphone-perf-r38-salon-blue-chair.jpg) |
| Xmas Santa Side | Sideways iPhone | 0.32 | 6.33 | 2 | 374,887 | 263 | 77 | [View](round-38/iphone-perf-r38-xmas-santa-side.jpg) |
| Friends Guest | iPad | 1.92 | 5.20 | 10 | 5,788 | 43 | 49 | [View](round-38/ipad-perf-r38-friends-guest.jpg) |

The largest camera sample was **Market Street Crossing** on PC, with **376,468 triangles and 344 draws**. [Heaviest view](round-38/pc-perf-r38-market-street-crossing.jpg)

The three slowest software-rendered samples were Xmas Santa Front (PC, 0.08 FPS), Friends Lane Front (iPad, 0.16 FPS), Market Street Lamp (Sideways iPhone, 0.2 FPS). The figures reflect this shared SwiftShader host and are useful alongside the draw counts.

### Geometry candidates

- **Clothes Shop.** The 9,184-triangle mannequin flower crown dominates the rack images. The two close-up comparisons constrain which models can use the aisle-distance crown.
- **Counters and tables.** Keep the rim and top silhouettes of the near café cups, trays and display tubs. Remove buried underside faces and reduce segments on tiny far parts after close and far picture comparisons.
- **Market Street and Friends Lane.** Cull by bounded sections. Inspect the lot, tree and lamp batches for overlaps and geometry behind walls. Keep cast shadows and visible far scenery in the comparison.
- **Vet and Salon.** Keep pet and character silhouettes. Small fixtures and repeated containers can use fewer segments in their far views. Split upper or lower surfaces by room only if the GPU test gains enough to pay for additional draw calls.

### Ten largest meshes submitted in each view

Copy counts match submitted geometry and include instancing. Shadow-caster triangles are an estimate from the main frustum. The ranking lists main-camera submissions.

<details>
<summary>Vet Lobby Front · PC · 11,554 triangles</summary>

View `vet` (0.06, 2.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 6,606 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-vet-lobby-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / room, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 5,646 | 1 | 5,646 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / room, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,056 | 1 | 4,056 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / room, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildVet / room, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildVet / room, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / room, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |

</details>

<details>
<summary>Vet Lobby Front · Sideways iPhone · 14,080 triangles</summary>

View `vet` (0.06, 2.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,998 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/iphone-perf-r38-vet-lobby-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / room, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 5,646 | 1 | 5,646 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / room, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 4,056 | 1 | 4,056 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildVet / room, batch 0 · baked mesh | 17.20 × 6.40 × 8.60 | 1,004 | 1 | 1,004 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Nurse Penny / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Nurse Penny / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / room, batch 0 · baked mesh outline | 15.29 × 4.22 × 8.09 | 540 | 1 | 540 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Nurse Penny / buildActors · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Nurse Penny / buildActors · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildVet / room, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / room, batch 0 · baked mesh | 8.73 × 1.30 × 4.73 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Arrival · PC · 15,272 triangles</summary>

View `vet` (-3.10, 39.65) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 9,704 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-vet-upper-arrival.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / room, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,904 | 1 | 2,904 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildVet / room, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / room, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Tomas / buildActors · baked mesh outline | 0.39 × 0.40 × 0.19 | 724 | 1 | 724 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / room, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Bear · PC · 11,342 triangles</summary>

View `vet` (3.65, 41.02) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,460 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-vet-upper-bear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / room, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,584 | 1 | 2,584 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / room, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,556 | 1 | 1,556 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / room, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / room, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 492 | 1 | 492 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Vet nurse Leo / buildActors · baked mesh | 0.33 × 0.67 × 0.22 | 356 | 1 | 356 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Vet nurse Leo / buildActors · baked mesh outline | 0.35 × 0.24 × 0.11 | 332 | 1 | 332 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildVet / room, batch 0 · baked mesh | 0.12 × 0.12 × 0.12 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Vet Upper Bear · Sideways iPhone · 17,856 triangles</summary>

View `vet` (3.65, 41.02) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,960 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/iphone-perf-r38-vet-upper-bear.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / room, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,584 | 1 | 2,584 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / room, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,556 | 1 | 1,556 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Dr. Tomas / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,040 | 1 | 1,040 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildVet / room, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Counter · PC · 4,946 triangles</summary>

View `salon` (-1.12, 2.70) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,640 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-salon-counter.jpg)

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
<summary>Salon Mirror Ceiling · PC · 1,346 triangles</summary>

View `salon` (-3.05, -2.25) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,616 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-salon-mirror-ceiling.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 276 | 1 | 276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 240 | 1 | 240 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 36 | 1 | 36 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Market Centre · PC · 20,556 triangles</summary>

View `market` (-0.15, 0.42) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,856 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-market-centre.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / room, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 11,876 | 1 | 11,876 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / room, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 7,104 | 1 | 7,104 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / room, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / room, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Market East Aisle · PC · 9,006 triangles</summary>

View `market` (3.18, -0.21) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,820 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-market-east-aisle.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / room, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 4,700 | 1 | 4,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildMarket / room, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 2,792 | 1 | 2,792 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Mr. Bun / buildActors · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildMarket / room, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Bun / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildMarket / room, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 8 | Mr. Bun / buildActors · baked mesh outline | 0.50 × 0.70 × 0.33 | 24 | 1 | 24 | Already low polygon. |
| 9 | Mr. Bun / buildActors · baked mesh outline | 0.25 × 0.68 × 0.33 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Bun / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 1 | 24 | Already low polygon. |

</details>

<details>
<summary>Market Exit Up · PC · 612 triangles</summary>

View `market` (-1.40, 2.90) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 19,316 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-market-exit-up.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildMarket / room, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 392 | 1 | 392 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildMarket / room, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildMarket / room, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 8 | market root · Plane | 14.00 × 10.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |
| 9 | market root · Plane | 14.40 × 10.40 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Market Street Crossing · PC · 376,468 triangles</summary>

View `city` (-2.55, 3.68) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 185,625 shadow-caster triangles. 23 transparent or glow meshes with 934 triangles. [Screenshot](round-38/pc-perf-r38-market-street-crossing.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 20,087 | 1 | 20,087 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 20,087 | 1 | 20,087 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 19,700 | 1 | 19,700 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,846 | 1 | 16,846 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 15,688 | 1 | 15,688 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 15,124 | 1 | 15,124 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,206 | 1 | 11,206 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 10,922 | 1 | 10,922 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 10,128 | 1 | 10,128 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street Lamp · PC · 299,802 triangles</summary>

View `city` (-4.10, 5.60) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 150,763 shadow-caster triangles. 27 transparent or glow meshes with 1,750 triangles. [Screenshot](round-38/pc-perf-r38-market-street-lamp.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 15,416 | 1 | 15,416 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,466 | 1 | 11,466 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,466 | 1 | 11,466 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 11,460 | 1 | 11,460 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,588 | 1 | 10,588 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Market Street Lamp · Sideways iPhone · 325,846 triangles</summary>

View `city` (-4.10, 5.60) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 171,217 shadow-caster triangles. 24 transparent or glow meshes with 1,670 triangles. [Screenshot](round-38/iphone-perf-r38-market-street-lamp.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 17,584 | 1 | 17,584 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 2 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 3 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 13,488 | 1 | 13,488 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,110 | 1 | 12,110 | Use fewer segments on far hill and tree silhouettes. |
| 6 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,110 | 1 | 12,110 | Use fewer segments on far hill and tree silhouettes. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 11,476 | 1 | 11,476 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 11,024 | 1 | 11,024 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 10,576 | 1 | 10,576 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Library Entry · PC · 24,518 triangles</summary>

View `library` (0.70, 3.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 12,364 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-library-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / room, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 11,212 | 1 | 11,212 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / room, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 10,700 | 1 | 10,700 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / room scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 2 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / room scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 2 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / room scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildLibrary / room scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / room, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLibrary / room scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library West Table · PC · 21,672 triangles</summary>

View `library` (-2.30, 0.57) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 13,188 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-library-west-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / room, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 9,376 | 1 | 9,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / room, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,912 | 1 | 8,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / room scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / room scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 2 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildLibrary / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Library West Table · Sideways iPhone · 23,520 triangles</summary>

View `library` (-2.30, 0.57) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 14,160 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/iphone-perf-r38-library-west-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / room, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 9,376 | 1 | 9,376 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / room, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 8,912 | 1 | 8,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / room scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildLibrary / room scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Ms. Page / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Page / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildLibrary / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLibrary / room scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLibrary / room scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Cafe Tables · PC · 9,200 triangles</summary>

View `cafe` (-2.14, 0.88) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,642 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-cafe-tables.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / room, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 3,972 | 1 | 3,972 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / room, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 3,200 | 1 | 3,200 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / room, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe / room scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCafe / room scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Cafe Counter Plates · PC · 6,480 triangles</summary>

View `cafe` (1.48, -1.87) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,198 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-cafe-counter-plates.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / room, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,858 | 1 | 2,858 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / room, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,206 | 1 | 2,206 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / room, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Cafe Counter Plates · Sideways iPhone · 8,928 triangles</summary>

View `cafe` (1.48, -1.87) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 8,470 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/iphone-perf-r38-cafe-counter-plates.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / room, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 2,858 | 1 | 2,858 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / room, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 2,206 | 1 | 2,206 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / room scene group · baked mesh | 0.96 × 0.51 × 0.54 | 1,164 | 1 | 1,164 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / room scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 1,068 | 1 | 1,068 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe / room, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Mr. Mocha / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery Entrance · PC · 9,472 triangles</summary>

View `bakery` (0.80, 2.95) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 5,016 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-bakery-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / room, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 3,456 | 1 | 3,456 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / room, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 2,340 | 1 | 2,340 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery / room scene group · baked mesh | 0.62 × 0.73 × 0.54 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / room scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildBakery / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBakery / room scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery Counter Trays · PC · 4,644 triangles</summary>

View `bakery` (-0.12, -1.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-bakery-counter-trays.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / room, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,848 | 1 | 1,848 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / room, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 732 | 1 | 732 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery Counter Trays · Sideways iPhone · 4,644 triangles</summary>

View `bakery` (-0.12, -1.77) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,256 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/iphone-perf-r38-bakery-counter-trays.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / room, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 1,848 | 1 | 1,848 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / room, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 732 | 1 | 732 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Mrs. Crumb / buildActors · baked mesh | 0.62 × 0.51 × 0.70 | 408 | 1 | 408 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mrs. Crumb / buildActors · baked mesh outline | 0.68 × 0.57 × 0.75 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildBakery / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Mrs. Crumb / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mrs. Crumb / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 252 | 1 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildBakery / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Icecream Entrance · PC · 8,252 triangles</summary>

View `icecream` (-0.75, 2.58) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 4,542 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-icecream-entrance.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / room, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,822 | 1 | 2,822 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / room, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,650 | 1 | 1,650 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildIceCream / room scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildIceCream / room scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildIceCream / room, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildIceCream / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildIceCream / room scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 5 | 24 | Shared geometry or instancing can cut draws. Check joins before removing triangles. |

</details>

<details>
<summary>Icecream Glass Tubs · PC · 4,184 triangles</summary>

View `icecream` (1.54, -1.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-icecream-glass-tubs.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / room, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / room, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 978 | 1 | 978 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Icecream Glass Tubs · Sideways iPhone · 4,184 triangles</summary>

View `icecream` (1.54, -1.65) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,298 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/iphone-perf-r38-icecream-glass-tubs.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / room, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,150 | 1 | 2,150 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / room, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 978 | 1 | 978 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Mr. Sprinkles / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Mr. Sprinkles / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |
| 10 | Mr. Sprinkles / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 24 | 2 | 24 | Already low polygon. |

</details>

<details>
<summary>Clothes Racks · PC · 13,364 triangles</summary>

View `clothes` (-2.60, -0.12) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,180 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-clothes-racks.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / room scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / room scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / room, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop / room, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop / room, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop / room scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop / room scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 1 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop / room scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Folded Display · PC · 13,308 triangles</summary>

View `clothes` (-1.61, 1.19) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,172 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-clothes-folded-display.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / room scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / room scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / room, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop / room, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop / room, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop / room scene group · baked mesh | 0.62 × 0.51 × 0.54 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop / room scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Clothes Folded Display · Sideways iPhone · 12,984 triangles</summary>

View `clothes` (-1.61, 1.19) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 968 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/iphone-perf-r38-clothes-folded-display.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / room scene group · baked mesh | 0.65 × 0.14 × 0.63 | 4,984 | 1 | 4,984 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / room scene group · baked mesh outline | 0.67 × 0.15 × 0.64 | 4,200 | 1 | 4,200 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildClothesShop / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / room, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop / room, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildClothesShop / room, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop / room scene group · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildClothesShop / room scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Friends Lane Front · PC · 211,231 triangles</summary>

View `city` (-97.00, -5.45) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 123,424 shadow-caster triangles. 3 transparent or glow meshes with 572 triangles. [Screenshot](round-38/pc-perf-r38-friends-lane-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 31.89 × 7.38 × 30.71 | 6,862 | 1 | 6,862 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh | 32.56 × 7.34 × 33.10 | 6,734 | 1 | 6,734 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Lane Front · iPad · 190,883 triangles</summary>

View `city` (-97.00, -5.45) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 115,370 shadow-caster triangles. 1 transparent or glow meshes with 536 triangles. [Screenshot](round-38/ipad-perf-r38-friends-lane-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 12,140 | 1 | 12,140 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,948 | 1 | 5,948 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 5,656 | 1 | 5,656 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 32.56 × 7.34 × 33.10 | 5,068 | 1 | 5,068 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Home Ceiling · PC · 3,278 triangles</summary>

View `home` (1.90, 2.70) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 48 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-home-ceiling.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | houseFloors / lampTick, batch 3 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | houseFloors / lampTick, batch 3 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | houseFloors / lampTick, batch 3 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | houseFloors / lampTick, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 9 | houseFloors / lampTick, batch 3 · Box outline | 4.20 × 3.20 × 1.70 | 6 | 1 | 6 | Already low polygon. |
| 10 | houseFloors / lampTick, batch 3 · Plane | 12.00 × 10.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Apartment Hall Ceiling · PC · 4,968 triangles</summary>

View `apt3` (5.20, 1.35) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 48 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-apartment-hall-ceiling.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildAptFloor / climbUpdate, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildAptFloor / climbUpdate, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildAptFloor / climbUpdate, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildAptFloor / climbUpdate, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildAptFloor / climbUpdate, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildAptFloor / climbUpdate, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildAptFloor / climbUpdate, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildAptFloor / climbUpdate, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 252 | 4 | 252 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildAptFloor / climbUpdate, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildAptFloor / climbUpdate, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 168 | 3 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Mafia Table · PC · 42,308 triangles</summary>

View `mafia` (0.01, 2.27) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 14,564 shadow-caster triangles. 10 transparent or glow meshes with 66 triangles. [Screenshot](round-38/pc-perf-r38-club-mafia-table.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 5,372 | 1 | 5,372 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 4,520 | 1 | 4,520 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | 2,048 | 1 | 2,048 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | 800 | 1 | 800 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 620 | 2 | 620 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | 432 | 1 | 432 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 404 | 2 | 404 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Club Darts · PC · 2,376 triangles</summary>

View `mafia` (8.80, -7.12) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. Estimated 11,464 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-38/pc-perf-r38-club-darts.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | mfBuildRooms / mfNpcs, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 824 | 1 | 824 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | mfBuildRooms / mfNpcs, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 728 | 1 | 728 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | mfBuildRooms / mfNpcs, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | mfBuildRooms / mfNpcs, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 160 | 2 | 160 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | mfBuildRooms / mfNpcs, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 40 | 2 | 40 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Xmas Santa Front · PC · 281,991 triangles</summary>

View `city` (-16.05, -10.65) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 167,177 shadow-caster triangles. 2 transparent or glow meshes with 730 triangles. [Screenshot](round-38/pc-perf-r38-xmas-santa-front.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 11,311 | 1 | 11,311 | Use fewer segments on far hill and tree silhouettes. |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,234 | 1 | 11,234 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 9,438 | 1 | 9,438 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 8,976 | 1 | 8,976 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 7,998 | 1 | 7,998 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Stable Road · PC · 70,631 triangles</summary>

View `city` (-112.00, -102.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 26,494 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-stable-road.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 2 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 5,440 | 1 | 5,440 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 5,376 | 1 | 5,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 228 | 22 (22 instanced here) | 5,016 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 5 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 76 | 63 (63 instanced here) | 4,788 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 6 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 48 | 87 (87 instanced here) | 4,176 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 100 | 39 (39 instanced here) | 3,900 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildFarm / static instance · baked mesh | 2.59 × 4.20 × 1.89 | 68 | 36 (36 instanced here) | 2,448 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 9 | buildFarm / static instance · baked mesh | 2.42 × 4.60 × 1.90 | 178 | 13 (13 instanced here) | 2,314 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | farm static · baked mesh outline | 71.39 × 5.23 × 27.92 | 2,280 | 1 | 2,280 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Fire Exit · PC · 468 triangles</summary>

View `fire` (0.00, 2.40) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,644 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-fire-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildFireStation / fireTruck, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildFireStation / fireTruck, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildFireStation / fireTruck, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 10 | fire root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Pizza Exit · PC · 468 triangles</summary>

View `pizza` (0.00, 2.60) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,560 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-pizza-exit.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 4 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 5 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPizzeria, batch 0 · baked mesh | 1.24 × 2.26 × 0.16 | 12 | 1 | 12 | Already low polygon. |
| 10 | pizza root · Plane | 12.00 × 9.00 × 0.00 | 2 | 1 | 2 | Already low polygon. |

</details>

<details>
<summary>Beach Camp · PC · 23,966 triangles</summary>

View `beach` (-23.10, 6.10) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 12,992 shadow-caster triangles. 1 transparent or glow meshes with 2 triangles. [Screenshot](round-38/pc-perf-r38-beach-camp.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBeach, batch 4 · baked mesh outline | 174.19 × 50.28 × 481.45 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBeach, batch 4 · baked mesh | 173.28 × 49.38 × 479.68 | 6,084 | 1 | 6,084 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 4 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 2,516 | 1 | 2,516 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 5 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 2,012 | 1 | 2,012 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 6 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 1,912 | 1 | 1,912 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 7 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 1,174 | 1 | 1,174 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Scene · Sphere outline | 940.00 × 940.00 × 940.00 | 624 | 1 | 624 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 9 | buildBeach, batch 13 · baked mesh outline | 4.60 × 3.21 × 1.76 | 428 | 1 | 428 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildBeach, batch 0 · baked mesh | 43.15 × 1.83 × 67.50 | 418 | 1 | 418 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Toy Claw · PC · 11,170 triangles</summary>

View `toys` (-3.63, -1.69) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,418 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/pc-perf-r38-toy-claw.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildToyStore / buildClaw, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 2,442 | 1 | 2,442 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildToyStore / buildClaw, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 1,390 | 1 | 1,390 | Keep it unless close-ups confirm hidden faces or excess segments. |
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
<summary>Vet Upper Small · iPad · 15,104 triangles</summary>

View `vet` (-1.42, 40.44) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 10,512 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/ipad-perf-r38-vet-upper-small.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildVet / room, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 2,316 | 1 | 2,316 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | Vet nurse Leo / buildActors · baked mesh | 0.44 × 0.53 × 0.32 | 1,580 | 1 | 1,580 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildVet / room, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 1,336 | 1 | 1,336 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | Vet nurse Leo / buildActors · baked mesh | 0.66 × 0.63 × 0.60 | 1,276 | 1 | 1,276 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | Vet nurse Leo / buildActors · baked mesh outline | 0.72 × 0.69 × 0.65 | 1,180 | 1 | 1,180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildVet / room, batch 0 · baked mesh | 17.20 × 6.54 × 8.60 | 956 | 1 | 956 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Dr. Rūta / buildActors · baked mesh | 0.47 × 0.86 × 0.34 | 924 | 1 | 924 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | Dr. Rūta / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Dr. Rūta / buildActors · baked mesh outline | 0.49 × 0.88 × 0.35 | 748 | 1 | 748 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Vet nurse Leo / buildActors · baked mesh outline | 0.38 × 0.40 × 0.19 | 712 | 1 | 712 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Pink Chair · iPad · 3,186 triangles</summary>

View `salon` (-0.90, -0.64) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/ipad-perf-r38-salon-pink-chair.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSalon / hsPeer, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 1,156 | 1 | 1,156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildSalon / hsPeer, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 764 | 1 | 764 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildSalon / hsPeer, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildSalon / hsPeer, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 320 | 1 | 320 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildSalon / hsPeer, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildSalon / hsPeer, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 24 | 1 | 24 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Market Street Walk · iPad · 361,464 triangles</summary>

View `city` (-15.35, 5.35) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 188,786 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/ipad-perf-r38-market-street-walk.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 21,675 | 1 | 21,675 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 21,675 | 1 | 21,675 | Use fewer segments on far hill and tree silhouettes. |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 16,694 | 1 | 16,694 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 14,984 | 1 | 14,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 10,672 | 1 | 10,672 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 9,984 | 1 | 9,984 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 9,982 | 1 | 9,982 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 9,918 | 1 | 9,918 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 10 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 9,638 | 1 | 9,638 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Library Reading Corner · iPad · 12,476 triangles</summary>

View `library` (-2.50, 1.62) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 11,580 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/ipad-perf-r38-library-reading-corner.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLibrary / room, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 6,568 | 1 | 6,568 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLibrary / room, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 5,156 | 1 | 5,156 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildLibrary / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildLibrary / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Cafe Entry · iPad · 11,992 triangles</summary>

View `cafe` (-0.90, 2.55) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 7,886 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/ipad-perf-r38-cafe-entry.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildCafe / room, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 4,918 | 1 | 4,918 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildCafe / room, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 4,026 | 1 | 4,026 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildCafe / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 488 | 1 | 488 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCafe / room scene group · baked mesh | 0.62 × 0.56 × 0.71 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildCafe / room scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 324 | 1 | 324 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildCafe / room, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 228 | 1 | 228 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildCafe / room scene group · baked mesh | 0.64 × 0.81 × 0.55 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildCafe / room, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Mr. Mocha / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 156 | 1 | 156 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildCafe / room, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 140 | 1 | 140 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Bakery Display Shelves · iPad · 5,042 triangles</summary>

View `bakery` (-3.56, -0.88) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,600 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/ipad-perf-r38-bakery-display-shelves.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildBakery / room, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 2,844 | 1 | 2,844 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildBakery / room, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 1,728 | 1 | 1,728 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 3 | buildBakery / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildBakery / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 12 | 2 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Icecream Booth · iPad · 4,624 triangles</summary>

View `icecream` (-1.65, 1.25) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 3,190 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/ipad-perf-r38-icecream-booth.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildIceCream / room, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 2,522 | 1 | 2,522 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildIceCream / room, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 1,350 | 1 | 1,350 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | buildIceCream / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 296 | 1 | 296 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 168 | 1 | 168 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildIceCream / room, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 64 | 2 | 64 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 12 | 1 | 12 | Already low polygon. |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 12 | 1 | 12 | Already low polygon. |

</details>

<details>
<summary>Clothes Vanity · iPad · 5,066 triangles</summary>

View `clothes` (3.35, 0.67) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 1,560 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/ipad-perf-r38-clothes-vanity.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildClothesShop / room, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 1,376 | 1 | 1,376 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 2 | buildClothesShop / room, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | Ms. Stitch / buildActors · baked mesh | 0.62 × 0.73 × 0.55 | 804 | 1 | 804 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildClothesShop / room, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 456 | 1 | 456 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 5 | buildClothesShop / room, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 420 | 1 | 420 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Ms. Stitch / buildActors · baked mesh outline | 0.68 × 0.79 × 0.59 | 312 | 1 | 312 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | buildClothesShop / room scene group · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildClothesShop / room scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | buildClothesShop / room scene group · baked mesh | 0.60 × 0.51 × 0.54 | 192 | 1 | 192 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | Ms. Stitch / buildActors · baked mesh outline | 0.78 × 0.78 × 0.78 | 60 | 1 | 60 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

<details>
<summary>Salon Blue Chair · Sideways iPhone · 3,714 triangles</summary>

View `salon` (2.80, -1.52) at 12:13. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. Estimated 2,768 shadow-caster triangles. 0 transparent or glow meshes with 0 triangles. [Screenshot](round-38/iphone-perf-r38-salon-blue-chair.jpg)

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
<summary>Xmas Santa Side · Sideways iPhone · 374,887 triangles</summary>

View `city` (-13.92, -11.68) at 21:31. Active lights 1 HemisphereLight, 1 DirectionalLight shadow. Estimated 196,417 shadow-caster triangles. 4 transparent or glow meshes with 766 triangles. [Screenshot](round-38/iphone-perf-r38-xmas-santa-side.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildSky, distant hills and trees · baked mesh outline | 639.90 × 66.05 × 601.50 | 23,078 | 1 | 23,078 | Use fewer segments on far hill and tree silhouettes. |
| 2 | buildSky, distant hills and trees · baked mesh | 638.10 × 65.15 × 599.73 | 23,078 | 1 | 23,078 | Use fewer segments on far hill and tree silhouettes. |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 19,682 | 1 | 19,682 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 4 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 13,652 | 1 | 13,652 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 11,980 | 1 | 11,980 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 11,028 | 1 | 11,028 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 52 | 189 (189 instanced here) | 9,828 | Already instanced. Trim covered faces or split by location so distant instances can cull together. |
| 8 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 8,832 | 1 | 8,832 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 9 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 8,798 | 1 | 8,798 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 8,538 | 1 | 8,538 | Cull by smaller ground chunks. Remove buried join faces after checking close views. |

</details>

<details>
<summary>Friends Guest · iPad · 5,788 triangles</summary>

View `visit` (2.55, 1.40) at 21:18. Active lights 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. Estimated 1,430 shadow-caster triangles. 2 transparent or glow meshes with 4 triangles. [Screenshot](round-38/ipad-perf-r38-friends-guest.jpg)

| Rank | Mesh or builder | Size in local mesh space | Triangles per copy | Copies in view | Triangles in draw | Candidate |
| ---: | --- | --- | ---: | ---: | ---: | --- |
| 1 | buildLane / laneHouse, batch 2 · baked mesh | 17.84 × 5.86 × 10.12 | 1,608 | 1 | 1,608 | Check for hidden mating faces. Partition by room or prop group if most triangles are clipped. |
| 2 | buildLane / laneHouse, batch 2 · baked mesh outline | 16.29 × 4.22 × 10.18 | 1,344 | 1 | 1,344 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 3 | visit furniture · Sphere outline | 0.79 × 0.79 × 0.78 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 4 | visit furniture · Sphere | 0.76 × 0.76 × 0.75 | 468 | 1 | 468 | Use fewer segments on small or distant round parts. Preserve the outline silhouette. |
| 5 | Biscuit / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 416 | 1 | 416 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 6 | Biscuit / peer avatar · baked mesh | 0.58 × 0.35 × 0.72 | 256 | 1 | 256 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 7 | Biscuit / peer avatar · baked mesh outline | 0.61 × 0.34 × 0.75 | 208 | 1 | 208 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 8 | buildLane / laneHouse, batch 2 · baked mesh | 18.20 × 6.40 × 10.60 | 180 | 1 | 180 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 9 | Biscuit / peer avatar · baked mesh outline | 0.70 × 0.87 × 0.60 | 96 | 1 | 96 | Keep it unless close-ups confirm hidden faces or excess segments. |
| 10 | buildLane / laneHouse, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 84 | 1 | 84 | Keep it unless close-ups confirm hidden faces or excess segments. |

</details>

## r34 A01 · Farm instance bounds and Santa views

The test transformed each farm instance’s geometry bounds into world space, added a 3 cm margin and united bounds into square cells. It submitted only the instances in cells touched by the frustum, using the existing draws and preserving instance order. The separate farm structure batches stayed in place. Distance caps use the nearest horizontal point of each cell’s box. Farm instances do not cast shadows.

| Bounds | Santa and tree-gate cameras matching exactly | Farm triangles removed per camera | Largest changed pixel count |
| --- | ---: | ---: | ---: |
| tiles-16 | 18/18 | 2,196 to 24,279 | 0 |
| tiles-32 | 18/18 | 1,536 to 23,903 | 0 |
| tiles-64 | 18/18 | 700 to 22,955 | 0 |
| each-box | 18/18 | 2,518 to 24,931 | 0 |
| tiles16-120m | 7/18 | 26,184 to 30,635 | 24 |
| tiles16-180m | 10/18 | 7,900 to 26,363 | 6 |
| tiles16-240m | 18/18 | 2,196 to 24,279 | 0 |
| tiles16-320m | 18/18 | 2,196 to 24,279 | 0 |

Prefer conservative cell bounds against the camera frustum. The 16 m, 32 m and 64 m cells and individual instance bounds kept the sampled Santa views pixel-identical. The shorter distance tests show why a blanket near-town cutoff can remove scenery that still appears.

| View | Profile | Baseline farm triangles | 16 m cells, triangles | Changed pixels in first angle | Evidence |
| --- | --- | ---: | ---: | ---: | --- |
| Santa Front | PC light | 33,405 | 30,483 | 0 | [tiles-32](round-38/pc-r38-farm-santa-front-tiles-32.png) · [tiles16-120m](round-38/pc-r38-farm-santa-front-tiles16-120m.png) · [tiles16-240m](round-38/pc-r38-farm-santa-front-tiles16-240m.png) · [base](round-38/pc-r38-farm-santa-front-base.png) |
| Santa Side | PC light | 33,405 | 17,532 | 0 | [tiles-32](round-38/pc-r38-farm-santa-side-tiles-32.png) · [tiles16-120m](round-38/pc-r38-farm-santa-side-tiles16-120m.png) · [tiles16-240m](round-38/pc-r38-farm-santa-side-tiles16-240m.png) · [base](round-38/pc-r38-farm-santa-side-base.png) |
| Tree Gate | PC light | 33,405 | 29,199 | 0 | [tiles-32](round-38/pc-r38-farm-tree-gate-tiles-32.png) · [tiles16-120m](round-38/pc-r38-farm-tree-gate-tiles16-120m.png) · [tiles16-240m](round-38/pc-r38-farm-tree-gate-tiles16-240m.png) · [base](round-38/pc-r38-farm-tree-gate-base.png) |
| Swing | PC light | 33,405 | 0 | 0 | [tiles-32](round-38/pc-r38-farm-swing-tiles-32.png) · [tiles16-120m](round-38/pc-r38-farm-swing-tiles16-120m.png) · [tiles16-240m](round-38/pc-r38-farm-swing-tiles16-240m.png) · [base](round-38/pc-r38-farm-swing-base.png) |
| Dock | PC light | 33,405 | 0 | 0 | [tiles-32](round-38/pc-r38-farm-dock-tiles-32.png) · [tiles16-120m](round-38/pc-r38-farm-dock-tiles16-120m.png) · [tiles16-240m](round-38/pc-r38-farm-dock-tiles16-240m.png) · [base](round-38/pc-r38-farm-dock-base.png) |
| Stables Control | PC light | 33,405 | 14,785 | 0 | [tiles-32](round-38/pc-r38-farm-stables-control-tiles-32.png) · [tiles16-120m](round-38/pc-r38-farm-stables-control-tiles16-120m.png) · [tiles16-240m](round-38/pc-r38-farm-stables-control-tiles16-240m.png) · [base](round-38/pc-r38-farm-stables-control-base.png) |
| Santa Front | Sideways iPhone dark | 33,405 | 31,209 | 0 | [tiles-32](round-38/iphone-r38-farm-santa-front-tiles-32.png) · [tiles16-120m](round-38/iphone-r38-farm-santa-front-tiles16-120m.png) · [tiles16-240m](round-38/iphone-r38-farm-santa-front-tiles16-240m.png) · [base](round-38/iphone-r38-farm-santa-front-base.png) |
| Santa Side | Sideways iPhone dark | 33,405 | 19,733 | 0 | [tiles-32](round-38/iphone-r38-farm-santa-side-tiles-32.png) · [tiles16-120m](round-38/iphone-r38-farm-santa-side-tiles16-120m.png) · [tiles16-240m](round-38/iphone-r38-farm-santa-side-tiles16-240m.png) · [base](round-38/iphone-r38-farm-santa-side-base.png) |
| Tree Gate | Sideways iPhone dark | 33,405 | 29,535 | 0 | [tiles-32](round-38/iphone-r38-farm-tree-gate-tiles-32.png) · [tiles16-120m](round-38/iphone-r38-farm-tree-gate-tiles16-120m.png) · [tiles16-240m](round-38/iphone-r38-farm-tree-gate-tiles16-240m.png) · [base](round-38/iphone-r38-farm-tree-gate-base.png) |
| Swing | Sideways iPhone dark | 33,405 | 0 | 0 | [tiles-32](round-38/iphone-r38-farm-swing-tiles-32.png) · [tiles16-120m](round-38/iphone-r38-farm-swing-tiles16-120m.png) · [tiles16-240m](round-38/iphone-r38-farm-swing-tiles16-240m.png) · [base](round-38/iphone-r38-farm-swing-base.png) |
| Dock | Sideways iPhone dark | 33,405 | 0 | 0 | [tiles-32](round-38/iphone-r38-farm-dock-tiles-32.png) · [tiles16-120m](round-38/iphone-r38-farm-dock-tiles16-120m.png) · [tiles16-240m](round-38/iphone-r38-farm-dock-tiles16-240m.png) · [base](round-38/iphone-r38-farm-dock-base.png) |
| Stables Control | Sideways iPhone dark | 33,405 | 16,533 | 0 | [tiles-32](round-38/iphone-r38-farm-stables-control-tiles-32.png) · [tiles16-120m](round-38/iphone-r38-farm-stables-control-tiles16-120m.png) · [tiles16-240m](round-38/iphone-r38-farm-stables-control-tiles16-240m.png) · [base](round-38/iphone-r38-farm-stables-control-base.png) |

## Photographer’s patrol

48 daytime and 48 winter-night views.

| View | Day | Winter night |
| --- | --- | --- |
| Apartment Hall Ceiling | [Day](round-38/pc-r38-walk-apartment-hall-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-apartment-hall-ceiling-night.jpg) |
| Bakery Ceiling | [Day](round-38/pc-r38-walk-bakery-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-bakery-ceiling-night.jpg) |
| Bakery Counter Trays | [Day](round-38/pc-r38-walk-bakery-counter-trays-day.jpg) | [Night](round-38/pc-r38-walk-bakery-counter-trays-night.jpg) |
| Bakery Display Shelves | [Day](round-38/pc-r38-walk-bakery-display-shelves-day.jpg) | [Night](round-38/pc-r38-walk-bakery-display-shelves-night.jpg) |
| Bakery Entrance | [Day](round-38/pc-r38-walk-bakery-entrance-day.jpg) | [Night](round-38/pc-r38-walk-bakery-entrance-night.jpg) |
| Cafe Ceiling | [Day](round-38/pc-r38-walk-cafe-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-cafe-ceiling-night.jpg) |
| Cafe Counter Plates | [Day](round-38/pc-r38-walk-cafe-counter-plates-day.jpg) | [Night](round-38/pc-r38-walk-cafe-counter-plates-night.jpg) |
| Cafe Entry | [Day](round-38/pc-r38-walk-cafe-entry-day.jpg) | [Night](round-38/pc-r38-walk-cafe-entry-night.jpg) |
| Cafe Tables | [Day](round-38/pc-r38-walk-cafe-tables-day.jpg) | [Night](round-38/pc-r38-walk-cafe-tables-night.jpg) |
| Clothes Ceiling | [Day](round-38/pc-r38-walk-clothes-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-clothes-ceiling-night.jpg) |
| Clothes Folded Display | [Day](round-38/pc-r38-walk-clothes-folded-display-day.jpg) | [Night](round-38/pc-r38-walk-clothes-folded-display-night.jpg) |
| Clothes Racks | [Day](round-38/pc-r38-walk-clothes-racks-day.jpg) | [Night](round-38/pc-r38-walk-clothes-racks-night.jpg) |
| Clothes Register | [Day](round-38/pc-r38-walk-clothes-register-day.jpg) | [Night](round-38/pc-r38-walk-clothes-register-night.jpg) |
| Clothes Vanity | [Day](round-38/pc-r38-walk-clothes-vanity-day.jpg) | [Night](round-38/pc-r38-walk-clothes-vanity-night.jpg) |
| Club Darts | [Day](round-38/pc-r38-walk-club-darts-day.jpg) | [Night](round-38/pc-r38-walk-club-darts-night.jpg) |
| Club Mafia Table | [Day](round-38/pc-r38-walk-club-mafia-table-day.jpg) | [Night](round-38/pc-r38-walk-club-mafia-table-night.jpg) |
| Friends Lane Front | [Day](round-38/pc-r38-walk-friends-lane-front-day.jpg) | [Night](round-38/pc-r38-walk-friends-lane-front-night.jpg) |
| Home Ceiling | [Day](round-38/pc-r38-walk-home-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-home-ceiling-night.jpg) |
| Ice Cream Booth | [Day](round-38/pc-r38-walk-icecream-booth-day.jpg) | [Night](round-38/pc-r38-walk-icecream-booth-night.jpg) |
| Ice Cream Ceiling | [Day](round-38/pc-r38-walk-icecream-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-icecream-ceiling-night.jpg) |
| Ice Cream Entrance | [Day](round-38/pc-r38-walk-icecream-entrance-day.jpg) | [Night](round-38/pc-r38-walk-icecream-entrance-night.jpg) |
| Ice Cream Glass Tubs | [Day](round-38/pc-r38-walk-icecream-glass-tubs-day.jpg) | [Night](round-38/pc-r38-walk-icecream-glass-tubs-night.jpg) |
| Library Ceiling | [Day](round-38/pc-r38-walk-library-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-library-ceiling-night.jpg) |
| Library East Shelves | [Day](round-38/pc-r38-walk-library-east-shelves-day.jpg) | [Night](round-38/pc-r38-walk-library-east-shelves-night.jpg) |
| Library Entry | [Day](round-38/pc-r38-walk-library-entry-day.jpg) | [Night](round-38/pc-r38-walk-library-entry-night.jpg) |
| Library Reading Corner | [Day](round-38/pc-r38-walk-library-reading-corner-day.jpg) | [Night](round-38/pc-r38-walk-library-reading-corner-night.jpg) |
| Library West Table | [Day](round-38/pc-r38-walk-library-west-table-day.jpg) | [Night](round-38/pc-r38-walk-library-west-table-night.jpg) |
| Market Centre | [Day](round-38/pc-r38-walk-market-centre-day.jpg) | [Night](round-38/pc-r38-walk-market-centre-night.jpg) |
| Market East Aisle | [Day](round-38/pc-r38-walk-market-east-aisle-day.jpg) | [Night](round-38/pc-r38-walk-market-east-aisle-night.jpg) |
| Market Exit Up | [Day](round-38/pc-r38-walk-market-exit-up-day.jpg) | [Night](round-38/pc-r38-walk-market-exit-up-night.jpg) |
| Market Rear Price | [Day](round-38/pc-r38-walk-market-rear-price-day.jpg) | [Night](round-38/pc-r38-walk-market-rear-price-night.jpg) |
| Market Street Crossing | [Day](round-38/pc-r38-walk-market-street-crossing-day.jpg) | [Night](round-38/pc-r38-walk-market-street-crossing-night.jpg) |
| Market Street Lamp | [Day](round-38/pc-r38-walk-market-street-lamp-day.jpg) | [Night](round-38/pc-r38-walk-market-street-lamp-night.jpg) |
| Market Street Walk | [Day](round-38/pc-r38-walk-market-street-walk-day.jpg) | [Night](round-38/pc-r38-walk-market-street-walk-night.jpg) |
| Market West Produce | [Day](round-38/pc-r38-walk-market-west-produce-day.jpg) | [Night](round-38/pc-r38-walk-market-west-produce-night.jpg) |
| Salon Blue Chair | [Day](round-38/pc-r38-walk-salon-blue-chair-day.jpg) | [Night](round-38/pc-r38-walk-salon-blue-chair-night.jpg) |
| Salon Counter | [Day](round-38/pc-r38-walk-salon-counter-day.jpg) | [Night](round-38/pc-r38-walk-salon-counter-night.jpg) |
| Salon Mirror Ceiling | [Day](round-38/pc-r38-walk-salon-mirror-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-salon-mirror-ceiling-night.jpg) |
| Salon Pink Chair | [Day](round-38/pc-r38-walk-salon-pink-chair-day.jpg) | [Night](round-38/pc-r38-walk-salon-pink-chair-night.jpg) |
| Salon Product Shelf | [Day](round-38/pc-r38-walk-salon-product-shelf-day.jpg) | [Night](round-38/pc-r38-walk-salon-product-shelf-night.jpg) |
| Vet Lobby Ceiling | [Day](round-38/pc-r38-walk-vet-lobby-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-vet-lobby-ceiling-night.jpg) |
| Vet Lobby Front | [Day](round-38/pc-r38-walk-vet-lobby-front-day.jpg) | [Night](round-38/pc-r38-walk-vet-lobby-front-night.jpg) |
| Vet Nurse Counter | [Day](round-38/pc-r38-walk-vet-nurse-counter-day.jpg) | [Night](round-38/pc-r38-walk-vet-nurse-counter-night.jpg) |
| Vet Stair Door | [Day](round-38/pc-r38-walk-vet-stair-door-day.jpg) | [Night](round-38/pc-r38-walk-vet-stair-door-night.jpg) |
| Vet upstairs Arrival | [Day](round-38/pc-r38-walk-vet-upper-arrival-day.jpg) | [Night](round-38/pc-r38-walk-vet-upper-arrival-night.jpg) |
| Vet upstairs Bear | [Day](round-38/pc-r38-walk-vet-upper-bear-day.jpg) | [Night](round-38/pc-r38-walk-vet-upper-bear-night.jpg) |
| Vet upstairs Ceiling | [Day](round-38/pc-r38-walk-vet-upper-ceiling-day.jpg) | [Night](round-38/pc-r38-walk-vet-upper-ceiling-night.jpg) |
| Vet upstairs Small | [Day](round-38/pc-r38-walk-vet-upper-small-day.jpg) | [Night](round-38/pc-r38-walk-vet-upper-small-night.jpg) |
