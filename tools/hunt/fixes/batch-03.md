# Cozy Town hunt fixes · batch 03

Branch `claude/hunt-codex-fixes` from `origin/claude/hunt-fixes` at `ed6b066074da7b33fca514b143a4d9b9f86270c9` (build `2026120606`).

Playwright Chromium ran the split game with ZZTEST fixtures. PC used 1366×768 in light mode. iPad used 1180×820 with touch emulation in dark mode. The two layout fixes also used an 844×390 sideways iPhone with touch emulation in both themes. The shop proof shows the same open card across closing and opening. The Photos proof takes six pictures and reads back the saved attachments.

| Item | Fix commit | Change | PC light | iPad dark | Sideways iPhone |
| --- | --- | --- | --- | --- | --- |
| r02 B01 | `f6cda81696c14eda67504e0bd64ba73758264f7d` | Moved controls beside the salon customer on a sideways phone so the current hair stays visible. | [before](batch-03/r02-b01-pc-light-before.jpg) / [after](batch-03/r02-b01-pc-light-after.jpg) | [before](batch-03/r02-b01-ipad-dark-before.jpg) / [after](batch-03/r02-b01-ipad-dark-after.jpg) | Light [before](batch-03/r02-b01-iphone-light-before.jpg) / [after](batch-03/r02-b01-iphone-light-after.jpg)<br>Dark [before](batch-03/r02-b01-iphone-dark-before.jpg) / [after](batch-03/r02-b01-iphone-dark-after.jpg) |
| r02 A01 | `a6904465858c81d3f1653b0213baeb3d48d605cd` | Released retired customer meshes after dye changes and when the customer leaves. | [before](batch-03/r02-a01-pc-light-before.jpg) / [after](batch-03/r02-a01-pc-light-after.jpg) | [before](batch-03/r02-a01-ipad-dark-before.jpg) / [after](batch-03/r02-a01-ipad-dark-after.jpg) | — |
| r03 B01 | `fdc3baddb909ff3f385df4c4e998f4d2f331f6c6` | Moved Dress up controls beside the pet on a sideways phone and kept the head in view as the pet moves. | [before](batch-03/r03-b01-pc-light-before.jpg) / [after](batch-03/r03-b01-pc-light-after.jpg) | [before](batch-03/r03-b01-ipad-dark-before.jpg) / [after](batch-03/r03-b01-ipad-dark-after.jpg) | Light [before](batch-03/r03-b01-iphone-light-before.jpg) / [after](batch-03/r03-b01-iphone-light-after.jpg)<br>Dark [before](batch-03/r03-b01-iphone-dark-before.jpg) / [after](batch-03/r03-b01-iphone-dark-after.jpg) |
| r03 A01 | `1b4e2383b8d34b6b4a1142848bded03c7c6f9688` | Swaps the changed outfit slot in place and releases its old shapes. The pet body stays in the scene. | [before](batch-03/r03-a01-pc-light-before.jpg) / [after](batch-03/r03-a01-pc-light-after.jpg) | [before](batch-03/r03-a01-ipad-dark-before.jpg) / [after](batch-03/r03-a01-ipad-dark-after.jpg) | — |
| r03 A02 | `ffabf4231a796de20b1b8e0e7f38be378eff6bfc` | Updates guest lights on their current meshes using the existing house snapshot. Releases retired furniture when the layout changes. | [before](batch-03/r03-a02-pc-light-before.jpg) / [after](batch-03/r03-a02-pc-light-after.jpg)<br>Lamp off [before](batch-03/r03-a02-pc-light-before-off.jpg) / [after](batch-03/r03-a02-pc-light-after-off.jpg) | [before](batch-03/r03-a02-ipad-dark-before.jpg) / [after](batch-03/r03-a02-ipad-dark-after.jpg)<br>Lamp off [before](batch-03/r03-a02-ipad-dark-before-off.jpg) / [after](batch-03/r03-a02-ipad-dark-after-off.jpg) | — |
| r05 A01 | `0169115460c1cd50ff70c4d2f23793c3baaeb14f` | Released students, name tags, paper planes and homework papers when they leave the classroom. | [before](batch-03/r05-a01-pc-light-before.jpg) / [after](batch-03/r05-a01-pc-light-after.jpg) | [before](batch-03/r05-a01-ipad-dark-before.jpg) / [after](batch-03/r05-a01-ipad-dark-after.jpg) | — |
| r05 A02 | `3080153f5e1cd3a442fb8159256eeab485c964d2` | Released retired client furniture, selection markers and the review model. Cancel still restores the original furniture position. | [before](batch-03/r05-a02-pc-light-before.jpg) / [after](batch-03/r05-a02-pc-light-after.jpg) | [before](batch-03/r05-a02-ipad-dark-before.jpg) / [after](batch-03/r05-a02-ipad-dark-after.jpg) | — |
| r05 A03 | `92d0f369733c89d4cfbd255767be49fde961f0cc` | Released the old Pet Show rivals and their name textures when the next roster replaces them. | [before](batch-03/r05-a03-pc-light-before.jpg) / [after](batch-03/r05-a03-pc-light-after.jpg) | [before](batch-03/r05-a03-ipad-dark-before.jpg) / [after](batch-03/r05-a03-ipad-dark-after.jpg) | — |
| r06 A01 | `e6decfd91ba3a022371ddb90c02afd59142ab081` | Released the 3D models used to draw Home shop thumbnails. The thumbnail images stay cached. | [before](batch-03/r06-a01-pc-light-before.jpg) / [after](batch-03/r06-a01-pc-light-after.jpg) | [before](batch-03/r06-a01-ipad-dark-before.jpg) / [after](batch-03/r06-a01-ipad-dark-after.jpg) | — |
| r08 A01 | `950295e21e42b16b55ea9913786900333f1bca2f` | Released each retired mirror preview while keeping the name tag on the current model. | [before](batch-03/r08-a01-pc-light-before.jpg) / [after](batch-03/r08-a01-pc-light-after.jpg) | [before](batch-03/r08-a01-ipad-dark-before.jpg) / [after](batch-03/r08-a01-ipad-dark-after.jpg) | — |
| r12 B01 | `a968eeef879dfdd6a05c5557601e86f39df978dc` | The same open shop card shows or hides its closed notice as the clock crosses business hours. | [before](batch-03/r12-b01-pc-light-before.jpg) / [after](batch-03/r12-b01-pc-light-after.jpg)<br>Reopens [before](batch-03/r12-b01-pc-light-before-opens.jpg) / [after](batch-03/r12-b01-pc-light-after-opens.jpg) | [before](batch-03/r12-b01-ipad-dark-before.jpg) / [after](batch-03/r12-b01-ipad-dark-after.jpg)<br>Reopens [before](batch-03/r12-b01-ipad-dark-before-opens.jpg) / [after](batch-03/r12-b01-ipad-dark-after-opens.jpg) | — |
| r13 B01 | `6fc41ffe4ad2dc4a91d5d819377ac3269dc4e576` | Kept photos attached to the messages still in Photos chat. The fifth and sixth captures no longer replace earlier pictures with a camera icon. | [before](batch-03/r13-b01-pc-light-before.jpg) / [after](batch-03/r13-b01-pc-light-after.jpg) | [before](batch-03/r13-b01-ipad-dark-before.jpg) / [after](batch-03/r13-b01-ipad-dark-after.jpg) | — |

