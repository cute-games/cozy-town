# Batch 14

Base `1aa06087`. Joined HTML grew from 3,125,025 to 3,126,070 bytes (+1,045). PC is Chromium 1366×768 light, iPad is 1180×820 touch dark, and iPhone is 844×390 landscape touch. Profiles were tested with local ZZTEST saves and simulated friend presence.

| Item | Commit | Net bytes | Fix |
| --- | --- | ---: | --- |
| r36 C01 | `e7c57e61` | +388 | Escape and Give up close a paid claw attempt through the existing cleanup. The player gets a no-refund notice. |
| r36 B03 | `6bd3c538` | +288 | The tyre outline sits on the exposed wheel face, clear of the chassis. |
| r36 B04 | `5e23051c` | +66 | The watching client poses the rider’s legs outside the horse and restores the ordinary stance when they dismount. |
| r36 A01 | `f91ba68d` | +18 | Fire Station and Pizzeria use camera draw ranges on their existing prop meshes. |
| r07 A01 | `f75ca0f8` | +20 | Christmas props use draw ranges inside the existing scenery bakes. |
| r24 A01 | `fdc89ba0` | +7 | The existing beach fixture bakes cull offscreen triangles. |
| Stair preview | `7cb235d6` | +258 | Reuse clipped materials across climbs and free them when the source material is disposed. |

## Player proof

- **Claw stop** · PC [before](batch-14/r36-c01-pc-light-before-stop.jpg) / [after](batch-14/r36-c01-pc-light-after-stop.jpg) · iPad [before](batch-14/r36-c01-ipad-dark-before-stop.jpg) / [after](batch-14/r36-c01-ipad-dark-after-stop.jpg) · iPhone [before](batch-14/r36-c01-iphone-light-before-stop.jpg) / [after](batch-14/r36-c01-iphone-light-after-stop.jpg)
- **Claw drop** · PC [before](batch-14/r36-c01-pc-light-before-drop.jpg) / [after](batch-14/r36-c01-pc-light-after-drop.jpg) · iPad [before](batch-14/r36-c01-ipad-dark-before-drop.jpg) / [after](batch-14/r36-c01-ipad-dark-after-drop.jpg) · iPhone [before](batch-14/r36-c01-iphone-light-before-drop.jpg) / [after](batch-14/r36-c01-iphone-light-after-drop.jpg)
- **Claw exit** · [PC](batch-14/r36-c01-pc-light-after-gave-up.jpg) · [iPad](batch-14/r36-c01-ipad-dark-after-gave-up.jpg) · [iPhone](batch-14/r36-c01-iphone-light-after-gave-up.jpg). Escape closed Stop, and Give up closed Drop on touch and with Enter on PC. Both routes retained the 10-coin charge. All 14 capsule centres were above the landscape card top in both stages, with a minimum 24 px gap before and after.
- **Front tyre** · PC [before](batch-14/r36-b03-pc-light-before-angle-1.jpg) / [after](batch-14/r36-b03-pc-light-after-angle-1.jpg) · iPad [before](batch-14/r36-b03-ipad-dark-before-angle-1.jpg) / [after](batch-14/r36-b03-ipad-dark-after-angle-1.jpg) · PC [before](batch-14/r36-b03-pc-light-before-angle-2.jpg) / [after](batch-14/r36-b03-pc-light-after-angle-2.jpg) · iPad [before](batch-14/r36-b03-ipad-dark-before-angle-2.jpg) / [after](batch-14/r36-b03-ipad-dark-after-angle-2.jpg). Both angles show the rim against the chassis.
- **Rider** · The four near-leg rays on each profile hit the horse before reaching the thigh centre on the base build. All four reached the thigh after the pose change. Walking used advancing presence positions and clock time.
  - At rest, left · PC [before](batch-14/r36-b04-pc-light-before-i--1.jpg) / [after](batch-14/r36-b04-pc-light-after-i--1.jpg) · iPad [before](batch-14/r36-b04-ipad-dark-before-i--1.jpg) / [after](batch-14/r36-b04-ipad-dark-after-i--1.jpg)
  - At rest, right · PC [before](batch-14/r36-b04-pc-light-before-i-1.jpg) / [after](batch-14/r36-b04-pc-light-after-i-1.jpg) · iPad [before](batch-14/r36-b04-ipad-dark-before-i-1.jpg) / [after](batch-14/r36-b04-ipad-dark-after-i-1.jpg)
  - Walking, left · PC [before](batch-14/r36-b04-pc-light-before-w--1.jpg) / [after](batch-14/r36-b04-pc-light-after-w--1.jpg) · iPad [before](batch-14/r36-b04-ipad-dark-before-w--1.jpg) / [after](batch-14/r36-b04-ipad-dark-after-w--1.jpg)
  - Walking, right · PC [before](batch-14/r36-b04-pc-light-before-w-1.jpg) / [after](batch-14/r36-b04-pc-light-after-w-1.jpg) · iPad [before](batch-14/r36-b04-ipad-dark-before-w-1.jpg) / [after](batch-14/r36-b04-ipad-dark-after-w-1.jpg)

