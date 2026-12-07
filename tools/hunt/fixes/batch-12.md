# Batch 12 fixes

Base `549f441` merges upstream `ad0a3be` (build `2026120617`). The joined game grew from 3,120,765 to 3,120,885 bytes (+120). Bytes measure the net game source changes.

Triangles are the total from `renderer.info.render.triangles` at each fixed camera position in Playwright Chromium with local ZZTEST saves. PC light is 1366×768 at noon. iPad dark is 1180×820 at 19:00. Controls face into the rooms.

| Item | Commit | Fix | Net bytes |
| --- | --- | --- | ---: |
| r23/r33 A01 | `4cb5483` | Cull offscreen Market shelves and displays within the existing baked meshes. | +46 |
| r27 A02 | `e37ab39` | Cull offscreen furniture at the Café, Bakery, and Ice Cream Shop. | +27 |
| r27 A01 | `a005bf0` | Cull offscreen vet furniture using each floor’s existing bake. | +9 |
| r28/r32 A01 | `91dd86e` | Cull offscreen Toy Store and Salon fixtures. The train, claw and Salon customer keep their own rendering. | +18 |
| r31 A01 | `7e07a78` | Cull offscreen spans of the club bake from the darts lane. | +11 |
| r24 A02 | `5a94fa0` | Cull offscreen spans of the existing Pet Shop shell. | +9 |

## Triangles and pictures

| Item | View | PC light triangles | iPad dark triangles | PC light | iPad dark |
| --- | --- | ---: | ---: | --- | --- |
| r23/r33 A01 | Market exit | 32,444 → 636 | 32,432 → 624 | [before](batch-12/r23-a01-market-exit-pc-light-before.jpg) / [after](batch-12/r23-a01-market-exit-pc-light-after.jpg) | [before](batch-12/r23-a01-market-exit-ipad-dark-before.jpg) / [after](batch-12/r23-a01-market-exit-ipad-dark-after.jpg) |
| r23/r33 A01 | Market east aisle | 33,394 → 14,814 | 33,382 → 14,802 | [before](batch-12/r23-a01-market-east-pc-light-before.jpg) / [after](batch-12/r23-a01-market-east-pc-light-after.jpg) | [before](batch-12/r23-a01-market-east-ipad-dark-before.jpg) / [after](batch-12/r23-a01-market-east-ipad-dark-after.jpg) |
| r23/r33 A01 | Market counter | 32,434 → 32,338 | 32,422 → 32,326 | [before](batch-12/r23-a01-market-counter-pc-light-before.jpg) / [after](batch-12/r23-a01-market-counter-pc-light-after.jpg) | [before](batch-12/r23-a01-market-counter-ipad-dark-before.jpg) / [after](batch-12/r23-a01-market-counter-ipad-dark-after.jpg) |
| r27 A02 | Café exit | 12,540 → 828 | 12,528 → 816 | [before](batch-12/r27-a02-cafe-exit-pc-light-before.jpg) / [after](batch-12/r27-a02-cafe-exit-pc-light-after.jpg) | [before](batch-12/r27-a02-cafe-exit-ipad-dark-before.jpg) / [after](batch-12/r27-a02-cafe-exit-ipad-dark-after.jpg) |
| r27 A02 | Bakery exit | 6,408 → 468 | 6,396 → 456 | [before](batch-12/r27-a02-bakery-exit-pc-light-before.jpg) / [after](batch-12/r27-a02-bakery-exit-pc-light-after.jpg) | [before](batch-12/r27-a02-bakery-exit-ipad-dark-before.jpg) / [after](batch-12/r27-a02-bakery-exit-ipad-dark-after.jpg) |
| r27 A02 | Ice Cream exit | 4,940 → 468 | 4,928 → 456 | [before](batch-12/r27-a02-icecream-exit-pc-light-before.jpg) / [after](batch-12/r27-a02-icecream-exit-pc-light-after.jpg) | [before](batch-12/r27-a02-icecream-exit-ipad-dark-before.jpg) / [after](batch-12/r27-a02-icecream-exit-ipad-dark-after.jpg) |
| r27 A02 | Café counter | 13,588 → 10,540 | 13,576 → 10,528 | [before](batch-12/r27-a02-cafe-counter-pc-light-before.jpg) / [after](batch-12/r27-a02-cafe-counter-pc-light-after.jpg) | [before](batch-12/r27-a02-cafe-counter-ipad-dark-before.jpg) / [after](batch-12/r27-a02-cafe-counter-ipad-dark-after.jpg) |
| r27 A01 | Vet lobby exit | 13,274 → 1,796 | 13,274 → 1,796 | [before](batch-12/r27-a01-vet-lobby-pc-light-before.jpg) / [after](batch-12/r27-a01-vet-lobby-pc-light-after.jpg) | [before](batch-12/r27-a01-vet-lobby-ipad-dark-before.jpg) / [after](batch-12/r27-a01-vet-lobby-ipad-dark-after.jpg) |
| r27 A01 | Vet upstairs landing | 12,622 → 6,990 | 8,778 → 1,562 | [before](batch-12/r27-a01-vet-upper-pc-light-before.jpg) / [after](batch-12/r27-a01-vet-upper-pc-light-after.jpg) | [before](batch-12/r27-a01-vet-upper-ipad-dark-before.jpg) / [after](batch-12/r27-a01-vet-upper-ipad-dark-after.jpg) |
| r27 A01 | Vet counter | 16,094 → 15,430 | 16,080 → 11,896 | [before](batch-12/r27-a01-vet-counter-pc-light-before.jpg) / [after](batch-12/r27-a01-vet-counter-pc-light-after.jpg) | [before](batch-12/r27-a01-vet-counter-ipad-dark-before.jpg) / [after](batch-12/r27-a01-vet-counter-ipad-dark-after.jpg) |
| r28/r32 A01 | Toy Store exit | 16,576 → 468 | 16,564 → 456 | [before](batch-12/r28-a01-toys-exit-pc-light-before.jpg) / [after](batch-12/r28-a01-toys-exit-pc-light-after.jpg) | [before](batch-12/r28-a01-toys-exit-ipad-dark-before.jpg) / [after](batch-12/r28-a01-toys-exit-ipad-dark-after.jpg) |
| r28/r32 A01 | Salon exit | 4,532 → 892 | 4,532 → 892 | [before](batch-12/r28-a01-salon-exit-pc-light-before.jpg) / [after](batch-12/r28-a01-salon-exit-pc-light-after.jpg) | [before](batch-12/r28-a01-salon-exit-ipad-dark-before.jpg) / [after](batch-12/r28-a01-salon-exit-ipad-dark-after.jpg) |
| r28/r32 A01 | Toy displays | 24,772 → 24,784 | 21,102 → 20,658 | [before](batch-12/r28-a01-toys-displays-pc-light-before.jpg) / [after](batch-12/r28-a01-toys-displays-pc-light-after.jpg) | [before](batch-12/r28-a01-toys-displays-ipad-dark-before.jpg) / [after](batch-12/r28-a01-toys-displays-ipad-dark-after.jpg) |
| r28/r32 A01 | Salon mirrors | 5,266 → 5,182 | 5,254 → 4,946 | [before](batch-12/r28-a01-salon-mirrors-pc-light-before.jpg) / [after](batch-12/r28-a01-salon-mirrors-pc-light-after.jpg) | [before](batch-12/r28-a01-salon-mirrors-ipad-dark-before.jpg) / [after](batch-12/r28-a01-salon-mirrors-ipad-dark-after.jpg) |
| r31 A01 | Darts lane toward the board | 21,244 → 2,392 | 21,232 → 2,380 | [before](batch-12/r31-a01-darts-board-pc-light-before.jpg) / [after](batch-12/r31-a01-darts-board-pc-light-after.jpg) | [before](batch-12/r31-a01-darts-board-ipad-dark-before.jpg) / [after](batch-12/r31-a01-darts-board-ipad-dark-after.jpg) |
| r31 A01 | Darts lane side view | 44,046 → 33,246 | 41,330 → 30,074 | [before](batch-12/r31-a01-darts-side-pc-light-before.jpg) / [after](batch-12/r31-a01-darts-side-pc-light-after.jpg) | [before](batch-12/r31-a01-darts-side-ipad-dark-before.jpg) / [after](batch-12/r31-a01-darts-side-ipad-dark-after.jpg) |
| r24 A02 | Pet Shop exit | 41,584 → 20,642 | 41,584 → 20,630 | [before](batch-12/r24-a02-pets-exit-pc-light-before.jpg) / [after](batch-12/r24-a02-pets-exit-pc-light-after.jpg) | [before](batch-12/r24-a02-pets-exit-ipad-dark-before.jpg) / [after](batch-12/r24-a02-pets-exit-ipad-dark-after.jpg) |
| r24 A02 | Pet Shop east aisle | 42,560 → 38,194 | 42,534 → 36,164 | [before](batch-12/r24-a02-pets-east-pc-light-before.jpg) / [after](batch-12/r24-a02-pets-east-pc-light-after.jpg) | [before](batch-12/r24-a02-pets-east-ipad-dark-before.jpg) / [after](batch-12/r24-a02-pets-east-ipad-dark-after.jpg) |
| r24 A02 | Pet Shop interior | 41,736 → 40,280 | 41,724 → 40,268 | [before](batch-12/r24-a02-pets-interior-pc-light-before.jpg) / [after](batch-12/r24-a02-pets-interior-pc-light-after.jpg) | [before](batch-12/r24-a02-pets-interior-ipad-dark-before.jpg) / [after](batch-12/r24-a02-pets-interior-ipad-dark-after.jpg) |