## Renderer memory

Each measurement uses `renderer.info.memory.geometries` and `renderer.info.memory.textures` after rendering. Sample zero is the warm baseline. The ten repeats render the changed state before returning to the sampled state, so a two-dye, two-hat or on/off cycle ends with the same model or light state every time. The thumbnail test renders ten uncached items after warming the offscreen render target. Each column gives the change in geometries / textures from sample zero to sample ten. All 11 samples stayed flat after each fix. [Full per-repeat readings](batch-03/renderer-memory.csv)

| Item | PC before | PC after | iPad before | iPad after |
| --- | --- | --- | --- | --- |
| r02 A01 | +840 / +0 | +0 / +0 | +840 / +0 | +0 / +0 |
| r03 A01 | +570 / +0 | +0 / +0 | +570 / +0 | +0 / +0 |
| r03 A02 | +750 / +0 | +0 / +0 | +750 / +0 | +0 / +0 |
| r05 A01 | +768 / +60 | +0 / +0 | +780 / +60 | +0 / +0 |
| r05 A02 | +70 / +0 | +0 / +0 | +70 / +0 | +0 / +0 |
| r05 A03 | +1130 / +30 | +0 / +0 | +1130 / +30 | +0 / +0 |
| r06 A01 | +101 / +0 | +0 / +0 | +101 / +0 | +0 / +0 |
| r08 A01 | +800 / +0 | +0 / +0 | +800 / +0 | +0 / +0 |

## Skipped

None.

## Scope check

The full before/after Chromium scenarios completed without page errors. I reviewed the diffs and the player views for unrelated changes. The Photos chat uses its existing 40-message history. Pictures discarded by a previous version remain camera icons. The build stamp, asset hashes, dance-test, save format and presence format are untouched. Full kit and live-room checks are still pending.
