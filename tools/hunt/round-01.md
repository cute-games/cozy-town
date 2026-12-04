# Cozy Town bug hunt · round 1

Tested [`ae66b4d` on `claude/club-peers`](https://github.com/cute-games/cozy-town/tree/ae66b4d12970e8d257a11768001f7cf07f94204e), build **2026120413**. It was newer than [`origin/main` at `8f08280`](https://github.com/cute-games/cozy-town/tree/8f082809111f009e154ac6ccc7c95791eac6c0cd), build 2026120412. The report branch starts at main. The game checkout was served directly by `python3 -m http.server`.

Playwright Chromium ran at **1366×768 PC** with keyboard and mouse, **1180×820 iPad** with touch, and **844×390 iPhone landscape** with touch. I used light and dark browser themes and the in-game winter season at noon and 21:00. Coordinates are local to the location named in the table. The farm and both parks are part of the town location, so their coordinates use the town origin.

Severity **3** blocks or substantially breaks a core action. **2** repeatedly impairs play or represents an unusually heavy render path. **1** is local polish or friction with an easy way around it.

## A · Lag

| ID | Sev. | Where | Reproduction and recheck | Screenshots |
| --- | ---: | --- | --- | --- |
| A01 | 2 | Town crossroads `(0, 1.3)`, park fountain `(-19, 12)` | Facing east from the crossroads sent about 436k–453k triangles. The fountain still sent 372k–421k when facing into the park, and the playground sent 443k. The far scenery contributes 73,236 triangles in only two meshes, a 36,618-triangle vertex-colour mesh and its equally large outline. The crossroads had about 174k outline triangles and 171k triangles on camera-visible shadow casters in the first PC sample. Repeat town and park captures at noon and 21:00 found the same large submissions. | [Town PC](round-01/pc-perf-town-crossroads.jpg), [park PC](round-01/pc-perf-park-fountain.jpg), [town iPad at night](round-01/ipad-repeat-town-crossroads-21h.jpg), [park iPad at night](round-01/ipad-repeat-park-fountain-21h.jpg) |
| A02 | 2 | Farm yard `(-107, -90)` looking toward the sheep and stables | The view sent about 330k–348k triangles across day and night, compared with about 183k from the far field view. Three nearby sheep body meshes alone each submitted 11,460 triangles. Farm static had a 19,682-triangle merged piece, and the town's far scenery pair was still submitted. Rechecked at the same camera at night and on iPad. | [Yard PC](round-01/pc-perf-farm-yard.jpg), [yard iPad](round-01/ipad-repeat-farm-yard-12h.jpg), [fields PC](round-01/pc-perf-farm-fields.jpg) |
| A03 | 2 | Pet Shop entry `(0, 3.7)`, ground floor | About 105k–108k triangles and 348–370 calls at an ordinary entry view. The PC frustum inventory had 138 outline draws and 37k outline triangles. The largest room pieces were 23,916 and 9,956 triangles. Pens with their separate animal parts and characters account for much of the remaining draw count. Rechecked at the same entry view on iPad. | [PC](round-01/pc-perf-pet-shop.jpg), [iPad](round-01/ipad-repeat-pet-shop-12h.jpg) |
| A04 | 2 | Flower Shop entry `(0, 3.2)` | The three pot displays and nearby props submit about 69k–72k triangles in this narrow shop. One baked coloured batch and its outline were 33,620 and 33,460 triangles on PC. A separate iPad run confirmed the same scale of geometry. This is a geometry outlier even though it takes relatively few calls. | [PC](round-01/pc-perf-flowers.jpg), [iPad](round-01/ipad-repeat-flowers-12h.jpg) |
| A05 | 2 | Velvet Room `(0.1, 3.3)`, Back Bar `(6, 1.5)`, Darts `(8.8, -6.8)` | Velvet was about 51.5k triangles and 425 calls, Back Bar 44k–49k triangles and 161–212 calls. Darts was down to 17 calls yet still submitted 20,972 triangles. Its two largest batches were the 11,404-triangle club shell and its 8,988-triangle hull. Rechecked in the Velvet Room at a different hour and in the Back Bar on iPad. Separate small model parts dominate call count in the furnished rooms. | [Velvet PC](round-01/pc-perf-club-velvet.jpg), [Back Bar iPad](round-01/ipad-repeat-club-back-bar-21h.jpg), [Darts PC](round-01/pc-perf-club-darts.jpg) |
| A06 | 1 | Darts throw line `(8.8, -7.2)` | Play three darts, press **Again**, and repeat. After rendering, `renderer.info.memory.geometries` climbed **598 → 613 → 628 → 643** over four settled rounds. Each had exactly three visible darts and 31 textures. Each round uploaded 15 new geometry IDs. The old dart meshes leave the scene without disposing their geometry. | [Round 1](round-01/pc-verify-dart-mem-1.jpg), [round 4](round-01/pc-verify-dart-mem-4.jpg) |

## B · Scuff

| ID | Sev. | Where | Reproduction and recheck | Screenshots |
| --- | ---: | --- | --- | --- |
| B01 | 1 | Market shop card, iPhone, aisle `(-4.4, -2.75)` | Swipe down the product list. The only visible **Close** scrolls out with the title. In light and dark runs the card stayed at y=8–382 while the close hitbox went from y=29–73 to y=−406…−362. Tapping the backdrop or scrolling back up still closes the card. | [Top](round-01/iphone-re-market-top-1.jpg), [dark scrolled](round-01/iphone-re-market-scroll-1.jpg), [light scrolled](round-01/iphone-re-market-scroll-2.jpg) |
| B02 | 1 | Pet Shop ground floor, white feed shelf at `(6.45, -1.5)` | Approach from the aisle at the cabinet's short end. Thin dark lines break across the otherwise plain end panel at the shelf heights. They appear in different segments from a second angle. The full-width shelves and the side panels share the outer plane in `shelfUnit`. | [Approach at noon](round-01/iphone-verify-pet-shelf-1.jpg), [Offset at night](round-01/iphone-verify-pet-shelf-2.jpg) |
| B03 | 1 | Landscape iPhone, Farm `(-99, -105)` and Tree Park `(92.4, -37.4)` | On a save with Rosie's new message, the full notification spans about 470×100 CSS px in the upper middle of an 844×390 view. It covers the scene in the direction of travel while the player can still walk. Reproduced on another solo save and in a different area. | [Farm](round-01/iphone-farm-barn.jpg), [Tree Park](round-01/iphone-re-tree-park-first-platform-1.jpg) |
| B04 | 2 | Darts throw line `(8.8, -7.2)`, iPhone | Complete all three throws and wait for the score pop to fade. The facing view only offers **Again**, with no round total or hint that movement exits. The side chalkboard projects beyond the right edge at clip-space x=1.83. Rechecked on two completed rounds, scoring 39 and 21. | [39-point round](round-01/iphone-verify-dart-feedback-1.jpg), [21-point round](round-01/iphone-verify-dart-feedback-2.jpg) |
| B05 | 1 | Player's home disco floor, `(0, 0)`, when a guest is visiting | Open **Dance!** with a friend in the house. The menu promises **Practice with Dance Buddy**, but this opens the solo picker. I clicked it twice with the same visitor present and selected **Just me**. Both rounds started with no buddy. | [Offer](round-01/pc-verify-peer-dance-buddy-menu-1.jpg), [second solo round](round-01/pc-verify-peer-dance-buddy-result-2.jpg) |

## C · Not working

| ID | Sev. | Where | Reproduction and recheck | Screenshots |
| --- | ---: | --- | --- | --- |
| C01 | 3 | Home disco floor `(0, 0)`, song picker and solo practice | With sound on, tap either song preview, then start solo practice. The note chart starts but playback never loads. iPhone reproduced both previews and both rounds twice, and PC reproduced this with a pet. Requests for `music/alley-cat2-round-steady.mp3`, `music/piecemeal-round-steady.mp3` and `music/piecemeal-round-fast.mp3` returned HTTP 404. Chromium reported media error 4 and `readyState=0`. The assets were deleted from the repository in [`d2002e7`](https://github.com/cute-games/cozy-town/commit/d2002e7b7ce067d4b2d084680c65f74506a1bf9d) when club music was removed. In a read-only test, serving the pre-deletion blobs for those paths made both practice rounds reach `readyState=4` and advance the media cursor. | [iPhone Alley Cat](round-01/iphone-verify-dance-round-c-1.jpg), [iPhone Piecemeal](round-01/iphone-verify-dance-round-p-1.jpg), [PC pet practice](round-01/pc-dance-active.jpg) |
| C02 | 2 | Velvet Room, Mafia table corner around `(2.60, 2.13)` | Approach the southeast corner along the apparent aisle and push the joystick west. The player stops or is pushed to x=2.60 on otherwise visible floor. Reproduced twice at z=2.13. The full `[-2.3, 2.3]` square plus player radius is responsible. This was previously deferred and still reproduces on this build. | [First walk](round-01/iphone-re-table-collision-1.jpg), [second walk](round-01/iphone-re-table-collision-2.jpg) |
| C03 | 1 | Darts throw line `(8.8, -7.2)`, side-wall shots | Aim at either side wall and throw. The game correctly scores zero, but sends the dart toward the north wall corner rather than where it was aimed. At yaw −0.86 and +0.80 the aim rays intersected the side walls at z≈−9.25 and −9.74, while both projectile endpoints were on the north wall at z≈−10.28. This is an aim-to-impact mismatch, since the visible dart's end is clamped inside the side walls. | [Right aim](round-01/iphone-re-dart-wall-1.jpg), [left aim](round-01/iphone-re-dart-wall-2.jpg) |
| C04 | 2 | Phone → Friends, viewer at `(-17, -4.6)` in town | The other page is visibly inside the Velvet Room, Salon or Vet, but the Friends roster says **In town**. The client received `mafia`, `salon` and `vet` correctly. I returned the same friend to the Velvet Room and got the same label. The Market control round correctly said **At the Market**. | [Velvet Room](round-01/pc-verify-friend-location-mafia.jpg), [Vet](round-01/pc-verify-friend-location-vet.jpg), [Market control](round-01/pc-verify-friend-location-market.jpg) |

## Suggested fix order

1. **C01 · Restore the dance audio assets.** Bring just the six dance files in `music/` back from the parent of `d2002e7`. Apply the corresponding restoration in `dance-test/music/` if that page is still shipped. Verify both previews and all profiles against `js/09-mainloop.js` (`dnHear`, `dnLoadTrack`, `DN_C_BUILD`, `DN_PM_LOOP`). This recovers the audio for a rhythm game with a small asset-only change.
2. **C04, B05 · Correct the location and practice labels.** Fill the missing entries in `js/03-game.js` (`PLACE_OF`, `placeOf`) and change the practice label in `js/09-mainloop.js` (`dnAsk`) to match the available options. Both are low-cost changes in UI players use to find and play with friends.
3. **A03 · Reduce Pet Shop submissions.** Start with floor and pen visibility in `js/02-world.js` (`buildPetShop`) and `js/03-game.js` (`updatePen`, `floorVis`). Keep pets visible through floor openings, and avoid submitting geometry hidden by solid floors. Simplify the most expensive pen silhouettes and batch nonmoving parts per floor.
4. **A01 · Cull far town geometry by sector.** Make `buildSky` in `js/02-world.js` bake distant hills/trees in spatial chunks, and test reduced detail for their outline batch. Reuse the primary town's spatial bake and avoid unnecessary winter triangles in the shadow pass. Compare both facing directions and Christmas-night light counts.
5. **C02 · Give the table a tighter collider.** In `js/09-mainloop.js` (`buildMafia`), replace the blanket square with a round table collider and small chair footprints. This reopens the walking route at the corner with a small collision change.
6. **B01 · Keep an X visible while browsing.** In `js/04-panels.js` (`openShop`) and `css/style-1.css` (`.card`, `.hd`), use a sticky or separately placed shop header instead of scrolling the only close affordance with the inventory.
7. **B04, C03 · Make darts resolve where the player can see.** In `js/09-mainloop.js` (`mfThrow`, `MFD_T`, `mfDartDraw`), retain the total until **Again** or exit and provide a clear exit affordance. Stop off-board flights at the first wall they hit.
8. **A04 · Reduce Flower Shop petal geometry.** In `js/02-world.js` (`flowerStand`, `buildFlowerShop`), keep the chunky near bouquets and simplify repeated shelf blooms and their outline hulls. One batch pair accounts for almost the entire room.
9. **A05 · Split club room bakes and batch the display props.** In `js/09-mainloop.js` (`buildMafia` and the Back Bar and Darts builders), bake each room separately and batch static bottles, trim and furniture details. Keep the lights, flames and texture-bearing art on their existing independent paths.
10. **A02 · Reduce farm animal and far-yard geometry.** In `js/03-game.js` (`farmModel`, `farmTick`) and `js/02-world.js` (`buildFarm`), use lighter distant animals and tighter farm chunks. Keep near animals' animations intact.
11. **A06 · Reuse the three darts.** In `js/09-mainloop.js` (`mfDartMesh`, `mfDartStart`, `mfThrow`), pool one mesh per colour or dispose the previous darts' owned geometries and materials at reset.
12. **B02, B03 · Clear the shelf seams and shrink the short-screen note.** Shorten the shelf crosspieces inside the panels in `js/01-models.js` (`shelfUnit`). Use a shorter first-message banner in `css/style-1.css` (`#note`) with the full prompt available in Messages.


## Performance measurements

Cells show **FPS / colour-pass triangles / draw calls / textures**. Triangles, calls and textures are median `renderer.info` readings. Textures count currently allocated textures, so their total can rise as a visit loads new assets. Each sample watched native `requestAnimationFrame` timestamps until at least 5 seconds had elapsed. The scene was rendered continuously during each window. Pretty graphics, DPR 1 and the stock camera were used. Chromium disables the game's adaptive quality in WebDriver by default.

These are comparative **Cloud SwiftShader software-WebGL** measurements, with some early runs sharing CPU with the screenshot/play sessions. They describe the sampled workload and local frame pacing. Device frame-rate targets require hardware measurements. Sparse samples are identified by their frame counts below. The stable geometry and draw counts drove the hotspot rankings where FPS and timing controls varied. Shadow casters and transparent overlays were inventoried separately, and the colour-pass triangles are not a count of the shadow pass.

| Area | PC 1366×768 | iPad 1180×820 | iPhone 844×390 |
| --- | ---: | ---: | ---: |
| Town crossroads | 0.88 / 448,956 / 305 / 50 | 0.56 / 439,628 / 197 / 50 (21:00) | 1.40 / 453,196 / 351 / 55 |
| Market Street | 1.03 / 445,831 / 234 / 53 | — | — |
| Friends Lane approach | 1.16 / 333,117 / 161 / 61 | — | — |
| Cozy Park fountain | 1.35 / 397,538 / 187 / 67 | 0.69 / 378,012 / 148 / 58 (21:00) | 1.71 / 420,782 / 210 / 89 |
| Cozy Park playground | 1.34 / 442,902 / 183 / 67 | — | — |
| Tree Park gate | 1.63 / 249,404 / 69 / 67 | — | — |
| Farm road | 1.91 / 208,767 / 155 / 71 | — | — |
| Farm yard | 1.13 / 336,739 / 224 / 72 | 0.78 / 330,177 / 143 / 59 | 2.14 / 347,789 / 301 / 57 |
| Farm fields | 1.55 / 182,593 / 182 / 72 | — | — |
| Beach | 2.29 / 51,764 / 76 / 74 | — | — |
| Beach approach | 2.18 / 42,852 / 67 / 74 | 3.03 / 26,896 / 61 / 85 (21:00) | 8.66 / 25,536 / 58 / 89 (21:00) |
| Home | 3.34 / 3,186 / 60 / 78 | 0.13 / 3,630 / 97 / 85 | 8.85 / 3,654 / 99 / 87 |
| Apartments, Floor 3 | 3.19 / 4,980 / 101 / 85 | — | — |
| Market | 2.29 / 36,586 / 47 / 87 | — | — |
| Café | 1.34 / 17,100 / 44 / 90 | — | — |
| Toy Store | 1.82 / 27,380 / 87 / 95 | — | — |
| Bakery | 2.39 / 11,568 / 53 / 98 | — | — |
| Pizzeria | 2.26 / 6,010 / 29 / 102 | — | — |
| Ice Cream Shop | 2.39 / 10,464 / 52 / 105 | — | — |
| Clothes Shop | 1.50 / 5,660 / 48 / 106 | — | — |
| Flower Shop | 0.79 / 71,782 / 38 / 108 | 1.48 / 69,074 / 25 / 62 | 4.89 / 71,824 / 48 / 61 |
| Library | 1.14 / 23,138 / 26 / 110 | — | — |
| School | 1.97 / 6,794 / 43 / 118 | — | — |
| Fire Station | 1.36 / 4,200 / 28 / 120 | — | — |
| Pet Shop and pens | 0.14 / 107,708 / 370 / 120 | 1.40 / 105,196 / 348 / 60 | 3.34 / 107,134 / 369 / 59 |
| Salon | 0.60 / 5,266 / 16 / 122 | — | — |
| Vet | 2.13 / 16,056 / 33 / 125 | — | — |
| Velvet Room | 1.01 / 51,530 / 425 / 140 | — | — |
| Back Bar | 0.54 / 47,426 / 199 / 159 | 1.17 / 44,310 / 161 / 83 | 4.93 / 49,368 / 212 / 85 |
| Darts Room | 1.33 / 20,972 / 17 / 159 | — | — |
| Phone open in town | 0.43 / 524,951 / 315 / 164 | 0.77 / 483,235 / 245 / 87 (21:00) | 0.75 / 540,267 / 308 / 93 (21:00) |
| Market shop panel | 0.32 / 32,648 / 13 / 164 | 2.53 / 32,408 / 10 / 88 | 6.98 / 32,434 / 13 / 95 |
| Dance practice, live chart | 2.68 / 4,896 / 81 / 95 | 1.85 / 4,896 / 81 / 84 | 9.17 / 4,896 / 81 / 86 |
| Beach tennis rally | 1.99 / 47,430 / 98 / 98 | 2.60 / 45,566 / 87 / 91 | 7.18 / 47,934 / 99 / 98 |
| Toy Store claw, live round | 1.85 / 24,882 / 63 / 102 | — | — |
| Pet action card at home | 3.31 / 3,962 / 66 / 30 | — | — |
| Flower Corner Christmas tree | 0.68 / 421,437 / 184 / 109 | — | — |

PC includes the individual shops and subareas. Each touch profile includes the main area types and repeat hotspot views. Most outdoor and shop measurements are at 12:00. Club measurements are at 21:00. The mobile pier camera looks along the pier at `(-4, -14)`; the first PC beach approach view with that label is at `(-4, 9)`.

### Repeat windows and diagnostic controls

The PC used the same placement and look direction on the same spot when a render feature was toggled for diagnosis. Features were toggled in the test browser only. Timing varied between runs. Read the control rows alongside the submitted geometry. Control screenshots show the camera position, with normal rendering restored before capture.

| Device / scene / time | Control | Window ms | Frames | p95 frame ms | FPS / triangles / calls / textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | --- |
| pc / Town crossroads / 12:00 | Pretty | 5,650 | 5 | 2,749.9 | 0.88 / 448,956 / 305 / 50 | [pc-perf-town-crossroads.jpg](round-01/pc-perf-town-crossroads.jpg) |
| pc / Flower Shop / 12:00 | Pretty | 5,033 | 4 | 3,099.8 | 0.79 / 71,782 / 38 / 108 | [pc-perf-flowers.jpg](round-01/pc-perf-flowers.jpg) |
| pc / Pet Shop and pens / 12:00 | Pretty | 14,000 | 2 | 13,499.4 | 0.14 / 107,708 / 370 / 120 | [pc-perf-pet-shop.jpg](round-01/pc-perf-pet-shop.jpg) |
| pc / Velvet Room / 21:00 | Pretty | 5,916 | 6 | 1,349.9 | 1.01 / 51,530 / 425 / 140 | [pc-perf-club-velvet.jpg](round-01/pc-perf-club-velvet.jpg) |
| pc / Town crossroads / 21:00 | Pretty | 6,333 | 1 | 6,333.1 | 0.16 / 444,792 / 212 / 166 | [pc-perf-town-crossroads-21h.jpg](round-01/pc-perf-town-crossroads-21h.jpg) |
| pc / Town crossroads / 12:00 | Sun shadow pass off | 14,849 | 1 | 14,849.4 | 0.07 / 444,632 / 277 / 168 | [pc-perf-town-crossroads-12h-shadow-off.jpg](round-01/pc-perf-town-crossroads-12h-shadow-off.jpg) |
| pc / Cozy Park fountain / 21:00 | Pretty | 9,450 | 1 | 9,449.6 | 0.11 / 401,330 / 167 / 168 | [pc-perf-park-fountain-21h.jpg](round-01/pc-perf-park-fountain-21h.jpg) |
| pc / Cozy Park fountain / 12:00 | Sun shadow pass off | 8,383 | 1 | 8,383.0 | 0.12 / 395,886 / 171 / 168 | [pc-perf-park-fountain-12h-shadow-off.jpg](round-01/pc-perf-park-fountain-12h-shadow-off.jpg) |
| pc / Farm yard / 21:00 | Pretty | 5,100 | 3 | 2,216.6 | 0.59 / 342,107 / 220 / 168 | [pc-perf-farm-yard-21h.jpg](round-01/pc-perf-farm-yard-21h.jpg) |
| pc / Farm yard / 12:00 | Sun shadow pass off | 7,266 | 1 | 7,266.3 | 0.14 / 336,511 / 219 / 168 | [pc-perf-farm-yard-12h-shadow-off.jpg](round-01/pc-perf-farm-yard-12h-shadow-off.jpg) |
| pc / Velvet Room / 12:00 | Pretty | 9,466 | 3 | 4,816.4 | 0.32 / 51,418 / 428 / 168 | [pc-perf-club-velvet-12h.jpg](round-01/pc-perf-club-velvet-12h.jpg) |
| pc / Velvet Room / 21:00 | Sun shadow pass off | 5,383 | 1 | 5,383.1 | 0.19 / 51,474 / 426 / 168 | [pc-perf-club-velvet-21h-shadow-off.jpg](round-01/pc-perf-club-velvet-21h-shadow-off.jpg) |
| pc / Town crossroads / 12:00 | Pretty | 5,216 | 7 | 1,116.6 | 1.34 / 447,280 / 288 / 52 | [pc-repeat-town-crossroads-12h.jpg](round-01/pc-repeat-town-crossroads-12h.jpg) |
| pc / Cozy Park fountain / 12:00 | Pretty | 5,267 | 5 | 1,549.9 | 0.95 / 396,660 / 168 / 55 | [pc-repeat-park-fountain-12h.jpg](round-01/pc-repeat-park-fountain-12h.jpg) |
| pc / Farm yard / 12:00 | Pretty | 5,017 | 6 | 1,200.0 | 1.20 / 336,827 / 228 / 57 | [pc-repeat-farm-yard-12h.jpg](round-01/pc-repeat-farm-yard-12h.jpg) |
| pc / Pet Shop and pens / 12:00 | Pretty | 5,150 | 7 | 3,033.2 | 1.36 / 107,854 / 355 / 59 | [pc-repeat-pet-shop-12h.jpg](round-01/pc-repeat-pet-shop-12h.jpg) |
| pc / Flower Shop / 12:00 | Pretty | 5,267 | 12 | 1,166.6 | 2.28 / 68,606 / 27 / 61 | [pc-repeat-flowers-12h.jpg](round-01/pc-repeat-flowers-12h.jpg) |
| pc / Velvet Room / 21:00 | Pretty | 5,483 | 8 | 1,083.3 | 1.46 / 52,150 / 427 / 75 | [pc-repeat-club-velvet-21h.jpg](round-01/pc-repeat-club-velvet-21h.jpg) |
| pc / Back Bar / 21:00 | Pretty | 5,650 | 9 | 1,499.9 | 1.59 / 46,906 / 200 / 94 | [pc-repeat-club-back-bar-21h.jpg](round-01/pc-repeat-club-back-bar-21h.jpg) |
| pc / Dance practice, live chart / 12:00 | Pretty | 5,233 | 14 | 666.6 | 2.68 / 4,896 / 81 / 95 | [pc-repeat-dance-active-12h.jpg](round-01/pc-repeat-dance-active-12h.jpg) |
| pc / Flower Corner Christmas tree / 21:00 | Pretty | 7,350 | 5 | 2,483.3 | 0.68 / 421,437 / 184 / 109 | [pc-repeat-flower-corner-xmas-21h.jpg](round-01/pc-repeat-flower-corner-xmas-21h.jpg) |
| pc / Flower Corner Christmas tree / 21:00 | Additive meshes off | 6,133 | 6 | 1,900.0 | 0.98 / 419,885 / 181 / 109 | [pc-repeat-flower-corner-xmas-21h-no-glows.jpg](round-01/pc-repeat-flower-corner-xmas-21h-no-glows.jpg) |
| pc / Flower Corner Christmas tree / 21:00 | Sun shadow pass off | 6,250 | 6 | 1,816.7 | 0.96 / 421,437 / 184 / 109 | [pc-repeat-flower-corner-xmas-21h-no-shadows.jpg](round-01/pc-repeat-flower-corner-xmas-21h-no-shadows.jpg) |
| pc / Town crossroads / 12:00 | Sun shadow pass off | 5,550 | 6 | 1,783.2 | 1.08 / 446,180 / 301 / 109 | [pc-repeat-town-crossroads-12h-no-shadows.jpg](round-01/pc-repeat-town-crossroads-12h-no-shadows.jpg) |
| pc / Pet Shop and pens / 12:00 | Sun shadow pass off | 5,250 | 15 | 566.6 | 2.86 / 108,104 / 355 / 109 | [pc-repeat-pet-shop-12h-no-shadows.jpg](round-01/pc-repeat-pet-shop-12h-no-shadows.jpg) |
| pc / Velvet Room / 21:00 | Sun shadow pass off | 5,183 | 16 | 566.7 | 3.09 / 51,578 / 422 / 109 | [pc-repeat-club-velvet-21h-no-shadows.jpg](round-01/pc-repeat-club-velvet-21h-no-shadows.jpg) |
| ipad / Town crossroads / 21:00 | Pretty | 5,317 | 3 | 3,833.2 | 0.56 / 439,628 / 197 / 50 | [ipad-repeat-town-crossroads-21h.jpg](round-01/ipad-repeat-town-crossroads-21h.jpg) |
| ipad / Cozy Park fountain / 21:00 | Pretty | 7,200 | 5 | 2,466.6 | 0.69 / 378,012 / 148 / 58 | [ipad-repeat-park-fountain-21h.jpg](round-01/ipad-repeat-park-fountain-21h.jpg) |
| ipad / Town crossroads / 12:00 | Pretty | 9,283 | 4 | 4,766.5 | 0.43 / 435,786 / 203 / 58 | [ipad-repeat-town-crossroads-12h.jpg](round-01/ipad-repeat-town-crossroads-12h.jpg) |
| ipad / Farm yard / 12:00 | Pretty | 5,116 | 4 | 2,733.2 | 0.78 / 330,177 / 143 / 59 | [ipad-repeat-farm-yard-12h.jpg](round-01/ipad-repeat-farm-yard-12h.jpg) |
| ipad / Pet Shop and pens / 12:00 | Pretty | 5,700 | 8 | 1,099.9 | 1.40 / 105,196 / 348 / 60 | [ipad-repeat-pet-shop-12h.jpg](round-01/ipad-repeat-pet-shop-12h.jpg) |
| ipad / Flower Shop / 12:00 | Pretty | 6,083 | 9 | 1,100.0 | 1.48 / 69,074 / 25 / 62 | [ipad-repeat-flowers-12h.jpg](round-01/ipad-repeat-flowers-12h.jpg) |
| ipad / Back Bar / 21:00 | Pretty | 5,966 | 7 | 1,549.9 | 1.17 / 44,310 / 161 / 83 | [ipad-repeat-club-back-bar-21h.jpg](round-01/ipad-repeat-club-back-bar-21h.jpg) |
| ipad / Dance practice, live chart / 12:00 | Pretty | 5,417 | 10 | 999.9 | 1.85 / 4,896 / 81 / 84 | [ipad-repeat-dance-active-12h.jpg](round-01/ipad-repeat-dance-active-12h.jpg) |
| ipad / Cozy Park fountain / 12:00 | Pretty | 6,200 | 6 | 1,749.9 | 0.97 / 372,076 / 152 / 85 | [ipad-repeat-park-fountain-12h.jpg](round-01/ipad-repeat-park-fountain-12h.jpg) |
| ipad / Phone open in town / 21:00 | Pretty | 5,217 | 4 | 3,483.1 | 0.77 / 483,235 / 245 / 87 | [ipad-repeat-phone-21h.jpg](round-01/ipad-repeat-phone-21h.jpg) |
| iphone / Town crossroads / 12:00 | Pretty | 5,017 | 7 | 1,299.9 | 1.40 / 453,196 / 351 / 55 | [iphone-repeat-town-crossroads-12h.jpg](round-01/iphone-repeat-town-crossroads-12h.jpg) |
| iphone / Farm yard / 12:00 | Pretty | 5,150 | 11 | 833.3 | 2.14 / 347,789 / 301 / 57 | [iphone-repeat-farm-yard-12h.jpg](round-01/iphone-repeat-farm-yard-12h.jpg) |
| iphone / Pet Shop and pens / 12:00 | Pretty | 5,083 | 17 | 1,016.6 | 3.34 / 107,134 / 369 / 59 | [iphone-repeat-pet-shop-12h.jpg](round-01/iphone-repeat-pet-shop-12h.jpg) |
| iphone / Flower Shop / 12:00 | Pretty | 5,116 | 25 | 333.4 | 4.89 / 71,824 / 48 / 61 | [iphone-repeat-flowers-12h.jpg](round-01/iphone-repeat-flowers-12h.jpg) |
| iphone / Back Bar / 21:00 | Pretty | 5,066 | 25 | 300.0 | 4.93 / 49,368 / 212 / 85 | [iphone-repeat-club-back-bar-21h.jpg](round-01/iphone-repeat-club-back-bar-21h.jpg) |
| iphone / Dance practice, live chart / 12:00 | Pretty | 5,017 | 46 | 133.3 | 9.17 / 4,896 / 81 / 86 | [iphone-repeat-dance-active-12h.jpg](round-01/iphone-repeat-dance-active-12h.jpg) |
| iphone / Cozy Park fountain / 12:00 | Pretty | 5,250 | 9 | 866.7 | 1.71 / 420,782 / 210 / 89 | [iphone-repeat-park-fountain-12h.jpg](round-01/iphone-repeat-park-fountain-12h.jpg) |
| iphone / Phone open in town / 21:00 | Pretty | 6,633 | 5 | 1,883.3 | 0.75 / 540,267 / 308 / 93 | [iphone-repeat-phone-21h.jpg](round-01/iphone-repeat-phone-21h.jpg) |

### What the renderer submitted

- **Town and park.** The 73,236-triangle far scenery pair was consistently the heaviest individual mesh pair. The iPad view from the crossroads also submitted roughly 19k Tree Park triangles in the distance. The near city batches and outline hulls account for most of the rest. The park and crossroads had about 130k and 164k triangles on camera-visible sun shadow casters, respectively. These are geometry estimates in the camera frustum rather than counts in the sun shadow frustum.
- **Farm.** At the iPad yard pose the active animals/riders group alone accounted for approximately 171k triangles and 103 mesh entries. Far scenery added 73k and the farm static group added 29k. The sun is the only shadow-casting light, with about 117k camera-visible caster triangles here.
- **Shops.** The Pet Shop room group was approximately 42k triangles in eight camera-visible entries on iPad. The remaining groups accounted for another 63k triangles in approximately 337 entries, largely animals and movable parts. The Flower Shop baked display batches are a geometry problem even where its low call count holds. Daytime shop views had five point-light objects in the scene, one with nonzero intensity at these poses, plus the hemisphere and sun.
- **Club.** The room shell/hull pair stayed visible even in the Darts Room. The Velvet Room view included a 2,048-triangle gramophone-side merged part and separate horn surfaces. The Back Bar included three 1,088-triangle pieces at the booths plus many small pieces. Its captured view had five active point lights, one hemisphere light and one shadow-casting sun. The frustum scan found about 17k triangles on its sun casters and four low-poly additive meshes, eight triangles total.
- **Glows and winter.** At 21:00 the iPad frustum inventory found five additive/transparent meshes (1,576 triangles) at the crossroads and 26 (2,548 triangles) at the fountain. The park inventory includes transparent fountain effects. Town holiday and street glow quads are batched by `holBuild` and `glowGeo`. Their triangle counts are small relative to world geometry, while blending can cost fill rate over a large part of the frame. The dance floor sample had four transparent/additive meshes with roughly 268 triangles, plus its separate 2D arrow effects. At the Flower Corner Christmas tree, hiding the additive meshes removed 1,552 triangles and three calls out of about 421k and 184. The 0.68, 0.98 and 0.96 FPS windows for baseline, additive off and sun shadows off were each based on only five or six rendered frames. They suggest follow-up measurements on hardware. The colour-pass count stayed unchanged with sun shadows off.
- **Phone.** Opening the phone leaves the background town render running. The iPhone's sample submitted roughly 540k triangles even while the player was reading the phone. The Market panel's indoor backdrop stayed near 32k triangles. The phone measurement captures the town location and camera behind the UI.

## Play coverage and review

- **Town, houses and shop menus.** Used the movement controls and action button to enter the house, toured all three apartment floors and the main shops, and browsed shop stock. Bought an apple at the Market, with the expected increase in bag count and 5-coin charge. Opened Messages, Pets, Calendar, Quest, Skills, Furniture, Friends and Map. [Touch house entry](round-01/ipad-rel-enter-home.jpg) · [Market](round-01/ipad-shop-market.jpg) · [Map](round-01/ipad-phone-map.jpg)
- **Park, beach and farm.** Started the swing, pumped and dismounted on PC and iPad. At beach tennis, used the regular **Talk to Coach Sunny** action, started a rally and hit twice with E. Visited the pier, finished a five-stage sand castle, reached the Easy Tree Park start and attempted the first jump, collected farm eggs and milk, used the feed bucket and opened Stan's riding-lesson dialogue. [Park](round-01/ipad-swing-on.jpg) · [Tennis](round-01/pc-tennis-rally.jpg) · [Tree Park start](round-01/pc-verify-tree-park-easy-start.jpg) · [Sand castle](round-01/pc-verify-sand-castle.jpg) · [Farm controls](round-01/pc-farm-action-horse.jpg)
- **Pets and minigames.** Used **Pet** on Waffles and verified the happiness response. Adopted a hamster named Pip for 200 coins on a separate save. Played through the claw's two-axis drop, multiple three-dart rounds including replay, and the dance picker and live charts in solo and pet practice. [Pet](round-01/ipad-pet-after.jpg) · [Hamster adoption](round-01/pc-verify-hamster-adopted.jpg) · [Claw](round-01/pc-claw-active.jpg) · [Darts](round-01/ipad-darts-3.jpg)
- **Club and two players.** Ordered lemonade twice through the normal action and menu on iPhone, each charging 5 coins and restoring 12 hunger. Put PC and iPad in the same simulated world via the kit's in-memory Firebase relay. Both players' avatars rendered in town, the salon, vet and club, and the other page received **Hi!**. A full two-player Mafia game advanced on real time through gather, roles, night, dawn, day, vote, verdict and end. Both pages showed the outcome. The Friends visit button and door acceptance also put both players in the same house. In Dance-off they accepted a two-player invite and reached the shared start clock. Darts currently track each browser's own darts and scores. [Bar](round-01/iphone-verify-bar-1.jpg) · [Club peer](round-01/pc-peers-mafia.jpg) · [Mafia vote](round-01/pc-peers-mafia-vote.jpg) · [Mafia result](round-01/pc-peers-mafia-end.jpg) · [Shared dance](round-01/ipad-verify-peer-dance-shared-b.jpg)
- **Review.** Every listed issue was reproduced at least twice or rechecked with an independent viewport/angle and the relevant counters. The test notes excluded a bag error caused by a deliberately seeded unsupported item, a tennis mouse-hint false alarm (CSS had hidden it) and the relay's startup Firebase override warning. The provided known visual issues and Mafia redesign are omitted. The dance asset finding extends the known two-player music symptom to previews and solo practice, with a specific deletion identified.
- **Limits.** Apple sizes and touch input were emulated in Chromium. I did not use Safari, physical Apple hardware, the public Firebase room or a real player account. The local Three r128 and font copies replaced public CDN downloads. HTTP asset failures above came from the tested repository's local server. Booked jobs, a complete riding lesson and a complete Tree Park course are outside the completed play paths here.

The [screenshots folder](round-01/) contains 232 full-viewport captures. The filenames identify the device and scene.
