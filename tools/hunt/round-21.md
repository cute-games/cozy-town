# Cozy Town bug hunt · Round 21

Tested [`cf56500`](https://github.com/cute-games/cozy-town/commit/cf5650027992634c5e1f47a533679ed9f80f76d2) from `claude/hunt-fixes`, build **2026120516**. Main advanced during the run. The later `origin/main` (`d80b5aa`) and `claude/hunt-fixes` (`60fa0e6`) tips had the same game files and build stamp as the tested checkout. The only difference was removal of `tools/hunt/LOCK`. Served a detached checkout over Python HTTP. Used Chromium through Playwright with PC **1366×768** mouse and keyboard, iPad **1180×820** touch, and landscape iPhone **844×390** touch, in light and dark themes and winter day and night.

Severity **1** means low impact or visual, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss. Six independent browser profiles shared an isolated local relay. Position and clock controls prepared the tests, and the reported interactions used the game's controls unless specified. The results count new findings separately from the requested bus recheck.

## Round 18 A02 recheck

| ID | Result | What I observed | Screenshots |
| --- | --- | --- | --- |
| A02 | **Still reproduces at arrival** | In an iPhone round trip, the main renderer made **0 calls across 92 guard-active fully opaque frames** per direction. The destination loaded while the picture remained at computed opacity **1**, and the renderer made **24 outbound and 25 return calls during that arrival hold**. It also made 3 and 4 calls respectively while fully opaque before the guard came on. The counts include stepped inspection frames. Both trips arrived normally. | [Outbound picture](round-21/iphone-busstrict20-out.jpg), [return picture](round-21/iphone-busstrict20-back.jpg), [destination after fade](round-21/iphone-trip18-busstrict20-back-landed.jpg) |

## Confirmed new findings

| ID | Severity | Room and local x,z | What happens and how I rechecked it | Screenshots |
| --- | ---: | --- | --- | --- |
| C01 | 2 | Apartments by the park and Pet Shop, ground-floor hall near `(-6.55, 0.10)` and `(-4.00, −1.20)` | Players entered separate buildings through their street doors. Each then saw the other standing in the same hall, with the correct name and pose. A second test reproduced this on floor 2 with another pair of buildings. From Friends, choosing **Go** reached the other player’s floor while keeping the caller’s original building. The caller then left through the original building’s exit at `(-22.00, −25.68)` in town. Moving players to different floors hid them from each other as expected. | [First street entrance](round-21/pc-r21-ParkNeighbor-apt-1-ap3-outside.jpg), [second street entrance](round-21/iphone-r21-FlowerNeighbor-apt-1-ap2-outside.jpg), [PC hall](round-21/pc-r21-ParkNeighbor-apt-1-cross-building.jpg), [iPhone hall](round-21/iphone-r21-FlowerNeighbor-apt-1-cross-building.jpg), [second-floor repeat](round-21/iphone-r21-FlowerResident-apt-2-cross-building.jpg), [Friends Go result](round-21/pc-r21-ParkResident-apt-friend-go-after.jpg), [street exit](round-21/pc-r21-ParkResident-apt-friend-exit-after.jpg) |
| C02 | 2 | Velvet Room, host at table eye position `(0.00, −3.31)` | The red stop icon in the in-game controls returns the entire table to the lobby in one tap. The seven seats became one in solo-host controls, the round reset to zero, and there was no confirmation or completed-game result. Reproduced during a vote on iPhone and at night on iPad. These controls ran separately from the completed multiplayer matches. | [Icon during vote](round-21/iphone-stop21-vote-before.jpg), [iPhone lobby after tap](round-21/iphone-stop21-vote-after.jpg), [iPad night control](round-21/ipad-stop21-night-before.jpg), [iPad reset](round-21/ipad-stop21-night-after.jpg) |
| A01 | 2 | Clothes Shop watcher at `(2.55, −0.90)`, looking toward the fitting area | A friend saved Cap → None → Cap → None in the fitting mirror. The watcher’s game detached four old remote avatars. Their **60** tracked geometries and four nameplate textures emitted zero disposal events. After the first change warmed the room, the watcher’s renderer climbed **573 → 585 → 599 → 611 geometries** and **32 → 35 textures**. The watcher stayed on the shop floor for all four changes. This occurred in the observer’s remote avatar rebuild after a save. Round 8 A01 concerned the local fitting preview. | [Watcher after first change](round-21/ipad-r21-CapObserver-avatar-after-1.jpg), [third change](round-21/ipad-r21-CapObserver-avatar-after-3.jpg), [fourth change](round-21/ipad-r21-CapObserver-avatar-after-4.jpg) |
| B01 | 1 | Playground swing `(-29.80, 35.25)` and slide line near `(-39.00, 33.58)` | The rider pumps the swing and sees the seat arc. A watcher sees the swing empty and the rider standing still at the action point, about **1.4 m** away in z during the captured swing. On the slide, the watcher sees a standing body at ground level through the ramp while the rider follows the slope. Repeated each ride with the watcher still present. | [Swing rider](round-21/iphone-r21-ParkRider-swing-1-ride.jpg), [watcher by the empty swing](round-21/ipad-r21-ParkWatcher-swing-1-observer.jpg), [second swing angle](round-21/ipad-r21-ParkWatcher-swing-2-observer.jpg), [slide rider](round-21/iphone-r21-ParkRider-slide-2-ride.jpg), [slide watcher](round-21/ipad-r21-ParkWatcher-slide-2-observer.jpg) |
| B02 | 1 | Hair Salon, worker at `(−2.40, 0.15)` and watcher at `(−0.40, −0.45)` | A friend watching a haircut sees the player working on an empty chair. On the worker’s iPhone, Mia and then Tom were each seated and visible. On the watching iPad the worker’s avatar stayed visible for both appointments, and the chair had no customer. Both jobs completed and paid. | [Mia on the worker’s phone](round-21/iphone-r21-ShopPlayer-salon-customer-1-owner.jpg), [same chair on the watcher’s iPad](round-21/ipad-r21-ShopWatcher-salon-customer-1-watcher.jpg), [Tom on the worker’s phone](round-21/iphone-r21-ShopPlayer-salon-customer-2-owner.jpg), [second watcher view](round-21/ipad-r21-ShopWatcher-salon-customer-2-watcher.jpg) |
| B03 | 1 | Apartments by the park, down stairs on floors 3 and 2, at about `(7.4, 1.48)` in the watcher’s view | A friend goes down the stairs and the watcher sees them upright and floating near the landing rail. Paused both descents midway for screenshots. The moving player’s height offset had reached **−2.11 m** and **−2.05 m**, while the watcher still received height zero and drew a standing avatar. | [Floor 3 player](round-21/iphone-r21-StairPlayer-down-3-player.jpg), [floor 3 watcher](round-21/ipad-r21-StairObserver-down-3-watcher.jpg), [floor 2 player](round-21/iphone-r21-StairPlayer-down-2-player.jpg), [floor 2 watcher](round-21/ipad-r21-StairObserver-down-2-watcher.jpg) |

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. Physical device performance may differ. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Hair Salon entry, day | PC | 3.61 | 5.27 | 5,266 | 16 | 30 | [View](round-21/pc-perf-r21-salon-12-0.jpg) |
| Hair Salon entry, night | PC | 1.47 | 5.43 | 5,266 | 16 | 108 | [View](round-21/pc-perf-r21-salon-21-0.jpg) |
| Hair Salon, active customer | iPhone | 2.53 | 5.13 | 7,876 | 67 | 38 | [View](round-21/iphone-perf-r21-salon-service.jpg) |
| Clothes Shop, day | PC | 1.76 | 5.10 | 8,338 | 54 | 35 | [View](round-21/pc-perf-r21-clothes-12-0.jpg) |
| Clothes Shop, night | PC | 0.75 | 5.37 | 5,666 | 42 | 108 | [View](round-21/pc-perf-r21-clothes-21-0.jpg) |
| Clothes Shop fitting screen | iPhone | 6.76 | 5.03 | 5,536 | 52 | 33 | [View](round-21/iphone-perf-r21-clothes-creator.jpg) |
| Flower Shop, day | PC | 0.91 | 8.82 | 71,042 | 39 | 37 | [View](round-21/pc-perf-r21-flowers-12-0.jpg) |
| Flower Shop, night | PC | 0.95 | 7.35 | 68,066 | 15 | 108 | [View](round-21/pc-perf-r21-flowers-21-0.jpg) |
| Playground slide approach, day | PC | 0.71 | 5.60 | 369,178 | 140 | 38 | [View](round-21/pc-perf-r21-playground-12-0.jpg) |
| Playground slide approach, winter night | PC | 0.90 | 5.58 | 370,056 | 109 | 109 | [View](round-21/pc-perf-r21-playground-21-0.jpg) |
| Playground looking across the swings | PC | 0.56 | 5.33 | 515,090 | 236 | 74 | [View](round-21/pc-perf-r21-playground-swing.jpg) |
| Tree Park at the Easy start, day | PC | 0.22 | 9.10 | 137,162 | 45 | 86 | [View](round-21/pc-perf-r21-tree-park-12-0.jpg) |
| Tree Park at the Easy start, night | PC | 1.53 | 5.87 | 144,264 | 86 | 113 | [View](round-21/pc-perf-r21-tree-park-21-0.jpg) |
| Tree Park Hard finish | PC | 0.13 | 15.10 | 912,148 | 608 | 74 | [View](round-21/pc-perf-r21-tree-park-hard.jpg) |
| Apartments ground floor, day | PC | 1.12 | 5.37 | 4,990 | 146 | 105 | [View](round-21/pc-perf-r21-apartments-12-0.jpg) |
| Apartments ground floor, night | PC | 1.60 | 5.62 | 4,990 | 146 | 113 | [View](round-21/pc-perf-r21-apartments-21-0.jpg) |
| Apartments top floor stairs, day | PC | 1.38 | 5.07 | 1,920 | 62 | 107 | [View](round-21/pc-perf-r21-apartments-12-3.jpg) |
| Apartments top floor stairs, night | PC | 1.98 | 5.57 | 1,920 | 62 | 113 | [View](round-21/pc-perf-r21-apartments-21-3.jpg) |
| Apartments by the park street façade | PC | 0.65 | 7.68 | 348,370 | 192 | 74 | [View](round-21/pc-perf-r21-apartments-balcony.jpg) |
| Velvet Room table | PC | 0.52 | 5.78 | 49,214 | 394 | 90 | [View](round-21/pc-perf-r21-velvet.jpg) |
| Darts lane | PC | 2.04 | 5.40 | 21,046 | 17 | 90 | [View](round-21/pc-perf-r21-darts.jpg) |
| Bus on the park departure seat | PC | 0.52 | 5.72 | 538,975 | 326 | 103 | [View](round-21/pc-perf-r21-bus.jpg) |
| Hair Salon entry, touch | iPad | 2.94 | 5.10 | 5,242 | 14 | 32 | [View](round-21/ipad-perf-r21-salon-touch.jpg) |
| Clothes Shop, touch | iPad | 2.20 | 5.45 | 6,170 | 54 | 35 | [View](round-21/ipad-perf-r21-clothes-touch.jpg) |
| Flower Shop, facing the displays, touch | iPad | 1.78 | 5.07 | 69,578 | 37 | 37 | [View](round-21/ipad-perf-r21-flowers-touch.jpg) |
| Flower Shop, facing the exit, touch | iPhone | 7.94 | 5.17 | 67,908 | 14 | 78 | [View](round-21/iphone-perf-r21-flowers-turned.jpg) |
| Tree Park Hard finish, touch | iPhone | 0.73 | 5.50 | 928,730 | 629 | 75 | [View](round-21/iphone-perf-r21-tree-park-touch.jpg) |
| Playground slide approach, touch | iPhone | 1.56 | 5.13 | 622,158 | 345 | 75 | [View](round-21/iphone-perf-r21-playground-touch.jpg) |
| Apartments top floor stairs, touch | iPhone | 9.93 | 5.03 | 1,968 | 66 | 77 | [View](round-21/iphone-perf-r21-apartments-touch.jpg) |
| Velvet Room table, touch | iPad | 1.57 | 5.10 | 49,964 | 402 | 51 | [View](round-21/ipad-perf-r21-velvet-touch.jpg) |
| Home dance floor | iPhone | 1.72 | 5.80 | 6,260 | 119 | 36 | [View](round-21/iphone-perf-r21-home-dance.jpg) |

The widest view from the Hard finish was the heaviest sample, with **928,730 triangles and 629 draws** on the iPhone profile. The corresponding PC view submitted **912,148 triangles and 608 draws**. Its largest individual draws were two distant-scenery meshes at **36,618 triangles each**, followed by city and farm batches. The PC view also had approximately **397,217 triangles** on visible shadow casters and **24** glow or transparent meshes in the frustum, with one active shadow-casting directional light. The frustum counts estimate what is in view. They are separate from GPU timing.

**Geometry candidates**

- **Salon and Clothes Shop.** Keep faces, outfits and mirror silhouettes. Use fewer sides on tiny bulb and dye-bottle caps and remove hidden faces inside shelving. Group static fixtures by bay so the shop can cull the opposite end of the room. Keep animated people and the colouring preview independently controllable.
- **Flower Shop.** Divide the heavy pot-display batch by display bay. Preserve outlines on leaves and petals that reach the silhouette. Fewer segments in small repeated leaves and concealed pot bottoms can lower the triangle count. Reuse pot geometry if memory or draw calls are the immediate target.
- **Tree Park and Playground.** Split the static geometry by path or section so the camera can cull distant structures. Preserve platform and swing silhouettes and keep moving decks, swing seats and the zip handle separate. Reduce segments on tiny rail fittings and remove faces fully covered by beams or support joints. Check large city and far-scenery batches separately when a view looks toward town.
- **Apartments.** Group each end of the corridor and stair shaft separately. Keep the numbers and other text planes. Stair tread faces hidden where adjacent blocks touch are candidates to remove. Group or instance repeated balusters. Instancing alone still draws the same triangles for every submitted copy.
- **Velvet Room and bus.** Cull room pieces by doorway and keep the warm light silhouettes. Keep dynamic bodies and the bus seat pose independent. Check hidden faces behind bench supports and reduce segments on tiny fixtures. Light, shadow and transparent/glow estimates below are separate from submitted main-camera geometry.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Hair Salon entry, day · 5,266 triangles in the ranked frame</summary>

View `salon (-0.34, 2.33)` at 12:06. Sources include `02-world.js buildSalon, hsNewCust`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,640 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-salon-12-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildSalon, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.49, 1.48, 2.31 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.29, 1.45, 2.21 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.51, 1.34, 2.58 | 12 | 2 | 12 |

</details>

<details>
<summary>Hair Salon entry, night · 5,266 triangles in the ranked frame</summary>

View `salon (-0.34, 2.33)` at 21:18. Sources include `02-world.js buildSalon, hsNewCust`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,640 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-salon-21-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildSalon, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.51, 1.48, 2.32 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.31, 1.45, 2.22 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.04, 1.34, 2.34 | 12 | 2 | 12 |

</details>

<details>
<summary>Hair Salon, active customer · 7,876 triangles in the ranked frame</summary>

View `salon (-2.40, 0.15)` at 12:55. Sources include `02-world.js buildSalon, hsNewCust`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,896 triangles on visible shadow casters. [Screenshot](round-21/iphone-perf-r21-salon-service.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 5 | buildPlayerBody · baked mesh | 0.58 × 0.35 × 0.72 | -2.40, 1.16, 0.28 | 256 | 1 | 256 |
| 6 | Mia / hsNewCust · Sphere outline | 0.12 × 0.12 × 0.12 | -2.68, 1.38, -1.88 | 252 | 2 | 252 |
| 7 | Mia / hsNewCust · Sphere outline | 0.12 × 0.12 × 0.12 | -2.10, 1.36, -1.88 | 252 | 2 | 252 |
| 8 | Mia / hsNewCust · Sphere outline | 0.32 × 0.32 × 0.31 | -2.74, 1.29, -1.95 | 252 | 2 | 252 |
| 9 | Mia / hsNewCust · Sphere outline | 0.32 × 0.32 × 0.31 | -2.05, 1.27, -1.95 | 252 | 2 | 252 |
| 10 | Mia / hsNewCust · Sphere | 0.10 × 0.10 × 0.10 | -2.68, 1.38, -1.88 | 252 | 2 | 252 |

</details>

<details>
<summary>Clothes Shop, day · 8,338 triangles in the ranked frame</summary>

View `clothes (0.49, 2.41)` at 12:07. Sources include `02-world.js buildClothesShop, clothesRack`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,172 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-clothes-12-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,376 | 1 | 1,376 |
| 2 | buildClothesShop scene group · baked mesh | 0.66 × 0.63 × 0.60 | 1.80, 1.19, 0.32 | 1,276 | 1 | 1,276 |
| 3 | buildClothesShop scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.80, 1.19, 0.32 | 1,180 | 1 | 1,180 |
| 4 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 804 | 1 | 804 |
| 5 | Ms. Stitch / vetStaff · baked mesh | 0.62 × 0.73 × 0.55 | 3.60, 1.10, 1.25 | 804 | 1 | 804 |
| 6 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 0.00, 0.00, 0.00 | 456 | 1 | 456 |
| 7 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 8 | Ms. Stitch / vetStaff · baked mesh outline | 0.68 × 0.79 × 0.59 | 3.60, 1.10, 1.25 | 312 | 1 | 312 |
| 9 | buildClothesShop scene group · baked mesh | 0.58 × 0.35 × 0.72 | 3.20, 1.16, 0.90 | 256 | 1 | 256 |
| 10 | buildClothesShop scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 3.20, 1.16, 0.90 | 208 | 1 | 208 |

</details>

<details>
<summary>Clothes Shop, night · 5,666 triangles in the ranked frame</summary>

View `clothes (0.37, 2.64)` at 21:19. Sources include `02-world.js buildClothesShop, clothesRack`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 1,788 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-clothes-21-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,376 | 1 | 1,376 |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 804 | 1 | 804 |
| 3 | Ms. Stitch / vetStaff · baked mesh | 0.62 × 0.73 × 0.55 | 3.60, 1.10, 1.25 | 804 | 1 | 804 |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 0.00, 0.00, 0.00 | 456 | 1 | 456 |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 6 | Ms. Stitch / vetStaff · baked mesh outline | 0.68 × 0.79 × 0.59 | 3.60, 1.10, 1.25 | 312 | 1 | 312 |
| 7 | buildClothesShop scene group · baked mesh | 0.58 × 0.35 × 0.72 | 3.20, 1.16, 0.90 | 256 | 1 | 256 |
| 8 | buildClothesShop scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 3.20, 1.16, 0.90 | 208 | 1 | 208 |
| 9 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 3.20, 1.10, 0.90 | 192 | 1 | 192 |
| 10 | buildClothesShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |

</details>

<details>
<summary>Clothes Shop fitting screen · 5,536 triangles in the ranked frame</summary>

View `studio (205.00, 1.35)` at 12:24. Sources include `05-map.js crAvatar and crCam`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,208 triangles on visible shadow casters. [Screenshot](round-21/iphone-perf-r21-clothes-creator.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | crAvatar, batch 0 · baked mesh | 9.53 × 3.11 × 5.21 | 0.00, 0.00, 0.00 | 1,760 | 1 | 1,760 |
| 2 | crAvatar, batch 0 · baked mesh outline | 9.56 × 3.15 × 5.26 | 0.00, 0.00, 0.00 | 1,600 | 1 | 1,600 |
| 3 | crAvatar scene group · baked mesh | 0.58 × 0.35 × 0.72 | 0.00, 1.16, -0.00 | 256 | 1 | 256 |
| 4 | crAvatar scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 0.00, 1.16, -0.00 | 208 | 1 | 208 |
| 5 | crAvatar scene group · Sphere outline | 0.34 × 0.34 × 0.34 | -0.10, 0.06, 0.07 | 168 | 2 | 168 |
| 6 | crAvatar scene group · Sphere outline | 0.34 × 0.34 × 0.34 | 0.11, 0.06, 0.05 | 168 | 2 | 168 |
| 7 | crAvatar scene group · Torus | 0.15 × 0.08 × 0.02 | 0.03, 1.22, 0.22 | 168 | 1 | 168 |
| 8 | crAvatar scene group · Sphere | 0.28 × 0.28 × 0.28 | -0.10, 0.06, 0.07 | 168 | 2 | 168 |
| 9 | crAvatar scene group · Sphere | 0.28 × 0.28 × 0.28 | 0.11, 0.06, 0.05 | 168 | 2 | 168 |
| 10 | crAvatar scene group · Sphere | 0.08 × 0.08 × 0.08 | -0.10, 1.34, 0.26 | 80 | 4 | 80 |

</details>

<details>
<summary>Flower Shop, day · 71,042 triangles in the ranked frame</summary>

View `flowers (0.00, 2.45)` at 12:08. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 35,276 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-flowers-12-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop scene group · baked mesh | 0.96 × 0.51 × 0.54 | 0.93, 1.18, 0.17 | 1,164 | 1 | 1,164 |
| 4 | buildFlowerShop scene group · baked mesh outline | 1.02 × 0.57 × 0.59 | 0.93, 1.18, 0.17 | 1,068 | 1 | 1,068 |
| 5 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 6 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 7 | buildFlowerShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildFlowerShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 1.03, 1.25, 0.87 | 156 | 1 | 156 |
| 9 | buildFlowerShop scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | 1.03, 1.25, 0.87 | 60 | 1 | 60 |
| 10 | buildFlowerShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 0.93, 0.00, 0.17 | 60 | 1 | 60 |

</details>

<details>
<summary>Flower Shop, night · 68,066 triangles in the ranked frame</summary>

View `flowers (0.00, 2.45)` at 21:21. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 33,692 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-flowers-21-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildFlowerShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildFlowerShop, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.14, 1.48, 2.36 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.09, 1.45, 2.36 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 2.60 | 12 | 2 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 2.60 | 12 | 2 | 12 |

</details>

<details>
<summary>Playground slide approach, day · 369,782 triangles in the ranked frame</summary>

View `city (-35.81, 29.55)` at 12:09. Sources include `02-world.js buildCity and 03-game.js updateRide`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 132,291 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-playground-12-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 |

</details>

<details>
<summary>Playground slide approach, winter night · 370,056 triangles in the ranked frame</summary>

View `city (-35.92, 29.67)` at 21:22. Sources include `02-world.js buildCity and 03-game.js updateRide`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 7 glow or transparent meshes and 129,807 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-playground-21-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 7 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 |

</details>

<details>
<summary>Playground looking across the swings · 515,090 triangles in the ranked frame</summary>

View `city (-26.90, 36.10)` at 21:18. Sources include `02-world.js buildCity and 03-game.js updateRide`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 6 glow or transparent meshes and 205,601 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-playground-swing.jpg)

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
<summary>Tree Park at the Easy start, day · 137,162 triangles in the ranked frame</summary>

View `city (93.16, -37.64)` at 12:10. Sources include `09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 12,950 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-tree-park-12-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |

</details>

<details>
<summary>Tree Park at the Easy start, night · 144,264 triangles in the ranked frame</summary>

View `city (93.16, -37.64)` at 21:23. Sources include `09-mainloop.js buildTreePark`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 14,610 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-tree-park-21-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildTreePark · baked mesh outline | 48.24 × 13.64 × 25.15 | 0.00, 0.00, 0.00 | 6,054 | 1 | 6,054 |
| 6 | buildCity, batch 42 · baked mesh | 97.15 × 9.32 × 84.58 | 0.00, 0.00, 0.00 | 5,438 | 1 | 5,438 |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |

</details>

<details>
<summary>Tree Park Hard finish · 912,092 triangles in the ranked frame</summary>

View `city (129.95, -54.30)` at 21:18. Sources include `09-mainloop.js buildTreePark and tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 24 glow or transparent meshes and 397,217 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-tree-park-hard.jpg)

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
<summary>Apartments ground floor, day · 4,990 triangles in the ranked frame</summary>

View `apt1 (-6.76, -0.02)` at 12:11. Sources include `02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-apartments-12-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 3 | 252 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 3 | 252 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 2.92, 1.10, -2.10 | 252 | 3 | 252 |
| 4 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 3 | 252 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 3 | 252 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 2.92, 1.10, -2.10 | 252 | 3 | 252 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 2 | 168 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 2 | 168 |
| 9 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.32 | 9.10, 6.04, -1.48 | 168 | 1 | 168 |
| 10 | buildAptFloor, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 8.87, 0.52, 1.65 | 140 | 1 | 140 |

</details>

<details>
<summary>Apartments ground floor, night · 4,990 triangles in the ranked frame</summary>

View `apt1 (-6.76, -0.02)` at 21:25. Sources include `02-world.js buildAptFloor`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-apartments-21-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -1.58, 1.10, -2.10 | 252 | 3 | 252 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | -0.17, 1.10, 2.10 | 252 | 3 | 252 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.17 × 0.17 × 0.17 | 2.92, 1.10, -2.10 | 252 | 3 | 252 |
| 4 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -1.58, 1.10, -2.10 | 252 | 3 | 252 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | -0.17, 1.10, 2.10 | 252 | 3 | 252 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.14 × 0.14 × 0.14 | 2.92, 1.10, -2.10 | 252 | 3 | 252 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | -2.00, 2.80, 0.00 | 168 | 2 | 168 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.44 × 0.44 × 0.44 | 2.50, 2.80, 0.00 | 168 | 2 | 168 |
| 9 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.32 | 9.10, 6.04, -1.48 | 168 | 1 | 168 |
| 10 | buildAptFloor, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 8.87, 0.52, 1.65 | 140 | 1 | 140 |

</details>

<details>
<summary>Apartments top floor stairs, day · 1,856 triangles in the ranked frame</summary>

View `apt3 (5.94, -0.45)` at 12:11. Sources include `02-world.js buildAptFloor and 03-game.js climbUpdate`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-apartments-12-3.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 8.67, 0.52, -1.65 | 140 | 1 | 140 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 8.82, 0.84, -1.57 | 140 | 1 | 140 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 8.80, 0.62, -1.60 | 140 | 1 | 140 |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 8.94, 0.50, -1.54 | 140 | 1 | 140 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 8.67, 0.52, -1.65 | 140 | 1 | 140 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 8.82, 0.84, -1.57 | 140 | 1 | 140 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 8.80, 0.62, -1.60 | 140 | 1 | 140 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 8.94, 0.50, -1.54 | 140 | 1 | 140 |
| 9 | buildAptFloor, batch 0 · Cylinder outline | 0.48 × 0.11 × 0.48 | 8.80, 0.37, -1.60 | 48 | 1 | 48 |
| 10 | buildAptFloor, batch 0 · Cylinder outline | 0.46 × 0.42 × 0.46 | 8.80, 0.18, -1.60 | 48 | 1 | 48 |

</details>

<details>
<summary>Apartments top floor stairs, night · 1,920 triangles in the ranked frame</summary>

View `apt3 (5.94, -0.45)` at 21:26. Sources include `02-world.js buildAptFloor and 03-game.js climbUpdate`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 136 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-apartments-21-3.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 8.67, 0.52, -1.65 | 140 | 1 | 140 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 8.82, 0.84, -1.57 | 140 | 1 | 140 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 8.80, 0.62, -1.60 | 140 | 1 | 140 |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 8.94, 0.50, -1.54 | 140 | 1 | 140 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 8.67, 0.52, -1.65 | 140 | 1 | 140 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 8.82, 0.84, -1.57 | 140 | 1 | 140 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 8.80, 0.62, -1.60 | 140 | 1 | 140 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 8.94, 0.50, -1.54 | 140 | 1 | 140 |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 6.06, 1.33, -0.40 | 64 | 1 | 64 |
| 10 | buildAptFloor, batch 0 · Cylinder outline | 0.48 × 0.11 × 0.48 | 8.80, 0.37, -1.60 | 48 | 1 | 48 |

</details>

<details>
<summary>Apartments by the park street façade · 348,370 triangles in the ranked frame</summary>

View `city (-52.18, 25.00)` at 12:00. Sources include `02-world.js buildCity and apartment models`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 115,299 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-apartments-balcony.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 7 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 8 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 |
| 9 | buildCity, batch 0 · baked mesh | 34.99 × 9.65 × 32.70 | 0.00, 0.00, 0.00 | 10,128 | 1 | 10,128 |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |

</details>

<details>
<summary>Velvet Room table · 49,214 triangles in the ranked frame</summary>

View `mafia (0.20, 3.20)` at 21:11. Sources include `09-mainloop.js buildMafia, mfPeers and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 11 glow or transparent meshes and 12,860 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-velvet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | -3.55, 1.10, -2.60 | 620 | 1 | 620 |
| 7 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 8 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |
| 9 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |
| 10 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 1.50, 1.72, -3.79 | 400 | 4 | 400 |

</details>

<details>
<summary>Darts lane · 21,046 triangles in the ranked frame</summary>

View `mafia (8.80, -6.53)` at 21:11. Sources include `09-mainloop.js buildMafia and mfDartMesh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 2 glow or transparent meshes and 11,452 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 |
| 4 | buildMafia, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 |
| 5 | buildMafia, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 |
| 6 | buildMafia, batch 1 · Cylinder outline | 1.00 × 0.15 × 1.00 | 8.80, 2.74, -7.30 | 96 | 1 | 96 |
| 7 | buildMafia, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.89, 1.45, -6.62 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 8.66, 1.48, -6.62 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 8.80, 1.33, -6.40 | 12 | 1 | 12 |

</details>

<details>
<summary>Bus on the park departure seat · 538,975 triangles in the ranked frame</summary>

View `city (-17.75, 2.78)` at 09:04. Sources include `02-world.js buildBus and busTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 1 glow or transparent meshes and 221,227 triangles on visible shadow casters. [Screenshot](round-21/pc-perf-r21-bus.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 4 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 5 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 7 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 8 | buildCity, batch 0 · baked mesh outline | 42.63 × 8.85 × 33.35 | 0.00, 0.00, 0.00 | 9,984 | 1 | 9,984 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 10 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |

</details>

<details>
<summary>Hair Salon entry, touch · 5,242 triangles in the ranked frame</summary>

View `salon (0.00, 3.00)` at 12:05. Sources include `02-world.js buildSalon, hsNewCust`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,616 triangles on visible shadow casters. [Screenshot](round-21/ipad-perf-r21-salon-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildSalon, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.17, 1.48, 2.99 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.04, 1.45, 2.89 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.05, 1.54, 3.12 | 12 | 1 | 12 |

</details>

<details>
<summary>Clothes Shop, touch · 6,158 triangles in the ranked frame</summary>

View `clothes (0.00, 3.30)` at 12:05. Sources include `02-world.js buildClothesShop, clothesRack`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,064 triangles on visible shadow casters. [Screenshot](round-21/ipad-perf-r21-clothes-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClothesShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,376 | 1 | 1,376 |
| 2 | buildClothesShop, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 804 | 1 | 804 |
| 3 | Ms. Stitch / vetStaff · baked mesh | 0.62 × 0.73 × 0.55 | 3.60, 1.10, 1.25 | 804 | 1 | 804 |
| 4 | buildClothesShop, batch 1 · baked mesh | 12.51 × 2.20 × 5.26 | 0.00, 0.00, 0.00 | 456 | 1 | 456 |
| 5 | buildClothesShop, batch 1 · baked mesh outline | 12.45 × 2.26 × 5.30 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 6 | Ms. Stitch / vetStaff · baked mesh outline | 0.68 × 0.79 × 0.59 | 3.60, 1.10, 1.25 | 312 | 1 | 312 |
| 7 | buildClothesShop scene group · baked mesh | 0.58 × 0.35 × 0.72 | 3.20, 1.16, 0.90 | 256 | 1 | 256 |
| 8 | buildClothesShop scene group · baked mesh outline | 0.61 × 0.34 × 0.75 | 3.20, 1.16, 0.90 | 208 | 1 | 208 |
| 9 | buildClothesShop scene group · baked mesh | 0.60 × 0.51 × 0.54 | 3.20, 1.10, 0.90 | 192 | 1 | 192 |
| 10 | buildClothesShop scene group · baked mesh | 0.64 × 0.81 × 0.55 | 3.60, 1.27, -2.85 | 192 | 1 | 192 |

</details>

<details>
<summary>Flower Shop, facing the displays, touch · 69,578 triangles in the ranked frame</summary>

View `flowers (0.00, 3.20)` at 12:05. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 34,532 triangles on visible shadow casters. [Screenshot](round-21/ipad-perf-r21-flowers-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop scene group · baked mesh | 0.62 × 0.73 × 0.54 | 3.51, 1.23, -2.65 | 408 | 1 | 408 |
| 5 | buildFlowerShop scene group · baked mesh outline | 0.68 × 0.79 × 0.59 | 3.51, 1.23, -2.65 | 312 | 1 | 312 |
| 6 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 7 | buildFlowerShop scene group · baked mesh | 0.64 × 0.81 × 0.55 | 0.23, 1.20, 0.23 | 192 | 1 | 192 |
| 8 | buildFlowerShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 9 | buildFlowerShop scene group · baked mesh outline | 0.70 × 0.87 × 0.60 | 0.23, 1.20, 0.23 | 96 | 1 | 96 |
| 10 | buildFlowerShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | 3.51, 0.02, -2.65 | 60 | 1 | 60 |

</details>

<details>
<summary>Flower Shop, facing the exit, touch · 67,908 triangles in the ranked frame</summary>

View `flowers (0.00, 2.10)` at 21:18. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 33,692 triangles on visible shadow casters. [Screenshot](round-21/iphone-perf-r21-flowers-turned.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildFlowerShop, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 0.14, 1.48, 2.19 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -0.09, 1.45, 2.19 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -0.27, 1.33, 1.95 | 12 | 2 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.27, 1.33, 1.95 | 12 | 2 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.00, 1.54, 1.97 | 12 | 1 | 12 |

</details>

<details>
<summary>Tree Park Hard finish, touch · 928,898 triangles in the ranked frame</summary>

View `city (129.95, -54.30)` at 21:18. Sources include `09-mainloop.js buildTreePark and tpZipLine`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 26 glow or transparent meshes and 403,519 triangles on visible shadow casters. [Screenshot](round-21/iphone-perf-r21-tree-park-touch.jpg)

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
<summary>Playground slide approach, touch · 622,158 triangles in the ranked frame</summary>

View `city (-37.30, 37.25)` at 21:18. Sources include `02-world.js buildCity and 03-game.js updateRide`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 9 glow or transparent meshes and 266,568 triangles on visible shadow casters. [Screenshot](round-21/iphone-perf-r21-playground-touch.jpg)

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
<summary>Apartments top floor stairs, touch · 1,968 triangles in the ranked frame</summary>

View `apt3 (5.25, -0.20)` at 21:18. Sources include `02-world.js buildAptFloor and 03-game.js climbUpdate`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 136 triangles on visible shadow casters. [Screenshot](round-21/iphone-perf-r21-apartments-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildAptFloor, batch 0 · Sphere outline | 0.40 × 0.40 × 0.38 | 8.67, 0.52, -1.65 | 140 | 1 | 140 |
| 2 | buildAptFloor, batch 0 · Sphere outline | 0.34 × 0.34 × 0.32 | 8.82, 0.84, -1.57 | 140 | 1 | 140 |
| 3 | buildAptFloor, batch 0 · Sphere outline | 0.54 × 0.54 × 0.51 | 8.80, 0.62, -1.60 | 140 | 1 | 140 |
| 4 | buildAptFloor, batch 0 · Sphere outline | 0.38 × 0.38 × 0.36 | 8.94, 0.50, -1.54 | 140 | 1 | 140 |
| 5 | buildAptFloor, batch 0 · Sphere | 0.34 × 0.34 × 0.32 | 8.67, 0.52, -1.65 | 140 | 1 | 140 |
| 6 | buildAptFloor, batch 0 · Sphere | 0.28 × 0.28 × 0.27 | 8.82, 0.84, -1.57 | 140 | 1 | 140 |
| 7 | buildAptFloor, batch 0 · Sphere | 0.48 × 0.48 × 0.46 | 8.80, 0.62, -1.60 | 140 | 1 | 140 |
| 8 | buildAptFloor, batch 0 · Sphere | 0.32 × 0.32 × 0.30 | 8.94, 0.50, -1.54 | 140 | 1 | 140 |
| 9 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 5.29, 1.33, -0.33 | 64 | 1 | 64 |
| 10 | buildAptFloor, batch 0 · Cylinder outline | 0.48 × 0.11 × 0.48 | 8.80, 0.37, -1.60 | 48 | 1 | 48 |

</details>

<details>
<summary>Velvet Room table, touch · 49,916 triangles in the ranked frame</summary>

View `mafia (0.20, 3.20)` at 21:18. Sources include `09-mainloop.js buildMafia, mfPeers and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 10 glow or transparent meshes and 13,024 triangles on visible shadow casters. [Screenshot](round-21/ipad-perf-r21-velvet-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 7 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |
| 8 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | 1.50, 1.72, -3.79 | 400 | 4 | 400 |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | 1.50, 1.72, -3.79 | 400 | 4 | 400 |

</details>

<details>
<summary>Home dance floor · 6,336 triangles in the ranked frame</summary>

View `home (0.00, 1.38)` at 12:33. Sources include `02-world.js buildHome and 09-mainloop.js dnPeer, dnTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 9 glow or transparent meshes and 2,314 triangles on visible shadow casters. [Screenshot](round-21/iphone-perf-r21-home-dance.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.01, 1.06, -0.35 | 416 | 1 | 416 |
| 6 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.08, 0.61, -0.28 | 180 | 2 | 180 |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.87, 0.62, -0.28 | 180 | 2 | 180 |
| 8 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -1.08, 0.61, -0.28 | 180 | 2 | 180 |
| 9 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.87, 0.62, -0.28 | 180 | 2 | 180 |
| 10 | dance floor FX · Circle | 2.00 × 2.00 × 0.00 | 0.00, 0.00, -0.35 | 12 | 22 (11 instanced here) | 132 |

</details>

## Routes and self-review

The evidence folder contains **371 screenshots** (102 PC, 97 iPad, 172 iPhone). The PC photographer took day and winter-night views of the shop façades and rooms, the playground equipment and its approaches, Tree Park platforms, all three apartment façades, and each accessible floor. The six-player room stayed connected while both teams worked. The observer rechecks used separate two-player rooms to keep the actor and camera together during each action.

- **Salon and Clothes Shop.** Finished two jobs with full pay on the six-player route. Repeated the chair comparison on two more customers, then bought a cap and heart glasses, tried them on, saved and checked the outfit from a friend’s page. Buying a swatch legitimately returned to the catalog. An impatient script looking for a back button had made it look as if the purchase had stalled. [Second salon payment](round-21/iphone-r21-TownPlayer-salon-client-2-pay.jpg), [clothes purchase](round-21/iphone-r21-ShopPlayer-shop-hearts-receipt.jpg), [watcher sees outfit](round-21/ipad-r21-ShopWatcher-clothes-watcher-new-look.jpg).

- **Flower Shop and phone.** Bought tulips, fern, bonsai and lavender, checked the home inventory and opened the Quest app. Walked the front aisle, sales counter and display wall from both sides. [Stock after purchase](round-21/iphone-r21-TownPlayer-flowers-receipt.jpg), [night shop view](round-21/pc-r21-TownCamera-flowers-21-3.jpg), [Quest card](round-21/iphone-r21-TownPlayer-phone-quest-after-buy.jpg).

- **Playground and Tree Park.** Tested swing pumps and getting off, climbed and rode the slide, and completed the Easy route using PC movement and jumps. The finish recorded **10.8 s** and awarded **20 coins**. Took the zip line and landed normally. Sampled the Hard finish for geometry. The already logged Hard checkpoint triangle and remote zip pose are excluded from the new list. [Easy completion](round-21/pc-r21-CoursePlayer-easy-finish-result.jpg), [zip landing](round-21/pc-r21-CoursePlayer-easy-zip-landing.jpg).

- **Apartments.** Used separate street doors, knocked, took the stairs up and down, checked the Friends route and entered the club through door 31. Photographed upper windows and balcony-like exterior structures from street level. The tested shared apartment halls offered stairs. I found no lift control or route onto the exterior structures. [Knock](round-21/iphone-r21-TownPlayer-apartment-1-knock.jpg), [park façade](round-21/pc-r21-TownCamera-apt1ap3-street-2.jpg), [door 31](round-21/ipad-r21-DoorVisitor-door-31.jpg).

- **Other player actions.** Bought café cocoa, completed three darts for **26**, fed Waffles and finished a pet dance practice. The known remote darts pose is excluded. No uncaught page errors were recorded by the six simultaneous clients or the completed supplemental shop and minigame runs. [Three darts](round-21/iphone-team-a-ShopPlayer-darts-three-result.jpg), [pet feeding](round-21/iphone-r21-MinigamePlayer-pet-care-result.jpg), [dance result](round-21/iphone-r21-MinigamePlayer-dance-result.jpg).

## Velvet Room multiplayer

Three touch clients played **two complete Mafia games with four regulars**. They let the phase timers run in real time. A separate iPad pass verified the route from the park apartments via door 31. For the simultaneous matches the test placed the three clients by the table. Team A remained in the same relay room throughout. [Club entry](round-21/ipad-r21-DoorVisitor-velvet-entry.jpg).

Body taps hit the visible torso around **1.01 m high**. A camera ray verified the intended body at the touch point, and the touch hit the play surface. **23 of 23** sampled live selections chose the intended character. The iPad recorded 3 night picks, 1 day accusations and 1 votes. The iPhones recorded 4 night picks, 7 day accusations and 7 votes combined. The Round 20 bare-felt issue is excluded. [iPad Detective body tap](round-21/ipad-team-b-June-proof-g2-night-2-night-after.jpg), [iPhone Mafia body tap](round-21/iphone-team-b-Sol-proof-g2-night-2-night-after.jpg), [iPad vote](round-21/ipad-team-b-June-proof-g2-vote-1-vote-after.jpg) and [iPhone vote](round-21/iphone-team-b-Sol-proof-g2-vote-1-vote-after.jpg).

- **Match 1, four rounds.** The Detective’s eyes stayed open and the private result appeared on the checked character at dawn. The Mafia caught the Detective in round 1. The Townsfolk saw closed eyes at night and the wake view at dawn. A Mafia regular was voted out, the Doctor prevented deaths on nights 2 and 3, and one vote tied. After elimination the human players could watch and lost live voting actions. The final vote eliminated a town regular and the Mafia won. [Detective night](round-21/ipad-team-b-June-g1-night-1.jpg), [Townsfolk night](round-21/iphone-team-b-Sol-g1-night-1.jpg), [ghost night](round-21/ipad-team-b-June-g1-night-2.jpg), [result](round-21/ipad-team-b-June-g1-result.jpg).

- **Match 2, two rounds.** The Mafia teammates could pick while awake and saw each other’s role marker. They caught Big Sal, the town voted out Tony, then Vinny was caught. The result declared a Mafia win with the three humans still alive. The Detective’s check mark for Tony was private to June. [Detective result on the tag](round-21/ipad-team-b-June-g2-day-1.jpg), [Mafia teammate marker](round-21/iphone-team-b-Sol-g2-day-1.jpg), [iPhone result](round-21/iphone-team-b-Sol-g2-result.jpg).

- **Doctor view control.** In a separate staged iPad test the Doctor stayed awake, tapped a regular’s body and saw the dawn save message after the opposing targets were set to match. The live match supplied two naturally occurring saves. [Doctor’s night view](round-21/ipad-team-b-DoctorControl-before-protection.jpg), [protected at dawn](round-21/ipad-team-b-DoctorControl-dawn-protection.jpg).

## Suggested fix order

| Order | Find | Likely cause and targeted fix |
| ---: | --- | --- |
| 1 | C02 · Discarding a Mafia match | `mfPlayClick` calls `mfEndGame` directly in `js/09-mainloop.js`. Label the stop control and ask for confirmation before replacing the active game. Preserve the active phase and votes when the host resumes play. |
| 2 | C01 · Apartment identity | `mpTick`, `peerSpot` and `warpTo` in `js/03-game.js` use the shared floor scene without `APT.b`. Send building and floor identity together, match both before drawing a visitor, and carry the building through Friends → Go and the street exit. |
| 3 | A01 · Remote outfit resource leak | `mpDropAv` in `js/03-game.js` removes the avatar root. Release the old avatar’s owned geometries and nameplate material/map at that boundary, and keep shared palette materials alive. |
| 4 | R18 A02 · Opaque bus arrival | `busRideFx` in `js/02-world.js` clears the guard when it changes the scene. Keep arrival updates running and suppress main-scene drawing until the cover starts showing the scene. Retest both directions at opacity exactly 1. |
| 5 | B01 · Playground observer pose | `startSwing`, `startSlide`, `updateRide` and `mpTick`/`mpPose` in `js/03-game.js` keep the moving seat and route local. Share the ride and its phase so watchers can animate the seat and place the rider’s body independently of the first-person camera. |
| 6 | B02 · Local Salon customer | `hsPlace` and `hsTick` in `js/02-world.js` place the locally generated Salon customer. Share the active chair and customer appearance with friends in the same shop while the service is underway. |
| 7 | B03 · Stair observer height | `climbUpdate` and `mpTick` in `js/03-game.js` give the local descent a negative height, currently leaving the remote pose at zero. Send a signed height and a stair movement state, then test the watcher pose on both down flights. |
