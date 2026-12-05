# Cozy Town bug hunt · Round 19

Tested [`ce017e5`](https://github.com/cute-games/cozy-town/commit/ce017e57a0c464bc64a0eaa9992ba2476457cc26) from `claude/hunt-fixes`, build **2026120515**. The fetched `origin/main` was `717c27b` (2026120512). Served a detached checkout with Python HTTP. Played in Chromium through Playwright on PC **1366×768** with keyboard and mouse, iPad **1180×820** with touch, and landscape iPhone **844×390** with touch. Tested light and dark themes, winter day and night, and snow. The two-player tests used a local multiplayer relay. The report includes 253 screenshots across the three profiles.

Severity **1** is cosmetic or low impact, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss. Fixtures and game-clock or camera controls staged repeatable conditions. The documented actions used the game's keyboard, mouse or touch controls. The tested game checkout is unchanged.

## Round 18 fix rechecks

The published tip added only `tools/hunt/LOCK` to the Round 17 fixes commit, and `tools/hunt/HANDLED.md` still ended at Round 17. These are retests of the published build.

| ID | Result | What I observed | Screenshots |
| --- | --- | --- | --- |
| C01 | **Still reproduces on this build** | The guest opened the card for the first of two same-coat dogs named Waffles. Pet and Play each improved the second dog's activity meter (about **+20** and **+10** respectively). The first dog's meter only showed the small normal decay between readings. Retried from a fresh card before Play. | [Selected dog](round-19/iphone-paws17-same-look-1-open.jpg), [Pet on owner's screen](round-19/pc-paws17-same-look-1-owner.jpg), [Play on owner's screen](round-19/pc-paws17-same-look-2-owner.jpg) |
| C02 | **Still reproduces on this build** | With Job open, a teaching assignment arrived and the card still said Mrs. Maple would message. Reopening displayed the class. In front of the Pizzeria the delivery timer ran down while the Job card kept its original time until reopened. | [School text with stale Job](round-19/pc-ph18-school-arrived-open-job.jpg), [school reopened](round-19/pc-ph18-school-job-reopened.jpg), [pizza timer open](round-19/iphone-pizzafocus18-pizza-job-timer-running.jpg), [pizza reopened](round-19/iphone-pizzafocus18-pizza-job-timer-reopened.jpg) |
| A01 | **Still reproduces on this build** | Previewed and canceled the same armchair three times. Each ghost detached. Six geometries and six materials were tracked per ghost and none emitted a disposal event. After the catalog warmed, renderer geometry totals were **593 → 599 → 605** on the cancellations. | [Armchair preview](round-19/iphone-ghost18-preview-1.jpg), [third cancellation](round-19/iphone-ghost18-cancelled-3.jpg), [Done](round-19/iphone-ghost18-done.jpg) |
| A02 | **Still reproduces on this build** | Intercepted main-camera render calls while the full-screen **Next stop** picture was near opaque (opacity at least 0.998). All **64/64** covered outbound frames and **76/76** covered return frames called the renderer. The trip still arrived in both directions. | [Outbound travel picture](round-19/ipad-busguard19-out.jpg), [return travel picture](round-19/ipad-busguard19-back.jpg), [town arrival](round-19/ipad-trip18-busguard19-back-landed.jpg) |

## Confirmed new findings

| ID | Severity | Room and local x,z | What happens and how I rechecked it | Screenshots |
| --- | ---: | --- | --- | --- |
| C01 | 2 | Café `(1.55, 1.40)`, Library `(-4.30, 2.50)`, Ice Cream Shop `(2.35, 1.20)`, Bakery `(2.35, 1.30)` | Biscuit sits first. On Poppy's page the occupied seat still offers **Sit down**. After tapping it, both players are seated at the same coordinates and the avatars hide each other at that spot. Repeated on all four seats. Standing cleared the overlap. This was in public-room seating. | [Café second offer](round-19/iphone-chairs19-cafe-guest-offer.jpg), [Café overlap](round-19/iphone-chairs19-cafe-guest-same-seat.jpg), [Library overlap](round-19/iphone-chairs19-library-guest-same-seat.jpg), [Ice Cream Shop](round-19/iphone-chairs19-icecream-guest-same-seat.jpg), [Bakery](round-19/iphone-chairs19-bakery-guest-same-seat.jpg) |
| C02 | 1 | Library, entrance-side shelves at `(-5.75, 1.20)` and `(5.75, 1.20)` | Look into either full shelf from a metre away. Neither offers **Read a book**. The matching shelves at the back and the side shelf at z = −1.50 offer reading. Confirmed both inactive sides and the working east-side control. | [Front west shelf](round-19/pc-counters19-west-front.jpg), [front east shelf](round-19/pc-counters19-east-front.jpg), [east shelf reading control](round-19/pc-counters19-east-read-control.jpg) |
| C03 | 1 | Beach, sandcastle patch centred at `(-2.00, 3.00)` | The flat patch blocks ordinary walking before the first sand pile. Walking north stopped at z **4.45** and walking west stopped at x **−0.55**, each **1.45 m** from the centre. Completed and reset the castle. A third straight approach again stopped at the same radius. A route a few steps around it worked. | [Empty patch](round-19/pc-sand19-empty-patch.jpg), [north approach](round-19/pc-sand19-empty-block-1.jpg), [west-facing approach](round-19/pc-sand19-empty-block-2.jpg), [after reset](round-19/pc-sand19-reset-block.jpg), [walk-around control](round-19/pc-sand19-walk-around-control.jpg) |
| B01 | 1 | Toy Store, train display `(3.60, 2.20)` | The little locomotive and wagons run into each other around the short-radius sides of the oval. Their oriented body rectangles intersected in **24–25 of 32** samples per pass in three passes. The largest measured overlap was about **9.4 cm** for a **24 cm** car. | [First bend](round-19/ipad-shelves19-train-overlap-1.jpg), [second angle](round-19/ipad-shelves19-train-overlap-2.jpg), [opposite side](round-19/ipad-shelves19-train-overlap-3.jpg) |
| B02 | 1 | Tree Park, third Hard checkpoint `(134.53, −52.04)`, deck y = `4.25` | Landing at the flag looks straight into a large red triangle at eye height. The course can still be finished. Repeated the view at the original landing and 10 cm away at landscape iPhone size. The flag intersected **70/99** and **54/99** sample rays respectively within 0.7 m of the eye. Temporarily hiding the fabric in the inspection view cleared the obstruction. | [PC landing](round-19/pc-hard-retry-platform-11.jpg), [second iPhone angle](round-19/iphone-flagproof19-2-flag-in-view.jpg), [same angle with flag hidden](round-19/iphone-flagproof19-2-flag-hidden.jpg) |
| A01 | 1 | Library main aisle `(0, 2.40)`, outer corner `(4.10, 3.80)`, west aisle `(-4.30, 1.60)` | The same two fixtures and outline draws submit **21,912 triangles** in all three views. That includes looking away from most shelves toward the corner beside the exit, where the full frame is **22,368 triangles / 12 calls**. The two draws account for over 97% of that frame's triangles. | [Main aisle](round-19/ipad-perf-shelves19-library-1.jpg), [exit corner](round-19/ipad-perf-shelves19-library-2.jpg), [west aisle](round-19/ipad-perf-shelves19-library-3.jpg) |

## Routes and self-review

- **Library.** Walked the centre aisle, both sides, the rear shelves and the beanbags. Signed up for Bookworm, read at working shelves, and claimed the reward. Checked the visual difference between a stocked shelf that had no action and an identical one that offered reading. [Bookworm reward](round-19/ipad-libraryproof19-bookworm-claimed.jpg)
- **Tree Park obby.** Completed Easy, Medium and Hard on PC with movement, sprint and jump inputs. Hard awarded 40 coins and a Sports level awarded 4 more. Rode the Easy and Medium ziplines from the course. Started the Hard zipline with touch after staging on its finish platform and rode to the landing. Retested the third checkpoint flag with a repeatable camera position. [Hard zipline landing](round-19/iphone-hard-zip-land.jpg)
- **Train and Castle.** Tested the animated Toy Store train from three sides, viewed and bought the toy castle, and bought and placed the train at home. Took the bus to the playable Beach sandcastle, built all five stages, reset it, and retried the empty patch on foot. The train available in this build is the shop display and the home toy. Castle coverage used the toy and sandcastle. [Toy Store castle purchase](round-19/ipad-shelves19-toy-castle-bought.jpg), [home train placement](round-19/pc-counters19-toytrain-home-placed.jpg)
- **Café, Bakery and Ice Cream Shop.** Ordered and checked coins and inventory. Examples include muffin and donut for 16 coins total, pretzel and apple pie for 20, and sundae and ice pop for 20. Tested touch purchases too, including a late ice cream and milkshake. Tried the occupied seat with a second player in all three shops and the Library, then verified that standing let both avatars separate. [Café receipt](round-19/pc-counters19-cafe-receipt.jpg), [Bakery receipt](round-19/pc-counters19-bakery-receipt.jpg), [Ice Cream Shop receipt](round-19/pc-counters19-icecream-receipt.jpg)

Repeated or independently controlled every row in the new findings table. The confirmed new findings are **1 lag, 2 scuff and 3 interaction problems**. The four Round 18 retests are counted separately. They do not establish the state of unpublished fixes. The verified routes had no reproducible game console exception. An incomplete Bookworm test fixture produced an exception during the first pass, which cleared when the proper quest state was used. The screenshots named in the findings and rankings show the verified passes.

## Suggested fix order

| Order | ID | Change and likely source |
| ---: | --- | --- |
| 1 | C01 | Give public seats the same occupancy check as home seats. Compute one seat identity per room, show who has it, and recheck when the player presses Sit. Start with `seatAt` and the separate `seat` callback in `buildCafe` in `js/02-world.js`. Remote location and pose are already handled by `mpTick` in `js/03-game.js`. |
| 2 | C03 | Apply the sandcastle collision only while solid stages are visible. `buildBeach` in `js/02-world.js` adds the circular collider unconditionally. `castleShow` already updates visibility on building and resetting. |
| 3 | C02 | Register the reading interaction as each shelf position is created in `buildLibrary` in `js/02-world.js`. That gives the entrance-side shelves the same action and distance as the rear side pair. |
| 4 | B02 | Shift the third Hard flag away from the arrival and recovery line, or raise its fabric clear of eye height. Check both the landing and the turn toward the next platform. The flag anchor and height are in `buildTreePark` in `js/09-mainloop.js`. |
| 5 | B01 | Space train bodies by distance travelled around the ellipse. The fixed angle offset in `frame` in `js/09-mainloop.js` compresses spacing on the bends. The car dimensions are in `buildToyStore` in `js/02-world.js`. |
| 6 | A01 | Bake static fixtures by wall and aisle so the camera can cull whole shelf groups. Start with `buildLibrary` and `bookcase` in `js/02-world.js`. Measure the added calls against the triangles saved before simplifying exposed book shapes. |

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped. The rows marked solo were measured with one browser page. In the solo Library comparison, the exit-facing frame ran at **6.21 FPS** versus **3.34 FPS** facing the shelves. Both frames still submitted the same **21,912** triangles in the two fixtures batches. The worst solo view was the town-centre view toward the school at **1.59 FPS**, **446,982 triangles** and **238 draws**. These measurements describe this test machine. Physical device performance may differ. Frame totals are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Library main aisle, solo repeat | PC | 3.34 | 5.08 | 25,526 | 38 | 30 | [View](round-19/pc-perf-serial19-library-in.jpg) |
| Library exit corner, solo repeat | PC | 6.21 | 5.15 | 22,368 | 12 | 30 | [View](round-19/pc-perf-serial19-library-out.jpg) |
| Tree Park, ground near Hard finish facing town, solo | PC | 2.39 | 5.45 | 280,780 | 77 | 34 | [View](round-19/pc-perf-serial19-hard-outlook.jpg) |
| Town centre facing the school, solo | PC | 1.59 | 5.67 | 446,982 | 238 | 49 | [View](round-19/pc-perf-serial19-city-school.jpg) |
| Library main aisle | iPad | 1.56 | 5.13 | 23,270 | 15 | 29 | [View](round-19/ipad-perf-shelves19-library-1.jpg) |
| Library entry corner facing out | iPad | 1.99 | 5.52 | 22,368 | 12 | 29 | [View](round-19/ipad-perf-shelves19-library-2.jpg) |
| Library west bookcases | iPad | 1.07 | 6.57 | 22,434 | 14 | 29 | [View](round-19/ipad-perf-shelves19-library-3.jpg) |
| Toy Store, train display | iPad | 1.97 | 5.07 | 17,028 | 26 | 31 | [View](round-19/ipad-perf-shelves19-toy-train.jpg) |
| Toy Store, castle display | iPad | 1.37 | 5.10 | 18,644 | 38 | 33 | [View](round-19/ipad-perf-shelves19-toy-castle.jpg) |
| Toy train at home, night | PC | 1.83 | 5.47 | 3,674 | 68 | 45 | [View](round-19/pc-perf-counters19-home-toys.jpg) |
| Beach, empty castle patch | PC | 1.11 | 5.38 | 53,240 | 56 | 69 | [View](round-19/pc-perf-sand19-empty.jpg) |
| Beach, finished sandcastle | PC | 1.76 | 5.12 | 49,070 | 77 | 72 | [View](round-19/pc-perf-sand19-finished.jpg) |
| Sandcastle in snow at night | PC | 1.25 | 5.60 | 49,758 | 77 | 72 | [View](round-19/pc-perf-sand19-night-snow.jpg) |
| Tree Park Easy finish | PC | 1.66 | 5.43 | 131,810 | 30 | 30 | [View](round-19/pc-perf-easy-finish.jpg) |
| Tree Park Medium finish | PC | 1.02 | 5.88 | 131,363 | 27 | 30 | [View](round-19/pc-perf-medium-finish.jpg) |
| Tree Park Hard finish | PC | 0.98 | 6.12 | 151,599 | 33 | 71 | [View](round-19/pc-perf-hard-finish.jpg) |
| Tree Park Hard checkpoint three at night | iPhone | 0.49 | 8.08 | 918,524 | 622 | 73 | [View](round-19/iphone-perf-flag19-hard-checkpoint-night.jpg) |
| Café entrance | iPhone | 4.23 | 5.20 | 14,632 | 54 | 32 | [View](round-19/iphone-perf-food17-cafe.jpg) |
| Café from a chair | PC | 1.88 | 5.32 | 12,876 | 8 | 29 | [View](round-19/pc-perf-chairs19-cafe-seated.jpg) |
| Café glass case | PC | 2.50 | 5.20 | 15,932 | 42 | 33 | [View](round-19/pc-perf-counters19-cafe-detail.jpg) |
| Bakery entrance | iPhone | 7.28 | 5.08 | 9,472 | 54 | 35 | [View](round-19/iphone-perf-food17-bakery.jpg) |
| Bakery looking toward side shelf | PC | 1.97 | 5.58 | 6,452 | 14 | 34 | [View](round-19/pc-perf-counters19-bakery-detail.jpg) |
| Ice Cream Shop entrance at night | iPhone | 7.01 | 5.13 | 5,568 | 28 | 38 | [View](round-19/iphone-perf-food17-icecream.jpg) |
| Ice Cream Shop display cone | PC | 1.58 | 5.68 | 7,244 | 18 | 37 | [View](round-19/pc-perf-counters19-icecream-detail.jpg) |
| Market entrance for ingredients | iPhone | 4.51 | 5.10 | 35,892 | 59 | 41 | [View](round-19/iphone-perf-food17-market.jpg) |
| Home stove with recipe book | iPhone | 2.87 | 5.57 | 2,408 | 22 | 42 | [View](round-19/iphone-perf-food17-stove.jpg) |
| Job app school booking recheck | PC | 0.76 | 6.55 | 417,435 | 224 | 36 | [View](round-19/pc-perf-ph18-job-empty.jpg) |

**Geometry candidates**

- **Library.** Split the prop batch along the aisle, back wall and side walls so shelves behind the viewer can be culled. Books touch one another and the shelf backs. Remove only faces concealed at those joins or against the wall. Keep the exposed book spines and the shelf silhouette. Instancing repeated books helps rebuild cost and memory, while culling or removing faces cuts submitted triangles.
- **Toy Store and toys at home.** Keep the train's silhouette and tune its spacing before changing geometry. Tiny stovepipe, capsule and wheel-like curved details can use fewer sides from the normal table view. Group the castle, claw and toy shelves by display area. The unchanged props in the front room can be split for culling without merging away the animated train.
- **Sandcastle and beach.** The top beach rows are terrain and prop batches. Cull them by section and simplify distant beach props before changing walkable sand shapes. For the castle, keep the silhouette of the towers and flag. Check the faces at floor contact, under the sand layer and between wall segments.
- **Tree Park.** The largest repeated draws across finishes are the colour and outline batches for the distant scenery. Split far batches into cullable sectors, preserve each platform's visible edges and keep the movement on separate decks. Look for covered faces behind rails and where platform beams meet trunks. The small flags can keep their detail once clear of the player's eye line.
- **Food counters.** The display shelves, tables and case joins are good places to look for concealed faces. Keep the pastry and glass-case silhouette. Test low segment counts on tiny cup rims and ice cream dishes. Share geometry or instance identical parts when draw calls or memory are the target. An instance still submits triangles for each visible copy.
- **Job app.** The card is HTML, so the geometry here belongs to the city behind it. The largest meshes in that sample are outdoor batches. The lighting notes below distinguish active lights, visible shadow-caster estimates and transparent or glow meshes. The counts alone cannot isolate GPU time for each light.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Library main aisle, solo repeat · 25,526 triangles in the ranked frame</summary>

View `library (0.00, 2.40)` at 12:05. Sources include `02-world.js buildLibrary, bookcase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 12,880 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-serial19-library-in.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 0.00, 0.00, 0.00 | 11,212 | 1 | 11,212 |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 0.00, 0.00, 0.00 | 10,700 | 1 | 10,700 |
| 3 | buildLibrary scene group · baked mesh | 0.96 × 0.51 × 0.54 | -4.80, 0.98, -1.50 | 1,164 | 1 | 1,164 |
| 4 | buildLibrary scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -4.80, 0.98, -1.50 | 1,068 | 1 | 1,068 |
| 5 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 6 | buildLibrary scene group · baked mesh | 0.62 × 0.51 × 0.54 | 4.80, 1.21, -1.50 | 168 | 1 | 168 |
| 7 | buildLibrary, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 9 | buildLibrary scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 4.80, 1.21, -1.50 | 60 | 1 | 60 |
| 10 | buildLibrary scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 4.80, 0.00, -1.50 | 60 | 1 | 60 |

</details>

<details>
<summary>Library exit corner, solo repeat · 22,368 triangles in the ranked frame</summary>

View `library (4.10, 3.80)` at 12:05. Sources include `02-world.js buildLibrary, bookcase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,284 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-serial19-library-out.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 0.00, 0.00, 0.00 | 11,212 | 1 | 11,212 |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 0.00, 0.00, 0.00 | 10,700 | 1 | 10,700 |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 4.22, 1.48, 3.70 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 4.15, 1.45, 3.92 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 3.97, 1.54, 3.77 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 4.04, 1.34, 3.50 | 12 | 2 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 3.87, 1.32, 4.01 | 12 | 2 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 3.97, 1.33, 3.77 | 12 | 1 | 12 |

</details>

<details>
<summary>Tree Park, ground near Hard finish facing town, solo · 280,792 triangles in the ranked frame</summary>

View `city (129.95, -54.26)` at 12:05. Sources include `02-world.js buildCity and 09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 85,775 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-serial19-hard-outlook.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 5 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 |
| 9 | buildCity, batch 0 · baked mesh outline | 34.24 × 9.66 × 42.43 | 0.00, 0.00, 0.00 | 8,700 | 1 | 8,700 |
| 10 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 |

</details>

<details>
<summary>Town centre facing the school, solo · 447,574 triangles in the ranked frame</summary>

View `city (0.00, 0.00)` at 12:05. Sources include `02-world.js buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 179,212 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-serial19-city-school.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 7 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 8 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 |
| 9 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 |
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 |

</details>

<details>
<summary>Library main aisle · 23,270 triangles in the ranked frame</summary>

View `library (0.00, 2.40)` at 12:07. Sources include `02-world.js buildLibrary, bookcase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,692 triangles on visible shadow casters. [Screenshot](round-19/ipad-perf-shelves19-library-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 0.00, 0.00, 0.00 | 11,212 | 1 | 11,212 |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 0.00, 0.00, 0.00 | 10,700 | 1 | 10,700 |
| 3 | buildLibrary scene group · baked mesh | 0.62 × 0.56 × 0.71 | 4.80, 1.22, -1.50 | 420 | 1 | 420 |
| 4 | buildLibrary scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 4.80, 1.22, -1.50 | 324 | 1 | 324 |
| 5 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 6 | buildLibrary, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.12, 1.49, 2.31 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.10, 1.45, 2.31 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.26, 1.34, 2.55 | 12 | 1 | 12 |

</details>

<details>
<summary>Library entry corner facing out · 22,368 triangles in the ranked frame</summary>

View `library (4.10, 3.80)` at 12:07. Sources include `02-world.js buildLibrary, bookcase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,284 triangles on visible shadow casters. [Screenshot](round-19/ipad-perf-shelves19-library-2.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 0.00, 0.00, 0.00 | 11,212 | 1 | 11,212 |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 0.00, 0.00, 0.00 | 10,700 | 1 | 10,700 |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 4.23, 1.48, 3.69 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 4.15, 1.45, 3.91 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 3.98, 1.54, 3.76 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 3.87, 1.33, 4.01 | 12 | 2 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 4.04, 1.33, 3.49 | 12 | 2 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 3.98, 1.33, 3.76 | 12 | 1 | 12 |

</details>

<details>
<summary>Library west bookcases · 22,434 triangles in the ranked frame</summary>

View `library (-4.30, 1.60)` at 12:07. Sources include `02-world.js buildLibrary, bookcase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,348 triangles on visible shadow casters. [Screenshot](round-19/ipad-perf-shelves19-library-3.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildLibrary, batch 1 · baked mesh | 11.95 × 2.22 × 8.25 | 0.00, 0.00, 0.00 | 11,212 | 1 | 11,212 |
| 2 | buildLibrary, batch 1 · baked mesh outline | 12.01 × 2.27 × 8.29 | 0.00, 0.00, 0.00 | 10,700 | 1 | 10,700 |
| 3 | buildLibrary, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildLibrary, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -4.25, 1.33, 1.47 | 64 | 1 | 64 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -4.48, 1.47, 1.59 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -4.27, 1.45, 1.49 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -4.26, 1.54, 1.72 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -4.00, 1.34, 1.62 | 12 | 2 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -4.48, 1.32, 1.86 | 12 | 2 | 12 |

</details>

<details>
<summary>Toy Store, train display · 16,980 triangles in the ranked frame</summary>

View `toys (1.85, 2.70)` at 12:06. Sources include `02-world.js buildToyStore, 09-mainloop.js frame`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,202 triangles on visible shadow casters. [Screenshot](round-19/ipad-perf-shelves19-toy-train.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 1.94, 1.22, 2.67 | 168 | 1 | 168 |
| 5 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.97, 1.33, 2.78 | 64 | 2 | 64 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.91, 1.33, 2.57 | 64 | 2 | 64 |
| 8 | buildToyStore, batch 5 · Cylinder | 0.05 × 0.10 × 0.06 | 3.44, 0.78, 2.74 | 24 | 1 | 24 |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 1.89, 1.48, 2.54 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 1.96, 1.45, 2.76 | 12 | 1 | 12 |

</details>

<details>
<summary>Toy Store, castle display · 17,452 triangles in the ranked frame</summary>

View `toys (1.72, 0.40)` at 12:33. Sources include `02-world.js buildToyStore and 01-models.js FURN.castle`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,538 triangles on visible shadow casters. [Screenshot](round-19/ipad-perf-shelves19-toy-castle.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 |
| 3 | buildToyStore, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildPlayerBody · Torus | 0.15 × 0.08 × 0.02 | 1.69, 1.22, 0.31 | 168 | 1 | 168 |
| 5 | buildToyStore scene group · baked mesh | 0.60 × 0.51 × 0.54 | 0.99, 1.28, -3.30 | 156 | 1 | 156 |
| 6 | buildToyStore, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.59, 1.33, 0.35 | 64 | 2 | 64 |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 1.79, 1.33, 0.27 | 64 | 2 | 64 |
| 9 | buildToyStore scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 0.99, 1.28, -3.30 | 60 | 1 | 60 |
| 10 | buildToyStore scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | -1.40, 0.72, -0.30 | 24 | 4 | 24 |

</details>

<details>
<summary>Toy train at home, night · 3,530 triangles in the ranked frame</summary>

View `home (0.00, 0.85)` at 21:18. Sources include `01-models.js FURN.toytrain, 03-game.js addHomeItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 1,120 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-counters19-home-toys.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFurn, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildFurn, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | toytrain / buildFurn · Torus | 0.96 × 0.96 × 0.05 | -1.25, 0.02, -1.75 | 288 | 1 | 288 |
| 4 | rug / buildFurn · Cylinder outline | 2.24 × 0.06 × 2.24 | 0.00, 0.01, -0.50 | 128 | 1 | 128 |
| 5 | rug / buildFurn · Cylinder | 2.20 × 0.03 × 2.20 | 0.00, 0.01, -0.50 | 128 | 1 | 128 |
| 6 | rug / buildFurn · Cylinder | 1.44 × 0.03 × 1.44 | 0.00, 0.01, -0.50 | 128 | 1 | 128 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.10, 1.33, 0.76 | 64 | 2 | 64 |
| 8 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.12, 1.33, 0.76 | 64 | 2 | 64 |
| 9 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.90, 1.44, -4.50 | 56 | 1 | 56 |
| 10 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.90, 0.03, -4.50 | 56 | 1 | 56 |

</details>

<details>
<summary>Beach, empty castle patch · 53,240 triangles in the ranked frame</summary>

View `beach (-0.30, 5.70)` at 12:05. Sources include `02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 2 glow or transparent meshes and 21,112 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-sand19-empty.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 166.79 × 51.73 × 490.45 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 165.88 × 50.83 × 488.68 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | bus · baked mesh | 5.86 × 2.86 × 2.81 | -35.50, 0.00, 2.25 | 4,442 | 1 | 4,442 |
| 6 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | -35.50, 0.00, 2.25 | 3,816 | 1 | 3,816 |
| 7 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 8 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 9 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 10 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |

</details>

<details>
<summary>Beach, finished sandcastle · 48,738 triangles in the ranked frame</summary>

View `beach (-4.10, 5.25)` at 12:10. Sources include `02-world.js buildBeach and castleShow`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 16,772 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-sand19-finished.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 166.79 × 51.73 × 490.45 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 165.88 × 50.83 × 488.68 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 10 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |

</details>

<details>
<summary>Sandcastle in snow at night · 49,758 triangles in the ranked frame</summary>

View `beach (0.10, 1.30)` at 21:21. Sources include `02-world.js buildBeach and castleShow`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 19,138 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-sand19-night-snow.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 166.79 × 51.73 × 490.45 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 165.88 × 50.83 × 488.68 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 9 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 10 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 |

</details>

<details>
<summary>Tree Park Easy finish · 131,810 triangles in the ranked frame</summary>

View `city (124.47, -36.91)` at 12:11. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,280 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-easy-finish.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 0.00, 0.00, 0.00 | 2,886 | 1 | 2,886 |

</details>

<details>
<summary>Tree Park Medium finish · 131,363 triangles in the ranked frame</summary>

View `city (129.87, -43.88)` at 12:19. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 11,844 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-medium-finish.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |
| 10 | buildCity, batch 42 · baked mesh | 26.29 × 9.05 × 78.17 | 0.00, 0.00, 0.00 | 2,886 | 1 | 2,886 |

</details>

<details>
<summary>Tree Park Hard finish · 151,599 triangles in the ranked frame</summary>

View `city (129.95, -54.26)` at 12:50. Sources include `09-mainloop.js buildTreePark, tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 20,790 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-hard-finish.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 6 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 7 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 8 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 10 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |

</details>

<details>
<summary>Tree Park Hard checkpoint three at night · 918,452 triangles in the ranked frame</summary>

View `city (131.82, -51.36)` at 21:20. Sources include `09-mainloop.js buildTreePark, tpMark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 25 glow or transparent meshes and 397,433 triangles on visible shadow casters. [Screenshot](round-19/iphone-perf-flag19-hard-checkpoint-night.jpg)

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
| 10 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 |

</details>

<details>
<summary>Café entrance · 14,632 triangles in the ranked frame</summary>

View `cafe (0.00, 3.20)` at 12:02. Sources include `02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 7,694 triangles on visible shadow casters. [Screenshot](round-19/iphone-perf-food17-cafe.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 5 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildCafe scene group · baked mesh | 0.64 × 0.81 × 0.55 | -0.80, 1.26, 0.22 | 192 | 1 | 192 |
| 7 | buildCafe scene group · baked mesh | 0.62 × 0.51 × 0.54 | -3.30, 1.18, -2.15 | 168 | 1 | 168 |
| 8 | buildCafe, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 9 | Mr. Mocha / vetStaff · baked mesh | 0.60 × 0.51 × 0.54 | 0.30, 1.10, -4.00 | 156 | 1 | 156 |
| 10 | buildCafe scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | -0.80, 1.26, 0.22 | 96 | 1 | 96 |

</details>

<details>
<summary>Café from a chair · 12,876 triangles in the ranked frame</summary>

View `cafe (1.55, 1.40)` at 12:08. Sources include `02-world.js buildCafe, 03-game.js mpTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,722 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-chairs19-cafe-seated.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 5 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildCafe, batch 0 · baked mesh | 12.06 × 1.30 × 3.00 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | cafe root · Plane | 12.00 × 9.00 × 0.00 | 0.00, 0.00, 0.00 | 2 | 1 | 2 |
| 8 | cafe root · Plane | 12.40 × 9.40 × 0.00 | 0.00, 3.30, 0.00 | 2 | 1 | 2 |

</details>

<details>
<summary>Café glass case · 15,932 triangles in the ranked frame</summary>

View `cafe (-3.60, 0.10)` at 12:08. Sources include `02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,406 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-counters19-cafe-detail.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 |
| 3 | buildCafe scene group · baked mesh | 0.96 × 0.51 × 0.54 | -3.23, 1.05, -2.14 | 1,164 | 1 | 1,164 |
| 4 | buildCafe scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -3.23, 1.05, -2.14 | 1,068 | 1 | 1,068 |
| 5 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 6 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 7 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 8 | Mr. Mocha / vetStaff · baked mesh | 0.60 × 0.51 × 0.54 | 0.30, 1.10, -4.00 | 156 | 1 | 156 |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -3.70, 1.33, -0.00 | 64 | 1 | 64 |
| 10 | Mr. Mocha / vetStaff · baked mesh outline | 0.66 × 0.57 × 0.59 | 0.30, 1.10, -4.00 | 60 | 1 | 60 |

</details>

<details>
<summary>Bakery entrance · 9,472 triangles in the ranked frame</summary>

View `bakery (0.00, 3.20)` at 12:04. Sources include `02-world.js buildBakery, glassCase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 4,944 triangles on visible shadow casters. [Screenshot](round-19/iphone-perf-food17-bakery.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 |
| 3 | buildBakery scene group · baked mesh | 0.62 × 0.56 × 0.71 | 0.68, 1.07, 1.83 | 420 | 1 | 420 |
| 4 | Mrs. Crumb / vetStaff · baked mesh | 0.62 × 0.51 × 0.70 | 2.00, 1.30, -4.20 | 408 | 1 | 408 |
| 5 | buildBakery scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 0.68, 1.07, 1.83 | 324 | 1 | 324 |
| 6 | Mrs. Crumb / vetStaff · baked mesh outline | 0.68 × 0.57 × 0.75 | 2.00, 1.30, -4.20 | 312 | 1 | 312 |
| 7 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 8 | Mrs. Crumb / vetStaff · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.37, -4.20 | 252 | 1 | 252 |
| 9 | Mrs. Crumb / vetStaff · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.37, -4.20 | 252 | 1 | 252 |
| 10 | buildBakery scene group · baked mesh | 0.62 × 0.51 × 0.54 | -3.88, 1.22, -1.45 | 168 | 1 | 168 |

</details>

<details>
<summary>Bakery looking toward side shelf · 6,452 triangles in the ranked frame</summary>

View `bakery (-4.20, -0.25)` at 12:07. Sources include `02-world.js buildBakery, glassCase`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,692 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-counters19-bakery-detail.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBakery, batch 1 · baked mesh | 11.35 × 1.80 × 6.70 | 0.00, 0.00, 0.00 | 3,492 | 1 | 3,492 |
| 2 | buildBakery, batch 1 · baked mesh outline | 11.41 × 1.86 × 6.76 | 0.00, 0.00, 0.00 | 2,376 | 1 | 2,376 |
| 3 | buildBakery, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 4 | buildBakery, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -4.20, 1.33, -0.39 | 64 | 2 | 64 |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -4.35, 1.33, -0.23 | 64 | 2 | 64 |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -4.36, 1.48, -0.20 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -4.20, 1.45, -0.37 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -4.11, 1.54, -0.16 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.91, 1.33, -0.34 | 12 | 2 | 12 |

</details>

<details>
<summary>Ice Cream Shop entrance at night · 5,568 triangles in the ranked frame</summary>

View `icecream (0.00, 3.20)` at 21:21. Sources include `02-world.js buildIceCream`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,170 triangles on visible shadow casters. [Screenshot](round-19/iphone-perf-food17-icecream.jpg)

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
<summary>Ice Cream Shop display cone · 7,244 triangles in the ranked frame</summary>

View `icecream (-3.60, -2.25)` at 12:10. Sources include `02-world.js buildIceCream`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 4,082 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-counters19-icecream-detail.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildIceCream, batch 1 · baked mesh | 10.13 × 3.02 × 6.60 | 0.00, 0.00, 0.00 | 2,822 | 1 | 2,822 |
| 2 | buildIceCream, batch 1 · baked mesh outline | 10.20 × 3.08 × 6.66 | 0.00, 0.00, 0.00 | 1,650 | 1 | 1,650 |
| 3 | buildIceCream scene group · baked mesh | 0.96 × 0.51 × 0.54 | -3.95, 1.25, -2.55 | 1,164 | 1 | 1,164 |
| 4 | buildIceCream scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | -3.95, 1.25, -2.55 | 1,068 | 1 | 1,068 |
| 5 | buildIceCream, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 6 | buildIceCream, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 7 | buildIceCream scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -3.62, 1.19, -2.55 | 24 | 2 | 24 |
| 8 | buildIceCream scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -4.28, 1.19, -2.55 | 24 | 2 | 24 |
| 9 | buildIceCream scene group · baked mesh | 0.13 × 0.51 × 0.15 | -4.28, 1.19, -2.55 | 24 | 1 | 24 |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.77, 1.47, -2.20 | 12 | 1 | 12 |

</details>

<details>
<summary>Market entrance for ingredients · 35,892 triangles in the ranked frame</summary>

View `market (0.00, 3.70)` at 12:03. Sources include `02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 21,176 triangles on visible shadow casters. [Screenshot](round-19/iphone-perf-food17-market.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 |
| 3 | buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | 4.37, 1.19, -3.22 | 420 | 2 | 420 |
| 4 | buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | -2.15, 1.03, -3.30 | 420 | 2 | 420 |
| 5 | Mr. Bun / vetStaff · baked mesh | 0.62 × 0.73 × 0.54 | 4.90, 1.10, 0.95 | 408 | 1 | 408 |
| 6 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 |
| 7 | buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 4.37, 1.19, -3.22 | 324 | 2 | 324 |
| 8 | buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | -2.15, 1.03, -3.30 | 324 | 2 | 324 |
| 9 | Mr. Bun / vetStaff · baked mesh outline | 0.68 × 0.79 × 0.59 | 4.90, 1.10, 0.95 | 312 | 1 | 312 |
| 10 | buildMarket scene group · baked mesh | 0.64 × 0.81 × 0.55 | -5.36, 1.17, -1.33 | 192 | 1 | 192 |

</details>

<details>
<summary>Home stove with recipe book · 2,408 triangles in the ranked frame</summary>

View `home (0.00, -1.38)` at 21:18. Sources include `02-world.js buildHome and 01-models.js FURN.stove`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 364 triangles on visible shadow casters. [Screenshot](round-19/iphone-perf-food17-stove.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.10, 1.33, -1.47 | 64 | 1 | 64 |
| 4 | buildHome, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 |
| 5 | buildHome, batch 1 · baked mesh | 12.60 × 3.20 × 10.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 |
| 6 | stove / buildFurn · Cylinder | 0.22 × 0.02 × 0.22 | -0.18, 0.95, -2.08 | 48 | 4 | 48 |
| 7 | stove / buildFurn · Cylinder | 0.22 × 0.02 × 0.22 | 0.18, 0.95, -2.08 | 48 | 4 | 48 |
| 8 | stove / buildFurn · Cylinder | 0.22 × 0.02 × 0.22 | -0.18, 0.95, -2.38 | 48 | 4 | 48 |
| 9 | stove / buildFurn · Cylinder | 0.22 × 0.02 × 0.22 | 0.18, 0.95, -2.38 | 48 | 4 | 48 |
| 10 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.15, 1.48, -1.47 | 12 | 1 | 12 |

</details>

<details>
<summary>Job app school booking recheck · 417,435 triangles in the ranked frame</summary>

View `city (-20.40, -5.70)` at 13:06. Sources include `02-world.js buildCity and 07-designer.js jobPhone`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 181,024 triangles on visible shadow casters. [Screenshot](round-19/pc-perf-ph18-job-empty.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 8 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 0.00, 0.00, 0.00 | 8,976 | 1 | 8,976 |

</details>
