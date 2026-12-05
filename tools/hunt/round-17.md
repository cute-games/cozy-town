# Cozy Town bug hunt · Round 17

Tested `claude/hunt-fixes` at [`020cd0a`](https://github.com/cute-games/cozy-town/commit/020cd0aeb3bf95b1433c25adc0246df81181f2dc), build **2026120514**. At fetch, `origin/main` was `717c27b` (2026120512). Served the tested checkout locally with Python HTTP. Inspected with Chromium through Playwright on PC **1366×768** with keyboard and mouse, iPad **1180×820** with touch, and landscape iPhone **844×390** with touch. Covered light and dark themes, winter day and night, and snow. Two isolated browser profiles used a local multiplayer relay.

Severity **1** is a cosmetic or low-impact problem, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss. Shortcuts staged position, clock, saves and specific Mafia phases for reproduction. Clicks, touch, course movement, shopping, care actions and scores ran through the game.

## Fix rechecks

| Earlier ID | Result | What I checked | Screenshots |
| --- | --- | --- | --- |
| R13 C01 | **Fixed on both devices** | Seated at the Velvet Room table in a two-player Mafia session, at night. A real iPhone tap on the visible head below the HTML name button picked Biscuit, and the host recorded the same player. A PC mouse click on the visible head of a different eligible seat also yielded the same target on the client and host. Name-button selection still worked as a control. | [iPhone before](round-17/iphone-ret16-mafia-before-head-seated.jpg), [iPhone after](round-17/iphone-ret16-mafia-after-head-seated.jpg), [PC before](round-17/pc-ret16-mafia-before-head-seated.jpg), [PC after](round-17/pc-ret16-mafia-after-head-seated.jpg) |
| R16 C01 | **Fixed for distinct names; new same-name edge case** | Poppy opened a card in Biscuit's home. After Waffles stayed, **Play** on the stale card gave neither dog Waffles nor cat Mochi affection. **Pet** on Mochi's open card gave Mochi about **10** affection after its wire slot shifted from 1 to 0. Duplicate names still route to the wrong pet, and a rejected action still displays success. See C02 and B01. | [Waffles card](round-17/iphone-paws17-unique-1-open.jpg), [after Play](round-17/iphone-paws17-unique-1-message.jpg), [Mochi's card](round-17/iphone-paws17-unique-2-open.jpg), [after Pet](round-17/iphone-paws17-unique-2-message.jpg) |
| R16 C02 | **Fixed** | Started Waffles and Bruno's booked exam and walked past the two treatment zones, to the far rear corner of the upper floor at `(5.08, 41.42)`. At that spot Bruno was still on the bear platform and the exam stayed active. Both pets cleared sickness, their health rose from **5 to 40**, and checkout charged **100 coins** for the pair. | [While roaming](round-17/pc-clinic16-abort-after-1.jpg), [exam completed](round-17/pc-clinic16-roaming-exam-complete.jpg) |
| R16 A01 | **Fixed** | At reception and at three angles upstairs, the visible clinic keeper list contained zero opposite-floor staff. An A/B render hiding any remaining wrong-floor staff therefore removed zero calls and triangles and changed zero pixels. At the exam-room viewpoint where R16 found the extra keeper, both diagnostic renders submitted **18,890 triangles / 50 calls**. | [Reception](round-17/ipad-vet16-other-floor-1.jpg), [upper treatment room](round-17/ipad-vet16-other-floor-2.jpg), [bear room](round-17/ipad-vet16-other-floor-3.jpg), [upper landing](round-17/ipad-vet16-other-floor-4.jpg) |

## Confirmed new findings

**3 lag · 3 scuff · 2 not working**

| ID | Severity | Room and local x,z | What happens and how I rechecked it | Screenshots |
| --- | ---: | --- | --- | --- |
| C01 | 2 | Cozy Park, Pet Show registration `(-34.30, 22.85)` | Open **Pet Show!** just before 20:00 on Saturday. Keep the picker open until after 20:00, then pick Waffles. The show starts outside its advertised hours. Completed the tricks and received first place, the shown **200-coin** prize and Level 1 license credit. In a separate save, carried Saturday's picker to Sunday at noon. It admitted the pet into a fresh roster of Sunday rivals. A regular Saturday show also completed and awarded the license. | [Saturday picker after closing](round-17/ipad-show17-stale-picker-closing.jpg), [after-hours payout](round-17/ipad-show17-paid-closing.jpg), [Sunday picker](round-17/ipad-show17-stale-picker-sunday.jpg), [Sunday entry](round-17/ipad-show17-entry-sunday.jpg) |
| C02 | 2 | Visiting Biscuit, living room near `(-0.01, 2.15)` and `(-2.03, 4.68)` | With a dog and a cat both named Waffles, a guest opens the **dog's** card. The owner asks the dog to stay while the cat keeps following. The guest taps **Play**. The owner's cat gains about **20** affection and the dog gains none. Repeated from a second position using **Pet** and the cat gained about **10**. Duplicated names are allowed by the adoption form. | [Dog chosen](round-17/iphone-paws17-duplicate-1-open.jpg), [guest Play](round-17/iphone-paws17-duplicate-1-message.jpg), [owner's Play test](round-17/pc-paws17-duplicate-1-receiver.jpg), [guest Pet](round-17/iphone-paws17-duplicate-2-message.jpg) |
| B01 | 1 | Visiting Biscuit, living room `(-0.01, 2.15)` | With distinct names, leave Waffles's card open and have the owner switch the dog to **Stay here**. **Play** still says “Waffles plays with you! So much fun!” when neither pet received the action. This is separate from the duplicate-name routing case because the receiver correctly drops the stale request here. Repeated on a fresh visit with both **Play** and **Pet**, with neither pet gaining affection. | [Open dog card](round-17/iphone-paws17-unique-1-open.jpg), [reported success](round-17/iphone-paws17-unique-1-message.jpg), [second visit, stale Pet](round-17/iphone-paws17-repeat-2-message.jpg), [owner's card](round-17/pc-paws17-unique-1-receiver.jpg) |

| B02 | 1 | Own home, stove `(0, -1.38)`, landscape iPhone | Cook Chocolate cookies or Hot chocolate. The success toast crosses the recipe heading and ingredient labels in the scrollable card. Both recipes reproduced it. In the iPad control the toast sat beside the card. The food still reached the bag. | [Cookies on iPhone](round-17/iphone-food17-proof-post-cookies.jpg), [hot chocolate on iPhone](round-17/iphone-food17-proof-post-hotchoc.jpg), [iPad control](round-17/ipad-food17-proof-post-hotchoc.jpg) |
| B03 | 1 | Own home, stove `(0, -1.38)`, winter recipe book | The book says to buy ingredients at the Market or grow them. The milkshake gives no seasonal hint for its missing strawberry. Two winter saves had no strawberry for sale at the Market or strawberry seed in the winter stock. On the iPhone I bought milk and ice cream and still could not make it. On iPad a strawberry carried into winter from the save enabled the recipe. This is a sourcing hint problem on the stove card. | [Recipe hint](round-17/iphone-food17-source-note-iphone.jpg), [winter seed stock](round-17/ipad-green17-winter-seed-shop.jpg), [disabled milkshake](round-17/iphone-food17-proof-pre-milkshake.jpg), [stored-fruit control](round-17/ipad-food17-proof-post-milkshake.jpg) |
| A01 | 2 | Own garden, level 2, yard-local `(-18.30, -19.58)` and `(-19.10, -19.40)` | Three ripe kale beds add **33,728 submitted triangles** across four draws. Isolated the crop groups with the same camera at each of two angles and measured the same difference. The ordinary harvest returned the original angle from **261,897** to **228,167** triangles. FPS varied under software rendering, so severity is based on the isolated geometry cost. | [Ripe beds](round-17/ipad-perf-crop17-ripe.jpg), [second angle](round-17/ipad-crop17-isolate-2.jpg), [after picking](round-17/ipad-perf-crop17-harvested.jpg) |
| A02 | 1 | Cozy Park, Pet Show `(-32.8, 22.4)` and `(-35.25, 24.3)` | The three judges and three rival pets account for **142/341** draw calls from the east and **111/523** from the judge side. A diagnostic render of the same view hid only those six actors and removed **10,858** and **9,838** triangles respectively. The wider view also submits large city batches. This is a submission-cost finding about live actors. | [East angle](round-17/pc-perf-sample17-show-1.jpg), [judge side](round-17/pc-perf-sample17-show-2.jpg) |

| A03 | 1 | Flower Shop centre aisle `(0, 2.10)`, west window `(-4, 1)`, and east wall `(3.10, -0.20)` | The same two furniture draws submit **67,080 triangles** at all three angles. The west and east views show a window and nearby props, but still submit the distant rows of flower stock and all their outlines. The counter angle on iPad submitted the same pair. | [Aisle](round-17/pc-perf-flower17-aisle.jpg), [west window](round-17/pc-perf-flower17-west-window.jpg), [east wall](round-17/pc-perf-flower17-east-wall.jpg) |

## Route coverage and self-review

The evidence folder contains **212** screenshots across the three profiles.

- **Pet Show and license.** Entered with one dressed, trained pet. Played all three tricks and compared a normal Saturday result against the two stale-picker routes. Claimed the normal license and opened it again through Settings → My pets. Checked the big-pet offers at the Pet Shop. The older bear requirement wording is tracked in R5 B03. [Saturday show](round-17/ipad-show17-paid-normal.jpg), [license in Settings](round-17/ipad-show17-license-after.jpg), [big pets](round-17/ipad-license-pet-store-locks.jpg).
- **Garden and flowers.** Bought winter seeds, planted and watered three kale plots, Snowdrops and Christmas rose, then harvested six kale leaves and two potted flowers. Sold the snowdrops for **22** coins, Christmas rose for **25** and a Flower Shop fern for **22** using the two-tap sale in **My stuff**. The Flower Shop counter has buying options. The sale flow for potted flowers is in the Home shop. Checked the Market menu with the six kale leaves in the bag. [Winter watering](round-17/ipad-green17-water-2.jpg), [garden in snow](round-17/ipad-green17-snow-at-night.jpg), [Flower Shop](round-17/ipad-green17-flower-counter.jpg), [plant resale](round-17/ipad-green17-my-stuff-sold-fern.jpg).
- **Cooking.** Visited the Café, Bakery, Ice Cream Shop, and Market through their public entrances. Ordered cocoa, cookies, croissant, bread, ice cream and a milkshake. Checked the bag and coins after eating and reloading. The build offers delivery, designer, teacher, hair and photo jobs; it has no worker shifts at those three counters. At the home stove, completed cookies and hot chocolate from store-bought ingredients, and the milkshake using a saved strawberry as the control. [Café](round-17/iphone-food17-cafe-side.jpg), [Bakery](round-17/iphone-food17-bakery-side.jpg), [Ice Cream Shop at night](round-17/iphone-food17-icecream-side.jpg), [cooked food and reload](round-17/iphone-food17-bag-reload.jpg).
- **Tree Park.** Played the Easy, Medium and Hard courses with PC keyboard input and completed them at `0:09.0`, `0:14.1` and `0:19.7` of test-stepped simulation respectively. The saved first-finish awards were **20**, **30** and **40** coins on independent saves. Medium and Hard recovered from checkpoint falls. The Easy and Medium lines reached their landing pads after the full PC courses. [Easy](round-17/pc-easy-finish.jpg), [Medium](round-17/pc-medium-finish.jpg), [Hard](round-17/pc-hard-finish.jpg), [Easy landing](round-17/pc-easy-zip-land.jpg), [Medium landing](round-17/pc-medium-zip-land.jpg), [Hard landing on iPhone](round-17/iphone-zip17-hard-normal-land.jpg).
- **Self-review.** The stale Show card accepted entry on two different invalid times, the same-name pet misrouting reproduced with both care buttons, and the measured plant and actor costs survived the same-camera isolation test. The PC and iPhone course controls reached their landing pads. The zip grip cleared on a normal landing and after taking the Settings shortcut home. Recipe scroll position survived cooking. The console logs captured no uncaught game exceptions. Existing issues from earlier rounds were excluded from the new counts.

## Suggested fix order

1. **C01. Recheck Pet Show admission at selection.** Call a shared eligibility check from `openShow` and both the solo and friends paths from `ACT.psgo` in `js/07-designer.js`. Recheck the day and hours, existing result, selected pet and sickness before starting. Close or refresh a stale picker and show the next opening.
2. **C02 and B01. Key guest care on pet ID.** In `js/03-game.js` (`mpPetsBuild`, `petByFriend`, presence pet data) and `js/04-panels.js` (`ACT.fpet`), carry a stable owner-scoped pet ID. Reconcile open cards when the pet list changes and show acceptance only for the identified pet. Keep an unambiguous fallback for older presence messages while builds overlap.
3. **A01. Reduce kale leaf geometry.** In `js/03-game.js` (`buildWinterCrop`, `plotRefresh`), preserve the visible curl and colour. Thin buried leaves, reduce segments on the smaller curls, and then compare the leafy outline from the aisle and while picking.
4. **B02 and B03. Keep the recipe feedback and sourcing on the card.** In `js/05-map.js` (`openRecipes`, `ACT.cookr`), display the result in a reserved status area and show the season or source on the missing ingredients. The position fallback in `js/00-core.js` (`toastFit`, `toastPlace`) affects other short-screen action toasts too.
5. **A03. Split Flower Shop fixtures into cullable groups.** In `js/02-world.js` (`buildFlowerShop`, `flowerStand`), bake the three shelves and counter separately. Preserve the flowers near the player, and remove underside faces between stems, blooms and pots where they are completely covered.
6. **A02. Batch the fixed pieces on Pet Show actors.** In `js/07-designer.js` (`buildPetShow`, `psModel`) and the character builders, merge repeated geometry by movable limb or accessory. Compare the performances and silhouettes after preserving each rig's animation. Measure the town scenery separately.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped. These times describe this test machine. They do not measure physical iPad or iPhone performance. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Biscuit's home from guest view | iPhone | 3.34 | 5.08 | 4,448 | 70 | 35 | [View](round-17/iphone-perf-guest17-living.jpg) |
| Vet reception | iPad | 1.47 | 5.43 | 16,036 | 31 | 32 | [View](round-17/ipad-perf-vet17-reception.jpg) |
| Vet, bear wing upstairs | iPad | 1.49 | 5.37 | 11,464 | 26 | 38 | [View](round-17/ipad-perf-vet17-bear-platform.jpg) |
| Velvet Room vote | PC | 1.55 | 5.80 | 43,205 | 222 | 37 | [View](round-17/pc-perf-mafia16-vote.jpg) |
| Pet Show entrance | iPad | 1.00 | 6.02 | 419,552 | 304 | 39 | [View](round-17/ipad-perf-show17-stage.jpg) |
| Pet Show stage from the east | PC | 0.42 | 9.47 | 437,530 | 341 | 39 | [View](round-17/pc-perf-sample17-show-1.jpg) |
| Pet Show judge side | PC | 0.46 | 8.63 | 647,731 | 523 | 58 | [View](round-17/pc-perf-sample17-show-2.jpg) |
| Pet Shop front aisle | iPad | 0.96 | 6.27 | 106,580 | 354 | 28 | [View](round-17/ipad-perf-petshop17-lower.jpg) |
| Pet Shop big-pet floor | iPad | 1.86 | 5.37 | 41,638 | 13 | 28 | [View](round-17/ipad-perf-petshop17-upper.jpg) |
| Garden, three ripe kale beds | iPad | 0.66 | 6.10 | 261,897 | 83 | 32 | [View](round-17/ipad-perf-crop17-ripe.jpg) |
| Same garden angle after harvest | iPad | 0.41 | 7.35 | 228,167 | 78 | 33 | [View](round-17/ipad-perf-crop17-harvested.jpg) |
| Flower Shop centre aisle | PC | 2.10 | 5.23 | 68,594 | 27 | 30 | [View](round-17/pc-perf-flower17-aisle.jpg) |
| Flower Shop facing the west window | PC | 1.99 | 5.02 | 67,960 | 14 | 30 | [View](round-17/pc-perf-flower17-west-window.jpg) |
| Flower Shop facing the east wall | PC | 3.23 | 5.27 | 68,858 | 26 | 31 | [View](round-17/pc-perf-flower17-east-wall.jpg) |
| Flower Shop counter | iPad | 1.11 | 6.28 | 67,962 | 15 | 45 | [View](round-17/ipad-perf-green17-flower-shop.jpg) |
| Café entrance | iPhone | 2.30 | 5.22 | 16,704 | 54 | 33 | [View](round-17/iphone-perf-food17-cafe.jpg) |
| Bakery entrance | iPhone | 2.29 | 5.23 | 12,868 | 54 | 36 | [View](round-17/iphone-perf-food17-bakery.jpg) |
| Ice Cream Shop entrance at night | iPhone | 3.70 | 5.40 | 5,568 | 28 | 39 | [View](round-17/iphone-perf-food17-icecream.jpg) |
| Market entrance | iPhone | 1.60 | 5.63 | 36,972 | 47 | 42 | [View](round-17/iphone-perf-food17-market.jpg) |
| Home stove and recipe card at night | iPhone | 4.33 | 5.08 | 2,408 | 22 | 43 | [View](round-17/iphone-perf-food17-stove.jpg) |
| Tree Park gate on iPhone at night | iPhone | 0.73 | 5.50 | 141,968 | 47 | 33 | [View](round-17/iphone-perf-zip17-entry-night.jpg) |
| Tree Park entrance in snow | PC | 0.81 | 6.15 | 141,966 | 46 | 61 | [View](round-17/pc-perf-sample17-park-night-1.jpg) |
| Tree Park lower paths in snow | PC | 1.40 | 5.73 | 134,210 | 34 | 61 | [View](round-17/pc-perf-sample17-park-night-2.jpg) |
| Tree Park Easy finish | PC | 1.36 | 5.15 | 131,363 | 27 | 30 | [View](round-17/pc-perf-easy-finish.jpg) |
| Tree Park Medium finish | PC | 2.08 | 5.30 | 131,363 | 27 | 30 | [View](round-17/pc-perf-medium-finish.jpg) |
| Tree Park Hard finish | PC | 2.42 | 5.37 | 152,439 | 34 | 72 | [View](round-17/pc-perf-hard-finish.jpg) |

**Geometry candidates**

- **Garden.** Ripe kale's merged leaf and stem meshes were heavier than some whole indoor rooms. Try fewer radial segments per tiny animated-looking leaf and remove the buried underside of stems. Keep the top curl silhouette and check against the close harvest screenshots before changing the model.
- **Pet Show and Pet Shop.** The show crowd's many separate draws are a better target than reducing the animals' expressions. Bake or instance repeated static details within each actor while preserving the joints. Small curves on buttons and parts pressed against walls can lose triangles. At the Pet Shop, check the fittings and animal displays separately, keeping cage silhouettes.
- **Café, Bakery and Market.** Check baked counter backs and the faces between stacked items. The Café's two largest submissions are 6,302 and 5,410 triangles. The Bakery submits two copies each of 1,164- and 1,068-triangle shapes. Share geometry or instance identical pieces, and remove only covered faces if reducing triangle totals. Keep the food display shapes from the player side. The Ice Cream Shop is already smaller at this angle.
- **Tree Park.** Split the static park batch into path-sized culling groups so a nearby route doesn't submit every static section. Look at hidden post and platform joins and the segments on narrow cap rings. Keep the edge where a player judges the next jump and the moving deck silhouettes. Splitting alone leaves the per-mesh triangle totals unchanged when everything is visible.
- **Distant scenery.** The 36,618-triangle colour batch and its equally large outline recur in the outdoor rankings. Test a reduced far-only tree silhouette, strip covered faces, and make smaller groups eligible for culling. The former rounds already cover expensive westward park views.
- **Clinic, home and Velvet Room.** For the clinic, use the culled fix as a baseline and check small shelf cylinders and covered furniture joins. Home and the guest visit have small scene batches, so colours and pet silhouettes are worth keeping while removing unseen faces under props. In the Velvet Room, split the shell by room before reducing any visible façade or fixture.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. It excludes shadow-camera draws and includes instanced submissions. Vet and home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Biscuit's home from guest view · 4,448 triangles in the ranked frame</summary>

View `visit (1.85, 1.55)` at 21:18. Sources include `03-game.js visFill, mpPetsBuild`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 1,228 triangles on visible shadow casters. [Screenshot](round-17/iphone-perf-guest17-living.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | visFill, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | visFill, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | Biscuit / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.00, 1.10, 0.30 | 416 | 1 | 416 |
| 4 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.92, 0.62, 0.36 | 180 | 2 | 180 |
| 5 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.08, 0.62, 0.24 | 180 | 2 | 180 |
| 6 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.92, 0.62, 0.36 | 180 | 2 | 180 |
| 7 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -1.08, 0.62, 0.24 | 180 | 2 | 180 |
| 8 | Waffles / remote dog · baked mesh | 0.51 × 0.32 × 0.41 | -0.20, 0.38, 1.11 | 108 | 1 | 108 |
| 9 | Biscuit / peer avatar · baked mesh outline | 0.70 × 0.87 × 0.60 | -1.00, 1.10, 0.30 | 96 | 1 | 96 |
| 10 | Mochi / remote cat · baked mesh | 0.31 × 0.35 × 0.26 | 0.54, 0.36, 1.42 | 96 | 1 | 96 |

</details>

<details>
<summary>Vet reception · 16,036 triangles in the ranked frame</summary>

View `vet (0.00, 2.70)` at 12:06. Sources include `02-world.js buildVet, vetShelf`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,106 triangles on visible shadow casters. [Screenshot](round-17/ipad-perf-vet17-reception.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 8.58 × 2.80 × 7.45 | 0.00, 0.00, 0.00 | 6,534 | 1 | 6,534 |
| 2 | buildVet, batch 0 · baked mesh outline | 8.60 × 2.87 × 7.49 | 0.00, 0.00, 0.00 | 4,944 | 1 | 4,944 |
| 3 | buildVet, batch 0 · baked mesh | 15.80 × 5.30 × 8.60 | 0.00, 0.00, 0.00 | 956 | 1 | 956 |
| 4 | Nurse Penny / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | 2.90, 0.00, -2.20 | 924 | 1 | 924 |
| 5 | Nurse Penny / vetStaff · baked mesh outline | 0.49 × 0.88 × 0.35 | 2.90, 0.00, -2.20 | 748 | 1 | 748 |
| 6 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.35 × 8.09 | 0.00, 0.00, 0.00 | 564 | 1 | 564 |
| 7 | Nurse Penny / vetStaff · baked mesh | 0.62 × 0.56 × 0.71 | 2.90, 1.17, -2.20 | 420 | 1 | 420 |
| 8 | Nurse Penny / vetStaff · baked mesh outline | 0.68 × 0.63 × 0.77 | 2.90, 1.17, -2.20 | 324 | 1 | 324 |
| 9 | buildVet, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 10 | Nurse Penny / vetStaff · baked mesh | 0.30 × 0.72 × 0.24 | 3.17, 1.11, -2.06 | 96 | 1 | 96 |

</details>

<details>
<summary>Vet, bear wing upstairs · 11,464 triangles in the ranked frame</summary>

View `vet (3.80, 41.25)` at 12:07. Sources include `02-world.js buildVet, vetBigTable`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,384 triangles on visible shadow casters. [Screenshot](round-17/ipad-perf-vet17-bear-platform.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Dr. Tomas / vetStaff · baked mesh | 0.44 × 0.53 × 0.32 | 4.90, 0.00, 40.50 | 1,040 | 1 | 1,040 |
| 4 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 5 | Dr. Tomas / vetStaff · baked mesh outline | 0.39 × 0.40 × 0.19 | 4.90, 0.00, 40.50 | 724 | 1 | 724 |
| 6 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 516 | 1 | 516 |
| 7 | Dr. Tomas / vetStaff · baked mesh | 0.33 × 0.67 × 0.22 | 5.06, 1.18, 40.78 | 356 | 1 | 356 |
| 8 | buildVet, batch 0 · baked mesh | 0.14 × 0.14 × 0.14 | 0.00, 0.00, 40.00 | 252 | 1 | 252 |
| 9 | Dr. Tomas / vetStaff · baked mesh | 0.60 × 0.51 × 0.54 | 4.90, 1.23, 40.50 | 156 | 1 | 156 |
| 10 | Dr. Tomas / vetStaff · baked mesh outline | 0.66 × 0.57 × 0.59 | 4.90, 1.23, 40.50 | 60 | 1 | 60 |

</details>

<details>
<summary>Velvet Room vote · 43,205 triangles in the ranked frame</summary>

View `mafia (0.00, -3.31)` at 21:19. Sources include `09-mainloop.js mfBuildRooms and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 7 glow or transparent meshes and 17,160 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-mafia16-vote.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 7.52, 0.00, 3.30 | 1,088 | 1 | 1,088 |
| 4 | mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 6.20, 0.00, 3.41 | 640 | 1 | 640 |
| 5 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | -0.85, 1.03, 1.76 | 620 | 1 | 620 |
| 6 | mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 6.20, 0.00, 3.94 | 528 | 1 | 528 |
| 7 | mfBuildRooms, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 6.20, 0.00, 3.45 | 480 | 1 | 480 |
| 8 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.52, 1.03, -1.22 | 416 | 1 | 416 |
| 9 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 1.52, 1.03, -1.22 | 404 | 2 | 404 |
| 10 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 1.90, 1.03, 0.43 | 404 | 2 | 404 |

</details>

<details>
<summary>Pet Show entrance · 419,564 triangles in the ranked frame</summary>

View `city (-32.45, 22.00)` at 12:06. Sources include `02-world.js buildCity and 07-designer.js psRefresh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 150,463 triangles on visible shadow casters. [Screenshot](round-17/ipad-perf-show17-stage.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 |

</details>

<details>
<summary>Pet Show stage from the east · 437,530 triangles in the ranked frame</summary>

View `city (-32.80, 22.40)` at 12:06. Sources include `07-designer.js psUpdate and psModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 162,877 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-sample17-show-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 |

</details>

<details>
<summary>Pet Show judge side · 647,731 triangles in the ranked frame</summary>

View `city (-35.25, 24.30)` at 12:06. Sources include `07-designer.js psUpdate and psModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 275,742 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-sample17-show-2.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 9 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |

</details>

<details>
<summary>Pet Shop front aisle · 106,580 triangles in the ranked frame</summary>

View `pets (0.00, 3.70)` at 12:06. Sources include `02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 29,248 triangles on visible shadow casters. [Screenshot](round-17/ipad-perf-petshop17-lower.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 6 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.56, 4.08, -3.04 | 1,260 | 12 | 1,260 |
| 7 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.65, 3.38, -3.12 | 1,260 | 12 | 1,260 |
| 8 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.66, 3.53, -3.13 | 1,260 | 12 | 1,260 |
| 9 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.41, 4.09, -3.16 | 1,260 | 12 | 1,260 |
| 10 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.41, 3.38, -3.28 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Pet Shop big-pet floor · 41,638 triangles in the ranked frame</summary>

View `pets (3.30, -1.70)` at 12:06. Sources include `02-world.js buildPetShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,818 triangles on visible shadow casters. [Screenshot](round-17/ipad-perf-petshop17-upper.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop, batch 1 · baked mesh | 12.23 × 7.84 × 9.86 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 6 | buildPetShop scene group · Cylinder | 0.08 × 0.02 × 0.08 | 3.43, 7.87, -1.74 | 64 | 1 | 64 |
| 7 | buildPetShop scene group · Box | 0.24 × 0.08 × 0.07 | 3.20, 8.01, -1.85 | 12 | 1 | 12 |
| 8 | buildPetShop scene group · Box | 0.34 × 0.10 × 0.07 | 3.41, 7.99, -1.74 | 12 | 1 | 12 |
| 9 | buildPetShop scene group · Box | 0.54 × 0.14 × 0.48 | 3.23, 8.08, -1.59 | 12 | 1 | 12 |
| 10 | buildPetShop scene group · Box | 0.08 × 0.34 × 0.46 | 3.46, 7.88, -1.45 | 12 | 2 | 12 |

</details>

<details>
<summary>Garden, three ripe kale beds · 261,897 triangles in the ranked frame</summary>

View `city (-112.30, -19.58)` at 12:06. Sources include `03-game.js buildWinterCrop, plotRefresh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 64,882 triangles on visible shadow casters. [Screenshot](round-17/ipad-perf-crop17-ripe.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 |
| 8 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | -112.30, 0.34, -20.90 | 8,576 | 2 | 8,576 |
| 9 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | -109.60, 0.34, -20.90 | 8,576 | 2 | 8,576 |
| 10 | garden crop / buildWinterCrop · baked mesh outline | 1.48 × 0.19 × 1.06 | -112.30, 0.34, -20.90 | 8,288 | 2 | 8,288 |

</details>

<details>
<summary>Same garden angle after harvest · 228,167 triangles in the ranked frame</summary>

View `city (-112.30, -19.58)` at 12:06. Sources include `02-world.js buildCity, 03-game.js harvest`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 64,882 triangles on visible shadow casters. [Screenshot](round-17/ipad-perf-crop17-harvested.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 |
| 8 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 9 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 0.00, 0.00, 0.00 | 5,656 | 1 | 5,656 |
| 10 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 0.00, 0.00, 0.00 | 5,656 | 1 | 5,656 |

</details>

<details>
<summary>Flower Shop centre aisle · 68,594 triangles in the ranked frame</summary>

View `flowers (0.00, 2.10)` at 12:09. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 34,004 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-flower17-aisle.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildFlowerShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildFlowerShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 0.94, 1.27, 0.80 | 156 | 1 | 156 |
| 7 | buildFlowerShop scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 0.94, 1.27, 0.80 | 60 | 1 | 60 |
| 8 | buildFlowerShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 0.94, 0.01, 0.80 | 60 | 1 | 60 |
| 9 | buildFlowerShop scene group · baked mesh | 0.72 × 0.72 × 0.72 | 0.94, 0.01, 0.80 | 60 | 1 | 60 |
| 10 | buildFlowerShop scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 0.96, 1.21, 1.14 | 24 | 2 | 24 |

</details>

<details>
<summary>Flower Shop facing the west window · 67,960 triangles in the ranked frame</summary>

View `flowers (-4.00, 1.00)` at 12:09. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 33,756 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-flower17-west-window.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildFlowerShop scene group · Cylinder | 0.08 × 0.02 × 0.08 | -4.09, 1.33, 1.10 | 64 | 1 | 64 |
| 6 | buildFlowerShop, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildFlowerShop scene group · Box | 0.24 × 0.08 × 0.07 | -4.09, 1.49, 1.12 | 12 | 1 | 12 |
| 8 | buildFlowerShop scene group · Box | 0.34 × 0.10 × 0.07 | -4.09, 1.45, 0.90 | 12 | 1 | 12 |
| 9 | buildFlowerShop scene group · Box | 0.54 × 0.14 × 0.48 | -3.87, 1.54, 0.98 | 12 | 1 | 12 |
| 10 | buildFlowerShop scene group · Box | 0.08 × 0.34 × 0.46 | -3.85, 1.34, 1.26 | 12 | 2 | 12 |

</details>

<details>
<summary>Flower Shop facing the east wall · 68,858 triangles in the ranked frame</summary>

View `flowers (3.10, -0.20)` at 12:10. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 34,220 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-flower17-east-wall.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | Ms. Petal / vetStaff · baked mesh | 0.62 × 0.73 × 0.54 | 4.10, 1.10, 0.95 | 408 | 1 | 408 |
| 5 | Ms. Petal / vetStaff · baked mesh outline | 0.68 × 0.79 × 0.59 | 4.10, 1.10, 0.95 | 312 | 1 | 312 |
| 6 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 7 | Ms. Petal / vetStaff · baked mesh outline | 0.19 × 0.57 × 0.21 | 3.91, 1.05, 1.17 | 24 | 2 | 24 |
| 8 | Ms. Petal / vetStaff · baked mesh outline | 0.25 × 0.68 × 0.33 | 4.03, 0.62, 1.03 | 24 | 2 | 24 |
| 9 | Ms. Petal / vetStaff · baked mesh outline | 0.50 × 0.70 × 0.33 | 4.10, 0.00, 0.95 | 24 | 1 | 24 |
| 10 | Ms. Petal / vetStaff · baked mesh outline | 0.25 × 0.68 × 0.33 | 4.17, 0.62, 0.87 | 24 | 2 | 24 |

</details>

<details>
<summary>Flower Shop counter · 67,962 triangles in the ranked frame</summary>

View `flowers (-3.60, -2.05)` at 12:10. Sources include `02-world.js buildFlowerShop`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 33,756 triangles on visible shadow casters. [Screenshot](round-17/ipad-perf-green17-flower-shop.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildFlowerShop scene group · Cylinder | 0.08 × 0.02 × 0.08 | -3.70, 1.33, -2.14 | 64 | 1 | 64 |
| 6 | buildFlowerShop, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildFlowerShop scene group · Box | 0.24 × 0.08 × 0.07 | -3.73, 1.49, -2.13 | 12 | 1 | 12 |
| 8 | buildFlowerShop scene group · Box | 0.34 × 0.10 × 0.07 | -3.50, 1.45, -2.13 | 12 | 1 | 12 |
| 9 | buildFlowerShop scene group · Box | 0.54 × 0.14 × 0.48 | -3.58, 1.54, -1.92 | 12 | 1 | 12 |
| 10 | buildFlowerShop scene group · Box | 0.08 × 0.34 × 0.46 | -3.86, 1.34, -1.90 | 12 | 2 | 12 |

</details>

<details>
<summary>Café entrance · 16,704 triangles in the ranked frame</summary>

View `cafe (0.00, 3.20)` at 12:01. Sources include `02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,730 triangles on visible shadow casters. [Screenshot](round-17/iphone-perf-food17-cafe.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 |
| 3 | buildCafe scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1.90, 1.29, -1.31 | 1,276 | 1 | 1,276 |
| 4 | buildCafe scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.90, 1.29, -1.31 | 1,180 | 1 | 1,180 |
| 5 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 6 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 7 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 8 | buildCafe scene group · baked mesh | 0.62 × 0.51 × 0.54 | -3.30, 1.23, -2.15 | 168 | 1 | 168 |
| 9 | buildCafe, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 10 | Mr. Mocha / vetStaff · baked mesh | 0.60 × 0.51 × 0.54 | 0.30, 1.10, -4.00 | 156 | 1 | 156 |

</details>

<details>
<summary>Bakery entrance · 12,868 triangles in the ranked frame</summary>

View `bakery (0.00, 3.20)` at 12:01. Sources include `02-world.js buildBakery`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,636 triangles on visible shadow casters. [Screenshot](round-17/iphone-perf-food17-bakery.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 |
| 3 | buildBakery scene group · baked mesh | 0.96 × 0.51 × 0.54 | -4.62, 1.05, -0.83 | 1,164 | 2 | 1,164 |
| 4 | buildBakery scene group · baked mesh | 0.96 × 0.51 × 0.54 | -1.51, 1.18, -2.50 | 1,164 | 2 | 1,164 |
| 5 | buildBakery scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -4.62, 1.05, -0.83 | 1,068 | 2 | 1,068 |
| 6 | buildBakery scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -1.51, 1.18, -2.50 | 1,068 | 2 | 1,068 |
| 7 | Mrs. Crumb / vetStaff · baked mesh | 0.62 × 0.51 × 0.70 | 2.00, 1.30, -4.20 | 408 | 1 | 408 |
| 8 | Mrs. Crumb / vetStaff · baked mesh outline | 0.68 × 0.57 × 0.75 | 2.00, 1.30, -4.20 | 312 | 1 | 312 |
| 9 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 10 | Mrs. Crumb / vetStaff · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.37, -4.20 | 252 | 1 | 252 |

</details>

<details>
<summary>Ice Cream Shop entrance at night · 5,568 triangles in the ranked frame</summary>

View `icecream (0.00, 3.20)` at 21:21. Sources include `02-world.js buildIceCream`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,170 triangles on visible shadow casters. [Screenshot](round-17/iphone-perf-food17-icecream.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 0.00, 0.00, 0.00 | 2,822 | 1 | 2,822 |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 0.00, 0.00, 0.00 | 1,650 | 1 | 1,650 |
| 3 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildIceCream, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 5 | Mr. Sprinkles / vetStaff · baked mesh | 0.60 × 0.51 × 0.54 | 2.10, 1.30, -4.20 | 156 | 1 | 156 |
| 6 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 7 | Mr. Sprinkles / vetStaff · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.10, 1.30, -4.20 | 60 | 1 | 60 |
| 8 | Mr. Sprinkles / vetStaff · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.38, 1.25, -4.12 | 24 | 2 | 24 |
| 9 | Mr. Sprinkles / vetStaff · baked mesh outline | 0.25 × 0.68 × 0.33 | 2.20, 0.82, -4.17 | 24 | 2 | 24 |
| 10 | Mr. Sprinkles / vetStaff · baked mesh outline | 0.50 × 0.70 × 0.33 | 2.10, 0.20, -4.20 | 24 | 1 | 24 |

</details>

<details>
<summary>Market entrance · 36,972 triangles in the ranked frame</summary>

View `market (0.00, 3.70)` at 12:01. Sources include `02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 21,668 triangles on visible shadow casters. [Screenshot](round-17/iphone-perf-food17-market.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 |
| 3 | buildMarket scene group · baked mesh | 0.96 × 0.51 × 0.54 | -1.78, 1.21, 2.23 | 1,164 | 1 | 1,164 |
| 4 | buildMarket scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -1.78, 1.21, 2.23 | 1,068 | 1 | 1,068 |
| 5 | buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | 4.32, 1.22, -3.28 | 420 | 1 | 420 |
| 6 | Mr. Bun / vetStaff · baked mesh | 0.62 × 0.73 × 0.54 | 4.90, 1.10, 0.95 | 408 | 1 | 408 |
| 7 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 |
| 8 | buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 4.32, 1.22, -3.28 | 324 | 1 | 324 |
| 9 | Mr. Bun / vetStaff · baked mesh outline | 0.68 × 0.79 × 0.59 | 4.90, 1.10, 0.95 | 312 | 1 | 312 |
| 10 | buildMarket, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |

</details>

<details>
<summary>Home stove and recipe card at night · 2,344 triangles in the ranked frame</summary>

View `home (0.00, -1.38)` at 21:18. Sources include `02-world.js buildHome, 01-models.js FURN.stove`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 300 triangles on visible shadow casters. [Screenshot](round-17/iphone-perf-food17-stove.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | buildHome, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 |
| 4 | buildHome, batch 1 · baked mesh | 12.60 × 3.20 × 10.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 |
| 5 | home furniture · Cylinder | 0.22 × 0.02 × 0.22 | -0.18, 0.95, -2.08 | 48 | 4 | 48 |
| 6 | home furniture · Cylinder | 0.22 × 0.02 × 0.22 | 0.18, 0.95, -2.08 | 48 | 4 | 48 |
| 7 | home furniture · Cylinder | 0.22 × 0.02 × 0.22 | -0.18, 0.95, -2.38 | 48 | 4 | 48 |
| 8 | home furniture · Cylinder | 0.22 × 0.02 × 0.22 | 0.18, 0.95, -2.38 | 48 | 4 | 48 |
| 9 | buildHome scene group · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, -1.47 | 12 | 1 | 12 |
| 10 | buildHome scene group · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, -1.47 | 12 | 1 | 12 |

</details>

<details>
<summary>Tree Park gate on iPhone at night · 141,968 triangles in the ranked frame</summary>

View `city (91.80, -42.25)` at 21:18. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,950 triangles on visible shadow casters. [Screenshot](round-17/iphone-perf-zip17-entry-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 7 | buildCity, world mesh · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildCity, world mesh · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildCity, world mesh · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |

</details>

<details>
<summary>Tree Park entrance in snow · 141,966 triangles in the ranked frame</summary>

View `city (93.00, -40.00)` at 21:22. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,950 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-sample17-park-night-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 7 | buildCity, world mesh · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildCity, world mesh · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildCity, world mesh · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |

</details>

<details>
<summary>Tree Park lower paths in snow · 134,210 triangles in the ranked frame</summary>

View `city (117.00, -47.60)` at 21:23. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,224 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-sample17-park-night-2.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, world mesh · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildCity, world mesh · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildCity, world mesh · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |
| 10 | buildCity, world mesh · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |

</details>

<details>
<summary>Tree Park Easy finish · 131,363 triangles in the ranked frame</summary>

View `city (124.76, -36.93)` at 12:14. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 11,844 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-easy-finish.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 60 · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 60 · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, world mesh · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildCity, world mesh · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildCity, world mesh · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildCity, world mesh · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 0.00, 0.00, 0.00 | 2,886 | 1 | 2,886 |

</details>

<details>
<summary>Tree Park Medium finish · 131,363 triangles in the ranked frame</summary>

View `city (129.84, -43.89)` at 12:15. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 11,844 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-medium-finish.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 60 · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 60 · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, world mesh · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildCity, world mesh · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildCity, world mesh · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildCity, world mesh · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 0.00, 0.00, 0.00 | 2,886 | 1 | 2,886 |

</details>

<details>
<summary>Tree Park Hard finish · 152,439 triangles in the ranked frame</summary>

View `city (129.92, -54.49)` at 12:22. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 20,790 triangles on visible shadow casters. [Screenshot](round-17/pc-perf-hard-finish.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 60 · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 6 | buildCity, batch 60 · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 7 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 8 | buildCity, world mesh · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 9 | buildCity, world mesh · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 10 | buildCity, world mesh · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |

</details>
