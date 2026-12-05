# Cozy Town bug hunt · Round 22

Tested build **2026120517** from `claude/hunt-fixes`, with the game changes from [`607e7ec`](https://github.com/cute-games/cozy-town/commit/607e7ec7da412914fb22c401953fcb29a521952f) in [PR 97](https://github.com/cute-games/cozy-town/pull/97). The tested branch tip was `7633eec`. The later fetched tip `d7d3fea` only updates `HANDOFF.md` and carries the same game files and build stamp. Served a detached checkout over Python HTTP. Used Chromium through Playwright with PC **1366×768** mouse and keyboard, iPad **1180×820** touch, and landscape iPhone **844×390** touch, in light and dark themes during winter day and night.

Six independent browser profiles shared an isolated local relay. Position and clock controls prepared the tests. Findings distinguish observed controls from any staged inputs. Severity **1** means low impact or visual, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss. Requested rechecks are separate from new findings.

## Rechecks

| Earlier find | Result | Reproduction and control | Screenshots |
| --- | --- | --- | --- |
| R19 C01 · Public seats | **Fixed** | Tested the Café, Library beanbag, Ice Cream Shop, Bakery and a Pizzeria chair as a check of the shared implementation. In each room the iPhone guest saw **Taken by Biscuit** and remained standing after tapping. Once Biscuit stood, the same chair offered **Sit down** and the guest could sit. | [Café](round-22/iphone-r22-cafe-taken.jpg), [Library](round-22/iphone-r22-library-taken.jpg), [Ice Cream Shop](round-22/iphone-r22-icecream-taken.jpg), [Bakery](round-22/iphone-r22-bakery-taken.jpg), [freed chair](round-22/iphone-r22-cafe-free-control.jpg) |
| R19 C03 · Flat sand patch | **Partially fixed** | At stage 0 the player can enter the flat patch, but a straight keyboard walk stops at `z=3.31` heading north or `x=−1.69` heading west, **0.31 m** from the centre. The built castle stops the same path **1.45 m** out. After the wave reset the 0.31 m block returns. An offset walk succeeds. `castleShow` leaves the stage-zero circle at radius 0.01 m, and the collision code adds the 0.30 m body radius. | [Empty patch north approach](round-22/pc-sand22-empty-block-1.jpg), [empty patch west approach](round-22/pc-sand22-empty-block-2.jpg), [built castle](round-22/pc-sand22-built-block.jpg), [wave reset](round-22/pc-sand22-reset-block.jpg) |
| R21 C01 · Apartment buildings | **Fixed** | With both peers confirmed on the same floor but reporting different building IDs, neither avatar was visible. Repeated in two building pairs on floors 1 and 2. Friends → Go moved the PC player from `ap1` floor 2 to `ap3` floor 3. The friend was visible there, and leaving through the ground-floor exit returned the caller to the park doors at `(-59.68, 25.00)`. | [Separate park and Pet Shop halls](round-22/pc-r22-ap3-ap2-separate.jpg), [second-floor control](round-22/iphone-r22-ap3-ap1-separate.jpg), [friend’s building](round-22/pc-r22-friend-go-building.jpg), [correct street exit](round-22/pc-r22-friend-go-exit.jpg) |
| R21 A01 · Remote outfit rebuild | **Fixed** | A friend saved Cap → None → Cap → None. The watcher’s four old roots detached. All **60 of 60** tracked geometries and **4 of 4** nameplate textures emitted a disposal event. Once warmed, the watcher stayed at **564–566** geometries and **31** textures. | [First change](round-22/ipad-r22-CapObserver-avatar-after-1.jpg), [second change](round-22/ipad-r22-CapObserver-avatar-after-2.jpg), [fourth change](round-22/ipad-r22-CapObserver-avatar-after-4.jpg) |
| R18 A02 · Opaque bus cover | **Arrival hold fixed, fade edges still draw** | On iPhone the destination made **0 draws in 20 outbound and 21 return opaque hold frames**, and one opaque frame drew before the guard on outbound. An iPad repeat counted computed opacity of exactly 1 even after the cover class was removed. It made **0 draws in 3 outbound and 9 return opaque hold frames**, then **3 outbound and 6 return draws** at the fade-out edge while opacity was still 1. Two return frames also drew before the guard. Both round trips arrived normally. | [iPhone outbound cover](round-22/iphone-bus22-out.jpg), [iPad return cover](round-22/ipad-bus22-strict-back.jpg), [iPad after arrival](round-22/ipad-trip18-bus22-strict-back-landed.jpg) |
| Flower Shop stands | **Looks the same from the aisle** | Matched wide and near camera positions across builds 2026120516 and 2026120517. The two large fixture batches together fell from **67,080 to 47,280 submitted triangles** (**−29.5%**). Pot spacing, colour blocks and the flower silhouette looked alike at normal walking distance. The near view shows slightly simpler curves around some blossoms. The shop still uses the same two big draws for those fixtures. | [Wide before](round-22/pc-r22-flower-wide-before.jpg), [wide after](round-22/pc-r22-flower-wide-after.jpg), [near before](round-22/pc-r22-flower-close-before.jpg), [near after](round-22/pc-r22-flower-close-after.jpg) |

## Confirmed new findings

| ID | Severity | Room and local x,z | What happens and how I rechecked it | Screenshots |
| --- | ---: | --- | --- | --- |
| A01 | 2 | Toy Store claw machine local `(−5.20, −1.75)`, controls near `(−3.45, −1.75)` | Win a capsule and tap **Done**. The opened capsule and caught model are removed. Across two wins, **0 of 6** tracked geometries on those models emitted disposal events. The warmed renderer count grew **612 → 614 → 616** with the machine still in view. | [First win](round-22/iphone-r22-Player-claw-result-2.jpg), [first cleanup](round-22/iphone-r22-Player-claw-freed-2.jpg), [second win](round-22/iphone-r22-Player-claw-result-3.jpg), [second cleanup](round-22/iphone-r22-Player-claw-freed-3.jpg) |
| B01 | 1 | Toy Store claw machine `(−5.20, −1.75)`, watcher near `(−3.20, −0.25)` | A player wins and the claw lifts a capsule. A friend in the same store can see the player beside the machine, but the claw remains parked on the watcher’s page, with its own resting capsules. Repeated on two wins. The watcher’s claw coordinates stayed fixed at `(−4.89, −1.39)` as the player’s differed by about 0.4 m. | [First lift](round-22/iphone-r22-Player-claw-round-2-lift.jpg), [first watcher](round-22/ipad-r22-Watcher-claw-round-2-observer.jpg), [second lift](round-22/iphone-r22-Player-claw-round-3-lift.jpg), [second watcher](round-22/ipad-r22-Watcher-claw-round-3-observer.jpg) |
| C01 | 1 | Toy Store claw controls `(−3.45, −1.75)` | The claw opening card still offers an enabled **Play! (10 🪙)** after the daily limit of ten prizes. In two checks with a capped save the button did nothing except show an empty-machine toast. No coins were taken. The same button started play and charged ten coins at nine prizes. | [Enabled at the cap](round-22/pc-r22-claw-limit-1-enabled.jpg), [repeat toast](round-22/pc-r22-claw-limit-2-denied.jpg), [nine-prize control](round-22/pc-r22-claw-limit-control.jpg) |
| B02 | 1 | Own home upgrade plaque, test yard near `(-107.60, 5.95)`, downstairs stair footprint near `(−5.15, −0.35)` | **Bigger house** promises “Your downstairs stays just as it is: nothing moves.” Buying floor 2 deliberately puts furniture in the stair footprint into **My stuff**. Reproduced with a wardrobe on iPhone and an armchair on PC. The stair stayed clear in both checks. | [Promise](round-22/iphone-r22-Player-home-upgrade-promise.jpg), [wardrobe in My stuff](round-22/iphone-r22-Player-home-upgrade-mystuff.jpg), [PC repeat with armchair](round-22/pc-r22-house-item-moved-repeat.jpg) |
| B03 | 1 | Duck Dock deck near `(67.64, 67.64)` | A player standing near the end of the pier has their shoes buried in the wooden deck on the watcher’s page. The deck top is **0.13 m** above ground, but the actor’s standing height was zero from both camera passes. Repeated by walking out to the tip in winter daylight and snow at night. | [Daytime shoes](round-22/ipad-r22-Watcher-dock-1-shoes.jpg), [winter night shoes](round-22/ipad-r22-Watcher-dock-2-shoes.jpg) |
| B04 | 1 | Duck Dock tip near `(67.68, 67.68)`, watcher near `(64.65, 66.00)` | When one player taps **Feed the ducks**, their bread count drops and all three lake ducks enter their feeding behavior. A friend beside the pier sees the actor but their ducks stay in the normal wandering behavior. Repeated at the tip in daylight and snow at night, plus a separate feed at the shore. | [Feeder in daylight](round-22/iphone-r22-Player-dock-tip-1-feeding.jpg), [daylight watcher](round-22/ipad-r22-Watcher-dock-tip-1-watch-feeding.jpg), [night feeder](round-22/iphone-r22-Player-dock-tip-2-feeding.jpg), [night watcher](round-22/ipad-r22-Watcher-dock-tip-2-watch-feeding.jpg) |
| C02 | 1 | Pet Shop ground floor near `(−3.48, 1.00)` and Waffles above near `(−4.60, 0.80)` | The ground-floor action offers **Pet Waffles** through the ceiling. Tapping opens the card that says the dog sniffs the player’s hand, with Pet and Play buttons. Reproduced with the owner and dog one floor and two floors above. The watcher’s camera remained at ground level in both cases. | [Through floor 2](round-22/ipad-r22-GroundWatcher-pet-reach-1-card.jpg), [through floor 3](round-22/ipad-r22-GroundWatcher-pet-reach-2-card.jpg), [owner on floor 3](round-22/iphone-r22-WafflesOwner-pet-reach-2-owner.jpg) |
| C03 | 2 | Pet Shop, host around `(−4.45, −1.15)` upstairs and guest arrivals around `(−4.45, −3.55)` downstairs | **Friends → Go** reports success and enters the Pet Shop, but it puts the guest on floor 1. The iPad test went to a friend on floor 2 (**3.34 m**), and a separate PC pass went to the same friend on floor 3 (**6.54 m**). In both the guest’s height was **0 m**. The same-floor control arrived beside the friend. | [iPad Friends list](round-22/ipad-r22-PetShopGuest-petshop-go-1-menu.jpg), [iPad floor 1 arrival](round-22/ipad-r22-PetShopGuest-petshop-go-1-result.jpg), [PC repeat](round-22/pc-r22-PetShopGuest-petshop-go-2-result.jpg), [same-floor control](round-22/pc-r22-PetShopGuest-petshop-go-3-result.jpg) |
| C04 | 1 | Velvet Room Mafia table, host seat near `(0.00, −3.31)` | A split Mafia night pick quietly catches the tied target who appears first in the seat list. In the live match, Nell’s confirmed body tap picked Gina while dawn announced Sol. Two separate staged 1–1 tallies swapped which Mafia picked Tony and Vinny. Both caught Tony, the earlier seated target, with no tie explanation. | [Live iPhone pick](round-22/iphone-team-b-Nell-proof-g2-night-1-night-after.jpg), [live dawn result](round-22/ipad-team-b-June-g2-day-1.jpg), [first tie control](round-22/iphone-r22-night-order-1-dawn.jpg), [swapped tie control](round-22/iphone-r22-night-order-2-dawn.jpg) |

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. Physical device performance may differ. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Pet Shop floor 1, day | PC | 1.10 | 5.43 | 108,448 | 366 | 35 | [View](round-22/pc-perf-r22-pet-f1-12.jpg) |
| Pet Shop floor 2, day | PC | 1.15 | 5.22 | 119,280 | 258 | 36 | [View](round-22/pc-perf-r22-pet-f2-12.jpg) |
| Pet Shop floor 3, day | PC | 0.60 | 8.27 | 145,820 | 358 | 36 | [View](round-22/pc-perf-r22-pet-f3-12.jpg) |
| Pet Shop floor 3, night | PC | 0.33 | 9.15 | 142,800 | 357 | 63 | [View](round-22/pc-perf-r22-pet-f3-21.jpg) |
| Toy Store, day | PC | 0.82 | 6.08 | 30,198 | 130 | 41 | [View](round-22/pc-perf-r22-toys-12.jpg) |
| Pizzeria, day | PC | 0.85 | 5.90 | 6,034 | 31 | 45 | [View](round-22/pc-perf-r22-pizza-12.jpg) |
| Pizzeria, winter dawn | PC | 0.78 | 5.12 | 6,034 | 31 | 63 | [View](round-22/pc-perf-r22-pizza-21.jpg) |
| Duck Dock entrance, day | PC | 0.53 | 5.63 | 197,393 | 74 | 46 | [View](round-22/pc-perf-r22-dock-12.jpg) |
| Duck Dock entrance, winter morning | PC | 0.23 | 8.65 | 195,735 | 45 | 63 | [View](round-22/pc-perf-r22-dock-21.jpg) |
| Lake shore, winter evening | PC | 0.21 | 9.43 | 437,018 | 158 | 60 | [View](round-22/pc-perf-r22-lake-12.jpg) |
| Home ground floor, winter night | PC | 0.69 | 5.80 | 4,214 | 78 | 63 | [View](round-22/pc-perf-r22-home-12.jpg) |
| Pet Shop floor 3, seal view | iPhone | 1.22 | 5.75 | 48,172 | 56 | 33 | [View](round-22/iphone-perf-r22-pets-upper-touch.jpg) |
| Duck Dock tip, touch | iPad | 0.38 | 7.97 | 200,437 | 47 | 29 | [View](round-22/ipad-perf-r22-dock-touch.jpg) |
| Furnished second floor, touch | iPhone | 1.89 | 5.30 | 3,038 | 28 | 44 | [View](round-22/iphone-perf-r22-home-second-floor-touch.jpg) |
| Pet Shop floor 1, touch | iPad | 0.41 | 7.32 | 103,386 | 356 | 28 | [View](round-22/ipad-perf-r22-pet-f1-touch.jpg) |
| Pet Shop floor 2, touch | iPad | 0.65 | 6.18 | 112,264 | 229 | 30 | [View](round-22/ipad-perf-r22-pet-f2-touch.jpg) |
| Pet Shop floor 3, touch | iPad | 0.60 | 6.67 | 113,304 | 186 | 30 | [View](round-22/ipad-perf-r22-pet-f3-touch.jpg) |
| Pizzeria, touch | iPad | 1.55 | 5.17 | 6,020 | 29 | 37 | [View](round-22/ipad-perf-r22-pizza-touch.jpg) |
| Duck Dock, winter night touch | iPad | 0.45 | 8.90 | 200,437 | 47 | 38 | [View](round-22/ipad-perf-r22-dock-night-touch.jpg) |
| Home second-floor room, touch | iPad | 0.76 | 5.23 | 2,898 | 25 | 41 | [View](round-22/ipad-perf-r22-home-upper-touch.jpg) |
| Home pet dance practice | iPhone | 0.98 | 6.13 | 6,260 | 119 | 37 | [View](round-22/iphone-perf-r22-home-dance.jpg) |
| Beach sand patch, touch | iPad | 1.04 | 6.75 | 40,890 | 35 | 55 | [View](round-22/ipad-perf-r22-beach.jpg) |
| Toy Store claw machine | iPad | 0.57 | 5.27 | 22,986 | 54 | 34 | [View](round-22/ipad-perf-r22-toys-claw.jpg) |
| Velvet Room table | iPad | 0.53 | 7.48 | 51,216 | 414 | 55 | [View](round-22/ipad-perf-r22-velvet.jpg) |
| Darts lane | iPad | 1.03 | 5.83 | 20,948 | 15 | 55 | [View](round-22/ipad-perf-r22-darts.jpg) |
| Flower Shop, prior build | PC | 0.87 | 5.77 | 68,510 | 27 | 32 | [View](round-22/pc-perf-r22-flower-wide-before.jpg) |
| Flower Shop, current build | PC | 1.25 | 5.58 | 48,806 | 27 | 30 | [View](round-22/pc-perf-r22-flower-wide-after.jpg) |
| Flower Shop, close, prior build | PC | 0.58 | 8.55 | 67,898 | 14 | 32 | [View](round-22/pc-perf-r22-flower-close-before.jpg) |
| Flower Shop, close, current build | PC | 1.17 | 5.15 | 48,638 | 26 | 30 | [View](round-22/pc-perf-r22-flower-close-after.jpg) |

The highest triangle sample was **Lake shore, winter evening** with **437,018 triangles** and **158 draws**. Its largest single submission was buildCity, distant scenery · baked mesh outline at **36,618 triangles**. The camera frustum contained about **167,816 triangles** on shadow casters and **3** transparent or glow meshes, with 1 HemisphereLight, 1 DirectionalLight shadow. The frustum counts describe geometry and effects in view. Individual light timings would need a separate GPU profile.

**Geometry candidates**

- **Pet Shop.** Split the static shell and displays by floor and by the open central sightline. Start with backs, undersides and dense shelf detail fully hidden from the sampled camera. Keep the central atrium sightlines and the outlines on recognizable animals. Reduce segments on tiny buried or distant rounded parts. Each section can be rejected independently by the view frustum.
- **Toy Store.** Preserve playfield clarity. Merge repeated static shelves by bay, remove internal shelf intersections, and use fewer round segments on miniature toys. Keep the claw head, capsule targets and other moving pieces independent.
- **Pizzeria.** The pickup framing draws a small indoor set. The stack of closed pizza boxes can omit touching faces. The little ends of chimney and pizza toppings can lose segments while the oven dome keeps its silhouette.
- **Duck Dock and lake.** Split the distant town/scenery batches by section so a water-facing camera can cull the town. Trim unseen cap faces between planks and posts. Use fewer segments in small stones and rail posts while preserving the deck edge. Measure effects and the main shadow map separately before changing the lake’s transparent treatment.
- **Home.** Cull by floor and retain stair openings. Bottom faces on furniture that touches the floor and unseen surfaces between attached parts can be removed. Reuse shared geometry for repeated furniture. The submitted triangle count still scales with visible copies.
- **Velvet Room.** Cull room pieces by doorway and cut faces concealed by seats, booth supports and wall fixtures. Keep separate moving heads and arms for character picks. Preserve the warm main lights while profiling transparent glows and shadowing independently.
- **Flower Shop.** Keep the new blossom and leaf segment counts. The remaining large fixture batch can be divided by bay so facing a different wall skips outlets outside the camera view.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Pet Shop floor 1, day · 108,448 triangles in the ranked frame</summary>

View `pets (0.73, 4.36)` at 12:53. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 30,876 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-pet-f1-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 6 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.56, 4.08, -3.01 | 1,260 | 12 | 1,260 |
| 7 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.45, 4.09, -3.15 | 1,260 | 12 | 1,260 |
| 8 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.66, 3.53, -3.13 | 1,260 | 12 | 1,260 |
| 9 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.65, 3.38, -3.12 | 1,260 | 12 | 1,260 |
| 10 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.42, 3.53, -3.29 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Pet Shop floor 2, day · 118,760 triangles in the ranked frame</summary>

View `pets (-2.81, 3.58)` at 13:48. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 30,028 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-pet-f2-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop scene group · baked mesh outline | 1.15 × 1.15 × 1.06 | -5.35, 7.47, -2.99 | 1,320 | 1 | 1,320 |
| 6 | buildPetShop scene group · baked mesh | 1.12 × 1.12 × 1.05 | -5.35, 7.47, -2.99 | 1,320 | 1 | 1,320 |
| 7 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 8 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.54, 4.09, -3.07 | 1,260 | 12 | 1,260 |
| 9 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 4.08, -3.16 | 1,260 | 12 | 1,260 |
| 10 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.66, 3.53, -3.13 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Pet Shop floor 3, day · 144,276 triangles in the ranked frame</summary>

View `pets (4.03, 2.18)` at 14:55. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 29,956 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-pet-f3-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop scene group · baked mesh outline | 1.15 × 1.15 × 1.06 | -5.35, 7.32, -2.97 | 1,320 | 1 | 1,320 |
| 6 | buildPetShop scene group · baked mesh | 1.12 × 1.12 × 1.05 | -5.35, 7.32, -2.97 | 1,320 | 1 | 1,320 |
| 7 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 8 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.34, 4.08, -3.16 | 1,260 | 12 | 1,260 |
| 9 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.51, 4.09, -3.10 | 1,260 | 12 | 1,260 |
| 10 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.42, 3.53, -3.29 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Pet Shop floor 3, night · 142,476 triangles in the ranked frame</summary>

View `pets (4.03, 2.18)` at 04:56. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,756 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-pet-f3-21.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop scene group · baked mesh outline | 1.15 × 1.15 × 1.06 | -5.35, 7.41, -2.98 | 1,320 | 1 | 1,320 |
| 6 | buildPetShop scene group · baked mesh | 1.12 × 1.12 × 1.05 | -5.35, 7.41, -2.98 | 1,320 | 1 | 1,320 |
| 7 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 8 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.56, 4.08, -3.01 | 1,260 | 12 | 1,260 |
| 9 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.44, 4.09, -3.15 | 1,260 | 12 | 1,260 |
| 10 | buildPetShop scene group · Sphere outline | 2.00 × 2.00 × 1.99 | -4.42, 3.53, -3.29 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Toy Store, day · 30,198 triangles in the ranked frame</summary>

View `toys (2.28, 3.98)` at 15:53. Sources include `02-world.js buildToyStore, toyShelf and buildClaw`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 14,058 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-toys-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 |
| 3 | Mr. Toby / buildActors · baked mesh | 0.68 × 0.51 × 0.56 | -4.60, 1.10, 0.20 | 716 | 1 | 716 |
| 4 | Mr. Toby / buildActors · baked mesh outline | 0.74 × 0.57 × 0.61 | -4.60, 1.10, 0.20 | 620 | 1 | 620 |
| 5 | TownWatcher / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 1.50, 1.10, 2.90 | 416 | 2 | 416 |
| 6 | TownPlayer / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.50, 1.10, 2.90 | 416 | 2 | 416 |
| 7 | buildToyStore scene group · baked mesh | 0.62 × 0.73 × 0.54 | 3.51, 1.26, 0.88 | 408 | 2 | 408 |
| 8 | buildToyStore scene group · baked mesh | 0.62 × 0.73 × 0.54 | 3.53, 0.97, -3.30 | 408 | 2 | 408 |
| 9 | buildToyStore, batch 5 · baked mesh | 0.19 × 0.26 × 0.19 | -5.34, 1.10, -1.41 | 400 | 2 | 400 |
| 10 | buildToyStore, batch 5 · baked mesh | 0.19 × 0.26 × 0.19 | -5.14, 1.10, -2.09 | 400 | 2 | 400 |

</details>

<details>
<summary>Pizzeria, day · 6,034 triangles in the ranked frame</summary>

View `pizza (0.88, 4.18)` at 16:34. Sources include `02-world.js buildPizzeria and 06-jobs.js chefTalk`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,324 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-pizza-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,728 | 1 | 2,728 |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,456 | 1 | 1,456 |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 7 | buildPizzeria, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.29, 1.05, -3.90 | 24 | 2 | 24 |

</details>

<details>
<summary>Pizzeria, winter dawn · 6,034 triangles in the ranked frame</summary>

View `pizza (0.88, 4.18)` at 06:12. Sources include `02-world.js buildPizzeria and 06-jobs.js chefTalk`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,324 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-pizza-21.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,728 | 1 | 2,728 |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,456 | 1 | 1,456 |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 7 | buildPizzeria, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.29, 1.05, -3.90 | 24 | 2 | 24 |

</details>

<details>
<summary>Duck Dock entrance, day · 197,457 triangles in the ranked frame</summary>

View `city (59.53, 60.08)` at 17:30. Sources include `02-world.js buildCity and 03-game.js updDucks`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 46,692 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-dock-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 0.00, 0.00, 0.00 | 7,768 | 1 | 7,768 |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 0.00, 0.00, 0.00 | 7,676 | 1 | 7,676 |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 0.00, 0.00, 0.00 | 7,448 | 1 | 7,448 |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 0.00, 0.00, 0.00 | 5,900 | 1 | 5,900 |

</details>

<details>
<summary>Duck Dock entrance, winter morning · 195,735 triangles in the ranked frame</summary>

View `city (59.53, 60.08)` at 07:51. Sources include `02-world.js buildCity and 03-game.js updDucks`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 45,792 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-dock-21.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 0.00, 0.00, 0.00 | 7,768 | 1 | 7,768 |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 0.00, 0.00, 0.00 | 7,676 | 1 | 7,676 |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 0.00, 0.00, 0.00 | 7,448 | 1 | 7,448 |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 0.00, 0.00, 0.00 | 5,900 | 1 | 5,900 |

</details>

<details>
<summary>Lake shore, winter evening · 437,018 triangles in the ranked frame</summary>

View `city (60.93, 70.38)` at 20:14. Sources include `02-world.js buildCity and 03-game.js updDucks`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 3 glow or transparent meshes and 167,816 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-lake-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 7 | buildCity, batch 0 · baked mesh | 34.65 × 9.62 × 46.25 | 0.00, 0.00, 0.00 | 9,638 | 1 | 9,638 |
| 8 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 |
| 9 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 |
| 10 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 0.00, 0.00, 0.00 | 9,084 | 1 | 9,084 |

</details>

<details>
<summary>Home ground floor, winter night · 4,214 triangles in the ranked frame</summary>

View `home (3.18, 3.73)` at 22:34. Sources include `02-world.js buildHome, homeShell and 03-game.js addHomeItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 1,550 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-home-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 5 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.60, 1.44, -2.35 | 56 | 1 | 56 |
| 6 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.60, 0.03, -2.35 | 56 | 1 | 56 |
| 7 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | -2.60, 0.03, -2.35 | 56 | 1 | 56 |
| 8 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | -2.60, 1.44, -2.35 | 56 | 1 | 56 |
| 9 | buildHome, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 |
| 10 | buildHome, batch 1 · baked mesh | 12.60 × 3.20 × 10.60 | 0.00, 0.00, 0.00 | 48 | 1 | 48 |

</details>

<details>
<summary>Pet Shop floor 3, seal view · 48,172 triangles in the ranked frame</summary>

View `pets (0.80, -1.69)` at 12:26. Sources include `02-world.js buildPetShop, 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,754 triangles on visible shadow casters. [Screenshot](round-22/iphone-perf-r22-pets-upper-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop scene group · Sphere outline | 0.16 × 0.16 × 0.16 | 1.60, 7.38, -2.68 | 252 | 1 | 252 |
| 6 | buildPetShop scene group · Sphere outline | 0.36 × 0.36 × 0.35 | 1.40, 7.42, -2.82 | 252 | 1 | 252 |
| 7 | buildPetShop scene group · Sphere outline | 0.40 × 0.40 × 0.39 | 1.01, 7.08, -3.20 | 252 | 1 | 252 |
| 8 | buildPetShop scene group · Sphere outline | 0.20 × 0.20 × 0.19 | 0.61, 6.94, -3.62 | 252 | 1 | 252 |
| 9 | buildPetShop scene group · Sphere | 0.30 × 0.30 × 0.29 | 1.40, 7.42, -2.82 | 252 | 1 | 252 |
| 10 | buildPetShop scene group · Sphere | 0.34 × 0.34 × 0.33 | 1.01, 7.08, -3.20 | 252 | 1 | 252 |

</details>

<details>
<summary>Duck Dock tip, touch · 200,437 triangles in the ranked frame</summary>

View `city (64.65, 66.00)` at 21:18. Sources include `02-world.js buildCity and 03-game.js updDucks`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 45,856 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-dock-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 0.00, 0.00, 0.00 | 7,768 | 1 | 7,768 |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 0.00, 0.00, 0.00 | 7,676 | 1 | 7,676 |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 0.00, 0.00, 0.00 | 7,448 | 1 | 7,448 |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 0.00, 0.00, 0.00 | 5,900 | 1 | 5,900 |

</details>

<details>
<summary>Furnished second floor, touch · 3,038 triangles in the ranked frame</summary>

View `home (0.00, 42.40)` at 12:13. Sources include `02-world.js buildHome and 03-game.js addHomeItem`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 260 triangles on visible shadow casters. [Screenshot](round-22/iphone-perf-r22-home-second-floor-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 2 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 40.00 | 1,440 | 1 | 1,440 |
| 2 | buildHome, batch 2 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 40.00 | 1,032 | 1 | 1,032 |
| 3 | buildHome, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 4 | buildHome, batch 2 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 40.00 | 108 | 1 | 108 |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.05, 1.33, 42.27 | 64 | 2 | 64 |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.15, 1.33, 42.36 | 64 | 2 | 64 |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.17, 1.48, 42.39 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.04, 1.45, 42.29 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 0.04, 1.54, 42.52 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.30, 1.34, 42.43 | 12 | 2 | 12 |

</details>

<details>
<summary>Pet Shop floor 1, touch · 103,386 triangles in the ranked frame</summary>

View `pets (0.00, 3.98)` at 12:05. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 30,542 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-pet-f1-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | buildPetShop scene group · baked mesh | 0.66 × 0.63 × 0.60 | 2.60, 1.02, 1.20 | 1,276 | 1 | 1,276 |
| 6 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.41, 3.94, -2.96 | 1,260 | 12 | 1,260 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.58, 4.08, -3.02 | 1,260 | 12 | 1,260 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.44, 4.09, -3.14 | 1,260 | 12 | 1,260 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.68, 3.53, -3.13 | 1,260 | 12 | 1,260 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.67, 3.38, -3.12 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Pet Shop floor 2, touch · 112,124 triangles in the ranked frame</summary>

View `pets (-3.54, 3.20)` at 12:05. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,948 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-pet-f2-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | -5.35, 7.48, -2.99 | 1,320 | 1 | 1,320 |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | -5.35, 7.48, -2.99 | 1,320 | 1 | 1,320 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.56, 4.08, -3.01 | 1,260 | 12 | 1,260 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.45, 4.09, -3.15 | 1,260 | 12 | 1,260 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.66, 3.53, -3.13 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Pet Shop floor 3, touch · 113,304 triangles in the ranked frame</summary>

View `pets (3.30, 1.80)` at 21:06. Sources include `02-world.js buildPetShop and 03-game.js updatePen`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 28,744 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-pet-f3-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPetShop, batch 0 · baked mesh | 14.02 × 11.56 × 10.00 | 0.00, -0.08, 0.00 | 23,916 | 1 | 23,916 |
| 2 | buildPetShop, batch 0 · baked mesh outline | 14.06 × 11.61 × 10.06 | 0.00, -0.08, 0.00 | 9,956 | 1 | 9,956 |
| 3 | buildPetShop, batch 1 · baked mesh | 14.60 × 11.30 × 10.60 | 0.00, 0.00, 0.00 | 4,610 | 1 | 4,610 |
| 4 | buildPetShop, batch 1 · baked mesh outline | 12.72 × 10.33 × 9.92 | 0.00, 0.00, 0.00 | 2,862 | 1 | 2,862 |
| 5 | bear / buildActors · baked mesh outline | 1.15 × 1.15 × 1.06 | -5.35, 7.37, -2.98 | 1,320 | 1 | 1,320 |
| 6 | bear / buildActors · baked mesh | 1.12 × 1.12 × 1.05 | -5.35, 7.37, -2.98 | 1,320 | 1 | 1,320 |
| 7 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.38, 3.94, -2.98 | 1,260 | 12 | 1,260 |
| 8 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.41, 4.09, -3.16 | 1,260 | 12 | 1,260 |
| 9 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.55, 4.08, -3.04 | 1,260 | 12 | 1,260 |
| 10 | capybara / buildActors · Sphere outline | 2.00 × 2.00 × 1.99 | -4.42, 3.53, -3.29 | 1,260 | 12 | 1,260 |

</details>

<details>
<summary>Pizzeria, touch · 6,020 triangles in the ranked frame</summary>

View `pizza (0.15, 3.80)` at 21:06. Sources include `02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,312 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-pizza-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,728 | 1 | 2,728 |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,456 | 1 | 1,456 |
| 3 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 5 | Chef Blaze / buildActors · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 6 | Chef Blaze / buildActors · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 7 | buildPizzeria, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 9 | Chef Blaze / buildActors · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 |
| 10 | Chef Blaze / buildActors · baked mesh outline | 0.19 × 0.57 × 0.21 | 1.71, 1.05, -4.00 | 24 | 2 | 24 |

</details>

<details>
<summary>Duck Dock, winter night touch · 200,437 triangles in the ranked frame</summary>

View `city (63.90, 64.10)` at 21:06. Sources include `02-world.js buildCity and 03-game.js updDucks`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 45,856 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-dock-night-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 8.94 × 34.10 | 0.00, 0.00, 0.00 | 9,918 | 1 | 9,918 |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 6 | buildCity, batch 0 · baked mesh outline | 30.04 × 5.77 × 32.34 | 0.00, 0.00, 0.00 | 7,884 | 1 | 7,884 |
| 7 | buildCity, batch 0 · baked mesh | 30.01 × 5.72 × 32.30 | 0.00, 0.00, 0.00 | 7,768 | 1 | 7,768 |
| 8 | buildCity, batch 0 · baked mesh outline | 32.67 × 8.75 × 33.40 | 0.00, 0.00, 0.00 | 7,676 | 1 | 7,676 |
| 9 | buildCity, batch 0 · baked mesh | 33.65 × 8.84 × 34.10 | 0.00, 0.00, 0.00 | 7,448 | 1 | 7,448 |
| 10 | buildCity, batch 0 · baked mesh outline | 31.37 × 4.93 × 30.04 | 0.00, 0.00, 0.00 | 5,900 | 1 | 5,900 |

</details>

<details>
<summary>Home second-floor room, touch · 2,898 triangles in the ranked frame</summary>

View `home (1.50, 42.22)` at 21:06. Sources include `02-world.js homeShell`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 120 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-home-upper-touch.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 2 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 40.00 | 1,440 | 1 | 1,440 |
| 2 | buildHome, batch 2 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 40.00 | 1,032 | 1 | 1,032 |
| 3 | buildHome, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 4 | buildHome, batch 2 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 40.00 | 108 | 1 | 108 |
| 5 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 1.34, 1.48, 42.27 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 1.50, 1.45, 42.10 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 1.79, 1.34, 42.13 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 1.59, 1.54, 42.32 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 1.59, 1.33, 42.31 | 12 | 1 | 12 |
| 10 | armchair / buildFurn · Box outline | 0.26 × 0.40 × 0.96 | 1.80, 0.63, 39.45 | 12 | 2 | 12 |

</details>

<details>
<summary>Home pet dance practice · 6,182 triangles in the ranked frame</summary>

View `home (0.00, 1.38)` at 13:06. Sources include `02-world.js buildHome and 09-mainloop.js dnTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 2,314 triangles on visible shadow casters. [Screenshot](round-22/iphone-perf-r22-home-dance.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.13, 1.06, -0.35 | 416 | 1 | 416 |
| 6 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.19, 0.60, -0.28 | 180 | 2 | 180 |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.99, 0.62, -0.28 | 180 | 2 | 180 |
| 8 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -1.19, 0.60, -0.28 | 180 | 2 | 180 |
| 9 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.99, 0.62, -0.28 | 180 | 2 | 180 |
| 10 | dance floor FX · Circle | 2.00 × 2.00 × 0.00 | 0.00, 0.00, -0.35 | 12 | 22 (11 instanced here) | 132 |

</details>

<details>
<summary>Beach sand patch, touch · 40,890 triangles in the ranked frame</summary>

View `beach (-1.60, 5.10)` at 12:05. Sources include `02-world.js buildBeach and castleShow`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 14,866 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-beach.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 170.20 × 46.21 × 472.40 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 169.28 × 45.31 × 470.63 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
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
<summary>Toy Store claw machine · 22,998 triangles in the ranked frame</summary>

View `toys (-3.45, -1.75)` at 12:11. Sources include `02-world.js buildClaw and 07-designer.js clawCut`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,254 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-toys-claw.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildToyStore, batch 1 · baked mesh | 10.65 × 2.51 × 7.40 | 0.00, 0.00, 0.00 | 9,834 | 1 | 9,834 |
| 2 | buildToyStore, batch 1 · baked mesh outline | 10.71 × 2.55 × 7.46 | 0.00, 0.00, 0.00 | 6,274 | 1 | 6,274 |
| 3 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.31, 1.10, -1.97 | 400 | 2 | 400 |
| 4 | capsule / clawAdd · baked mesh | 0.19 × 0.26 × 0.19 | -5.51, 1.10, -1.96 | 400 | 2 | 400 |
| 5 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.83, 1.10, -1.88 | 392 | 12 | 392 |
| 6 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.86, 1.10, -1.69 | 392 | 12 | 392 |
| 7 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -4.88, 1.10, -2.13 | 392 | 12 | 392 |
| 8 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.04, 1.10, -1.93 | 392 | 12 | 392 |
| 9 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.11, 1.10, -1.34 | 392 | 12 | 392 |
| 10 | capsule / clawAdd · baked mesh | 0.19 × 0.17 × 0.19 | -5.14, 1.10, -1.52 | 392 | 12 | 392 |

</details>

<details>
<summary>Velvet Room table · 51,216 triangles in the ranked frame</summary>

View `mafia (0.20, 3.20)` at 21:06. Sources include `09-mainloop.js buildMafia, mfPeers and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 10 glow or transparent meshes and 13,812 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-velvet.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Lathe | 0.84 × 0.62 × 0.84 | -4.80, 1.26, -2.12 | 2,048 | 1 | 2,048 |
| 4 | buildMafia, batch 0 · Lathe outline | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 5 | buildMafia, batch 0 · Lathe | 0.58 × 0.66 × 0.58 | -4.60, 0.00, -2.10 | 800 | 1 | 800 |
| 6 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 3.15, 1.10, -2.55 | 620 | 1 | 620 |
| 7 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 8 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | -3.29, 1.13, -1.36 | 404 | 1 | 404 |
| 9 | buildMafia, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |
| 10 | buildMafia, batch 1 · Lathe outline | 0.26 × 0.19 × 0.26 | -1.60, 1.72, -3.79 | 400 | 4 | 400 |

</details>

<details>
<summary>Darts lane · 20,948 triangles in the ranked frame</summary>

View `mafia (8.80, -6.80)` at 21:06. Sources include `09-mainloop.js buildMafia and mfDartMesh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 1 glow or transparent meshes and 11,452 triangles on visible shadow casters. [Screenshot](round-22/ipad-perf-r22-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 |
| 4 | buildMafia, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 |
| 5 | buildMafia, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 |
| 6 | buildMafia, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.90, 1.45, -6.88 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 8.67, 1.48, -6.88 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 8.80, 1.33, -6.67 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | 8.81, 1.54, -6.67 | 12 | 1 | 12 |

</details>

<details>
<summary>Flower Shop, prior build · 68,510 triangles in the ranked frame</summary>

View `flowers (0.00, 2.95)` at 12:05. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 33,968 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-flower-wide-before.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildFlowerShop scene group · baked mesh | 0.62 × 0.51 × 0.54 | 3.60, 1.27, -2.65 | 168 | 1 | 168 |
| 6 | buildFlowerShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildFlowerShop scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | 3.60, 1.27, -2.65 | 60 | 1 | 60 |
| 8 | buildFlowerShop scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 3.27, 1.21, -2.65 | 24 | 2 | 24 |
| 9 | buildFlowerShop scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | 3.93, 1.21, -2.65 | 24 | 2 | 24 |
| 10 | buildFlowerShop scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | 3.48, 0.71, -2.65 | 24 | 2 | 24 |

</details>

<details>
<summary>Flower Shop, current build · 48,806 triangles in the ranked frame</summary>

View `flowers (0.00, 2.95)` at 12:05. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 24,116 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-flower-wide-after.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 23,720 | 1 | 23,720 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 23,560 | 1 | 23,560 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildFlowerShop scene group · baked mesh | 0.62 × 0.51 × 0.54 | -3.60, 1.26, -2.65 | 168 | 1 | 168 |
| 6 | buildFlowerShop, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildFlowerShop scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | -3.60, 1.26, -2.65 | 60 | 1 | 60 |
| 8 | buildFlowerShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | -3.60, 0.00, -2.65 | 60 | 1 | 60 |
| 9 | buildFlowerShop scene group · baked mesh | 0.72 × 0.72 × 0.72 | -3.60, 0.00, -2.65 | 60 | 1 | 60 |
| 10 | buildFlowerShop scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -3.93, 1.20, -2.65 | 24 | 2 | 24 |

</details>

<details>
<summary>Flower Shop, close, prior build · 67,962 triangles in the ranked frame</summary>

View `flowers (-2.95, -0.80)` at 12:05. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 33,756 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-flower-close-before.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 33,620 | 1 | 33,620 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 33,460 | 1 | 33,460 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -2.91, 1.33, -0.93 | 64 | 1 | 64 |
| 6 | buildFlowerShop, batch 0 · baked mesh | 12.06 × 1.30 × 3.50 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.12, 1.48, -0.79 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -2.93, 1.45, -0.91 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -2.89, 1.54, -0.68 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -2.65, 1.34, -0.81 | 12 | 2 | 12 |

</details>

<details>
<summary>Flower Shop, close, current build · 48,638 triangles in the ranked frame</summary>

View `flowers (-2.95, -0.80)` at 12:05. Sources include `02-world.js buildFlowerShop, flowerStand`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 24,116 triangles on visible shadow casters. [Screenshot](round-22/pc-perf-r22-flower-close-after.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFlowerShop, batch 1 · baked mesh | 11.33 × 3.30 × 8.44 | 0.00, 0.00, 0.00 | 23,720 | 1 | 23,720 |
| 2 | buildFlowerShop, batch 1 · baked mesh outline | 11.39 × 2.84 × 8.48 | 0.00, 0.00, 0.00 | 23,560 | 1 | 23,560 |
| 3 | buildFlowerShop, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildFlowerShop, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildFlowerShop scene group · baked mesh | 0.62 × 0.51 × 0.54 | -3.60, 1.26, -2.65 | 168 | 1 | 168 |
| 6 | buildFlowerShop scene group · baked mesh outline | 0.68 × 0.57 × 0.59 | -3.60, 1.26, -2.65 | 60 | 1 | 60 |
| 7 | buildFlowerShop scene group · baked mesh outline | 0.78 × 0.78 × 0.78 | -3.60, 0.00, -2.65 | 60 | 1 | 60 |
| 8 | buildFlowerShop scene group · baked mesh | 0.72 × 0.72 × 0.72 | -3.60, 0.00, -2.65 | 60 | 1 | 60 |
| 9 | buildFlowerShop scene group · baked mesh outline | 0.19 × 0.57 × 0.21 | -3.27, 1.20, -2.65 | 24 | 2 | 24 |
| 10 | buildFlowerShop scene group · baked mesh outline | 0.25 × 0.68 × 0.33 | -3.48, 0.71, -2.65 | 24 | 2 | 24 |

</details>

## Routes and self-review

The evidence folder contains **434 screenshots** (123 PC, 128 iPad, 183 sideways iPhone). The PC photographer swept the Pet Shop floors, Toy Store, Pizzeria, lake and home from multiple angles. The player and watcher shared the room with the three club players. Follow-up room and pose controls used smaller browser groups or a single profile.

- **Pet Shop.** Used the ground-floor shop to buy food and a ball, walked both stair flights using the joystick, and opened the Big Pets board and bear requirements. The watcher’s camera checked the upper atrium and both the visiting player and Waffles at the third-floor height. [Receipt](round-22/iphone-r22-Player-petshop-receipt.jpg), [second stair flight](round-22/iphone-r22-Player-petshop-second-flight.jpg), [Big Pets](round-22/iphone-r22-Player-petshop-big-pets-board.jpg).

- **Toy Store.** Tried the claw controls, observed the approach, watched two capsule wins and inspected the prize card and cleanup. The earlier train carriage clipping and known teddy and trophy slivers were excluded. [Claw start](round-22/iphone-r22-Player-claw-start.jpg), [coin prize](round-22/iphone-r22-Player-claw-result-3.jpg).

- **Pizzeria.** Talked to Chef Blaze and recorded a naturally generated order, the pickup and the saved Messages thread. Entered the named building and knocked at the designated flat, which paid **40 coins**. The first scripted entry raced the welcome card. Repeating with manual pickup and the normal apartment actions completed the delivery check. The known remote pizza box is excluded. [Pickup](round-22/pc-r22-pizza-actual-pickup.jpg), [Messages](round-22/pc-r22-pizza-delivery-text.jpg), [payment](round-22/pc-r22-pizza-shift-paid.jpg).

- **Home.** Bought floor 2 for **2,500 coins**, took both stair directions, placed an armchair upstairs, recoloured it and moved it. The upgrade moved one obstructing piece into My stuff in both test saves. [Second-floor placement](round-22/iphone-r22-Player-home-second-floor-armchair-placed.jpg), [recolour](round-22/iphone-r22-Player-home-second-floor-recolour.jpg), [moved upstairs](round-22/iphone-r22-Player-home-second-floor-moved.jpg).

- **Lake and Duck Dock.** Walked the full pier in daylight and snow at night, fed the lake ducks and checked the water boundary. [Day deck](round-22/ipad-r22-Watcher-dock-1-shoes.jpg), [snow deck](round-22/ipad-r22-Watcher-dock-2-shoes.jpg), [water boundary](round-22/iphone-r22-Player-dock-1-water-block.jpg).

- **Other controls.** Fed Waffles, completed the pet dance practice, and played a three-dart set for **39** in the shared room. [Pet feeding](round-22/iphone-r22-MinigamePlayer-pet-care-result.jpg), [dance practice result](round-22/iphone-r22-MinigamePlayer-dance-result.jpg), [darts](round-22/iphone-r22-six-player-darts.jpg).

Completed browser routes with collected console output recorded no uncaught page errors.

## Velvet Room multiplayer

Three complete matches contribute the tallies below. All three touch clients were seated together for two of those matches.

An independent entrance pass used the park apartments and door 31. Match setups placed the touch clients beside the table so timing began there. [Door 31 entry](round-22/iphone-r22-door-31-club.jpg), [Apartment door 31](round-22/iphone-r22-door-31.jpg).

For body picks, a camera ray identified the intended torso around 1 m high. Each recorded selection used a screen coordinate on the play surface. The two first-room sampling attempts skipped after their phases changed are excluded from the count. The known bare-felt and stop-button findings are excluded.

**First shared room.** All six clients listed the other five in the same room. The town clients remained in the peer roster through both outcomes. **8/8** sampled taps on visible character bodies registered the intended target. The iPad recorded 1 night pick, 4 day accusations, 1 vote. The iPhones combined recorded 2 night picks, 0 day accusations, 0 votes.

- **Match 1.** Started with June, Sol and the regulars. It reached round 2 and the result read “The Mafia wins! They run this town now. 🎩” [Result](round-22/ipad-team-b-June-g1-result.jpg). Round 1 dawn — Sol was caught by the Mafia! 👻 vote — A tie! Nobody is voted out. · Round 2 dawn — Vinny Cannoli was caught by the Mafia! 👻 vote — June is voted out… and was NOT Mafia. 😬

- **Match 2.** Started with June, Sol, Nell and the regulars. It reached round 3 and the result read “The town wins! Every Mafia is caught. 🏮” [Result](round-22/ipad-team-b-June-g2-result.jpg). Round 1 dawn — Sol was caught by the Mafia! 👻 vote — Nell is voted out… and was MAFIA! 🎩 · Round 2 dawn — Gina Gelato was caught by the Mafia! 👻 vote — A tie! Nobody is voted out. · Round 3 dawn — June was caught by the Mafia! 👻 vote — Vinny Cannoli is voted out… and was MAFIA! 🎩

The Doctor stayed awake for a protection pick. Townsfolk received the closed-eyes cover, and eliminated players could watch with the ghost marker and without live vote actions. A Mafia player saw their teammate’s hat marker. The first room recorded two seated humans in its opening match while the third browser watched, then all three sat for the rematch. [Doctor’s night prompt](round-22/ipad-team-b-June-g1-night-1.jpg), [sleep cover](round-22/iphone-team-b-Sol-g1-night-1.jpg), [Mafia body pick](round-22/iphone-team-b-Nell-proof-g2-night-1-night-after.jpg), [Doctor body pick](round-22/iphone-team-b-Sol-proof-g2-night-1-night-after.jpg), [iPad body vote](round-22/ipad-team-b-June-proof-g1-vote-1-vote-after.jpg).

**Repeat shared room.** All six clients listed the other five in the same room. The town clients appeared during the active routes and dropped from the peer roster after those routes finished. **20/21** sampled taps on visible character bodies registered the intended target. The iPad recorded 0 night picks, 0 day accusations, 4 votes. The iPhones combined recorded 8 night picks, 0 day accusations, 8 votes.

A sampled tap had a null selection and the phase had advanced by the next check. That attempt stays in the denominator.

- **Match 1.** Started with June2, Sol2, Nell2 and the regulars. It reached round 5 and the result read “The Mafia wins! They run this town now. 🎩” [Result](round-22/ipad-team-b-June2-r22-g1-result.jpg). Round 1 dawn — The Mafia came for someone… but the Doctor saved them! 🩺 vote — Tony Meatball is voted out… and was NOT Mafia. 😬 · Round 2 dawn — The Mafia came for someone… but the Doctor saved them! 🩺 vote — A tie! Nobody is voted out. · Round 3 dawn — The Mafia came for someone… but the Doctor saved them! 🩺 vote — Lucky Lucia is voted out… and was NOT Mafia. 😬 · Round 4 dawn — The Mafia came for someone… but the Doctor saved them! 🩺 vote — A tie! Nobody is voted out. · Round 5 dawn — June2 was caught by the Mafia! 👻

The repeat paired the iPad Townsfolk view with iPhone Mafia and Detective views. The Detective could stay awake and choose whose role to check. [Detective body pick](round-22/iphone-team-b-Nell2-r22-g1-night-2-Nell2-body.jpg), [Mafia body pick](round-22/iphone-team-b-Sol2-r22-g1-night-2-Sol2-body.jpg), [iPhone vote](round-22/iphone-team-b-Nell2-r22-g1-vote-1-Nell2-body.jpg), [iPad vote](round-22/ipad-team-b-June2-r22-g1-vote-1-June2-body.jpg).

## Suggested fix order

| Order | Find | Likely cause and targeted fix |
| ---: | --- | --- |
| 1 | C03 · Friends Go in the Pet Shop | `warpTo` in `js/03-game.js` selects x and z but leaves the Pet Shop floor height unset. Pick a safe arrival point on the reported storey and apply the height before restoring movement. |
| 2 | C04 · Mafia night tie | `mfResolveNight` in `js/09-mainloop.js` breaks equal tallies by iterating the seat list. Give tied Mafia picks an explicit outcome and show the reason in the dawn result. |
| 3 | A01 · Claw prize geometry | `clawTidy` in `js/07-designer.js` removes the opened and captured meshes. Dispose their owned geometric resources there and keep the shared materials. |
| 4 | R19 C03 · Flat sand patch collision | `castleShow` and `pushOut` in `js/02-world.js` leave a circle active at stage zero. Skip the collider entirely until a pile appears and after the wave reset. |
| 5 | C01 · Daily claw play button | Use `clawToday` and `CLAW_DAY` from `js/07-designer.js` when drawing the opening and result cards. Show the empty message and disable Play before the player taps. |
| 6 | B02 · Floor upgrade copy | `openBigHouse` in `js/03-game.js` promises that nothing moves. State that items in the new stair opening will go into My stuff. |
| 7 | C02 · Pet action through floors | `targets` and `findTarget` in `js/03-game.js` use horizontal reach for the friend’s pet. Require the same walkable floor or actual reachable vertical distance in the Pet Shop before offering the action. |
| 8 | R18 A02 · Opaque bus fade edges | `busRideFx` in `js/02-world.js` toggles its guard using timers. Tie the guard to the actual opaque cover at both transitions and test computed opacity of exactly 1 even as the CSS class changes. |
| 9 | B03 · Dock deck height | `buildCity` in `js/02-world.js` puts the walkable deck top above the standing plane. Use the same dock support height for the local player, remote avatar and followers. |
| 10 | B01 · Claw watcher state | `clawCut` in `js/07-designer.js` advances a local machine. Share active display pose and prize cues while both players are in the Toy Store. Keep the reward decision with the playing client. |
| 11 | B04 · Duck feeding watcher state | `feedDucks` and `updDucks` in `js/03-game.js` only move the feeder’s local ducks. Share a small feeding event and route the nearby ducks toward the same feeding spot for friends. |