## Triangle counts

Counts are whole main-camera `renderer.info.render.triangles` at each view. With the new ranges enabled and then disabled, each fixed view produced identical WebGL pixels at the same frozen camera pose. The existing camera hook restores full draw ranges after drawing, so shadow passes and later cameras start with the whole mesh. Both indoor rooms were tested facing the props again. The kit static mesh count was 2,153 → 2,153 across all 29 tracked groups, including Market 10, Fire Station 9, Pizzeria 10, beach 121 and town 626.

| View | PC before → after | iPad before → after | Pictures |
| --- | ---: | ---: | --- |
| Fire Station exit | 3,320 → 596 | 3,320 → 596 | PC [before](batch-14/r36-a01-fire-pc-light-before.jpg) / [after](batch-14/r36-a01-fire-pc-light-after.jpg) · iPad [before](batch-14/r36-a01-fire-ipad-dark-before.jpg) / [after](batch-14/r36-a01-fire-ipad-dark-after.jpg) |
| Fire Station reverse | 4,080 → 3,620 | 3,388 → 2,480 | PC [before](batch-14/r36-a01-fire-pc-light-before-turn.jpg) / [after](batch-14/r36-a01-fire-pc-light-after-turn.jpg) · iPad [before](batch-14/r36-a01-fire-ipad-dark-before-turn.jpg) / [after](batch-14/r36-a01-fire-ipad-dark-after-turn.jpg) |
| Pizzeria exit | 4,420 → 596 | 4,420 → 596 | PC [before](batch-14/r36-a01-pizza-pc-light-before.jpg) / [after](batch-14/r36-a01-pizza-pc-light-after.jpg) · iPad [before](batch-14/r36-a01-pizza-ipad-dark-before.jpg) / [after](batch-14/r36-a01-pizza-ipad-dark-after.jpg) |
| Pizzeria reverse | 5,662 → 5,518 | 5,650 → 4,714 | PC [before](batch-14/r36-a01-pizza-pc-light-before-turn.jpg) / [after](batch-14/r36-a01-pizza-pc-light-after-turn.jpg) · iPad [before](batch-14/r36-a01-pizza-ipad-dark-before-turn.jpg) / [after](batch-14/r36-a01-pizza-ipad-dark-after-turn.jpg) |
| Flower Corner facing the Christmas tree | 298,955 → 294,995 | 284,843 → 279,623 | PC [before](batch-14/r7-a01-pc-light-before.jpg) / [after](batch-14/r7-a01-pc-light-after.jpg) · iPad [before](batch-14/r7-a01-ipad-dark-before.jpg) / [after](batch-14/r7-a01-ipad-dark-after.jpg) |
| Flower Corner facing away | 437,301 → 432,427 | 408,880 → 403,674 | PC [before](batch-14/r7-a01-pc-light-before-away.jpg) / [after](batch-14/r7-a01-pc-light-after-away.jpg) · iPad [before](batch-14/r7-a01-ipad-dark-before-away.jpg) / [after](batch-14/r7-a01-ipad-dark-after-away.jpg) |
| Camp from (−23.10, 6.10) | 35,520 → 22,540 | 35,526 → 19,044 | PC [before](batch-14/r24-a01-pc-light-before-tent.jpg) / [after](batch-14/r24-a01-pc-light-after-tent.jpg) · iPad [before](batch-14/r24-a01-ipad-dark-before-tent.jpg) / [after](batch-14/r24-a01-ipad-dark-after-tent.jpg) |
| Camp from (−23.40, 6.00) | 35,520 → 19,038 | 35,526 → 19,020 | PC [before](batch-14/r24-a01-pc-light-before-tent-close.jpg) / [after](batch-14/r24-a01-pc-light-after-tent-close.jpg) · iPad [before](batch-14/r24-a01-ipad-dark-before-tent-close.jpg) / [after](batch-14/r24-a01-ipad-dark-after-tent-close.jpg) |

