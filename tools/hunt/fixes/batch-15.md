# Batch 15

Base `e88c5d53`, build 2026120622. The worker merge used the upstream tree, including upstream’s stair code. Played local ZZTEST saves in Chromium at 1366×768 PC light, 1180×820 touch iPad dark and 844×390 landscape iPhone dark. Watcher tests replayed presence through the normal peer update.

| Item | Commit | Net bytes | Fix |
| --- | --- | ---: | --- |
| r37 B01 | `06d0c5a1` | +18 | Town pets keep their own ground height while their owners jump. |
| r37 B02 | `04c418e9` | +70 | The Easy sign and post sit beside the approach, with the sign angled toward both the gate and pad. |
| r34 A01 | `ac01a37c` | +274 | Use occupied bounds to skip entire farm instance draws outside the active camera. |
| r18 A02 | `42c033ea` | +66 | Skip world submission at full fade opacity and draw through partial opacity on either edge. |

Joined game net **+428 bytes**. City meshes stayed at **626**, including the same **9 farm instance meshes**.

## Player proof

- **Dog at the first stump and later Easy platform.** Watcher heights changed from 0.65 and 1.35 m to 0 m, at the same owner heights. The Pet Shop upper-floor control stayed at 3.30 m and the vet-table control stayed at 0.54 m.
  - First stump · PC [before](batch-15/r37-b01-pc-light-before-1.jpg) / [after](batch-15/r37-b01-pc-light-after-1.jpg) · iPad [before](batch-15/r37-b01-ipad-dark-before-1.jpg) / [after](batch-15/r37-b01-ipad-dark-after-1.jpg)
  - Later platform · PC [before](batch-15/r37-b01-pc-light-before-2.jpg) / [after](batch-15/r37-b01-pc-light-after-2.jpg) · iPad [before](batch-15/r37-b01-ipad-dark-before-2.jpg) / [after](batch-15/r37-b01-ipad-dark-after-2.jpg)
- **Easy sign.** A grid of 121 rays around the reticle hit the board on 88 rays on PC and iPad and 80 on iPhone at the closest straight approach. The relocated board hit zero on every profile. Looking toward the board from the pad shows the lettering.
  - Gate · PC [before](batch-15/r37-b02-pc-light-before-gate.jpg) / [after](batch-15/r37-b02-pc-light-after-gate.jpg) · iPad [before](batch-15/r37-b02-ipad-dark-before-gate.jpg) / [after](batch-15/r37-b02-ipad-dark-after-gate.jpg) · iPhone [before](batch-15/r37-b02-iphone-dark-before-gate.jpg) / [after](batch-15/r37-b02-iphone-dark-after-gate.jpg)
  - Straight approach · PC [before](batch-15/r37-b02-pc-light-before-line.jpg) / [after](batch-15/r37-b02-pc-light-after-line.jpg) · iPad [before](batch-15/r37-b02-ipad-dark-before-line.jpg) / [after](batch-15/r37-b02-ipad-dark-after-line.jpg) · iPhone [before](batch-15/r37-b02-iphone-dark-before-line.jpg) / [after](batch-15/r37-b02-iphone-dark-after-line.jpg)
  - From the pad · PC [before](batch-15/r37-b02-pc-light-before-pad.jpg) / [after](batch-15/r37-b02-pc-light-after-pad.jpg) · iPad [before](batch-15/r37-b02-ipad-dark-before-pad.jpg) / [after](batch-15/r37-b02-ipad-dark-after-pad.jpg) · iPhone [before](batch-15/r37-b02-iphone-dark-before-pad.jpg) / [after](batch-15/r37-b02-iphone-dark-after-pad.jpg)

## Farm draw proof

Triangle counts are main-camera submissions with farm bounds disabled → enabled in the same frozen scene. The before pictures show the upstream build. Pixel diffs count RGBA pixels in the full WebGL framebuffer with other drawing unchanged. The bounds pass leaves the static farm scenery and its shadows in place.

