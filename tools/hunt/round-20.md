# Cozy Town bug hunt · Round 20

Tested [`8b8e4cc`](https://github.com/cute-games/cozy-town/commit/8b8e4ccc4eaf40937cac2dc4dc6876c7e4bf228d) from `claude/hunt-fixes`, build **2026120516**. The four Round 18 fixes landed in `c4c57da`. The fetched `origin/main` was `717c27b` (2026120512). The final fetch found `3ac4f20` on `claude/hunt-fixes`, with only `tools/hunt/LOCK` changed from the tested revision. Served a detached checkout with Python HTTP. Profiles were Chromium PC **1366×768** with mouse and keyboard, iPad **1180×820** with touch, and landscape iPhone **844×390** with touch. Tested light and dark themes and winter day, night and snow.

Severity **1** means low impact or visual, **2** disrupts play or gives a wrong outcome with a workaround, and **3** blocks core play or causes lasting loss. Players used isolated test saves and one local relay. Position and clock controls set up repeatable situations. Screenshots, inspections and measurements ran in the browser. The commit contains the report and 398 screenshots.

## Round 18 fix rechecks

| ID | Result | What I observed | Screenshots |
| --- | --- | --- | --- |
| C01 | **Fixed** | Tested Pet and Play on each of two walking Waffles dogs with the same coat. Pet added about **10** and Play about **20** happiness to the selected ID only, four actions total. Repeated with a retained card after its dog stopped following. Neither dog received the action, so it did not spill over to the other dog. | [Both walking](round-20/iphone-paws17-r20-both-walking.jpg), [other dog selected](round-20/iphone-paws17-r20-walking-2-open.jpg), [owner receipt](round-20/pc-paws17-r20-walking-2-owner.jpg), [stale-card control](round-20/pc-paws17-same-look-1-owner.jpg) |
| C02 | **Fixed** | The open Job card changed from waiting for Mrs. Maple's message to **Teach the Math class**. The open pizza card counted down from **29:58** to **29:49**, with the scroll position staying at 195 px. | [Before assignment](round-20/pc-ph18-before-school-booking.jpg), [open card updated](round-20/pc-ph18-school-arrived-open-job.jpg), [pizza timer before](round-20/iphone-pizzafocus18-pizza-job-timer-start.jpg), [pizza timer after](round-20/iphone-pizzafocus18-pizza-job-timer-running.jpg) |
| A01 | **Fixed** | Canceled the same armchair preview three times. All **6 geometries and 6 materials** for each preview emitted disposal events, and every preview detached. `renderer.info.memory.geometries` was **588** after each cancellation. | [Preview](round-20/iphone-ghost18-preview-1.jpg), [after third Cancel](round-20/iphone-ghost18-cancelled-3.jpg) |
| A02 | **Partially fixed** | Two directions tested. The renderer made zero main-camera calls in **77** outbound and **69** return frames while the cover guard was active and opacity was exactly 1. It resumed at arrival while the picture was still fully opaque, for **17** outbound and **15** return frames. The original measurements independently found **12** and **14** draws with opacity at least 0.998. The game removes the overlay's `on` class 300 ms after arrival. Counts include stepped inspection frames. | [Outbound cover](round-20/iphone-busstrict20-out.jpg), [return cover](round-20/iphone-busstrict20-back.jpg), [returned to town](round-20/iphone-trip18-busstrict20-back-landed.jpg) |

## Confirmed new findings

| ID | Severity | Room and local x,z | What happens and how I rechecked it | Screenshots |
| --- | ---: | --- | --- | --- |
| C01 | 2 | Velvet Room Mafia table, felt at `(0.01, −0.02)` on iPhone and `(-0.27, 0.20)` on iPad | Tap the bare felt during the vote. The game commits a vote for **Lucky Lucia** even though the ray hits the table without touching a character. Two independent iPhone attempts selected Lucky Lucia. Two iPad attempts on clear felt selected Nonna Rosa. The host received the ballot each time. After selection the other vote targets become unavailable. The ring in the first image marks the tap for inspection. | [Tap point on the felt](round-20/iphone-tabletap20-1-empty-marker.jpg), [ballot selected](round-20/iphone-tabletap20-1-vote.jpg), [independent repeat](round-20/iphone-tabletap20-2-vote.jpg), [iPad tap point](round-20/ipad-tabletap20-1-empty-marker.jpg), [iPad ballot](round-20/ipad-tabletap20-1-vote.jpg) |
| B01 | 1 | Math classroom, teacher's desk `(0, −3.75)` | The lesson camera moves to its seated viewpoint, while WatchBot sees the teacher upright and floating **0.85 m** above the floor behind the desk. In the homework view the remote avatar is still upright at about **0.20 m**. The watcher stands about 2.9 m away and sees the player's normal name badge. | [Teacher view](round-20/iphone-team-a-PlayBot-lesson-start.jpg), [watcher during lesson](round-20/ipad-team-a-WatchBot-lesson-start.jpg), [watcher during homework](round-20/ipad-team-a-WatchBot-homework-other-view.jpg), [after class](round-20/ipad-team-a-WatchBot-lesson-exit.jpg) |
| A01 | 1 | Farm, stables yard camera at `(-118.74, −107.43)` | Looking at the stables, submitted farm instanced draws accounted for **33,210 triangles**. **23,694** belong to copies whose conservative bounds are outside the camera frustum. Turning to face the other end of the yard still submitted **25,696** outside-frustum triangles out of **29,310**. For one 52-triangle batch only **45 of 189** copies could be in the first view and **0 of 189** in the second. | [Toward stables](round-20/ipad-team-a-Detail-stables-instance-1.jpg), [opposite angle](round-20/ipad-team-a-Detail-stables-instance-2.jpg) |
| B02 | 1 | Velvet Room darts lane `(8.80, −7.20)` | The player sees the standing throw line. From the side, Watcher sees the player perched in a chair pose over the bare floor. The remote seated flag stays set on all three throws and both thighs stay bent forward. The same watcher saw the player sit and then stand correctly in the Café. | [Throw line](round-20/iphone-team-a-Player-darts-aim-1.jpg), [observer on throw 1](round-20/ipad-team-a-Watcher-darts-throw-1.jpg), [observer on throw 3](round-20/ipad-team-a-Watcher-darts-throw-3.jpg), [Café standing control](round-20/ipad-team-a-Watcher-cafe-standing.jpg) |
| B03 | 1 | Farm paddock, first mounts near `(-110.76, −108.94)` and `(-112.58, −108.08)` | Ride the brown horse, dismount, then ride the light-grey horse. The rider's view changes coat, and the watcher sees the brown horse on both rides. The second mount's presence carries horse number 1 while the watcher still shows the number 0 model. Reversing the mount order in a fresh two-player room kept the grey horse on the watcher for horses 1, 0 and 2. The same watcher mesh stayed attached in all three cases. | [First mount from watcher](round-20/ipad-team-a-WatchBot-horse-mounted-0.jpg), [grey horse from rider](round-20/iphone-team-a-PlayBot-farm-horse-mounted-1.jpg), [second mount from watcher](round-20/ipad-team-a-WatchBot-horse-mounted-1.jpg), [reverse-order check](round-20/ipad-team-a-CoatObserver-horse-watcher-0.jpg) |
| B04 | 1 | Vet Clinic upstairs, Room 1 exam table `(-2.20, 37.40)` | During the same check-up, the owner sees Waffles on the exam table at **y = 0.99 m**. The watcher still sees the same dog following the owner on the floor at **y = 0 m**, several steps from the table. Reproduced during another paid exam from a second watcher angle while the owner was still in the exam. The exam cured the pet and charged 50 coins. | [Owner exam view](round-20/iphone-team-a-PlayBot-vet-check-begins.jpg), [watcher on first exam](round-20/ipad-team-a-WatchBot-vet-check-from-outside.jpg), [watcher on repeat](round-20/ipad-team-a-PetObserver-vet-observer-1.jpg) |
| B05 | 1 | Pizzeria pickup `(2.00, −2.00)` and outside `(58.90, 8.60)` | The carrier sees the pizza box while holding a live delivery. The watcher sees the carrier with empty hands and neutral arms. Repeated from a second angle outside after taking the box through the door. The carrier still had the box and timer. | [Pickup view](round-20/iphone-team-a-PetWalker-pizza-carrier-1.jpg), [watcher at counter](round-20/ipad-team-a-PetObserver-pizza-watcher-1.jpg), [watcher outside](round-20/ipad-team-a-PetObserver-pizza-watcher-2.jpg) |

### Previously recorded performance issue

Round 2 A02 and Round 5 A01 still reproduce. I repeated full Math and English classes. After clicking OK, the lesson meshes detached and **all 188 tracked geometries** remained undisposed. Math tracked 6 homework papers, 88 child geometries and 4 paper-plane geometries. English tracked 6 homework papers and 84 child geometries. `renderer.info.memory.geometries` read **645** after Math and **736** after English. The paper geometry cleanup belongs in `ACT.tnext` and `ACT.tstopy`, with child and plane cleanup in `tcEnd` in `js/07-designer.js`. [Math after OK](round-20/iphone-schoolproof20-1-paper-track-after.jpg), [English after OK](round-20/iphone-schoolproof20-2-paper-track-after.jpg)

## Routes and self-review

The six-player room used independent browser profiles. The roster on each client showed the other five. Team A covered the town as photographer, player and watcher. Team B used an iPad host and two landscape iPhone guests. The final concurrent pass used the table, the school, Vet Clinic, farm, beach and Café. Door 31 was exercised in a preceding six-player pass. The table run then staged the approach on each client so the long-running match could start reliably. [Six-player town profile](round-20/pc-team-a-CameraBot-six-bots-ready.jpg), [apartment door 31](round-20/ipad-team-b-June-door-31.jpg), [iPad table lobby](round-20/ipad-team-b-June-g1-lobby.jpg), [iPad watcher in Café](round-20/ipad-team-a-TownWatcher-concurrent-cafe-0.jpg)

- **School and homework.** Entered the school, started the Math class, stopped goof-offs, marked all six papers and collected **210 coins**. Repeated the six-paper path in Math and English to verify cleanup, and used a separate iPad watcher to compare the teacher's lesson, homework and exit poses. [Math completion](round-20/iphone-team-a-PlayBot-homework-results.jpg), [English completion](round-20/iphone-schoolproof20-2-paper-track-results.jpg)
- **Farm and stables.** Filled the cows and sheep trough, collected eggs and milk, passed Stan's two flags and the jumping lesson, and walked into the combine's collision boundary from its accessible south-east side. Called out the horse-coat change after observing saddle, jump and ground poses, then tested the reverse mount order. [Trough](round-20/iphone-team-a-PlayBot-farm-trough-0.jpg), [lesson finish](round-20/iphone-lesson-finish.jpg), [combine approach](round-20/iphone-team-a-Extra-combine-approach-1.jpg), [watcher after dismount](round-20/ipad-team-a-WatchBot-horse-dismount-1.jpg)
- **Vet and Pet Show.** Entered the clinic and took a sick dog upstairs. The exam charged **50 coins** and cured it. A watcher confirmed the discrepancy in the dog's position. In the weekend show, played three tricks and reached the final ranking. [Vet checkout](round-20/iphone-team-a-PlayBot-vet-complete.jpg), [Pet Show results](round-20/iphone-team-a-Games-show-finished.jpg)
- **Beach and bus.** Boarded the paid bus as two players, saw the front rider correctly seated, and arrived at the beach with both clients. Repeated a paid return trip on the other profiles for the overlay check. The photographer walked or looked along the shore, pier approach, gate and beach furniture in winter day and night. [Second passenger](round-20/ipad-team-a-WatcherJune-bus-peer-seated.jpg), [beach arrival](round-20/iphone-team-a-PlayerJune-bus-beach-arrived.jpg), [beach at night](round-20/pc-team-a-CameraBot-beach-21-1.jpg), [return to town](round-20/iphone-trip18-busstrict20-back-landed.jpg)
- **Shops, phone, darts and dance.** Bought a cocoa, watched a seated player stand, and completed a three-dart round for **47**. The Job and Messages screens showed the live school assignment and pizza timer. Completed a winter home dance practice on the song Alley Cat with 35 points. [Café receipt](round-20/iphone-team-a-Player-cafe-paid.jpg), [darts total](round-20/iphone-team-a-Player-darts-three-result.jpg), [school message](round-20/pc-ph18-school-thread.jpg), [dance results](round-20/iphone-team-a-Games-dance-results.jpg)

The bus passenger looked standing in an initial presence read. The observer's rendered pose showed both legs bent and the rider correctly placed on the seat, so I dropped it. Positions staged inside the farm barn gave obstructed views. Reported combine approach evidence starts on walkable ground. The classroom resource leak was already recorded in Rounds 2 and 5, so it remains a repeat. Browser exceptions from test fixtures or Playwright locator timeouts are excluded.

Confirmed new findings are **1 lag, 5 visual and 1 gameplay**. The four Round 18 retests and known school cleanup are separate.

## Mafia games

June hosted on the iPad. Sol and Nell joined on landscape iPhones. Each game had four regulars in addition to the three browser players. The full games ran on their normal phase timers. The targeted felt-tap vote check used a staged vote phase in a separate session.

| Game | What happened | Final screen |
| --- | --- | --- |
| 1 | Sol was caught by the Mafia! 👻 Nonna Rosa is voted out… and was NOT Mafia. 😬 Big Sal was caught by the Mafia! 👻 The Mafia wins! They run this town now. 🎩 | [June](round-20/ipad-team-b-June-g1-result.jpg), [Nell](round-20/iphone-team-b-Nell-g1-result.jpg), [Sol](round-20/iphone-team-b-Sol-g1-result.jpg) |
| 2 | June was caught by the Mafia! 👻 Vinny Cannoli is voted out… and was MAFIA! 🎩 Nonna Rosa was caught by the Mafia! 👻 Gina Gelato is voted out… and was MAFIA! 🎩 The town wins! Every Mafia is caught. 🏮 | [Nell](round-20/iphone-team-b-Nell-g2-result.jpg), [June](round-20/ipad-team-b-June-g2-result.jpg), [Sol](round-20/iphone-team-b-Sol-g2-result.jpg) |

Across the live games, **16 of 16** projected body taps matched the intended character. I used the visible torso and checked that the touch landed on the game surface. This included **4** night actions, **6** discussion targets and **6** ballots. [iPad night pick](round-20/ipad-team-b-June-proof-g1-night-1-night-after.jpg), [iPhone night pick](round-20/iphone-team-b-Sol-proof-g2-night-1-night-after.jpg), [iPhone body ballot](round-20/iphone-team-b-Nell-proof-g1-vote-1-vote-after.jpg)

- **Townsfolk.** The eyes close while their owner is alive at night. Dawn restores the view and shows who was caught. After elimination Sol and June could continue watching as ghosts while the other two players still voted. [Townsfolk asleep](round-20/iphone-team-b-Sol-g1-night-1.jpg), [iPad dawn](round-20/ipad-team-b-June-g1-dawn-1.jpg)
- **Mafia.** June stayed awake in the first game, saw the night pick prompt, and could tap a body while the rest of the table appeared to have closed eyes. [Mafia at night](round-20/ipad-team-b-June-g1-night-1.jpg)
- **Detective.** Sol stayed awake in the second game and checked Gina Gelato by touching her body. The result reappeared at the table as a mark on that character. [Detective at night](round-20/iphone-team-b-Sol-g2-night-1.jpg), [Detective at dawn](round-20/iphone-team-b-Sol-g2-dawn-1.jpg)
- **Doctor.** In a separate staged control, the Doctor stayed awake, protected a regular by touching their body, and dawn confirmed the save when the Mafia was aimed at that person. [Doctor prompt](round-20/ipad-team-b-DoctorControl-before-protection.jpg), [protected at dawn](round-20/ipad-team-b-DoctorControl-dawn-protection.jpg)

The six clients in the concurrent match pass reported no game console errors.

## Suggested fix order

| Order | ID | Change and likely source |
| ---: | --- | --- |
| 1 | C01 | Make a Mafia vote require a hit on a visible eligible character. `mfTapScene` in `js/09-mainloop.js` accepts a tap within a 95 px radius of a projected seat segment. Clip the hit against the body and table occlusion before calling `mfPick`. Keep the name labels as direct controls. |
| 2 | B02 | Represent the darts stance as standing in online presence. `mfDartStart` in `js/09-mainloop.js` uses `P.sit` to lock the aim point, and `mpTick` in `js/03-game.js` sends that as a chair pose. |
| 3 | B03 | Refresh the remote horse when its model key changes. `farmPeer` in `js/03-game.js` caches `a.fh` after the first ride and reuses it on every mount. |
| 4 | B01 | Keep the teacher's eye lift local and send a separate teacher pose from `tcCut` in `js/07-designer.js`. The generic `mpTick` and `mpPose` path in `js/03-game.js` raises the whole standing body using `P.cy`. |
| 5 | B05 | Include a small carrying-state flag in presence. Mirror the box and arm pose on the remote rig. The local box is attached to the camera in `heldHome` in `js/06-jobs.js` and shown on carry in `js/07-designer.js`. |
| 6 | A01 | Divide the per-kind farm instance arrays into smaller spatial groups in `buildFarm` in `js/02-world.js`. That gives each draw its own tighter bounds. Share geometry between the groups. |
| 7 | B04 | Share a temporary exam pose keyed by pet ID. `vetStep` in `js/03-game.js` places the local animal on the table while `mpPetsTick` keeps the remote animal on its owner's walking trail. |

For the remaining part of Round 18 A02, keep the 3D draw suppressed through the opaque post-arrival hold in `busRideFx` in `js/02-world.js`. Resume when the overlay starts to fade and verify the first visible frame shows the destination.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped, including the six-player route. These measurements describe the shared SwiftShader machine. Physical device performance may differ. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| School hallway, day | PC | 2.10 | 5.25 | 8,770 | 65 | 43 | [View](round-20/pc-perf-town20-school-hall-12.jpg) |
| English classroom, day | PC | 3.34 | 5.08 | 5,128 | 17 | 52 | [View](round-20/pc-perf-town20-school-french-12.jpg) |
| Math class with children | iPhone | 2.53 | 5.93 | 21,294 | 114 | 47 | [View](round-20/iphone-perf-town20-lesson-live.jpg) |
| Math class, iPhone repeat | iPhone | 4.89 | 5.12 | 13,942 | 102 | 40 | [View](round-20/iphone-perf-schoolproof20-class-1.jpg) |
| English class, iPhone repeat | iPhone | 5.69 | 5.10 | 14,854 | 98 | 45 | [View](round-20/iphone-perf-schoolproof20-class-2.jpg) |
| Stables and paddock, day | PC | 1.22 | 5.72 | 155,859 | 257 | 54 | [View](round-20/pc-perf-town20-farm-stables-12.jpg) |
| Stables and paddock, snow at night | PC | 0.35 | 11.32 | 162,891 | 306 | 161 | [View](round-20/pc-perf-town20-farm-stables-21.jpg) |
| Farm, beside the barn west of the combine, day | PC | 0.27 | 14.62 | 577,588 | 366 | 68 | [View](round-20/pc-perf-town20-combine-12.jpg) |
| Vet Clinic reception | PC | 1.59 | 5.67 | 16,046 | 31 | 71 | [View](round-20/pc-perf-town20-vet-reception-12.jpg) |
| Vet Clinic exam tables, day | PC | 1.35 | 5.18 | 18,646 | 50 | 78 | [View](round-20/pc-perf-town20-vet-upper-12.jpg) |
| Vet Clinic exam tables, night | PC | 0.24 | 20.47 | 20,170 | 67 | 162 | [View](round-20/pc-perf-town20-vet-upper-21.jpg) |
| Outdoor Pet Show entrance | PC | 0.68 | 5.87 | 490,488 | 257 | 99 | [View](round-20/pc-perf-town20-pet-show-12.jpg) |
| Beach gate and bus approach, day | PC | 1.03 | 6.80 | 53,220 | 101 | 124 | [View](round-20/pc-perf-town20-beach-12.jpg) |
| Beach gate and bus approach, night snow | PC | 0.05 | 21.27 | 53,220 | 101 | 162 | [View](round-20/pc-perf-town20-beach-21.jpg) |
| Velvet Room toward the mantel | PC | 0.62 | 6.48 | 50,358 | 406 | 141 | [View](round-20/pc-perf-town20-velvet-12.jpg) |
| Inside the Beach Bus, seated | iPad | 0.45 | 6.67 | 513,829 | 298 | 83 | [View](round-20/ipad-perf-town20-bus-live.jpg) |
| Stables looking north, instance check | iPad | 0.79 | 5.05 | 154,803 | 203 | 29 | [View](round-20/ipad-perf-detail20-stables-1.jpg) |
| Stables looking south, instance check | iPad | 0.25 | 8.07 | 746,407 | 537 | 51 | [View](round-20/ipad-perf-detail20-stables-2.jpg) |
| Café seating and counter | iPad | 1.38 | 5.07 | 14,008 | 41 | 89 | [View](round-20/ipad-perf-detail20-cafe.jpg) |
| Pizzeria counter | iPad | 1.95 | 5.13 | 6,010 | 29 | 93 | [View](round-20/ipad-perf-detail20-pizza.jpg) |
| Darts lane looking toward board | iPad | 1.18 | 5.08 | 21,046 | 17 | 96 | [View](round-20/ipad-perf-detail20-darts.jpg) |
| Pet Show in progress | iPhone | 0.53 | 5.70 | 507,650 | 375 | 52 | [View](round-20/iphone-perf-town20-show-live.jpg) |
| Combine, reachable south-east approach, day | iPhone | 0.76 | 5.28 | 169,219 | 108 | 30 | [View](round-20/iphone-perf-extra20-combine-1.jpg) |
| Combine, reachable south-east approach, night | iPhone | 0.49 | 6.08 | 174,161 | 135 | 31 | [View](round-20/iphone-perf-extra20-combine-2.jpg) |
| Home dance-off in play | iPhone | 2.77 | 5.05 | 6,120 | 110 | 81 | [View](round-20/iphone-perf-extra20-dance-live.jpg) |
| Town outdoors behind the Job app | PC | 0.38 | 5.28 | 420,411 | 236 | 36 | [View](round-20/pc-perf-ph18-job-empty.jpg) |

**Geometry candidates**

- **School.** Batch only nearby desks and chairs together, leaving each child rig free to animate. Reduce segments on tiny curved desk details and remove faces inside joined desks. Dispose of per-lesson meshes once the class ends. School hallway and classrooms submit separate world batches.
- **Farm and stables.** The top outdoor draws are usually baked city or distant scenery. Split far batches into cullable sectors. For copies of tiny trough and fence components, keep silhouettes and remove hidden join faces. Preserve the active horse pose; lower segment counts on distant gear and small round pieces are safer than removing limbs or changing dynamic meshes.
- **Vet and Pet Show.** Keep visible animal silhouettes and outfit details. First cut hidden faces from platform fixtures and use cullable groups across floors. At the outdoor Show, split large city batches; share or instance duplicate decorative bits when targeting draw calls or memory. Instancing alone still draws the same triangles per visible copy.
- **Bus and Beach.** Keep the bus shell and seat silhouette. Give small seat attachments fewer round segments and remove faces under cushions or against the walls. Cull town and shoreline props in sectors and keep dynamic water, clouds and shadows separately measurable. The main render can sleep while the bus picture covers the canvas.
- **Club.** Preserve lamp glow, cast shadows where visible, and the room’s moving props. Cull static geometry by room before changing furniture silhouettes. For background regulars, use fewer segments on far-side rounded details if the seat view cannot resolve them. Triangle submission, glow overdraw and shadow passes are separate costs.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. The table shows every submission when the frame has fewer than ten. It excludes shadow-camera draws and includes instanced submissions. Home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>School hallway, day · 8,770 triangles in the ranked frame</summary>

View `school (-4.30, 1.30)` at 12:06. Sources include `02-world.js buildSchool`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 4,420 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-school-hall-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 0.00, 0.00, 0.00 | 1,716 | 1 | 1,716 |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,196 | 1 | 1,196 |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 0.00, 0.00, 0.00 | 912 | 1 | 912 |
| 4 | Mrs. Maple / vetStaff · baked mesh | 0.62 × 0.73 × 0.55 | 5.25, 1.10, -3.50 | 804 | 1 | 804 |
| 5 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 0.00, 0.00, 0.00 | 468 | 1 | 468 |
| 6 | PlayBot / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.00, 1.10, 3.20 | 416 | 2 | 416 |
| 7 | WatchBot / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | 0.00, 1.10, 3.20 | 416 | 2 | 416 |
| 8 | Mrs. Maple / vetStaff · baked mesh outline | 0.68 × 0.79 × 0.59 | 5.25, 1.10, -3.50 | 312 | 1 | 312 |
| 9 | PlayBot / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.11, 0.62, 3.20 | 180 | 4 | 180 |
| 10 | WatchBot / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.11, 0.62, 3.20 | 180 | 4 | 180 |

</details>

<details>
<summary>English classroom, day · 5,128 triangles in the ranked frame</summary>

View `cl_english (-4.70, 1.80)` at 12:08. Sources include `02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,220 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-school-french-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 0.00, 0.00, 0.00 | 2,160 | 1 | 2,160 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 0.00, 0.00, 0.00 | 1,988 | 1 | 1,988 |
| 3 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildClassrooms, batch 0 · baked mesh outline | 12.07 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 5 | buildClassrooms, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 6 | buildClassrooms, batch 0 · baked mesh | 0.10 × 1.30 × 4.80 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 7 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | -4.58, 1.45, 1.79 | 12 | 1 | 12 |
| 8 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | -4.76, 1.48, 1.64 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.08 × 0.34 × 0.46 | -4.60, 1.34, 2.09 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | -4.79, 1.33, 1.89 | 12 | 1 | 12 |

</details>

<details>
<summary>Math class with children · 21,294 triangles in the ranked frame</summary>

View `cl_math (0.00, -3.75)` at 12:06. Sources include `07-designer.js tcSpawn and 02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,044 triangles on visible shadow casters. [Screenshot](round-20/iphone-perf-town20-lesson-live.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 0.00, 0.00, 0.00 | 2,236 | 1 | 2,236 |
| 2 | Alexa / tcSpawn · baked mesh | 0.66 × 0.63 × 0.60 | 1.30, 0.84, 1.50 | 1,696 | 1 | 1,696 |
| 3 | Felix / tcSpawn · baked mesh | 0.66 × 0.63 × 0.60 | 0.00, 0.84, 1.50 | 1,524 | 1 | 1,524 |
| 4 | Daniel / tcSpawn · baked mesh | 0.66 × 0.63 × 0.60 | -1.30, 0.84, -0.05 | 1,488 | 1 | 1,488 |
| 5 | Pia / tcSpawn · baked mesh | 0.96 × 0.51 × 0.54 | -1.30, 0.84, 1.50 | 1,412 | 1 | 1,412 |
| 6 | Tom / tcSpawn · baked mesh | 0.37 × 0.17 × 0.31 | 1.21, 0.88, -0.05 | 1,328 | 1 | 1,328 |
| 7 | Tom / tcSpawn · baked mesh outline | 0.39 × 0.15 × 0.30 | 1.21, 0.88, -0.05 | 1,200 | 1 | 1,200 |
| 8 | Daniel / tcSpawn · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.30, 0.84, -0.05 | 1,180 | 3 | 1,180 |
| 9 | Alexa / tcSpawn · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.30, 0.84, 1.50 | 1,180 | 3 | 1,180 |
| 10 | Felix / tcSpawn · baked mesh outline | 0.72 × 0.69 × 0.65 | 0.00, 0.84, 1.50 | 1,180 | 3 | 1,180 |

</details>

<details>
<summary>Math class, iPhone repeat · 13,942 triangles in the ranked frame</summary>

View `cl_math (0.00, -3.75)` at 12:10. Sources include `07-designer.js tcSpawn and 02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 7,644 triangles on visible shadow casters. [Screenshot](round-20/iphone-perf-schoolproof20-class-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 0.00, 0.00, 0.00 | 2,236 | 1 | 2,236 |
| 2 | Sofia / tcSpawn · baked mesh | 0.96 × 0.51 × 0.54 | 1.30, 0.84, 1.50 | 1,584 | 1 | 1,584 |
| 3 | Sofia / tcSpawn · baked mesh outline | 1.02 × 0.57 × 0.59 | 1.30, 0.84, 1.50 | 1,068 | 1 | 1,068 |
| 4 | tcSpawn, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 0.00, 0.00, 0.00 | 884 | 1 | 884 |
| 5 | Emma / tcSpawn · baked mesh | 0.42 × 0.38 × 0.19 | 0.00, 0.84, -0.05 | 720 | 1 | 720 |
| 6 | Mason / tcSpawn · baked mesh | 0.62 × 0.56 × 0.71 | 1.30, 0.84, -0.05 | 668 | 2 | 668 |
| 7 | Felix / tcSpawn · baked mesh | 0.62 × 0.56 × 0.71 | -1.30, 0.84, -0.05 | 668 | 2 | 668 |
| 8 | Leo / tcSpawn · baked mesh | 0.64 × 0.81 × 0.55 | -1.30, 0.84, 1.50 | 612 | 1 | 612 |
| 9 | Daniel / tcSpawn · baked mesh | 0.62 × 0.51 × 0.54 | 0.00, 0.84, 1.50 | 588 | 1 | 588 |
| 10 | Emma / tcSpawn · baked mesh outline | 0.43 × 0.40 × 0.21 | 0.00, 0.84, -0.05 | 560 | 1 | 560 |

</details>

<details>
<summary>English class, iPhone repeat · 14,854 triangles in the ranked frame</summary>

View `cl_english (0.00, -3.75)` at 13:18. Sources include `07-designer.js tcSpawn and 02-world.js buildClassrooms`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,524 triangles on visible shadow casters. [Screenshot](round-20/iphone-perf-schoolproof20-class-2.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | tcSpawn, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 0.00, 0.00, 0.00 | 2,160 | 1 | 2,160 |
| 2 | tcSpawn, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 0.00, 0.00, 0.00 | 1,988 | 1 | 1,988 |
| 3 | Alexa / tcSpawn · baked mesh | 0.96 × 0.51 × 0.54 | -1.30, 0.84, -0.05 | 1,584 | 1 | 1,584 |
| 4 | Grace / tcSpawn · baked mesh | 0.66 × 0.63 × 0.60 | 0.00, 0.84, -0.05 | 1,524 | 1 | 1,524 |
| 5 | Grace / tcSpawn · baked mesh outline | 0.72 × 0.69 × 0.65 | 0.00, 0.84, -0.05 | 1,180 | 1 | 1,180 |
| 6 | Alexa / tcSpawn · baked mesh outline | 1.02 × 0.57 × 0.59 | -1.30, 0.84, -0.05 | 1,068 | 1 | 1,068 |
| 7 | Daniel / tcSpawn · baked mesh | 0.62 × 0.56 × 0.71 | 1.30, 0.84, 1.50 | 840 | 1 | 840 |
| 8 | Zara / tcSpawn · baked mesh | 0.62 × 0.51 × 0.54 | -1.30, 0.84, 1.50 | 588 | 1 | 588 |
| 9 | Ben / tcSpawn · baked mesh | 0.60 × 0.51 × 0.54 | 1.30, 0.84, -0.05 | 576 | 1 | 576 |
| 10 | tcSpawn, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |

</details>

<details>
<summary>Stables and paddock, day · 155,859 triangles in the ranked frame</summary>

View `city (-118.50, -107.50)` at 12:11. Sources include `02-world.js buildFarm, FARM_SOLID; 03-game.js farmLiveAll`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 24,578 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-farm-stables-12.jpg)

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
<summary>Stables and paddock, snow at night · 162,891 triangles in the ranked frame</summary>

View `city (-118.50, -107.50)` at 21:25. Sources include `02-world.js buildFarm, FARM_SOLID; 03-game.js farmLiveAll`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 25,771 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-farm-stables-21.jpg)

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
| 9 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |
| 10 | buildFarm / static instance · baked mesh | 3.00 × 6.04 × 3.00 | 0.00, 0.00, 0.00 | 100 | 39 (39 instanced here) | 3,900 |

</details>

<details>
<summary>Farm, beside the barn west of the combine, day · 577,768 triangles in the ranked frame</summary>

View `city (-142.95, -94.85)` at 12:13. Sources include `02-world.js buildFarm, FARMD.p`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 246,515 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-combine-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 5 | buildTreePark · baked mesh | 65.20 × 9.80 × 29.14 | 0.00, 0.00, 0.00 | 10,554 | 1 | 10,554 |
| 6 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 7 | buildCity, batch 0 · baked mesh outline | 32.79 × 11.85 × 33.78 | 0.00, 0.00, 0.00 | 9,512 | 1 | 9,512 |
| 8 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 |
| 9 | buildCity, batch 0 · baked mesh | 33.27 × 11.94 × 33.72 | 0.00, 0.00, 0.00 | 9,300 | 1 | 9,300 |
| 10 | buildCity, batch 0 · baked mesh outline | 38.38 × 12.66 × 42.43 | 0.00, 0.00, 0.00 | 9,084 | 1 | 9,084 |

</details>

<details>
<summary>Vet Clinic reception · 16,046 triangles in the ranked frame</summary>

View `vet (-4.00, 1.10)` at 12:14. Sources include `02-world.js buildVet and 03-game.js vetStaff`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,118 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-vet-reception-12.jpg)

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
| 10 | Nurse Penny / vetStaff · baked mesh | 0.30 × 0.72 × 0.24 | 3.08, 1.11, -1.95 | 96 | 1 | 96 |

</details>

<details>
<summary>Vet Clinic exam tables, day · 18,646 triangles in the ranked frame</summary>

View `vet (-1.30, 39.70)` at 12:15. Sources include `02-world.js buildVet and 03-game.js vetStaff`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 10,512 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-vet-upper-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / vetStaff · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / vetStaff · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / vetStaff · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Rūta / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | -3.45, 0.00, 37.80 | 924 | 1 | 924 |
| 7 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 8 | Dr. Rūta / vetStaff · baked mesh | 0.62 × 0.73 × 0.55 | -3.45, 1.10, 37.80 | 804 | 1 | 804 |
| 9 | Dr. Rūta / vetStaff · baked mesh outline | 0.49 × 0.88 × 0.35 | -3.45, 0.00, 37.80 | 748 | 1 | 748 |
| 10 | Vet nurse Leo / vetStaff · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 |

</details>

<details>
<summary>Vet Clinic exam tables, night · 20,182 triangles in the ranked frame</summary>

View `vet (-1.30, 39.70)` at 21:32. Sources include `02-world.js buildVet and 03-game.js vetStaff`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,348 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-vet-upper-21.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / vetStaff · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / vetStaff · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / vetStaff · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Rūta / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | -3.45, 0.00, 37.80 | 924 | 1 | 924 |
| 7 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 8 | Dr. Rūta / vetStaff · baked mesh | 0.62 × 0.73 × 0.55 | -3.45, 1.10, 37.80 | 804 | 1 | 804 |
| 9 | Dr. Rūta / vetStaff · baked mesh outline | 0.49 × 0.88 × 0.35 | -3.45, 0.00, 37.80 | 748 | 1 | 748 |
| 10 | Vet nurse Leo / vetStaff · baked mesh outline | 0.38 × 0.40 × 0.19 | -1.00, 0.00, 38.50 | 712 | 1 | 712 |

</details>

<details>
<summary>Outdoor Pet Show entrance · 490,488 triangles in the ranked frame</summary>

View `city (-32.80, 22.00)` at 12:17. Sources include `02-world.js buildCity and 07-designer.js psStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 197,995 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-pet-show-12.jpg)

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
| 9 | buildCity, batch 0 · baked mesh | 45.20 × 4.43 × 31.59 | 0.00, 0.00, 0.00 | 11,024 | 1 | 11,024 |
| 10 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |

</details>

<details>
<summary>Beach gate and bus approach, day · 53,220 triangles in the ranked frame</summary>

View `beach (-24.40, -1.10)` at 12:19. Sources include `02-world.js buildBeach, buildBus`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 20,030 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-beach-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 169.35 × 48.53 × 467.56 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 168.44 × 47.63 × 465.79 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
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
<summary>Beach gate and bus approach, night snow · 53,220 triangles in the ranked frame</summary>

View `beach (-24.40, -1.10)` at 21:37. Sources include `02-world.js buildBeach, buildBus`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 4 glow or transparent meshes and 20,030 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-beach-21.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 169.35 × 48.53 × 467.56 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 168.44 × 47.63 × 465.79 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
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
<summary>Velvet Room toward the mantel · 50,358 triangles in the ranked frame</summary>

View `mafia (0.20, 3.20)` at 12:21. Sources include `09-mainloop.js buildMafia, mfMFireplace, mfMPiano`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 12 glow or transparent meshes and 14,100 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-town20-velvet-12.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 3.60, 1.10, -0.40 | 620 | 2 | 620 |
| 4 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | 2.05, 1.10, -2.60 | 620 | 2 | 620 |
| 5 | buildMafia, batch 0 · baked mesh | 1.22 × 0.07 × 0.19 | -3.60, 0.00, -3.58 | 432 | 1 | 432 |
| 6 | buildMafia, batch 0 · Lathe | 0.10 × 0.31 × 0.10 | 13.12, 1.28, -1.95 | 416 | 1 | 416 |
| 7 | buildMafia, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.28, -1.46 | 416 | 2 | 416 |
| 8 | buildMafia, batch 0 · Lathe | 0.10 × 0.28 × 0.10 | 13.12, 1.78, -1.95 | 416 | 2 | 416 |
| 9 | buildMafia, batch 0 · Lathe | 0.10 × 0.34 × 0.10 | 13.12, 1.78, -1.46 | 416 | 1 | 416 |
| 10 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | 7.40, 1.10, -6.50 | 404 | 1 | 404 |

</details>

<details>
<summary>Inside the Beach Bus, seated · 513,829 triangles in the ranked frame</summary>

View `city (-17.75, 2.78)` at 08:04. Sources include `02-world.js buildBus, busTick and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 1 glow or transparent meshes and 208,583 triangles on visible shadow casters. [Screenshot](round-20/ipad-perf-town20-bus-live.jpg)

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
<summary>Stables looking north, instance check · 154,547 triangles in the ranked frame</summary>

View `city (-118.95, -107.37)` at 12:05. Sources include `02-world.js buildFarm and farmProto`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 24,470 triangles on visible shadow casters. [Screenshot](round-20/ipad-perf-detail20-stables-1.jpg)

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
<summary>Stables looking south, instance check · 746,407 triangles in the ranked frame</summary>

View `city (-118.62, -107.77)` at 12:05. Sources include `02-world.js buildFarm and farmProto`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 22 glow or transparent meshes and 323,816 triangles on visible shadow casters. [Screenshot](round-20/ipad-perf-detail20-stables-2.jpg)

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
<summary>Café seating and counter · 14,008 triangles in the ranked frame</summary>

View `cafe (0.00, 2.40)` at 09:30. Sources include `02-world.js buildCafe`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 7,322 triangles on visible shadow casters. [Screenshot](round-20/ipad-perf-detail20-cafe.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCafe, batch 1 · baked mesh | 11.56 × 3.30 × 8.52 | 0.00, 0.00, 0.00 | 6,302 | 1 | 6,302 |
| 2 | buildCafe, batch 1 · baked mesh outline | 11.66 × 2.80 × 8.59 | 0.00, 0.00, 0.00 | 5,410 | 1 | 5,410 |
| 3 | buildCafe, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 4 | buildCafe, batch 1 · baked mesh | 5.40 × 0.20 × 3.79 | 0.00, 0.00, 0.00 | 420 | 1 | 420 |
| 5 | buildCafe, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildCafe, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildCafe scene group · baked mesh | 0.60 × 0.51 × 0.54 | -0.61, 0.99, -2.05 | 156 | 2 | 156 |
| 8 | Mr. Mocha / vetStaff · baked mesh | 0.60 × 0.51 × 0.54 | 0.30, 1.10, -4.00 | 156 | 2 | 156 |
| 9 | buildCafe scene group · baked mesh outline | 0.66 × 0.57 × 0.59 | -0.61, 0.99, -2.05 | 60 | 2 | 60 |
| 10 | Mr. Mocha / vetStaff · baked mesh outline | 0.66 × 0.57 × 0.59 | 0.30, 1.10, -4.00 | 60 | 2 | 60 |

</details>

<details>
<summary>Pizzeria counter · 5,998 triangles in the ranked frame</summary>

View `pizza (0.00, 2.40)` at 09:30. Sources include `02-world.js buildPizzeria`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,300 triangles on visible shadow casters. [Screenshot](round-20/ipad-perf-detail20-pizza.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildPizzeria, batch 1 · baked mesh | 11.10 × 3.10 × 6.75 | 0.00, 0.00, 0.00 | 2,728 | 1 | 2,728 |
| 2 | buildPizzeria, batch 1 · baked mesh outline | 11.16 × 3.16 × 6.81 | 0.00, 0.00, 0.00 | 1,456 | 1 | 1,456 |
| 3 | Chef Blaze / vetStaff · baked mesh | 0.60 × 0.51 × 0.54 | 2.00, 1.10, -3.95 | 404 | 1 | 404 |
| 4 | buildPizzeria, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 296 | 1 | 296 |
| 5 | Chef Blaze / vetStaff · baked mesh outline | 0.63 × 0.56 × 0.61 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 6 | Chef Blaze / vetStaff · baked mesh | 0.60 × 0.54 × 0.58 | 2.00, 1.17, -3.95 | 252 | 1 | 252 |
| 7 | buildPizzeria, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 8 | buildPizzeria, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.09 | 0.00, 0.00, 0.00 | 84 | 1 | 84 |
| 9 | Chef Blaze / vetStaff · baked mesh outline | 0.66 × 0.57 × 0.59 | 2.00, 1.10, -3.95 | 60 | 1 | 60 |
| 10 | Chef Blaze / vetStaff · baked mesh outline | 0.19 × 0.57 × 0.21 | 2.28, 1.05, -3.89 | 24 | 2 | 24 |

</details>

<details>
<summary>Darts lane looking toward board · 21,046 triangles in the ranked frame</summary>

View `mafia (8.80, -6.53)` at 09:30. Sources include `09-mainloop.js buildMafia and mfDartMesh`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 2 glow or transparent meshes and 11,452 triangles on visible shadow casters. [Screenshot](round-20/ipad-perf-detail20-darts.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildMafia, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | buildMafia, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | buildMafia, batch 0 · Cylinder outline | 0.56 × 0.07 × 0.56 | 8.80, 1.78, -10.29 | 160 | 1 | 160 |
| 4 | buildMafia, batch 0 · Cylinder | 0.54 × 0.05 × 0.54 | 8.80, 1.78, -10.29 | 160 | 1 | 160 |
| 5 | buildMafia, batch 0 · Extrude | 0.77 × 0.67 × 0.06 | 11.29, 1.60, -8.90 | 128 | 1 | 128 |
| 6 | buildMafia, batch 1 · Cylinder outline | 1.00 × 0.15 × 1.00 | 8.80, 2.74, -7.30 | 96 | 1 | 96 |
| 7 | buildMafia, batch 0 · Circle | 0.50 × 0.50 × 0.00 | 8.80, 1.78, -10.23 | 40 | 1 | 40 |
| 8 | buildPlayerBody · Box | 0.34 × 0.10 × 0.07 | 8.90, 1.45, -6.62 | 12 | 1 | 12 |
| 9 | buildPlayerBody · Box | 0.24 × 0.08 × 0.07 | 8.67, 1.48, -6.62 | 12 | 1 | 12 |
| 10 | buildPlayerBody · Box | 0.50 × 0.46 × 0.44 | 8.80, 1.33, -6.40 | 12 | 1 | 12 |

</details>

<details>
<summary>Pet Show in progress · 507,650 triangles in the ranked frame</summary>

View `city (-32.92, 22.60)` at 12:06. Sources include `02-world.js buildCity, 07-designer.js psStart and psCut`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 200,839 triangles on visible shadow casters. [Screenshot](round-20/iphone-perf-town20-show-live.jpg)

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
<summary>Combine, reachable south-east approach, day · 169,219 triangles in the ranked frame</summary>

View `city (-134.56, -93.01)` at 12:06. Sources include `02-world.js FARMD and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 32,508 triangles on visible shadow casters. [Screenshot](round-20/iphone-perf-extra20-combine-1.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, batch 42 · baked mesh | 98.41 × 20.52 × 52.77 | 0.00, 0.00, 0.00 | 4,070 | 1 | 4,070 |

</details>

<details>
<summary>Combine, reachable south-east approach, night · 174,161 triangles in the ranked frame</summary>

View `city (-134.56, -93.01)` at 21:18. Sources include `02-world.js FARMD and buildCity`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 32,508 triangles on visible shadow casters. [Screenshot](round-20/iphone-perf-extra20-combine-2.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildFarm / static instance · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, world mesh · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 7 | buildFarm / static instance · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | buildFarm / static instance · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | buildFarm / static instance · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | buildCity, world mesh · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |

</details>

<details>
<summary>Home dance-off in play · 6,120 triangles in the ranked frame</summary>

View `home (0.00, 1.38)` at 12:41. Sources include `02-world.js buildHome and 09-mainloop.js dnPeer, dnDanceTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 7 glow or transparent meshes and 2,278 triangles on visible shadow casters. [Screenshot](round-20/iphone-perf-extra20-dance-live.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | discoball / buildFurn · Sphere outline | 0.79 × 0.79 × 0.78 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 4 | discoball / buildFurn · Sphere | 0.76 × 0.76 × 0.75 | 0.00, 2.38, -1.60 | 468 | 1 | 468 |
| 5 | dance avatar · baked mesh | 0.64 × 0.81 × 0.55 | -0.77, 1.10, -0.35 | 416 | 1 | 416 |
| 6 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.88, 0.62, -0.35 | 180 | 2 | 180 |
| 7 | dance avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.66, 0.62, -0.35 | 180 | 2 | 180 |
| 8 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.88, 0.62, -0.35 | 180 | 2 | 180 |
| 9 | dance avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.66, 0.62, -0.35 | 180 | 2 | 180 |
| 10 | dance floor FX · Circle | 2.00 × 2.00 × 0.00 | 0.00, 0.00, -0.35 | 12 | 22 (11 instanced here) | 132 |

</details>

<details>
<summary>Town outdoors behind the Job app · 420,411 triangles in the ranked frame</summary>

View `city (-20.40, -5.70)` at 13:06. Sources include `02-world.js buildCity and 07-designer.js jobPhone`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 182,560 triangles on visible shadow casters. [Screenshot](round-20/pc-perf-ph18-job-empty.jpg)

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
