# Hunt fixes batch 4

Chromium proof uses a 1366 × 768 PC viewport with a light browser preference and a 1180 × 820 iPad viewport with touch and a dark browser preference. Test saves use ZZTEST. The baseline is the worker branch after its initial upstream sync, before the batch 4 fixes.

The multiplayer check sent actual game presence records between two local Chromium pages with test identities and no live backend. Both pages showed the guest standing after a sofa move or removal. At the same shared timestamp, all five cows, three pigs and one hen under test had identical positions and headings with different frame steps. On the baseline the feeder and watcher positions differed. Screenshots show the feeder and watcher views and both sides of the visit.

The code review checked each change against its original interaction and state. Seating uses the existing standing update. Feeding adds one optional presence field and derives the route from the town clock and fixed data. The cleanup changes release resources after their last use. I found no unrelated changes in the fix commits.

## Fixes

| Item | Commit | Change | Player proof |
| --- | --- | --- | --- |
| r27 B01 + r18 B02 | [`7f1ffea0`](https://github.com/cute-games/cozy-town/commit/7f1ffea0de758aa1cf6a05ff5a6a1aea517f7446) | Guests stand up when the host moves or puts away their seat. The host sees the standing guest through the existing presence update. | PC LIGHT move guest [Before](batch-04/r27-b01-pc-light-before-move-guest.jpg) / [After](batch-04/r27-b01-pc-light-after-move-guest.jpg) · move host [Before](batch-04/r27-b01-pc-light-before-move-host.jpg) / [After](batch-04/r27-b01-pc-light-after-move-host.jpg) · put away guest [Before](batch-04/r27-b01-pc-light-before-put-away-guest.jpg) / [After](batch-04/r27-b01-pc-light-after-put-away-guest.jpg) · put away host [Before](batch-04/r27-b01-pc-light-before-put-away-host.jpg) / [After](batch-04/r27-b01-pc-light-after-put-away-host.jpg)<br>IPAD DARK move guest [Before](batch-04/r27-b01-ipad-dark-before-move-guest.jpg) / [After](batch-04/r27-b01-ipad-dark-after-move-guest.jpg) · move host [Before](batch-04/r27-b01-ipad-dark-before-move-host.jpg) / [After](batch-04/r27-b01-ipad-dark-after-move-host.jpg) · put away guest [Before](batch-04/r27-b01-ipad-dark-before-put-away-guest.jpg) / [After](batch-04/r27-b01-ipad-dark-after-put-away-guest.jpg) · put away host [Before](batch-04/r27-b01-ipad-dark-before-put-away-host.jpg) / [After](batch-04/r27-b01-ipad-dark-after-put-away-host.jpg) |
| r27 B02 | [`71ea5be6`](https://github.com/cute-games/cozy-town/commit/71ea5be6c1e7f2dd4ddc2590910ed4a7fb691fee) | Friends see cows, pigs and hens approach food on the same shared clock. Existing sheep routing and older-client presence remain compatible. | PC LIGHT cow feeder [Before](batch-04/r27-b02-pc-light-before-cow-feeder.jpg) / [After](batch-04/r27-b02-pc-light-after-cow-feeder.jpg) · cow watcher [Before](batch-04/r27-b02-pc-light-before-cow-watcher.jpg) / [After](batch-04/r27-b02-pc-light-after-cow-watcher.jpg) · pig feeder [Before](batch-04/r27-b02-pc-light-before-pig-feeder.jpg) / [After](batch-04/r27-b02-pc-light-after-pig-feeder.jpg) · pig watcher [Before](batch-04/r27-b02-pc-light-before-pig-watcher.jpg) / [After](batch-04/r27-b02-pc-light-after-pig-watcher.jpg) · hen feeder [Before](batch-04/r27-b02-pc-light-before-hen-feeder.jpg) / [After](batch-04/r27-b02-pc-light-after-hen-feeder.jpg) · hen watcher [Before](batch-04/r27-b02-pc-light-before-hen-watcher.jpg) / [After](batch-04/r27-b02-pc-light-after-hen-watcher.jpg)<br>IPAD DARK cow feeder [Before](batch-04/r27-b02-ipad-dark-before-cow-feeder.jpg) / [After](batch-04/r27-b02-ipad-dark-after-cow-feeder.jpg) · cow watcher [Before](batch-04/r27-b02-ipad-dark-before-cow-watcher.jpg) / [After](batch-04/r27-b02-ipad-dark-after-cow-watcher.jpg) · pig feeder [Before](batch-04/r27-b02-ipad-dark-before-pig-feeder.jpg) / [After](batch-04/r27-b02-ipad-dark-after-pig-feeder.jpg) · pig watcher [Before](batch-04/r27-b02-ipad-dark-before-pig-watcher.jpg) / [After](batch-04/r27-b02-ipad-dark-after-pig-watcher.jpg) · hen feeder [Before](batch-04/r27-b02-ipad-dark-before-hen-feeder.jpg) / [After](batch-04/r27-b02-ipad-dark-after-hen-feeder.jpg) · hen watcher [Before](batch-04/r27-b02-ipad-dark-before-hen-watcher.jpg) / [After](batch-04/r27-b02-ipad-dark-after-hen-watcher.jpg) |
| r03 A05 | [`df59b1ac`](https://github.com/cute-games/cozy-town/commit/df59b1acbf703dce8a826c53bd9b4032e94e43bb) | Photo client label textures are released when the clients leave or the group is cleared. | PC LIGHT [Before](batch-04/r03-a05-pc-light-before.jpg) / [After](batch-04/r03-a05-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r03-a05-ipad-dark-before.jpg) / [After](batch-04/r03-a05-ipad-dark-after.jpg) |
| r04 A01 | [`d7bd437b`](https://github.com/cute-games/cozy-town/commit/d7bd437bf8b142493e5eed4650a70a0f37250ef3) | Changing or clearing a garden badge releases the old badge texture. | PC LIGHT [Before](batch-04/r04-a01-pc-light-before.jpg) / [After](batch-04/r04-a01-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r04-a01-ipad-dark-before.jpg) / [After](batch-04/r04-a01-ipad-dark-after.jpg) |
| r07 A02 | [`db474285`](https://github.com/cute-games/cozy-town/commit/db47428561ae6f51e34c57809090c8736acd1988) | The VIP name tag and door plate are released when the delivery scene closes. | PC LIGHT [Before](batch-04/r07-a02-pc-light-before.jpg) / [After](batch-04/r07-a02-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r07-a02-ipad-dark-before.jpg) / [After](batch-04/r07-a02-ipad-dark-after.jpg) |
| r08 A02 | [`5c8d1e45`](https://github.com/cute-games/cozy-town/commit/5c8d1e45f8ebb5e905a4051cc5283a9cb10af8ad) | Finishing a dance releases the temporary player dancer. | PC LIGHT [Before](batch-04/r08-a02-pc-light-before.jpg) / [After](batch-04/r08-a02-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r08-a02-ipad-dark-before.jpg) / [After](batch-04/r08-a02-ipad-dark-after.jpg) |
| r10 A01 | [`1852d918`](https://github.com/cute-games/cozy-town/commit/1852d91898830523ff64eb18048b02625870748e) | The classroom scold bubble releases its texture after fading. | PC LIGHT [Before](batch-04/r10-a01-pc-light-before.jpg) / [After](batch-04/r10-a01-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r10-a01-ipad-dark-before.jpg) / [After](batch-04/r10-a01-ipad-dark-after.jpg) |
| r10 A02 | [`c45b2575`](https://github.com/cute-games/cozy-town/commit/c45b25755777e01cbe78ce84bc184d6fd6d1707c) | The salon wish portrait keeps its picture and frees the model used to draw it. | PC LIGHT [Before](batch-04/r10-a02-pc-light-before.jpg) / [After](batch-04/r10-a02-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r10-a02-ipad-dark-before.jpg) / [After](batch-04/r10-a02-ipad-dark-after.jpg) |
| r11 A01 | [`a422f209`](https://github.com/cute-games/cozy-town/commit/a422f20988dc149d7c8bd727d9d53f95d71923ef) | Picking up litter and refreshing the town’s litter release the old meshes and sparkle textures. | PC LIGHT [Before](batch-04/r11-a01-pc-light-before.jpg) / [After](batch-04/r11-a01-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r11-a01-ipad-dark-before.jpg) / [After](batch-04/r11-a01-ipad-dark-after.jpg) |

## Renderer memory

Each scenario records a warmed baseline then one sample after each of ten repeats. The pairs below are the net changes in active geometries and textures. The [CSV](batch-04/renderer-memory.csv) lists every sample.

| Item | PC before | PC after | iPad before | iPad after |
| --- | ---: | ---: | ---: | ---: |
| R03 A05 | +0 / +20 | +0 / +0 | +0 / +20 | +0 / +0 |
| R04 A01 | +0 / +20 | +0 / +0 | +0 / +20 | +0 / +0 |
| R07 A02 | +0 / +20 | +0 / +0 | +0 / +20 | +0 / +0 |
| R08 A02 | +120 / +0 | +0 / +0 | +120 / +0 | +0 / +0 |
| R10 A01 | +0 / +10 | +0 / +0 | +0 / +10 | +0 / +0 |
| R10 A02 | +280 / +0 | +0 / +0 | +260 / +0 | +0 / +0 |
| R11 A01 | +110 / +20 | +0 / +0 | +80 / +10 | +0 / +0 |
| R02 A02 | +0 / +0 | +0 / +0 | +0 / +0 | +0 / +0 |
| R09 A01 | +0 / +0 | +0 / +0 | +0 / +0 | +0 / +0 |
| R09 A02 | +0 / +0 | +0 / +0 | +0 / +0 | +0 / +0 |

## Skipped

| Item | Reason | Player proof |
| --- | --- | --- |
| r02 A02 | Batch 3 already frees homework paper on individual removal and classroom cleanup (`01691154`). Counts stayed flat. | PC LIGHT [Before](batch-04/r02-a02-pc-light-before.jpg) / [After](batch-04/r02-a02-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r02-a02-ipad-dark-before.jpg) / [After](batch-04/r02-a02-ipad-dark-after.jpg) |
| r09 A01 | Batch 3 already frees the old selection marker (`3080153f`). Counts stayed flat. | PC LIGHT [Before](batch-04/r09-a01-pc-light-before.jpg) / [After](batch-04/r09-a01-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r09-a01-ipad-dark-before.jpg) / [After](batch-04/r09-a01-ipad-dark-after.jpg) |
| r09 A02 | Batch 3 already frees the reviewer mesh on exit (`3080153f`). Counts stayed flat. | PC LIGHT [Before](batch-04/r09-a02-pc-light-before.jpg) / [After](batch-04/r09-a02-pc-light-after.jpg)<br>IPAD DARK [Before](batch-04/r09-a02-ipad-dark-before.jpg) / [After](batch-04/r09-a02-ipad-dark-after.jpg) |
| r27 C01 | Claude is handling the vet slot race. | |