| View | PC triangles | iPad triangles | Changed pixels, PC / iPad | Pictures |
| --- | ---: | ---: | ---: | --- |
| Tree Park entrance | 100,535 → 67,130 | 93,143 → 59,738 | 0 / 0 | PC [before](batch-15/r34-a01-pc-light-before-park.jpg) / [after](batch-15/r34-a01-pc-light-after-park.jpg) · iPad [before](batch-15/r34-a01-ipad-dark-before-park.jpg) / [after](batch-15/r34-a01-ipad-dark-after-park.jpg) |
| Tree Park landing approach | 84,635 → 51,230 | 81,977 → 48,572 | 0 / 0 | PC [before](batch-15/r34-a01-pc-light-before-landing.jpg) / [after](batch-15/r34-a01-pc-light-after-landing.jpg) · iPad [before](batch-15/r34-a01-ipad-dark-before-landing.jpg) / [after](batch-15/r34-a01-ipad-dark-after-landing.jpg) |
| Playground | 370,252 → 336,847 | 341,677 → 308,272 | 0 / 0 | PC [before](batch-15/r34-a01-pc-light-before-playground.jpg) / [after](batch-15/r34-a01-pc-light-after-playground.jpg) · iPad [before](batch-15/r34-a01-ipad-dark-before-playground.jpg) / [after](batch-15/r34-a01-ipad-dark-after-playground.jpg) |
| Duck Dock approach | 94,623 → 61,218 | 90,467 → 57,062 | 0 / 0 | PC [before](batch-15/r34-a01-pc-light-before-dock-approach.jpg) / [after](batch-15/r34-a01-pc-light-after-dock-approach.jpg) · iPad [before](batch-15/r34-a01-ipad-dark-before-dock-approach.jpg) / [after](batch-15/r34-a01-ipad-dark-after-dock-approach.jpg) |
| Dock toward town control | 820,300 → 820,300 | 753,616 → 753,616 | 0 / 0 | PC [before](batch-15/r34-a01-pc-light-before-dock-town.jpg) / [after](batch-15/r34-a01-pc-light-after-dock-town.jpg) · iPad [before](batch-15/r34-a01-ipad-dark-before-dock-town.jpg) / [after](batch-15/r34-a01-ipad-dark-after-dock-town.jpg) |
| Santa front control | 290,781 → 290,781 | 271,363 → 271,363 | 0 / 0 | PC [before](batch-15/r34-a01-pc-light-before-santa.jpg) / [after](batch-15/r34-a01-pc-light-after-santa.jpg) · iPad [before](batch-15/r34-a01-ipad-dark-before-santa.jpg) / [after](batch-15/r34-a01-ipad-dark-after-santa.jpg) |
| Santa side control | 326,870 → 321,854 | 306,932 → 299,468 | 0 / 0 | PC [before](batch-15/r34-a01-pc-light-before-santa-side.jpg) / [after](batch-15/r34-a01-pc-light-after-santa-side.jpg) · iPad [before](batch-15/r34-a01-ipad-dark-before-santa-side.jpg) / [after](batch-15/r34-a01-ipad-dark-after-santa-side.jpg) |
| Stables control | 93,043 → 85,894 | 85,119 → 77,970 | 0 / 0 | PC [before](batch-15/r34-a01-pc-light-before-stables.jpg) / [after](batch-15/r34-a01-pc-light-after-stables.jpg) · iPad [before](batch-15/r34-a01-ipad-dark-before-stables.jpg) / [after](batch-15/r34-a01-ipad-dark-after-stables.jpg) |

## Fade proof

The old bus-specific cover guard was already in place. This check exercised the regular fade path with the same camera at partial fade-in, full opacity and partial reveal. The two fully covered screenshots were pixel-identical before and after on each profile. The partial edges kept rendering. Their triangle reduction comes from farm culling.

| Fade opacity | PC triangles, before → after | iPad triangles, before → after | Pictures |
| --- | ---: | ---: | --- |
| 0.60 | 482,433 → 463,644 | 470,277 → 436,872 | PC [before](batch-15/r18-a02-pc-light-before-edge.jpg) / [after](batch-15/r18-a02-pc-light-after-edge.jpg) · iPad [before](batch-15/r18-a02-ipad-dark-before-edge.jpg) / [after](batch-15/r18-a02-ipad-dark-after-edge.jpg) |
| 1.00 | 482,433 → 0 | 470,277 → 0 | PC [before](batch-15/r18-a02-pc-light-before-covered.jpg) / [after](batch-15/r18-a02-pc-light-after-covered.jpg) · iPad [before](batch-15/r18-a02-ipad-dark-before-covered.jpg) / [after](batch-15/r18-a02-ipad-dark-after-covered.jpg) |
| 0.40 | 482,433 → 463,644 | 470,277 → 436,872 | PC [before](batch-15/r18-a02-pc-light-before-reveal.jpg) / [after](batch-15/r18-a02-pc-light-after-reveal.jpg) · iPad [before](batch-15/r18-a02-ipad-dark-before-reveal.jpg) / [after](batch-15/r18-a02-ipad-dark-after-reveal.jpg) |

## Skipped · r23 A02 distant scenery

Upstream already uses draw-range culling on both distant meshes. The tighter-span trial saved zero additional triangles at either reported crossing, so the existing cull stays.

- **West crossing.** Upstream culling alone already gives 316,245 → 289,773 PC triangles and 298,229 → 271,757 iPad triangles, with 0 / 0 changed pixels. The tighter-span trial culled 26,472 PC triangles versus the existing 26,472. PC [before](batch-15/r23-a02-pc-light-before-west-cross.jpg) / [after](batch-15/r23-a02-pc-light-after-west-cross.jpg) · iPad [before](batch-15/r23-a02-ipad-dark-before-west-cross.jpg) / [after](batch-15/r23-a02-ipad-dark-after-west-cross.jpg).
- **East crossing.** Upstream culling alone already gives 483,724 → 481,132 PC triangles and 432,710 → 430,118 iPad triangles, with 0 / 0 changed pixels. The tighter-span trial culled 2,592 PC triangles versus the existing 2,592. PC [before](batch-15/r23-a02-pc-light-before-east-cross.jpg) / [after](batch-15/r23-a02-pc-light-after-east-cross.jpg) · iPad [before](batch-15/r23-a02-ipad-dark-before-east-cross.jpg) / [after](batch-15/r23-a02-ipad-dark-after-east-cross.jpg).

JavaScript syntax and Git whitespace checks passed.