## Rendering checks

- The kit static-count routine used for E1/N40 returned the same inventory for every area, with 29 areas, 2,154 mesh pieces and 1,321,219 triangles on both builds.
- On each profile, eight abrupt camera views in each of ten indoor setups matched pixel for pixel with culling on and with the full ranges forced. The checks included the BackSide outline meshes and a second camera pointing across the room. The Salon mirror panels are static fixtures.
- The active shadow pass always received the full geometry, and the draw ranges reset after each camera. A separate scene verified an offscreen caster with shadows enabled.
- A winter scene checked the snow-coated colour mesh against full drawing. Displaced snow caps and transparent materials keep their original full ranges and geometry order.
- JS syntax checks passed. The full check kit was outside this replay.

## Skipped

| Item | Reason | Proof |
| --- | --- | --- |
| r26 A01 | The reported 168 m town batches span Market Street and Friends Lane. The requested scope was a single room or zone. | [Round 26](https://github.com/cute-games/cozy-town/blob/claude/hunt-codex/tools/hunt/round-26.md) |
| r23 B05 | Already fixed. The watched leg swings sideways. | [Recheck](batch-12/r23-b05-ipad-dark-after.jpg) |
| r23 B06 | Already fixed. The watched sprint step rate was 1.5× walking. | [Recheck](batch-12/r23-b06-ipad-dark-after.jpg) |
| r26 C01 rest | Already fixed. The open iPad phone removed the Calendar badge at Pet Show closing. | [Recheck](batch-12/r26-c01-ipad-dark-after.jpg) |