The tyre geometry update itself also removes 112 Fire Station prop triangles. The full draw controls after that change were 3,208 at the Fire Station exit and 4,420 at the Pizzeria exit, so the new ranges account for 2,612 and 3,824 of the respective exit savings.

## Stair climb timing

Same home stairs to floor 2, six positions per climb. These are maximum wall-clock times for camera update and render submission in Chromium with software WebGL. Absolute cold times reflect this environment. Program counts are the number added on the first rendered sample of each climb.

| Profile | Base first / second climb | Fixed first / second climb | Programs on first / second, before → after | Pictures |
| --- | ---: | ---: | ---: | --- |
| PC | 5,257.6 / 4,337.3 ms | 5,343.4 / 10.4 ms | 11 / 8 → 11 / 0 | First PC [before](batch-14/stairs-pc-light-before-climb-1.jpg) / [after](batch-14/stairs-pc-light-after-climb-1.jpg) · Second PC [before](batch-14/stairs-pc-light-before-climb-2.jpg) / [after](batch-14/stairs-pc-light-after-climb-2.jpg) |
| iPad | 5,582.6 / 4,423.2 ms | 5,249.4 / 16.4 ms | 11 / 8 → 11 / 0 | First iPad [before](batch-14/stairs-ipad-dark-before-climb-1.jpg) / [after](batch-14/stairs-ipad-dark-after-climb-1.jpg) · Second iPad [before](batch-14/stairs-ipad-dark-before-climb-2.jpg) / [after](batch-14/stairs-ipad-dark-after-climb-2.jpg) |

The cold climb still compiles the shaders. The second climb reuses the programs and stays below 50 ms in both profiles.

## Skipped

- **Market shelf split.** The extra eight pieces saved about 2,000 triangles in the east aisle and 3,000 in the middle after the existing draw-range fix. The exit showed no improvement. The shipped Market stays at 10 pieces.

  | Spot | PC 10 pieces → 18-piece trial | iPad 10 pieces → 18-piece trial | Pictures |
  | --- | ---: | ---: | --- |
  | Exit | 636 → 636 | 624 → 636 | PC [before](batch-14/market-pc-light-before-exit.jpg) / [trial](batch-14/market-pc-light-trial-exit.jpg) · iPad [before](batch-14/market-ipad-dark-before-exit.jpg) / [trial](batch-14/market-ipad-dark-trial-exit.jpg) |
  | East aisle | 14,814 → 12,810 | 14,802 → 12,810 | PC [before](batch-14/market-pc-light-before-east.jpg) / [trial](batch-14/market-pc-light-trial-east.jpg) · iPad [before](batch-14/market-ipad-dark-before-east.jpg) / [trial](batch-14/market-ipad-dark-trial-east.jpg) |
  | Middle | 32,338 → 29,362 | 32,326 → 29,350 | PC [before](batch-14/market-pc-light-before-middle.jpg) / [trial](batch-14/market-pc-light-trial-middle.jpg) · iPad [before](batch-14/market-ipad-dark-before-middle.jpg) / [trial](batch-14/market-ipad-dark-trial-middle.jpg) |

- **r20 A01 farm.** The offscreen cost comes from copies within instanced meshes. The existing draw-range optimization changes triangles within each copy. Skipping individual trees would require reorganizing the instances or adding batches. PC [before](batch-14/r20-a01-pc-light-before-stables.jpg) / [after](batch-14/r20-a01-pc-light-after-stables.jpg) · iPad [before](batch-14/r20-a01-ipad-dark-before-stables.jpg) / [after](batch-14/r20-a01-ipad-dark-after-stables.jpg).

Checked the changed scripts with `node --check` and the patch with `git diff --check`. The two upstream claw changes are in the base and were used in the test.
