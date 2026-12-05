# Cozy Town bug hunt · Round 18

Tested [`d2037d8`](https://github.com/cute-games/cozy-town/commit/d2037d87e4f33597bd7331b512c80cfc4d15127b) from `claude/hunt-fixes`, build **2026120515**. The fetched `origin/main` was `717c27b` (build 2026120512). Served the detached checkout using Python's HTTP server. Played in Chromium through Playwright on PC **1366×768** with keyboard and mouse, iPad **1180×820** with touch, and landscape iPhone **844×390** with touch. Tested light and dark themes, winter day and night, and snow. Two-player tests used a local multiplayer relay.

Severity **1** is cosmetic or low impact, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss. Fixtures and game-clock or camera controls staged repeatable conditions. The documented actions went through the game's keyboard, mouse or touch controls. The tested game checkout is unchanged.

## Round 17 fix rechecks

| ID | Result | What I observed | Screenshots |
| --- | --- | --- | --- |
| C01 | **Fixed** | Left Saturday's Pet Show picker up past **20:00**, then pressed Waffles. The picker closed, the show stayed off, and the game said today's show was over. Repeated from a fresh Saturday picker carried into Sunday at noon. It closed and gave the Saturday-only message. A normal Saturday run still started and reached its result. | [Saturday picker](round-18/ipad-show18-stale-picker-closing.jpg), [Saturday refusal](round-18/ipad-show18-entry-closing.jpg), [Sunday refusal](round-18/ipad-show18-entry-sunday.jpg), [valid entry](round-18/ipad-show18-entry-normal.jpg) |
| C02 | **Fixed for the reported cat-and-dog pair. Still reproducible with matching dogs.** | Both pets were named Waffles. With the dog's card open, had the owner ask Waffles the dog to stay. **Play** and **Pet** now gave the cat no affection, across separate attempts. With distinct names, Mochi still gained about 10 affection when its slot shifted while the card was open. Matching species and coat still produce a collision, documented in C01. | [Dog chosen](round-18/iphone-paws17-duplicate-1-open.jpg), [Play attempt](round-18/iphone-paws17-duplicate-1-message.jpg), [Pet attempt](round-18/iphone-paws17-duplicate-2-message.jpg), [distinct names control](round-18/iphone-paws17-unique-2-message.jpg) |
| A01 | **Fixed** | The same three ripe kale beds submitted **26,624** triangles, down from **33,728** in Round 17 (**7,104 fewer**, about **21%**). Same-camera isolation repeated that delta from a second angle. Counting every mesh in a bed, including the outline, confirmed **16,864 → 13,312** triangles per bed (a reduction of **3,552**). The result retained the four plants per bed, dark leaves and the curl silhouette at the aisle and harvest views. | [Ripe beds](round-18/ipad-perf-crop17-ripe.jpg), [second angle](round-18/ipad-crop17-isolate-2.jpg), [after harvest](round-18/ipad-perf-crop17-harvested.jpg), [old close view](round-18/ipad-kale18-close-before.jpg), [new close view](round-18/ipad-kale18-close-after.jpg) |

## Confirmed new findings

**2 lag · 3 scuff · 2 not working**

| ID | Severity | Room and local x,z | What happens and how I rechecked it | Screenshots |
| --- | ---: | --- | --- | --- |
| C01 | 2 | Visiting Biscuit, living room near `(-0.02, 2.15)` and `(-1.30, 3.02)` | Name two dogs Waffles and give both the same coat. Open the first dog's card as a guest. Have the owner ask that dog to stay while the other dog follows. **Play** gives the other dog about **20** affection. Repeated after restoring the follower order and **Pet** gave the other dog about **10**. The intended dog's affection stayed put apart from natural decay. | [First dog selected](round-18/iphone-paws17-same-look-1-open.jpg), [Play on stale card](round-18/iphone-paws17-same-look-1-result.jpg), [Pet on stale card](round-18/iphone-paws17-same-look-2-result.jpg) |
| C02 | 2 | Phone → Job, Flower Corner `(-20.40, -5.70)` and outside the Pizzeria `(58.90, 8.60)` | Leave **Job** open while a school assignment arrives. The message and badge arrive, but the card still says Mrs. Maple will message you. Leaving and reopening Job shows the booked class. With a pizza on a separate iPhone run, the Job card kept its original **3:00** while the real delivery clock fell from about **179 to 170 seconds**. Reopening showed **2:49**. In the screenshot run with a different order the display stayed at **1:58** and reopened at **1:48**. | [School text with stale Job](round-18/pc-ph18-school-arrived-open-job.jpg), [booked class after reopening](round-18/pc-ph18-school-job-reopened.jpg), [delivery timer](round-18/iphone-pizzafocus18-pizza-job-timer-running.jpg), [delivery after reopening](round-18/iphone-pizzafocus18-pizza-job-timer-reopened.jpg) |
| B01 | 1 | Own house, ceiling over `(0, -1.00)` | Place a Ceiling lamp, then a Gold chandelier at the same spot. **Put it here** stays enabled and both fixtures attach at the same ceiling position. The pink shade and brass parts intersect. Repeated upstairs at night on the iPhone. Moving one fixture clears the overlap. | [Ground floor](round-18/pc-ceil18-stacked-front.jpg), [side view](round-18/pc-ceil18-stacked-side.jpg), [upstairs at night](round-18/iphone-ceil18-stacked-front.jpg), [after moving](round-18/pc-ceil18-separated.jpg) |
| B02 | 1 | Visiting Biscuit, sofa seat `(0, -2.25)` | Sit on the host's sofa, then have the host **Put away** the sofa. The guest's card still says **Stand up** and the owner sees them in a seated pose over empty floor. Repeated with **Move it** to `(1.75, -1.00)`. The visitor received the new furniture location but retained the old seat until standing up manually. | [Seat before](round-18/iphone-seat18-before-1.jpg), [guest after Put away](round-18/iphone-seat18-guest-after-1.jpg), [owner after Move](round-18/pc-seat18-owner-after-2.jpg), [standing control](round-18/iphone-seat18-standing-2.jpg) |
| B03 | 1 | Farm combine near `(-140, -97.10)`, viewed from `(-135.50, -100.40)` | Use **Feed the cows and sheep** at the trough. A lamb takes a straight line through the red combine's collision footprint on the way to the trough. In two independent feeds its position overlapped that footprint. One pass showed the lamb intersecting the front housing, then it emerged on the trough side. The player has to walk around the same machine. | [Lamb at the combine](round-18/ipad-stock18-combine-1-2.jpg), [independent feed](round-18/ipad-feed18-trough-1-t6.jpg) |

| A01 | 2 | Own home, Decorate near `(0, 2.40)` | In **My stuff**, preview an armchair and press **Cancel**. Repeat twice. All three previews detached, with **six new visible geometries and six materials** each and zero disposal events. After the catalog had warmed, the renderer held **594 → 600 → 606** geometries across the cancellations. Ending Decorate left it at **606**. The chair stayed in inventory and the room remained empty. | [First preview](round-18/iphone-ghost18-preview-1.jpg), [third cancellation](round-18/iphone-ghost18-cancelled-3.jpg), [after Done](round-18/iphone-ghost18-done.jpg) |
| A02 | 1 | Bus transit overlays, park seat `(-17.75, 2.78)` and beach return seat `(-34.82, 3.50)` | The opaque **Next stop** picture covers the game, yet the regular frame still submits the 3D scene beneath it. At just under full opacity on PC, intercepted **538,997 triangles / 304 calls** outbound and **50,672 / 48** on the return. A separate iPad diagnostic confirmed 3D submission with opacity exactly **1** on both legs. | [PC outbound render](round-18/pc-overlaylive18-outbound.jpg), [PC return render](round-18/pc-overlaylive18-return.jpg), [iPad night return](round-18/ipad-overlay18-return.jpg) |

## Route coverage and self-review

The evidence folder contains **277** screenshots across the three profiles.

- **Farm and Market.** Started and finished Stan's riding lesson, including both flags and the hurdle, then borrowed a horse and rode by the stables before dismounting. Fed a paddock horse, petted the foal, filled the livestock trough fed pigs and hens, and double-checked the lamb’s path from the roadside. Collected one egg and one milk, then sold both for **20 coins** at Mr. Bun's. Also bought an apple and bread at the Market. [Lesson finish](round-18/pc-lesson-finish.jpg), [night stables](round-18/ipad-feed18-snow-stable.jpg), [farm sale](round-18/ipad-feed18-market-sold.jpg), [Market purchases](round-18/iphone-trip18-market-purchases.jpg).
- **Beach and bus.** Boarded an ordinary paid outbound bus, explored the beach by day and through snow after dark, then rode the evening bus home. Leaving the parked return bus refunded its **20-coin** fare (**310 → 330**) and reboarding charged it again. The open park and beach timetables updated as the buses departed. A parked paid-seat reload restored the fare and put the player back at the stop. [Park timetable](round-18/iphone-trip18-park-timetable-left.jpg), [beach timetable](round-18/iphone-trip18-beach-timetable-left.jpg), [snow at the beach](round-18/iphone-trip18-beach-snow-at-night.jpg), [return fare refund](round-18/iphone-trip18-return-refund.jpg), [back in town](round-18/iphone-trip18-completed-round-trip.jpg).
- **Decorating.** Bought two successive storeys, bought a 150-coin armchair, rotated and moved it downstairs, put it away, then placed it upstairs. Reloaded with it upstairs and sold it from the room for **75 coins**. Sold a stool from **My stuff** for **17 coins**. Rechecked the ceiling fixtures with a clear-space move. In a separate three-storey save, climbed from ground to third and all the way back using the stair actions. [Second storey offer](round-18/ipad-house-upgrade-offer-1.jpg), [third storey offer](round-18/ipad-house-upgrade-offer-2.jpg), [top landing](round-18/ipad-stairs18-arrived-2.jpg), [ground landing](round-18/ipad-stairs18-arrived-4.jpg), [upstairs layout on reload](round-18/iphone-furnish11-modern-layout-reload.jpg), [room sale](round-18/iphone-furnish11-room-sell-after.jpg), [inventory sale](round-18/iphone-furnish11-storage-sell-after.jpg).
- **Phone.** Read the school text, checked Job before and after the assignment, selected Designer through Rosie, and tested Daily and Hard quest signup. With two players, accepted a friend request and sent private texts. A new text left the recipient’s draft in place, and the Friends roster kept its scroll through two presence changes. [School text](round-18/pc-ph18-school-thread.jpg), [quests](round-18/pc-ph18-daily-quest-enrolled.jpg), [Rosie’s choices](round-18/pc-ph18-rosie-choices.jpg), [Friends request](round-18/iphone-social-request.jpg), [private thread and draft](round-18/iphone-social18-draft-and-arrival.jpg).
- **Self-review.** Kept the timed Job case only after testing outside the Pizzeria, where the delivery countdown actually runs. Dropped the suspected paid-fare loss after the parked reload returned the full balance. The regular bus timetables, original different-species pet routing and normal Show admission worked. Console capture produced no uncaught game exceptions. The FPS data below is from the SwiftShader test runner. The device names describe viewport and input profiles.

## Suggested fix order

1. **C02. Refresh the live Job card.** In `js/07-designer.js` (`jobPhone`, the job tick, and `tcNew`), update the timer and active assignment in place. Have `renderPhone` in `js/05-map.js` preserve the Job card's scroll while refreshing the affected details.
2. **A01. Dispose of temporary furniture previews.** In `js/03-game.js` (`startPlacing`, `decoCancel`, `decoPlace`), release the preview-owned mesh and footprint geometries plus the cloned materials when the ghost is removed. Keep shared textures and materials alive.
3. **C01. Send a stable pet ID.** In `js/04-panels.js` (`ACT.fpet`) and `js/03-game.js` (`mpPetsBuild` and `petByFriend`), match the selected follower by owner-scoped ID. Reject a missing pet without applying the action to the new occupant of its slot.
4. **B02. Reconcile seats when home furniture changes.** In `js/03-game.js` (`visFill` and the home seat actions), carry the seat's furniture ID and stand the sitter up safely if the item is removed or moved. Test both actions while the other account is seated.
5. **B01. Validate overlapping ceiling fixtures.** In `js/03-game.js` (`decoUpdate`), test the projected footprint and vertical span of neighbouring ceiling models before allowing placement. Keep the existing ability to put a light above a sofa.
6. **A02. Skip a covered main-camera render.** In `js/02-world.js` (`busRideFx`) and `js/09-mainloop.js` (`frame`), skip the WebGL draw once the ride picture is opaque. Keep the clock and arrival callbacks advancing and resume drawing before the picture fades away.
7. **B03. Route feeding livestock around farm props.** In `js/03-game.js` (`farmAnimal`, `farmFeed`), use the existing static farm collision grid or feed approach waypoints for the combine area. Keep the different animals' feeding positions around the trough.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped. These times describe this test machine. They do not measure physical iPad or iPhone performance. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Farm east approach repeat | PC | 1.64 | 5.48 | 160,143 | 352 | 29 | [View](round-18/pc-perf-steady18-farm-east.jpg) |
| Farm stable doors repeat | PC | 1.34 | 5.22 | 295,573 | 177 | 35 | [View](round-18/pc-perf-steady18-farm-scenery.jpg) |
| Biscuit's home from guest view | iPhone | 4.34 | 5.07 | 4,460 | 71 | 35 | [View](round-18/iphone-perf-guest17-living.jpg) |
| Pet Show entrance control | iPad | 0.38 | 5.32 | 421,352 | 340 | 39 | [View](round-18/ipad-perf-show18-stage.jpg) |
| Garden, three ripe kale beds | iPad | 0.46 | 6.55 | 254,793 | 83 | 31 | [View](round-18/ipad-perf-crop17-ripe.jpg) |
| Same garden angle after harvest | iPad | 0.74 | 6.78 | 228,167 | 78 | 32 | [View](round-18/ipad-perf-crop17-harvested.jpg) |
| Farm mounted near the stables | PC | 0.24 | 8.22 | 786,728 | 587 | 75 | [View](round-18/pc-perf-horse-mounted-stables.jpg) |
| Farm stables at night | PC | 0.29 | 6.85 | 167,763 | 404 | 77 | [View](round-18/pc-perf-horse-care-night-stables.jpg) |
| Farm from the cows’ trough | iPad | 0.67 | 7.52 | 167,957 | 154 | 27 | [View](round-18/ipad-perf-feed18-trough.jpg) |
| Farm pig area | iPad | 0.17 | 17.73 | 782,986 | 568 | 60 | [View](round-18/ipad-perf-feed18-pigs.jpg) |
| Farm stable doors in snow | iPad | 0.23 | 8.57 | 245,591 | 197 | 62 | [View](round-18/ipad-perf-feed18-night-stable.jpg) |
| Outbound bus from a window seat | iPhone | 0.23 | 8.82 | 510,878 | 314 | 56 | [View](round-18/iphone-perf-trip18-outbound-seat.jpg) |
| Return bus at the beach stop | iPhone | 0.51 | 5.92 | 63,170 | 95 | 66 | [View](round-18/iphone-perf-trip18-return-seat.jpg) |
| Beach track and dunes | iPhone | 0.68 | 7.35 | 43,114 | 76 | 62 | [View](round-18/iphone-perf-trip18-beach-2.jpg) |
| Beach shoreline | iPhone | 0.93 | 6.47 | 37,522 | 47 | 62 | [View](round-18/iphone-perf-trip18-beach-3.jpg) |
| Beach at night in snow | iPhone | 0.90 | 5.58 | 44,822 | 88 | 62 | [View](round-18/iphone-perf-trip18-beach-night.jpg) |
| Market from the east aisle | iPhone | 0.92 | 5.45 | 36,786 | 52 | 76 | [View](round-18/iphone-perf-trip18-market.jpg) |
| Own house ground floor, Decorate | PC | 2.06 | 5.33 | 3,696 | 40 | 31 | [View](round-18/pc-perf-ceil18-room-0.jpg) |
| Ground-floor ceiling fixtures | PC | 1.37 | 5.10 | 9,340 | 75 | 32 | [View](round-18/pc-perf-ceil18-stack-0.jpg) |
| Second storey, Decorate at night | iPhone | 0.98 | 6.15 | 3,216 | 43 | 31 | [View](round-18/iphone-perf-ceil18-room-1.jpg) |
| Second-storey ceiling fixtures | iPhone | 2.47 | 5.67 | 9,150 | 101 | 32 | [View](round-18/iphone-perf-ceil18-stack-1.jpg) |
| Second storey after walking up | iPhone | 3.07 | 5.22 | 2,776 | 12 | 32 | [View](round-18/iphone-perf-furnish11-upper-room.jpg) |
| One-storey house at the stair wall | iPad | 1.08 | 5.55 | 3,500 | 30 | 30 | [View](round-18/ipad-perf-house-ground-before-upgrade.jpg) |
| House after the first upgrade | iPad | 1.13 | 5.32 | 3,622 | 25 | 41 | [View](round-18/ipad-perf-house-ground-new-stairs.jpg) |
| Third storey at night | iPad | 1.77 | 5.08 | 3,206 | 40 | 44 | [View](round-18/ipad-perf-house-top-floor-night.jpg) |
| Phone Job near Flower Corner | PC | 0.29 | 10.22 | 421,163 | 248 | 36 | [View](round-18/pc-perf-ph18-job-empty.jpg) |
| Phone Job with a delivery | iPhone | 0.07 | 14.47 | 788,004 | 608 | 60 | [View](round-18/iphone-perf-ph18-job-pizza.jpg) |
| Two-player Phone chat near Flower Corner | iPhone | 0.72 | 6.92 | 527,760 | 324 | 47 | [View](round-18/iphone-perf-world-chat.jpg) |

**Geometry candidates**

- **Farm and town.** Separate the farm's static tree instances into smaller groups by area so a view of one pen can cull distant groves. Keep the horse silhouette close up and reduce the tiny mane and hoof segments only on far models. Combine fixed visible pieces within each bone when the draw count is the bottleneck. Retain the near/far boundary around the animals and check the outline at the switch.
- **Bus, beach and Market.** On the bus, the street outside is often heavier than the cabin. Split exterior batches to cull the scenery behind the seats and cabin walls. Test fewer segments on plastic trim, seat mount caps and concealed join faces. On the beach, test fewer distant plant segments. In the Market, split the baked counter and shelves and remove concealed faces between stacked items. Keep the food shapes and silhouette from the shopper's angle.
- **Home.** Remove concealed faces where a fixture meets the ceiling or wall. Test simpler cord fittings and fewer segments on a chandelier's little bulbs while keeping the rim and crystals visible from the floor. Keep the outline on the large items because they can be inspected up close. Hiding geometry from the other storeys is more useful than simplifying the room shell if other floors are submitted.
- **Phone.** The app itself is HTML. Mesh counts come from the background game camera. Optimise the underlying town and room batches first. The same 36,618-triangle paired far batches recur in town-facing views.
- **Rechecks.** Keep the kale curl and check its underside before reducing further. Pet Show angles still include the city outside the stage. In guest visits, merge fixed accessory pieces within the individual pet or avatar rig without changing its animation.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Farm east approach repeat · 160,143 triangles in the ranked frame</summary>

View `city (-111.00, -101.35)` at 12:06. Sources include `02-world.js buildFarm, 03-game.js farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 26,822 triangles on visible shadow casters. [Screenshot](round-18/pc-perf-steady18-farm-east.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 6 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |
| 10 | buildCity, batch 42 · baked mesh | 96.00 × 9.68 × 57.98 | 0.00, 0.00, 0.00 | 3,664 | 1 | 3,664 |

</details>

<details>
<summary>Farm stable doors repeat · 295,573 triangles in the ranked frame</summary>

View `city (-120.70, -117.40)` at 12:06. Sources include `02-world.js buildFarm, 03-game.js farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 93,785 triangles on visible shadow casters. [Screenshot](round-18/pc-perf-steady18-farm-scenery.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 5 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 |
| 7 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 |
| 8 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 9 | buildCity, batch 0 · baked mesh outline | 42.63 × 11.93 × 33.35 | 0.00, 0.00, 0.00 | 8,752 | 1 | 8,752 |
| 10 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 0.00, 0.00, 0.00 | 8,309 | 1 | 8,309 |

</details>

<details>
<summary>Biscuit's home from guest view · 4,460 triangles in the ranked frame</summary>

View `visit (1.85, 1.55)` at 21:18. Sources include `03-game.js visFill, mpPetsBuild`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 1,228 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-guest17-living.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | visFill, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | visFill, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | Biscuit / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.00, 1.10, 0.30 | 416 | 1 | 416 |
| 4 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.92, 0.62, 0.36 | 180 | 2 | 180 |
| 5 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.08, 0.62, 0.24 | 180 | 2 | 180 |
| 6 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.92, 0.62, 0.36 | 180 | 2 | 180 |
| 7 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -1.08, 0.62, 0.24 | 180 | 2 | 180 |
| 8 | Waffles / remote dog · baked mesh | 0.51 × 0.32 × 0.41 | -0.21, 0.38, 1.11 | 108 | 1 | 108 |
| 9 | Biscuit / peer avatar · baked mesh outline | 0.70 × 0.87 × 0.60 | -1.00, 1.10, 0.30 | 96 | 1 | 96 |
| 10 | Mochi / remote cat · baked mesh | 0.31 × 0.35 × 0.26 | 0.53, 0.36, 1.41 | 96 | 1 | 96 |

</details>

<details>
<summary>Pet Show entrance control · 421,364 triangles in the ranked frame</summary>

View `city (-32.45, 22.00)` at 12:06. Sources include `02-world.js buildCity and 07-designer.js psRefresh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 151,495 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-show18-stage.jpg)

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
<summary>Garden, three ripe kale beds · 254,793 triangles in the ranked frame</summary>

View `city (-112.30, -19.58)` at 12:06. Sources include `03-game.js buildWinterCrop, plotRefresh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 64,882 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-crop17-ripe.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 |
| 8 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | -112.30, 0.34, -20.90 | 6,800 | 2 | 6,800 |
| 9 | garden crop / buildWinterCrop · baked mesh | 1.47 × 0.18 × 1.05 | -109.60, 0.34, -20.90 | 6,800 | 2 | 6,800 |
| 10 | garden crop / buildWinterCrop · baked mesh outline | 1.48 × 0.19 × 1.06 | -112.30, 0.34, -20.90 | 6,512 | 2 | 6,512 |

</details>

<details>
<summary>Same garden angle after harvest · 228,167 triangles in the ranked frame</summary>

View `city (-112.30, -19.58)` at 12:06. Sources include `02-world.js buildCity, 03-game.js harvest`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 64,882 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-crop17-harvested.jpg)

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
<summary>Farm mounted near the stables · 786,728 triangles in the ranked frame</summary>

View `city (-110.49, -107.14)` at 12:28. Sources include `02-world.js buildFarm, 03-game.js farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 22 glow or transparent meshes and 337,764 triangles on visible shadow casters. [Screenshot](round-18/pc-perf-horse-mounted-stables.jpg)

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
<summary>Farm stables at night · 167,763 triangles in the ranked frame</summary>

View `city (-117.00, -104.00)` at 21:20. Sources include `02-world.js buildFarm, 03-game.js farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 27,907 triangles on visible shadow casters. [Screenshot](round-18/pc-perf-horse-care-night-stables.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 6 | buildCity, world mesh · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 7 | buildCity, world mesh · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 8 | buildCity, world mesh · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |
| 10 | buildCity, world mesh · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |

</details>

<details>
<summary>Farm from the cows’ trough · 167,957 triangles in the ranked frame</summary>

View `city (-137.70, -104.50)` at 12:06. Sources include `03-game.js farmAnimal, farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 31,964 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-feed18-trough.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 7 | buildCity, world mesh · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildCity, world mesh · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildCity, world mesh · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 |

</details>

<details>
<summary>Farm pig area · 783,098 triangles in the ranked frame</summary>

View `city (-111.40, -100.80)` at 17:35. Sources include `03-game.js farmAnimal, farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 22 glow or transparent meshes and 336,644 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-feed18-pigs.jpg)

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
<summary>Farm stable doors in snow · 245,591 triangles in the ranked frame</summary>

View `city (-120.70, -117.40)` at 21:22. Sources include `02-world.js buildFarm, 03-game.js farmModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 66,798 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-feed18-night-stable.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 5 | buildCity, world mesh · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 6 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 7 | buildCity, batch 0 · baked mesh outline | 32.73 × 5.52 × 30.04 | 0.00, 0.00, 0.00 | 8,309 | 1 | 8,309 |
| 8 | buildCity, batch 0 · baked mesh | 32.67 × 5.47 × 30.01 | 0.00, 0.00, 0.00 | 8,099 | 1 | 8,099 |
| 9 | buildCity, batch 0 · baked mesh | 36.47 × 9.74 × 30.01 | 0.00, 0.00, 0.00 | 7,482 | 1 | 7,482 |
| 10 | buildCity, batch 0 · baked mesh outline | 18.06 × 5.48 × 15.83 | 0.00, 0.00, 0.00 | 7,048 | 1 | 7,048 |

</details>

<details>
<summary>Outbound bus from a window seat · 510,878 triangles in the ranked frame</summary>

View `city (-17.75, 2.78)` at 08:24. Sources include `02-world.js buildBus, buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 22 glow or transparent meshes and 204,542 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-trip18-outbound-seat.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | buildCity, batch 0 · baked mesh | 34.96 × 9.54 × 46.25 | 0.00, 0.00, 0.00 | 19,700 | 1 | 19,700 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 5.33 × 46.25 | 0.00, 0.00, 0.00 | 16,846 | 1 | 16,846 |
| 5 | buildCity, batch 0 · baked mesh outline | 32.92 × 9.57 × 42.43 | 0.00, 0.00, 0.00 | 15,688 | 1 | 15,688 |
| 6 | buildCity, batch 0 · baked mesh outline | 42.74 × 5.38 × 42.43 | 0.00, 0.00, 0.00 | 15,124 | 1 | 15,124 |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 4.48 × 28.34 | 0.00, 0.00, 0.00 | 11,476 | 1 | 11,476 |
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |

</details>

<details>
<summary>Return bus at the beach stop · 63,170 triangles in the ranked frame</summary>

View `beach (-34.82, 3.50)` at 19:34. Sources include `02-world.js buildBus, buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 4 glow or transparent meshes and 23,716 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-trip18-return-seat.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBus, batch 4 · baked mesh outline | 171.46 × 48.88 × 483.17 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBus, batch 4 · baked mesh | 170.55 × 47.98 × 481.40 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBus, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBus, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | bus · baked mesh | 5.86 × 2.86 × 2.81 | -35.50, 0.00, 2.25 | 4,442 | 1 | 4,442 |
| 6 | bus · baked mesh outline | 5.86 × 2.91 × 2.83 | -35.50, 0.00, 2.25 | 3,816 | 1 | 3,816 |
| 7 | buildBus, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 8 | buildBus, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 9 | buildBus, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 10 | buildBus, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |

</details>

<details>
<summary>Beach track and dunes · 43,114 triangles in the ranked frame</summary>

View `beach (-17.00, 5.00)` at 09:50. Sources include `02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 15,568 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-trip18-beach-2.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 171.46 × 48.88 × 483.17 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 170.55 × 47.98 × 481.40 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 8 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |
| 10 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 |

</details>

<details>
<summary>Beach shoreline · 37,522 triangles in the ranked frame</summary>

View `beach (1.60, 11.00)` at 09:50. Sources include `02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 12,920 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-trip18-beach-3.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 171.46 × 48.88 × 483.17 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 170.55 × 47.98 × 481.40 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 7 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 |
| 8 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |
| 9 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 |
| 10 | buildBeach, batch 0 · baked mesh outline | 14.58 × 5.21 × 15.83 | 0.00, 0.00, 0.00 | 1,100 | 1 | 1,100 |

</details>

<details>
<summary>Beach at night in snow · 44,822 triangles in the ranked frame</summary>

View `beach (-13.60, 1.80)` at 21:22. Sources include `02-world.js buildBeach`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 15,584 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-trip18-beach-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 171.46 × 48.88 × 483.17 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 170.55 × 47.98 × 481.40 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 6 | buildBeach, batch 0 · baked mesh outline | 29.30 × 6.27 × 23.21 | 0.00, 0.00, 0.00 | 2,792 | 1 | 2,792 |
| 7 | buildBeach, batch 0 · baked mesh | 33.28 × 3.14 × 14.97 | 0.00, 0.00, 0.00 | 1,462 | 1 | 1,462 |
| 8 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |
| 10 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 |

</details>

<details>
<summary>Market from the east aisle · 36,786 triangles in the ranked frame</summary>

View `market (3.75, 2.40)` at 14:00. Sources include `02-world.js buildMarket`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 21,564 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-trip18-market.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMarket, batch 1 · baked mesh | 13.80 × 2.05 × 7.35 | 0.00, 0.00, 0.00 | 19,268 | 1 | 19,268 |
| 2 | buildMarket, batch 1 · baked mesh outline | 13.86 × 2.11 × 7.41 | 0.00, 0.00, 0.00 | 12,540 | 1 | 12,540 |
| 3 | buildMarket scene group · baked mesh | 0.66 × 0.63 × 0.60 | 2.45, 1.18, 1.24 | 1,276 | 1 | 1,276 |
| 4 | buildMarket scene group · baked mesh outline | 0.72 × 0.69 × 0.65 | 2.45, 1.18, 1.24 | 1,180 | 1 | 1,180 |
| 5 | buildMarket scene group · baked mesh | 0.62 × 0.56 × 0.71 | 2.31, 1.06, -3.30 | 420 | 1 | 420 |
| 6 | buildMarket, batch 0 · baked mesh | 14.60 × 3.40 × 10.60 | 0.00, 0.00, 0.00 | 392 | 1 | 392 |
| 7 | buildMarket scene group · baked mesh outline | 0.68 × 0.63 × 0.77 | 2.31, 1.06, -3.30 | 324 | 1 | 324 |
| 8 | buildMarket, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 9 | buildMarket, batch 0 · baked mesh outline | 14.07 × 2.60 × 10.09 | 0.00, 0.00, 0.00 | 156 | 1 | 156 |
| 10 | buildMarket scene group · baked mesh | 0.60 × 0.51 × 0.54 | 1.87, 1.07, 3.03 | 156 | 1 | 156 |

</details>

<details>
<summary>Own house ground floor, Decorate · 3,696 triangles in the ranked frame</summary>

View `home (0.05, 2.10)` at 12:00. Sources include `02-world.js buildHome, 03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. [Screenshot](round-18/pc-perf-ceil18-room-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 2 · baked mesh | 16.26 × 5.30 × 10.12 | 0.00, 0.00, 0.00 | 1,632 | 1 | 1,632 |
| 2 | buildHome, batch 2 · baked mesh outline | 16.29 × 5.35 × 10.18 | 0.00, 0.00, 0.00 | 1,368 | 1 | 1,368 |
| 3 | buildHome, batch 2 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 0.00 | 108 | 1 | 108 |
| 4 | buildHome, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 5 | buildHome scene group · Cylinder | 0.08 × 0.02 × 0.08 | 0.15, 1.33, 2.00 | 64 | 2 | 64 |
| 6 | buildHome scene group · Cylinder | 0.08 × 0.02 × 0.08 | -0.07, 1.33, 2.01 | 64 | 2 | 64 |
| 7 | buildHome scene group · Box | 0.24 × 0.08 × 0.07 | -0.11, 1.47, 2.02 | 12 | 1 | 12 |
| 8 | buildHome scene group · Box | 0.34 × 0.10 × 0.07 | 0.13, 1.45, 2.01 | 12 | 1 | 12 |
| 9 | buildHome scene group · Box | 0.54 × 0.14 × 0.48 | 0.04, 1.54, 2.23 | 12 | 1 | 12 |
| 10 | buildHome scene group · Box | 0.08 × 0.34 × 0.46 | 0.31, 1.34, 2.25 | 12 | 2 | 12 |

</details>

<details>
<summary>Ground-floor ceiling fixtures · 9,340 triangles in the ranked frame</summary>

View `home (0.00, 1.45)` at 12:00. Sources include `01-models.js FURN.ceillamp and FURN.chandelier`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 4,100 triangles on visible shadow casters. [Screenshot](round-18/pc-perf-ceil18-stack-0.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFurn, batch 2 · baked mesh | 16.26 × 5.30 × 10.12 | 0.00, 0.00, 0.00 | 1,632 | 1 | 1,632 |
| 2 | buildFurn, batch 2 · baked mesh outline | 16.29 × 5.35 × 10.18 | 0.00, 0.00, 0.00 | 1,368 | 1 | 1,368 |
| 3 | home furniture · Torus outline | 1.21 × 1.21 × 0.17 | 0.00, 2.45, -1.00 | 576 | 1 | 576 |
| 4 | home furniture · Torus | 1.15 × 1.15 × 0.11 | 0.00, 2.45, -1.00 | 576 | 1 | 576 |
| 5 | home furniture · Sphere outline | 0.90 × 0.45 × 0.90 | 0.00, 2.75, -1.00 | 380 | 1 | 380 |
| 6 | home furniture · Sphere | 0.84 × 0.42 × 0.84 | 0.00, 2.75, -1.00 | 380 | 1 | 380 |
| 7 | home furniture · Sphere outline | 0.30 × 0.30 × 0.30 | 0.00, 2.59, -1.00 | 168 | 1 | 168 |
| 8 | home furniture · Sphere | 0.24 × 0.24 × 0.24 | 0.00, 2.59, -1.00 | 168 | 1 | 168 |
| 9 | home furniture · Torus | 0.14 × 0.14 × 0.03 | 0.00, 2.68, -1.00 | 144 | 6 | 144 |
| 10 | home furniture · Torus | 0.14 × 0.14 × 0.03 | 0.00, 2.77, -1.00 | 144 | 6 | 144 |

</details>

<details>
<summary>Second storey, Decorate at night · 3,216 triangles in the ranked frame</summary>

View `home (0.05, 42.10)` at 21:18. Sources include `02-world.js buildHome, 03-game.js decoStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-ceil18-room-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 2 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 40.00 | 1,440 | 1 | 1,440 |
| 2 | buildHome, batch 2 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 40.00 | 1,032 | 1 | 1,032 |
| 3 | buildHome, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 4 | buildHome, batch 2 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 40.00 | 108 | 1 | 108 |
| 5 | buildHome scene group · Cylinder | 0.08 × 0.02 × 0.08 | -0.06, 1.33, 42.01 | 64 | 2 | 64 |
| 6 | buildHome scene group · Cylinder | 0.08 × 0.02 × 0.08 | 0.16, 1.33, 42.00 | 64 | 2 | 64 |
| 7 | buildHome scene group · Box | 0.24 × 0.08 × 0.07 | -0.09, 1.48, 42.02 | 12 | 1 | 12 |
| 8 | buildHome scene group · Box | 0.34 × 0.10 × 0.07 | 0.14, 1.45, 42.01 | 12 | 1 | 12 |
| 9 | buildHome scene group · Box | 0.54 × 0.14 × 0.48 | 0.06, 1.54, 42.23 | 12 | 1 | 12 |
| 10 | buildHome scene group · Box | 0.08 × 0.34 × 0.46 | -0.21, 1.33, 42.25 | 12 | 2 | 12 |

</details>

<details>
<summary>Second-storey ceiling fixtures · 9,150 triangles in the ranked frame</summary>

View `home (0.00, 41.45)` at 21:19. Sources include `01-models.js FURN.ceillamp and FURN.chandelier`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 4,100 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-ceil18-stack-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildFurn, batch 2 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 40.00 | 1,440 | 1 | 1,440 |
| 2 | buildFurn, batch 2 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 40.00 | 1,032 | 1 | 1,032 |
| 3 | home furniture · Torus outline | 1.21 × 1.21 × 0.17 | 0.00, 2.45, 39.00 | 576 | 1 | 576 |
| 4 | home furniture · Torus | 1.15 × 1.15 × 0.11 | 0.00, 2.45, 39.00 | 576 | 1 | 576 |
| 5 | home furniture · Sphere outline | 0.90 × 0.45 × 0.90 | 0.00, 2.75, 39.00 | 380 | 1 | 380 |
| 6 | home furniture · Sphere | 0.84 × 0.42 × 0.84 | 0.00, 2.75, 39.00 | 380 | 1 | 380 |
| 7 | home furniture · Sphere outline | 0.30 × 0.30 × 0.30 | 0.00, 2.59, 39.00 | 168 | 1 | 168 |
| 8 | home furniture · Sphere | 0.24 × 0.24 × 0.24 | 0.00, 2.59, 39.00 | 168 | 1 | 168 |
| 9 | home furniture · Torus | 0.14 × 0.14 × 0.03 | 0.00, 2.68, 39.00 | 144 | 6 | 144 |
| 10 | home furniture · Torus | 0.14 × 0.14 × 0.03 | 0.00, 2.77, 39.00 | 144 | 6 | 144 |

</details>

<details>
<summary>Second storey after walking up · 2,776 triangles in the ranked frame</summary>

View `home (-3.40, 40.00)` at 12:30. Sources include `02-world.js buildHome`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 72 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-furnish11-upper-room.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 2 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 40.00 | 1,440 | 1 | 1,440 |
| 2 | buildHome, batch 2 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 40.00 | 1,032 | 1 | 1,032 |
| 3 | buildHome, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 4 | buildHome, batch 2 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 40.00 | 108 | 1 | 108 |
| 5 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -3.31, 1.45, 40.10 | 12 | 1 | 12 |
| 6 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -3.31, 1.48, 39.87 | 12 | 1 | 12 |
| 7 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.32, 40.28 | 12 | 2 | 12 |
| 8 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -3.55, 1.34, 39.74 | 12 | 2 | 12 |
| 9 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -3.53, 1.33, 40.01 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -3.53, 1.54, 40.01 | 12 | 1 | 12 |

</details>

<details>
<summary>One-storey house at the stair wall · 3,500 triangles in the ranked frame</summary>

View `home (-2.10, 1.90)` at 12:06. Sources include `02-world.js buildHome`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 812 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-house-ground-before-upgrade.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | wardrobe / buildFurn · Sphere outline | 0.09 × 0.09 × 0.09 | -4.84, 1.05, -0.27 | 252 | 2 | 252 |
| 4 | wardrobe / buildFurn · Sphere outline | 0.09 × 0.09 × 0.09 | -4.84, 1.05, -0.43 | 252 | 2 | 252 |
| 5 | wardrobe / buildFurn · Sphere | 0.07 × 0.07 × 0.07 | -4.84, 1.05, -0.27 | 252 | 2 | 252 |
| 6 | wardrobe / buildFurn · Sphere | 0.07 × 0.07 × 0.07 | -4.84, 1.05, -0.43 | 252 | 2 | 252 |
| 7 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -2.24, 1.33, 1.93 | 64 | 1 | 64 |
| 8 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.90, 1.44, -4.25 | 56 | 1 | 56 |
| 9 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.90, 0.03, -4.25 | 56 | 1 | 56 |
| 10 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | -2.90, 0.03, -4.25 | 56 | 1 | 56 |

</details>

<details>
<summary>House after the first upgrade · 3,622 triangles in the ranked frame</summary>

View `home (-2.10, 1.90)` at 12:08. Sources include `02-world.js buildHome`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 272 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-house-ground-new-stairs.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 2 · baked mesh | 16.26 × 5.30 × 10.12 | 0.00, 0.00, 0.00 | 1,632 | 1 | 1,632 |
| 2 | buildHome, batch 2 · baked mesh outline | 16.29 × 5.35 × 10.18 | 0.00, 0.00, 0.00 | 1,368 | 1 | 1,368 |
| 3 | buildHome, batch 2 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 0.00 | 108 | 1 | 108 |
| 4 | buildHome, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -2.12, 1.33, 1.76 | 64 | 1 | 64 |
| 6 | lamp / buildFurn · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.90, 1.44, -4.25 | 56 | 1 | 56 |
| 7 | lamp / buildFurn · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.90, 0.03, -4.25 | 56 | 1 | 56 |
| 8 | lamp / buildFurn · Cylinder | 0.43 × 0.05 × 0.44 | -2.90, 0.03, -4.25 | 56 | 1 | 56 |
| 9 | lamp / buildFurn · Cylinder | 0.53 × 0.32 × 0.54 | -2.90, 1.44, -4.25 | 56 | 1 | 56 |
| 10 | lamp / buildFurn · Cylinder outline | 0.07 × 1.38 × 0.08 | -2.90, 0.73, -4.25 | 24 | 1 | 24 |

</details>

<details>
<summary>Third storey at night · 3,206 triangles in the ranked frame</summary>

View `home (0.00, 82.40)` at 21:18. Sources include `02-world.js buildHome`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 200 triangles on visible shadow casters. [Screenshot](round-18/ipad-perf-house-top-floor-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 3 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 80.00 | 1,440 | 1 | 1,440 |
| 2 | buildHome, batch 3 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 80.00 | 1,032 | 1 | 1,032 |
| 3 | buildHome, batch 3 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 80.00 | 120 | 1 | 120 |
| 4 | buildHome, batch 3 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 80.00 | 108 | 1 | 108 |
| 5 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | 0.14, 1.33, 82.37 | 64 | 2 | 64 |
| 6 | buildPlayerBody · Cylinder | 0.08 × 0.02 × 0.08 | -0.05, 1.33, 82.26 | 64 | 2 | 64 |
| 7 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -0.09, 1.48, 82.25 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 0.11, 1.45, 82.37 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.54 × 0.14 × 0.48 | -0.08, 1.54, 82.50 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | 0.15, 1.34, 82.66 | 12 | 2 | 12 |

</details>

<details>
<summary>Phone Job near Flower Corner · 421,163 triangles in the ranked frame</summary>

View `city (-20.40, -5.70)` at 13:06. Sources include `05-map.js renderPhone, 07-designer.js jobPhone`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 182,984 triangles on visible shadow casters. [Screenshot](round-18/pc-perf-ph18-job-empty.jpg)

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

<details>
<summary>Phone Job with a delivery · 785,460 triangles in the ranked frame</summary>

View `city (58.90, 8.60)` at 13:29. Sources include `05-map.js renderPhone, 07-designer.js jobPhone`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 22 glow or transparent meshes and 336,486 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-ph18-job-pizza.jpg)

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
<summary>Two-player Phone chat near Flower Corner · 527,760 triangles in the ranked frame</summary>

View `city (-18.20, -4.80)` at 14:27. Sources include `02-world.js buildCity, 08-hud.js socFill`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 219,341 triangles on visible shadow casters. [Screenshot](round-18/iphone-perf-world-chat.jpg)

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
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 10 | buildCity, batch 0 · baked mesh outline | 35.04 × 9.70 × 32.42 | 0.00, 0.00, 0.00 | 10,576 | 1 | 10,576 |

</details>
