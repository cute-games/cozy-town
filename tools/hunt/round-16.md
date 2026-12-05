# Cozy Town bug hunt · round 16

Tested `d45c537` from `origin/claude/hunt-fixes`, build `2026120513`. Its game files match `d28fa11`. The two intervening file changes are the handoff and hunt lock. Fetched `origin/main` at `717c27b`, build `2026120512`. Served the candidate with Python HTTP and tested it in Chromium. The publishing commit contains the report and screenshots.

Severity **3** blocks or undoes substantial progress, **2** disrupts an ordinary activity, and **1** affects limited feedback, visuals or resource use. Coordinates are local x,z, with the upper clinic floor's 40 m offset removed in the findings.

## Rechecks

| Round and ID | Result | What I observed | Screenshots |
| --- | --- | --- | --- |
| 11 C01 · wardrobe on new stairs | **Fixed** | Bought floor two with the wardrobe at `(-5.15, -0.35)`. It went to **My stuff**. The other furniture retained its position. Used **Go upstairs**, then reloaded and resumed on floor two. | [Before](round-16/pc-ret12-before-upgrade.jpg), [My stuff](round-16/pc-ret12-storage.jpg), [reload upstairs](round-16/pc-ret12-reload-upstairs.jpg) |
| 12 C01 · free ride after an interrupted trip | **Fixed** | Reloaded immediately after the outbound transition started. The next boarding cost 0. Successful beach arrival marked the ride used. The return boarding cost 20 coins. | [Reload](round-16/iphone-ret16-bus-reloaded.jpg), [next ride free](round-16/iphone-ret16-bus-next-free.jpg), [return fare](round-16/iphone-ret16-bus-return-paid.jpg) |
| 12 C02 · guest after host goes offline | **Fixed** | Poppy and Clover were inside Biscuit's home when his browser disconnected. Both appeared in town at Biscuit's remembered door, `(-97, -9.4)`. | [Inside](round-16/iphone-visit16-before-offline.jpg), [doorstep](round-16/iphone-visit16-offline-door.jpg) |
| 13 C01 · Mafia head taps | **Partial · wrong target** | The touch layer now accepts the tap. In the seated two-player rehearsal, projected head point `(260, 201)` on Biscuit selected Tony Meatball. The host received that same choice. Tapping Biscuit's name on the next night selected Biscuit. Earlier replays of the head tap also registered the adjacent seat. | [Before](round-16/iphone-ret16-mafia-before-head-seated.jpg), [head tap](round-16/iphone-ret16-mafia-after-head-seated.jpg), [name control](round-16/iphone-ret16-mafia-label-control.jpg) |
| 13 C02 · Mafia Skip | **Fixed** | Both pages pressed 🙅. The host's vote dictionary contained `skip` from both real players. | [Host after both skipped](round-16/pc-ret16-mafia-host-collected-skips.jpg) |
| 13 C03 · Doctor self-protection | **Fixed** | The first-person shield selected Biscuit's own seat. With the Mafia targeting that seat in the staged night, dawn reported a save and the Doctor stayed alive. | [Shield used](round-16/pc-ret16-mafia-doctor-self-protect.jpg), [saved at dawn](round-16/pc-ret16-mafia-doctor-result.jpg) |
| 13 C04 · sound-off previews | **Fixed** | Both previews showed the Sound is off message without creating a preview audio element. Turning Sound back on let the Alley Cat and Piecemeal media clocks advance. | [Muted Alley Cat](round-16/ipad-ret16-preview-muted-c.jpg), [muted Piecemeal](round-16/ipad-ret16-preview-muted-p.jpg), [sound-on control](round-16/ipad-ret16-preview-restored-p.jpg) |
| 13 C05 · viewfinder exit | **Fixed** | Used the frame-corner ✖ and Escape on separate reopenings. Both removed the viewfinder, returned the order to waiting, and allowed the same booking to reopen via **Set up the photo**. | [Frame control](round-16/pc-ret16-photo-before-1.jpg), [after Escape](round-16/pc-ret16-photo-after-2.jpg), [reopened](round-16/pc-ret16-photo-reopened-ordinary-action.jpg) |
| 13 A01 · dance floor materials | **Fixed** | Tracked both practice songs. On **Done**, all 36 dim tile materials and both bright materials fired disposal events in each round. | [First round cleared](round-16/pc-dn13-material-left-1.jpg), [repeat](round-16/pc-dn13-material-left-2.jpg) |
| 14 C01 · Take me home while riding | **Fixed** | Two horse loans. **Take me home** cleared the mounted state both times, started each horse's return, and allowed normal walking immediately inside. | [Mounted](round-16/pc-ret16-horse-before-1.jpg), [walking inside](round-16/pc-ret16-horse-walk-1.jpg), [repeat](round-16/pc-ret16-horse-walk-2.jpg) |
| 14 C03 · rain and Sound | **Fixed** | Forced steady rain with gain near 0.05. Sound Off removed the audio loop while rain remained visible. Sound On restored it. A second mute removed it again. | [First mute](round-16/ipad-ret16-rain-muted-1.jpg), [restored](round-16/ipad-ret16-rain-restored.jpg), [second mute](round-16/ipad-ret16-rain-muted-2.jpg) |
| 14 C04 · title tips | **Fixed** | Pizza, Designer, Hairstylist and Photographer each said **Press Play first** and left title Settings open. Hairstylist tips opened after Play. | [Pizza](round-16/ipad-ret16-title-tips-tutgo.jpg), [Photographer](round-16/ipad-ret16-title-tips-pttutgo.jpg), [in-game control](round-16/ipad-ret16-title-tips-live.jpg) |
| 15 C01 · cut-short duet | **Fixed for the original zero-score case** | Poppy closed her page during the reveal, at about eight seconds before play. The host ended at 0–0 with 6,000 coins and no recorded round or paid-round count. The separately reported stale song overlay remained visible. | [Result](round-16/pc-dance15-early-exit-3.jpg), [overlay](round-16/pc-dance15-spinner-stuck-3.jpg) |

## New findings

Seven findings across lag, scuff and gameplay. The partial Mafia recheck is tracked above.

| ID | Kind | Sev. | Where | Reproduction and recheck | Screenshots |
| --- | --- | ---: | --- | --- | --- |
| C01 | Not working | 2 | Biscuit's home, guest near `(-0.02, 2.15)` | Poppy opened **Biscuit's Waffles**. Biscuit asked Waffles to stay while that card remained open. Poppy pressed **Play**. Her card said she played with Waffles, but Biscuit's notice named Mochi. Mochi gained 20 happiness and Waffles gained zero, twice. Petting Waffles before the follower change reached Waffles. | [Guest claims Waffles](round-16/iphone-visit16-claims-waffles-played-1.jpg), [owner sees Mochi](round-16/pc-visit16-actual-pet-played-1.jpg), [repeat](round-16/pc-visit16-actual-pet-played-2.jpg) |
| C02 | Not working | 2 | Vet upper floor, walk from Room 1 `(-3.45, -0.25)` to the far side near `(4.95, 1.37)` | With a dog and bear being examined, the dog finished its turn. Walked inside the same upper floor toward the bear's side. The exam silently canceled and both pets stayed sick. Repeated the walk twice, then stayed beside Dr. Rūta through both exams. Both pets recovered and the balance fell by 100 coins. | [Bear exam starts](round-16/pc-clinic16-abort-before-1.jpg), [canceled](round-16/pc-clinic16-abort-after-1.jpg), [repeat](round-16/pc-clinic16-abort-after-2.jpg), [successful control](round-16/pc-clinic16-abort-control-complete.jpg) |
| C03 | Not working | 1 | School, Math and English teacher's desks `(0, -3.65)` | Carry a daytime assignment past closing. Started Math and English at about 21:30, and each paid out after homework. At the same hour, the Fun Facts board said the school was closed and learning resumed at 8:00. | [Math after hours](round-16/iphone-class16-after-hours-started-math.jpg), [English after hours](round-16/iphone-class16-after-hours-started-english.jpg), [closed board](round-16/iphone-class16-night-learning-closed-control.jpg) |
| A01 | Lag | 1 | Vet upper floor, Room 1 `(-3.45, -0.25)` and Room 2 `(3.80, 1.25)` | The downstairs Nurse Penny contributes **2,718 triangles and 15 draw calls** from three upstairs viewpoints. Temporarily excluding her from the diagnostic draw changed zero framebuffer pixels in each comparison. At the first camera, the total went **21,608 → 18,890 triangles** and **65 → 50 calls**. The downstairs control showed no change when upstairs NPCs were excluded. | [Room 1](round-16/pc-vet16-other-floor-2.jpg), [Room 2](round-16/pc-vet16-other-floor-3.jpg), [downstairs control](round-16/pc-vet16-other-floor-1.jpg) |
| B01 | Scuff | 1 | Hair Salon styling chair from `(-2.40, 0.25)` | **Cut shorter** updated **Now** and the grading state, but left all measured head mesh vertex positions, colours and part counts identical for two long-to-shoulder buns and one shoulder-to-short curly cut. These are separate styles from the previously reported bob. | [Long bun](round-16/ipad-stylist16-before-1.jpg), [shoulder bun](round-16/ipad-stylist16-after-1.jpg), [curly before](round-16/ipad-stylist16-before-2.jpg), [curly after](round-16/ipad-stylist16-after-2.jpg) |
| B02 | Scuff | 1 | School homework results at `(0, -3.65)` | On paper one, press **Stop** and let Mrs. Maple grade all six papers. The player's result still says **Perfect grading!**. Reproduced in Math and English with zero answers marked by the player. A fully player-graded History class shows the same line. | [Delegating the grading](round-16/iphone-class16-maple-stops-english.jpg), [Math summary](round-16/iphone-class16-perfect-without-marking-math.jpg), [English summary footer](round-16/pc-class16-perfect-without-marking-english-bottom.jpg) |
| B03 | Scuff | 1 | Own home pet card, entry area near `(2.00, 4.61)` | A sick Waffles ate twice, going from 5 to 85 happiness while staying sick. The direct care card showed feeding praise and hearts, with no illness status or vet action. The Phone Pets/Vet screens let the player discover the illness separately. The sickness flag cleared only after treatment. | [First feed](round-16/ipad-clinic16-sick-fed-1.jpg), [second feed](round-16/ipad-clinic16-sick-fed-2.jpg), [vet booking](round-16/ipad-clinic16-booking.jpg), [after exam](round-16/ipad-clinic16-after-checkup.jpg) |

## Suggested fix order

1. **C01 · Send the intended pet.** In `ACT.fpet` in `js/04-panels.js` and `petByFriend`, `mpPetsBuild` and `mpStamp` in `js/03-game.js`, give a follower a stable ID on the wire and verify it against the current recipient list. Update or close an open card when its target leaves.
2. **C02 · Let a pet owner watch from either clinic room.** In `vetStep` in `js/03-game.js`, test the player's upper-floor location, including the big-pet platform and staff corner. If the owner leaves, explain why the exam stopped.
3. **A01 · Hide clinic staff on the other floor.** The keeper visibility update in `js/03-game.js` only compares locations, while `buildVet` puts both floors in the same location. Gate rendering by floor and keep any transition needed on the stairs.
4. **C03 · Give booked classes consistent opening rules.** Check the time at `tcDesk` and `tcGoing` in `js/07-designer.js`. If carried assignments are meant to be teachable at night, communicate that exception in `tcTalk` and the Job app.
5. **B02 · Attribute the grading.** Track human marks and delegated marks in `ACT.tstopy` and `tcSummary` in `js/07-designer.js`. Show the handoff on the result.
6. **B03 · Show sickness beside the care actions.** In `renderPet` in `js/04-panels.js`, keep a persistent sickness line while the pet is sick and offer the Vet shortcut.
7. **B01 · Give bun and curls a visible length cue.** In `hairFor` in `js/01-models.js`, adjust volume, sides or visible ends for each graded length. Keep the wish picture and live chair consistent.

For the remaining **round 13 C01** problem, `mfTapScene` in `js/09-mainloop.js` compares a tap with the label rectangle plus a fixed vertical offset. Use the actual projected head or a model hit test so the name control and scene target agree at 844×390.

## Play coverage and self-review

- **Clinic and care.** Fed Waffles, booked two sick pets on the phone, checked in downstairs, and watched Dr. Rūta examine a dog at the small table and a bear on the big-pet platform. Both recovered on the successful walk-in and booked controls. Used Puddle's yard splash tub and followed the activity to completion. [Clinic reception](round-16/ipad-perf-vet16-reception.jpg), [small exam](round-16/ipad-clinic16-paid-stage-2.jpg), [bear on the platform](round-16/ipad-clinic16-bear-room-visible.jpg), [splash tub at noon](round-16/ipad-clinic16-duck-in-tub-1.jpg), [splash tub at night](round-16/ipad-clinic16-duck-in-tub-2.jpg)
- **School.** Walked the hall and all three rooms. In History, stopped 12 of 12 goof-offs, graded six papers and earned three stars and 210 coins. Played Math and English through to the grading handoff. [Hall](round-16/iphone-class16-hall-door.jpg), [History in progress](round-16/iphone-class16-history-lesson.jpg), [paid result](round-16/iphone-class16-history-full-result.jpg)
- **Salon.** Accepted the job from Rosie, did four clients' cut, comb and dye requests, collected 420 coins, and checked the end of the shift. Replayed the bun and curly length changes on iPad with legal staged starting lengths. [First client](round-16/iphone-salon-client-1.jpg), [fourth payment](round-16/iphone-salon-review-4.jpg), [shift done](round-16/iphone-salon-shift-complete.jpg)
- **Friends Lane.** Used separate local relay sessions with a PC and touch guests. Played visits in both directions. Used knock and invitation, observed pets from both pages, checked normal affection for Waffles and Clover, and compared the ordinary departure with the offline-host departure. [Host view](round-16/pc-visit16-host-with-both-pets.jpg), [guest view](round-16/iphone-visit16-guest-with-both-pets.jpg), [reverse visit with Clover](round-16/pc-visit16-reverse-clover-card.jpg), [visit ends](round-16/iphone-visit16-normal-left.jpg)
- **Method.** PC 1366×768 used keyboard and mouse. iPad 1180×820 and sideways iPhone 844×390 used touch. The round covered light and dark themes, winter day and night, plus forced rain to test audio. Test waypoints, the clock and staged saved conditions helped isolate routes, roles and appointments. Actions that decided the results used normal controls. No uncaught game exceptions appeared on completed passes. Reported issues survived a repeated test or a nearby control. Existing grading reload loss, hair restyle geometry retention and the duet overlay were excluded from new counts.

## Lag and geometry

Browser `requestAnimationFrame` intervals were counted for at least 5 seconds at each spot. The software renderer was SwiftShader at device-pixel ratio 1. Several browser passes overlapped. These times describe this test machine. They do not measure physical iPad or iPhone performance. Frame totals below are medians from `renderer.info`. Textures are loaded resources.

| Scene | Profile | FPS | Seconds | Triangles | Draws | Textures | Screenshot |
| --- | --- | ---: | ---: | ---: | ---: | ---: | --- |
| Own home, second floor | PC | 2.78 | 5.03 | 3,368 | 50 | 37 | [View](round-16/pc-perf-home16-second-floor.jpg) |
| Farm paddock | PC | 1.54 | 5.20 | 295,171 | 490 | 30 | [View](round-16/pc-perf-farm16-paddock.jpg) |
| Beach return stop | PC | 2.68 | 5.23 | 37,078 | 27 | 31 | [View](round-16/pc-perf-beach16-gate.jpg) |
| Duck tub close-up at night | iPad | 1.73 | 5.20 | 184,403 | 101 | 30 | [View](round-16/ipad-perf-yard16-tub-close-night.jpg) |
| Home with pets | iPad | 3.20 | 5.32 | 2,884 | 34 | 31 | [View](round-16/ipad-perf-home16-pets-feeding.jpg) |
| Vet reception | iPad | 3.67 | 5.18 | 16,036 | 31 | 33 | [View](round-16/ipad-perf-vet16-reception.jpg) |
| Vet during the dog exam | iPad | 2.04 | 5.40 | 29,622 | 105 | 41 | [View](round-16/ipad-perf-vet16-small-exam.jpg) |
| Bear on the clinic platform | iPad | 3.16 | 5.07 | 41,504 | 123 | 33 | [View](round-16/ipad-perf-vet16-bear-platform-close.jpg) |
| Room 1 after the bear moves rooms | iPad | 2.04 | 5.40 | 11,812 | 39 | 42 | [View](round-16/ipad-perf-vet16-large-exam.jpg) |
| Vet upstairs at night | iPad | 1.51 | 5.30 | 21,364 | 65 | 42 | [View](round-16/ipad-perf-vet16-night-exam.jpg) |
| School hallway | iPhone | 8.80 | 5.12 | 6,806 | 44 | 38 | [View](round-16/iphone-perf-school16-hall.jpg) |
| Live History lesson | iPhone | 6.49 | 5.08 | 12,898 | 102 | 50 | [View](round-16/iphone-perf-school16-history-live.jpg) |
| Live Math lesson after hours | iPhone | 7.18 | 5.15 | 16,238 | 100 | 57 | [View](round-16/iphone-perf-school16-math-night.jpg) |
| Live English lesson after hours | iPhone | 3.54 | 5.08 | 13,358 | 104 | 42 | [View](round-16/iphone-perf-school16-english-night.jpg) |
| Salon first client | iPhone | 5.21 | 5.18 | 5,850 | 56 | 33 | [View](round-16/iphone-perf-salon-first-seat.jpg) |
| Salon styling a bun | iPad | 2.04 | 5.40 | 6,330 | 56 | 31 | [View](round-16/ipad-perf-salon16-bun-work.jpg) |
| Salon after closing | iPhone | 5.47 | 5.12 | 5,266 | 16 | 33 | [View](round-16/iphone-perf-salon-night.jpg) |
| Guest living room with pets | iPhone | 5.02 | 5.18 | 4,460 | 71 | 34 | [View](round-16/iphone-perf-guest16-living-room.jpg) |
| Reverse visit living room | PC | 4.74 | 5.07 | 6,032 | 64 | 45 | [View](round-16/pc-perf-guest16-reverse-living-room.jpg) |
| Friends Lane, splash tub | iPad | 1.12 | 5.37 | 235,641 | 88 | 45 | [View](round-16/ipad-perf-yard16-splash-tub.jpg) |
| Park from inside the bus | iPhone | 0.90 | 5.55 | 514,426 | 286 | 62 | [View](round-16/iphone-perf-bus16-free-seat.jpg) |
| Photo viewfinder outdoors | PC | 0.91 | 5.50 | 279,567 | 122 | 36 | [View](round-16/pc-perf-photo16-viewfinder.jpg) |
| Velvet Room vote | PC | 1.66 | 5.42 | 42,105 | 208 | 37 | [View](round-16/pc-perf-mafia16-vote.jpg) |

**Geometry candidates**

- **Clinic.** First take the proven 2,718 triangles and 15 draws off upstairs by hiding the reception NPC. The largest reception meshes are the merged furniture and outline, at 6,534 and 4,944 triangles. Inspect the capped bottles in `vetShelf` and remove covered faces between the counter and wall before reducing anything on the exam tables. Use the original upper-floor views to check the bear platform and visible silhouettes.
- **Classrooms.** The top static meshes are baked desks, chairs and fixtures from `buildClassrooms`. Six desks repeat. Keep the exposed panels and silhouette, then test removing faces concealed at joints. Several large pupil head meshes are hairstyles. Test lower tessellation on small `hairFor` curls while retaining the hairline and outline seen from the teacher's seat.
- **Salon.** The fixture batches stay at 1,928 and 1,712 triangles from both sides of the room. Keep the front surfaces of the styling chair and mirrors. The smaller cylindrical stands and bottle caps can use fewer sides where the profile stays the same. Reuse shared geometry for repeated bottles to reduce memory or draw calls.
- **Home and visits.** The largest fixed pair is the interior fixture batch and outline from the room build. Remove only faces covered by walls or attached furniture. Repeated pet details under hats and inside accessory sockets are a better triangle target than the animal's outline. Merging or instancing repeated visible parts can reduce calls while leaving the submitted triangle total unchanged.
- **Outdoors and club rechecks.** The 36,618-triangle distant colour batch and its equally large outline dominate the bus, yard and photo views. Break distant batches into cullable groups, and test a lower far outline where it remains visible. In the Velvet Room, the 11,404-triangle shell and 8,988-triangle hull are still the largest. Split shell sections for room-level culling and check hidden model joins before trimming visible parts.

**Ten largest submitted meshes at each sample**

Each ranking is a single main-camera frame adjacent to the timing window, ordered by submitted triangles. It excludes shadow-camera draws and includes instanced submissions. Vet and home upper-floor samples retain the 40 m floor offset. A copy count compares the submitted vertex-array shape, triangle count and face side, so it includes matching visible instances and independently built matching parts. Colour variants can share a shape. Unnamed baked meshes are identified by their builder and batch. Their sizes and centres distinguish rows with the same label. Baked meshes often store vertices offset from the object's origin, so the position column is the mesh origin, and some batches share it.

<details>
<summary>Own home, second floor · 3,368 triangles in the ranked frame</summary>

View `home (0.00, 41.60)` at 21:18. Sources include `02-world.js buildHome`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 208 triangles on visible shadow casters. [Screenshot](round-16/pc-perf-home16-second-floor.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 2 · baked mesh | 16.26 × 6.50 × 10.08 | 0.00, 0.00, 40.00 | 1,440 | 1 | 1,440 |
| 2 | buildHome, batch 2 · baked mesh outline | 16.29 × 5.93 × 10.10 | 0.00, 0.00, 40.00 | 1,032 | 1 | 1,032 |
| 3 | buildHome, batch 2 · baked mesh | 12.06 × 1.30 × 10.06 | 0.00, 0.00, 40.00 | 120 | 1 | 120 |
| 4 | buildHome, batch 2 · baked mesh | 16.80 × 3.20 × 10.60 | 0.00, 0.00, 40.00 | 108 | 1 | 108 |
| 5 | home furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.60, 1.44, 37.65 | 56 | 1 | 56 |
| 6 | home furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.60, 0.03, 37.65 | 56 | 1 | 56 |
| 7 | home furniture · Cylinder | 0.43 × 0.05 × 0.44 | -2.60, 0.03, 37.65 | 56 | 1 | 56 |
| 8 | home furniture · Cylinder | 0.53 × 0.32 × 0.54 | -2.60, 1.44, 37.65 | 56 | 1 | 56 |
| 9 | home furniture · Cylinder outline | 0.07 × 1.38 × 0.08 | -2.60, 0.73, 37.65 | 24 | 1 | 24 |
| 10 | home furniture · Cylinder | 0.04 × 1.35 × 0.05 | -2.60, 0.73, 37.65 | 24 | 1 | 24 |

</details>

<details>
<summary>Farm paddock · 295,171 triangles in the ranked frame</summary>

View `city (-107.00, -104.00)` at 12:05. Sources include `02-world.js buildFarm, 03-game.js farmTick`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 98,392 triangles on visible shadow casters. [Screenshot](round-16/pc-perf-farm16-paddock.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, batch 79 · baked mesh | 0.92 × 1.10 × 1.47 | -128.56, 0.00, -98.21 | 11,460 | 2 | 11,460 |
| 5 | buildCity, batch 79 · baked mesh | 0.92 × 1.10 × 1.47 | -131.61, 0.00, -97.88 | 11,460 | 2 | 11,460 |
| 6 | buildCity, batch 79 · baked mesh | 0.87 × 1.11 × 1.54 | -130.55, 0.00, -101.38 | 11,460 | 1 | 11,460 |
| 7 | buildCity, batch 79 · baked mesh outline | 0.95 × 1.12 × 1.46 | -128.56, 0.00, -98.21 | 10,224 | 2 | 10,224 |
| 8 | buildCity, batch 79 · baked mesh outline | 0.95 × 1.12 × 1.46 | -131.61, 0.00, -97.88 | 10,224 | 2 | 10,224 |
| 9 | buildCity, batch 79 · baked mesh outline | 0.90 × 1.12 × 1.54 | -130.55, 0.00, -101.38 | 10,224 | 1 | 10,224 |
| 10 | city root · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |

</details>

<details>
<summary>Beach return stop · 37,078 triangles in the ranked frame</summary>

View `beach (-25.50, 0.00)` at 12:05. Sources include `02-world.js buildBeach and buildBus`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 13,884 triangles on visible shadow casters. [Screenshot](round-16/pc-perf-beach16-gate.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildBeach, batch 4 · baked mesh outline | 155.69 × 50.38 × 478.31 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 2 | buildBeach, batch 4 · baked mesh | 154.78 × 49.48 × 476.54 | 0.00, 0.00, 0.00 | 6,084 | 1 | 6,084 |
| 3 | buildBeach, batch 0 · baked mesh | 31.10 × 5.95 × 33.39 | 0.00, 0.00, 0.00 | 5,276 | 1 | 5,276 |
| 4 | buildBeach, batch 0 · baked mesh outline | 22.52 × 5.98 × 33.29 | 0.00, 0.00, 0.00 | 5,256 | 1 | 5,256 |
| 5 | buildBeach, batch 0 · baked mesh outline | 21.53 × 5.70 × 21.49 | 0.00, 0.00, 0.00 | 3,436 | 1 | 3,436 |
| 6 | buildBeach, batch 0 · baked mesh | 21.47 × 5.67 × 21.37 | 0.00, 0.00, 0.00 | 3,302 | 1 | 3,302 |
| 7 | buildBeach, batch 0 · baked mesh | 30.03 × 6.24 × 400.00 | 0.00, 0.00, 0.00 | 2,880 | 1 | 2,880 |
| 8 | buildBeach, batch 0 · baked mesh outline | 43.11 × 4.96 × 23.46 | 0.00, 0.00, 0.00 | 1,284 | 1 | 1,284 |
| 9 | buildBeach, batch 13 · baked mesh | 13.25 × 3.16 × 240.00 | 0.00, 0.00, 0.00 | 1,174 | 1 | 1,174 |
| 10 | buildBeach, batch 0 · baked mesh | 43.05 × 4.93 × 23.40 | 0.00, 0.00, 0.00 | 1,172 | 1 | 1,172 |

</details>

<details>
<summary>Duck tub close-up at night · 184,403 triangles in the ranked frame</summary>

View `city (-105.15, -19.55)` at 21:29. Sources include `02-world.js buildCity and gearModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 1 glow or transparent meshes and 34,902 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-yard16-tub-close-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | city root · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | city root · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 6 | farm static · baked mesh | 22.86 × 1.91 × 48.15 | 0.00, 0.00, 0.00 | 5,470 | 1 | 5,470 |
| 7 | city root · baked mesh | 6.01 × 6.70 × 5.66 | 0.00, 0.00, 0.00 | 228 | 22 (22 instanced here) | 5,016 |
| 8 | city root · baked mesh | 3.00 × 6.02 × 3.00 | 0.00, 0.00, 0.00 | 76 | 63 (63 instanced here) | 4,788 |
| 9 | city root · baked mesh | 1.16 × 1.00 × 0.78 | 0.00, 0.00, 0.00 | 48 | 87 (87 instanced here) | 4,176 |
| 10 | city root · baked mesh | 0.72 × 0.68 × 0.72 | 0.00, 0.00, 0.00 | 4,104 | 1 | 4,104 |

</details>

<details>
<summary>Home with pets · 2,884 triangles in the ranked frame</summary>

View `home (0.00, 2.10)` at 12:05. Sources include `01-models.js hair and pet recipes, 02-world.js buildHome`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 524 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-home16-pets-feeding.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildHome, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildHome, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | home furniture · Cylinder outline | 2.24 × 0.06 × 2.24 | 0.00, 0.01, -0.50 | 128 | 1 | 128 |
| 4 | home furniture · Cylinder | 2.20 × 0.03 × 2.20 | 0.00, 0.01, -0.50 | 128 | 1 | 128 |
| 5 | home furniture · Cylinder | 1.44 × 0.03 × 1.44 | 0.00, 0.01, -0.50 | 128 | 1 | 128 |
| 6 | home furniture · Cylinder outline | 0.58 × 0.38 × 0.60 | -2.90, 1.44, -4.50 | 56 | 1 | 56 |
| 7 | home furniture · Cylinder outline | 0.49 × 0.11 × 0.50 | -2.90, 0.03, -4.50 | 56 | 1 | 56 |
| 8 | home furniture · Cylinder | 0.43 × 0.05 × 0.44 | -2.90, 0.03, -4.50 | 56 | 1 | 56 |
| 9 | home furniture · Cylinder | 0.53 × 0.32 × 0.54 | -2.90, 1.44, -4.50 | 56 | 1 | 56 |
| 10 | buildHome, batch 1 · baked mesh | 12.06 × 1.30 × 5.73 | 0.00, 0.00, 0.00 | 48 | 1 | 48 |

</details>

<details>
<summary>Vet reception · 16,036 triangles in the ranked frame</summary>

View `vet (0.00, 2.70)` at 12:06. Sources include `02-world.js buildVet, vetShelf, vetBench`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,106 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-vet16-reception.jpg)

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
| 10 | Nurse Penny / vetStaff · baked mesh | 0.30 × 0.72 × 0.24 | 3.17, 1.11, -2.05 | 96 | 1 | 96 |

</details>

<details>
<summary>Vet during the dog exam · 29,622 triangles in the ranked frame</summary>

View `vet (-3.45, 39.75)` at 12:19. Sources include `02-world.js buildVet and vetTable, 03-game.js vetStaff`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 8,676 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-vet16-small-exam.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Bruno / makePet(bear) · baked mesh outline | 1.15 × 1.15 × 1.06 | -4.23, -0.26, 38.51 | 1,320 | 1 | 1,320 |
| 4 | Bruno / makePet(bear) · baked mesh | 1.12 × 1.12 × 1.05 | -4.23, -0.26, 38.51 | 1,320 | 1 | 1,320 |
| 5 | Bruno / makePet(bear) · Sphere outline | 0.83 × 0.83 × 0.83 | -3.87, 0.83, 39.09 | 1,064 | 1 | 1,064 |
| 6 | Bruno / makePet(bear) · Sphere | 0.80 × 0.80 × 0.80 | -3.87, 0.83, 39.09 | 1,064 | 1 | 1,064 |
| 7 | Dr. Rūta / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | -3.50, 0.05, 37.81 | 924 | 2 | 924 |
| 8 | Nurse Penny / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | 2.90, 0.00, -2.20 | 924 | 2 | 924 |
| 9 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 10 | Bruno / makePet(bear) · Sphere outline | 1.03 × 1.03 × 1.02 | -4.49, 0.48, 38.11 | 884 | 1 | 884 |

</details>

<details>
<summary>Bear on the clinic platform · 41,568 triangles in the ranked frame</summary>

View `vet (2.52, 40.50)` at 12:40. Sources include `02-world.js vetBigTable, 03-game.js vetStep`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 11,960 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-vet16-bear-platform-close.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / vetStaff · baked mesh | 0.44 × 0.53 × 0.32 | 4.60, 0.03, 38.60 | 1,580 | 1 | 1,580 |
| 4 | Bruno / makePet(bear) · baked mesh outline | 1.15 × 1.15 × 1.06 | 3.19, 0.28, 37.40 | 1,320 | 1 | 1,320 |
| 5 | Bruno / makePet(bear) · baked mesh | 1.12 × 1.12 × 1.05 | 3.19, 0.28, 37.40 | 1,320 | 1 | 1,320 |
| 6 | Vet nurse Leo / vetStaff · baked mesh | 0.66 × 0.63 × 0.60 | 4.60, 1.24, 38.60 | 1,276 | 1 | 1,276 |
| 7 | Vet nurse Leo / vetStaff · baked mesh outline | 0.72 × 0.69 × 0.65 | 4.60, 1.24, 38.60 | 1,180 | 1 | 1,180 |
| 8 | Bruno / makePet(bear) · Sphere outline | 0.83 × 0.83 × 0.83 | 3.19, 1.37, 38.09 | 1,064 | 1 | 1,064 |
| 9 | Bruno / makePet(bear) · Sphere | 0.80 × 0.80 × 0.80 | 3.19, 1.37, 38.09 | 1,064 | 1 | 1,064 |
| 10 | Dr. Rūta / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | 1.64, 0.07, 37.83 | 924 | 2 | 924 |

</details>

<details>
<summary>Room 1 after the bear moves rooms · 11,812 triangles in the ranked frame</summary>

View `vet (-3.45, 39.75)` at 12:33. Sources include `02-world.js buildVet and vetBigTable, 03-game.js vetStaff`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,308 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-vet16-large-exam.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Nurse Penny / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | 2.90, 0.00, -2.20 | 924 | 1 | 924 |
| 4 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 5 | Nurse Penny / vetStaff · baked mesh outline | 0.49 × 0.88 × 0.35 | 2.90, 0.00, -2.20 | 748 | 1 | 748 |
| 6 | buildVet, batch 0 · baked mesh outline | 15.29 × 5.93 × 8.07 | 0.00, 0.00, 40.00 | 516 | 1 | 516 |
| 7 | Nurse Penny / vetStaff · baked mesh | 0.62 × 0.56 × 0.71 | 2.90, 1.17, -2.20 | 420 | 1 | 420 |
| 8 | Nurse Penny / vetStaff · baked mesh outline | 0.68 × 0.63 × 0.77 | 2.90, 1.17, -2.20 | 324 | 1 | 324 |
| 9 | buildVet, batch 0 · baked mesh | 0.12 × 0.12 × 0.12 | 0.00, 0.00, 40.00 | 252 | 1 | 252 |
| 10 | Nurse Penny / vetStaff · baked mesh | 0.30 × 0.72 × 0.24 | 3.20, 1.11, -2.15 | 96 | 1 | 96 |

</details>

<details>
<summary>Vet upstairs at night · 21,364 triangles in the ranked frame</summary>

View `vet (-0.95, 39.60)` at 21:18. Sources include `02-world.js buildVet, 03-game.js vetStaff`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 12,024 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-vet16-night-exam.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVet, batch 0 · baked mesh | 9.45 × 2.88 × 7.78 | 0.00, 0.00, 40.00 | 4,472 | 1 | 4,472 |
| 2 | buildVet, batch 0 · baked mesh outline | 9.49 × 2.90 × 7.80 | 0.00, 0.00, 40.00 | 2,744 | 1 | 2,744 |
| 3 | Vet nurse Leo / vetStaff · baked mesh | 0.44 × 0.53 × 0.32 | -1.00, 0.00, 38.50 | 1,580 | 1 | 1,580 |
| 4 | Vet nurse Leo / vetStaff · baked mesh | 0.66 × 0.63 × 0.60 | -1.00, 1.21, 38.50 | 1,276 | 1 | 1,276 |
| 5 | Vet nurse Leo / vetStaff · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.00, 1.21, 38.50 | 1,180 | 1 | 1,180 |
| 6 | Dr. Rūta / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | -3.45, 0.00, 37.80 | 924 | 2 | 924 |
| 7 | Nurse Penny / vetStaff · baked mesh | 0.47 × 0.86 × 0.34 | 2.90, 0.00, -2.20 | 924 | 2 | 924 |
| 8 | buildVet, batch 0 · baked mesh | 15.80 × 6.50 × 8.60 | 0.00, 0.00, 40.00 | 908 | 1 | 908 |
| 9 | Dr. Rūta / vetStaff · baked mesh | 0.62 × 0.73 × 0.55 | -3.45, 1.10, 37.80 | 804 | 1 | 804 |
| 10 | Dr. Rūta / vetStaff · baked mesh outline | 0.49 × 0.88 × 0.35 | -3.45, 0.00, 37.80 | 748 | 2 | 748 |

</details>

<details>
<summary>School hallway · 6,806 triangles in the ranked frame</summary>

View `school (0.00, 3.20)` at 12:08. Sources include `02-world.js buildSchool`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 3,408 triangles on visible shadow casters. [Screenshot](round-16/iphone-perf-school16-hall.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSchool, batch 1 · baked mesh | 11.95 × 2.00 × 6.66 | 0.00, 0.00, 0.00 | 1,716 | 1 | 1,716 |
| 2 | buildSchool, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 1,196 | 1 | 1,196 |
| 3 | buildSchool, batch 0 · baked mesh outline | 12.04 × 2.56 × 9.16 | 0.00, 0.00, 0.00 | 912 | 1 | 912 |
| 4 | Mrs. Maple / vetStaff · baked mesh | 0.62 × 0.73 × 0.55 | 5.25, 1.10, -3.50 | 804 | 1 | 804 |
| 5 | Mr. Owl / vetStaff · baked mesh | 0.60 × 0.51 × 0.55 | -5.25, 1.10, -3.50 | 552 | 1 | 552 |
| 6 | buildSchool, batch 1 · baked mesh outline | 11.97 × 2.06 × 6.70 | 0.00, 0.00, 0.00 | 468 | 1 | 468 |
| 7 | Mrs. Maple / vetStaff · baked mesh outline | 0.68 × 0.79 × 0.59 | 5.25, 1.10, -3.50 | 312 | 1 | 312 |
| 8 | buildSchool, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 9 | Mr. Owl / vetStaff · baked mesh outline | 0.66 × 0.57 × 0.59 | -5.25, 1.10, -3.50 | 60 | 1 | 60 |
| 10 | Mrs. Maple / vetStaff · baked mesh outline | 0.78 × 0.78 × 0.78 | 5.25, 0.00, -3.50 | 60 | 1 | 60 |

</details>

<details>
<summary>Live History lesson · 12,898 triangles in the ranked frame</summary>

View `cl_history (0.00, -3.75)` at 12:16. Sources include `02-world.js buildClassrooms, 07-designer.js tcSpawn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,886 triangles on visible shadow casters. [Screenshot](round-16/iphone-perf-school16-history-live.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.58 × 2.70 × 8.30 | 0.00, 0.00, 0.00 | 1,590 | 1 | 1,590 |
| 2 | Ben / tcSpawn · baked mesh | 0.96 × 0.51 × 0.54 | 1.30, 0.84, -0.05 | 1,376 | 1 | 1,376 |
| 3 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.34 | 0.00, 0.00, 0.00 | 1,134 | 1 | 1,134 |
| 4 | Ben / tcSpawn · baked mesh outline | 1.02 × 0.57 × 0.59 | 1.30, 0.84, -0.05 | 1,068 | 1 | 1,068 |
| 5 | Mason / tcSpawn · baked mesh | 0.62 × 0.73 × 0.54 | 1.30, 0.84, 1.50 | 828 | 1 | 828 |
| 6 | Ryan / tcSpawn · baked mesh | 0.62 × 0.56 × 0.71 | 0.00, 0.84, -0.05 | 668 | 1 | 668 |
| 7 | Alexa / tcSpawn · baked mesh | 0.62 × 0.51 × 0.70 | -1.30, 0.84, -0.05 | 620 | 1 | 620 |
| 8 | Leo / tcSpawn · baked mesh | 0.62 × 0.51 × 0.54 | -1.30, 0.84, 1.50 | 588 | 1 | 588 |
| 9 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 10 | Isla / tcSpawn · baked mesh | 0.60 × 0.51 × 0.54 | 0.00, 0.84, 1.50 | 368 | 1 | 368 |

</details>

<details>
<summary>Live Math lesson after hours · 16,238 triangles in the ranked frame</summary>

View `cl_math (0.00, -3.75)` at 21:46. Sources include `02-world.js buildClassrooms, 07-designer.js tcSpawn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 9,440 triangles on visible shadow casters. [Screenshot](round-16/iphone-perf-school16-math-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 8.04 | 0.00, 0.00, 0.00 | 2,236 | 1 | 2,236 |
| 2 | Leo / tcSpawn · baked mesh | 0.66 × 0.63 × 0.60 | 1.30, 0.84, 1.50 | 1,696 | 2 | 1,696 |
| 3 | Ryan / tcSpawn · baked mesh | 0.66 × 0.63 × 0.60 | -1.30, 0.84, 1.50 | 1,696 | 2 | 1,696 |
| 4 | Lucy / tcSpawn · baked mesh | 0.96 × 0.51 × 0.54 | -1.30, 0.84, -0.05 | 1,584 | 1 | 1,584 |
| 5 | Leo / tcSpawn · baked mesh outline | 0.72 × 0.69 × 0.65 | 1.30, 0.84, 1.50 | 1,180 | 2 | 1,180 |
| 6 | Ryan / tcSpawn · baked mesh outline | 0.72 × 0.69 × 0.65 | -1.30, 0.84, 1.50 | 1,180 | 2 | 1,180 |
| 7 | Lucy / tcSpawn · baked mesh outline | 1.02 × 0.57 × 0.59 | -1.30, 0.84, -0.05 | 1,068 | 1 | 1,068 |
| 8 | buildClassrooms, batch 1 · baked mesh outline | 8.62 × 2.76 × 8.10 | 0.00, 0.00, 0.00 | 884 | 1 | 884 |
| 9 | Isla / tcSpawn · baked mesh | 0.62 × 0.51 × 0.70 | 0.00, 0.84, 1.50 | 620 | 1 | 620 |
| 10 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |

</details>

<details>
<summary>Live English lesson after hours · 13,358 triangles in the ranked frame</summary>

View `cl_english (0.00, -3.75)` at 21:35. Sources include `02-world.js buildClassrooms, 07-designer.js tcSpawn`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 6,816 triangles on visible shadow casters. [Screenshot](round-16/iphone-perf-school16-english-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildClassrooms, batch 1 · baked mesh | 8.57 × 2.70 × 7.08 | 0.00, 0.00, 0.00 | 2,160 | 1 | 2,160 |
| 2 | buildClassrooms, batch 1 · baked mesh outline | 8.64 × 2.76 × 7.14 | 0.00, 0.00, 0.00 | 1,988 | 1 | 1,988 |
| 3 | Ryan / tcSpawn · baked mesh | 0.68 × 0.51 × 0.56 | 0.00, 0.84, -0.05 | 1,136 | 1 | 1,136 |
| 4 | Felix / tcSpawn · baked mesh | 0.62 × 0.73 × 0.54 | 1.30, 0.84, 1.50 | 656 | 2 | 656 |
| 5 | Leo / tcSpawn · baked mesh | 0.62 × 0.73 × 0.54 | 0.00, 0.84, 1.50 | 656 | 2 | 656 |
| 6 | Ryan / tcSpawn · baked mesh outline | 0.74 × 0.57 × 0.61 | 0.00, 0.84, -0.05 | 620 | 1 | 620 |
| 7 | Isla / tcSpawn · baked mesh | 0.64 × 0.81 × 0.55 | -1.30, 0.84, 1.50 | 612 | 1 | 612 |
| 8 | buildClassrooms, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 9 | Nora / tcSpawn · baked mesh | 0.62 × 0.51 × 0.54 | 1.30, 0.84, -0.05 | 380 | 1 | 380 |
| 10 | Grace / tcSpawn · baked mesh | 0.60 × 0.51 × 0.54 | -1.30, 0.84, -0.05 | 368 | 1 | 368 |

</details>

<details>
<summary>Salon first client · 5,850 triangles in the ranked frame</summary>

View `salon (0.00, 3.20)` at 12:20. Sources include `02-world.js buildSalon and hsNewCust`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,948 triangles on visible shadow casters. [Screenshot](round-16/iphone-perf-salon-first-seat.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildSalon scene group · Torus | 0.15 × 0.08 × 0.02 | -0.04, 1.22, 3.12 | 168 | 1 | 168 |
| 7 | buildSalon scene group · Cylinder | 0.08 × 0.02 × 0.08 | 0.05, 1.33, 3.07 | 64 | 2 | 64 |
| 8 | buildSalon scene group · Cylinder | 0.08 × 0.02 × 0.08 | -0.15, 1.33, 3.17 | 64 | 2 | 64 |
| 9 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 10 | buildSalon scene group · Box | 0.24 × 0.08 × 0.07 | -0.18, 1.47, 3.19 | 12 | 1 | 12 |

</details>

<details>
<summary>Salon styling a bun · 6,330 triangles in the ranked frame</summary>

View `salon (-2.40, 0.25)` at 12:19. Sources include `02-world.js buildSalon and hsRebuild`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,936 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-salon16-bun-work.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 5 | Jack / hsNewCust · Sphere outline | 0.36 × 0.36 × 0.35 | -2.38, 1.66, -1.95 | 252 | 1 | 252 |
| 6 | Jack / hsNewCust · Sphere | 0.30 × 0.30 × 0.29 | -2.38, 1.66, -1.95 | 252 | 1 | 252 |
| 7 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 8 | buildSalon scene group · Torus | 0.15 × 0.08 × 0.02 | -2.40, 1.22, 0.16 | 168 | 1 | 168 |
| 9 | buildSalon scene group · Cylinder | 0.08 × 0.02 × 0.08 | -2.50, 1.33, 0.16 | 64 | 2 | 64 |
| 10 | buildSalon scene group · Cylinder | 0.08 × 0.02 × 0.08 | -2.28, 1.33, 0.16 | 64 | 2 | 64 |

</details>

<details>
<summary>Salon after closing · 5,266 triangles in the ranked frame</summary>

View `salon (-1.60, 2.40)` at 21:00. Sources include `02-world.js buildSalon`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 0 glow or transparent meshes and 2,640 triangles on visible shadow casters. [Screenshot](round-16/iphone-perf-salon-night.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildSalon, batch 1 · baked mesh | 10.87 × 2.18 × 8.06 | 0.00, 0.00, 0.00 | 1,928 | 1 | 1,928 |
| 2 | buildSalon, batch 1 · baked mesh outline | 10.90 × 2.29 × 8.09 | 0.00, 0.00, 0.00 | 1,712 | 1 | 1,712 |
| 3 | buildSalon, batch 1 · baked mesh | 5.79 × 0.09 × 0.09 | 0.00, 0.00, 0.00 | 640 | 1 | 640 |
| 4 | buildSalon, batch 0 · baked mesh | 12.60 × 3.30 × 9.60 | 0.00, 0.00, 0.00 | 488 | 1 | 488 |
| 5 | buildSalon, batch 0 · baked mesh outline | 12.10 × 2.60 × 9.09 | 0.00, 0.00, 0.00 | 228 | 1 | 228 |
| 6 | buildSalon, batch 0 · baked mesh | 0.32 × 0.32 × 0.32 | 0.00, 0.00, 0.00 | 168 | 1 | 168 |
| 7 | buildSalon, batch 0 · baked mesh | 12.06 × 1.30 × 4.30 | 0.00, 0.00, 0.00 | 24 | 1 | 24 |
| 8 | buildSalon scene group · Box | 0.24 × 0.08 × 0.07 | -1.75, 1.48, 2.34 | 12 | 1 | 12 |
| 9 | buildSalon scene group · Box | 0.34 × 0.10 × 0.07 | -1.52, 1.45, 2.30 | 12 | 1 | 12 |
| 10 | buildSalon scene group · Box | 0.08 × 0.34 × 0.46 | -1.83, 1.33, 2.60 | 12 | 2 | 12 |

</details>

<details>
<summary>Guest living room with pets · 4,460 triangles in the ranked frame</summary>

View `visit (1.85, 1.55)` at 21:18. Sources include `03-game.js visFill, mpPetsBuild`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 1,228 triangles on visible shadow casters. [Screenshot](round-16/iphone-perf-guest16-living-room.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVisit / visFill, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildVisit / visFill, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | Biscuit / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.00, 1.10, 0.30 | 416 | 1 | 416 |
| 4 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -0.92, 0.62, 0.36 | 180 | 2 | 180 |
| 5 | Biscuit / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.08, 0.62, 0.24 | 180 | 2 | 180 |
| 6 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -0.92, 0.62, 0.36 | 180 | 2 | 180 |
| 7 | Biscuit / peer avatar · baked mesh | 0.29 × 0.64 × 0.39 | -1.08, 0.62, 0.24 | 180 | 2 | 180 |
| 8 | Waffles / remote dog · baked mesh | 0.51 × 0.32 × 0.41 | -0.21, 0.38, 1.10 | 108 | 1 | 108 |
| 9 | Biscuit / peer avatar · baked mesh outline | 0.70 × 0.87 × 0.60 | -1.00, 1.10, 0.30 | 96 | 1 | 96 |
| 10 | Mochi / remote cat · baked mesh | 0.31 × 0.35 × 0.26 | 0.53, 0.36, 1.41 | 96 | 1 | 96 |

</details>

<details>
<summary>Reverse visit living room · 5,968 triangles in the ranked frame</summary>

View `visit (1.00, 1.60)` at 12:05. Sources include `03-game.js visFill, mpPetsBuild`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 2 PointLight. The frustum estimate included 2 glow or transparent meshes and 1,372 triangles on visible shadow casters. [Screenshot](round-16/pc-perf-guest16-reverse-living-room.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildVisit / visFill, batch 1 · baked mesh | 12.08 × 2.55 × 10.12 | 0.00, 0.00, 0.00 | 1,032 | 1 | 1,032 |
| 2 | buildVisit / visFill, batch 1 · baked mesh outline | 12.10 × 2.60 × 10.18 | 0.00, 0.00, 0.00 | 888 | 1 | 888 |
| 3 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.60, 1.10, 0.60 | 416 | 1 | 416 |
| 4 | Clover / remote bunny · baked mesh | 0.30 × 0.55 × 0.30 | -2.56, 0.44, -0.12 | 336 | 1 | 336 |
| 5 | Clover / remote bunny · baked mesh outline | 0.36 × 0.61 × 0.35 | -2.56, 0.44, -0.12 | 276 | 1 | 276 |
| 6 | Clover / remote bunny · baked mesh outline | 0.46 × 0.41 × 0.56 | -2.72, 0.02, -0.24 | 252 | 1 | 252 |
| 7 | Clover / remote bunny · baked mesh outline | 0.18 × 0.18 × 0.18 | -2.92, 0.29, -0.38 | 252 | 1 | 252 |
| 8 | Clover / remote bunny · baked mesh | 0.40 × 0.36 × 0.49 | -2.72, 0.02, -0.24 | 252 | 1 | 252 |
| 9 | Clover / remote bunny · baked mesh | 0.14 × 0.14 × 0.14 | -2.92, 0.29, -0.38 | 252 | 1 | 252 |
| 10 | Poppy / peer avatar · baked mesh outline | 0.36 × 0.69 × 0.48 | -1.54, 0.62, 0.52 | 180 | 2 | 180 |

</details>

<details>
<summary>Friends Lane, splash tub · 235,705 triangles in the ranked frame</summary>

View `city (-106.85, -20.35)` at 12:13. Sources include `02-world.js buildCity and gearModel`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 66,144 triangles on visible shadow casters. [Screenshot](round-16/ipad-perf-yard16-splash-tub.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | city root · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 6 | buildCity, batch 0 · baked mesh outline | 32.92 × 5.65 × 30.03 | 0.00, 0.00, 0.00 | 8,832 | 1 | 8,832 |
| 7 | buildCity, batch 0 · baked mesh | 32.86 × 5.74 × 30.00 | 0.00, 0.00, 0.00 | 8,798 | 1 | 8,798 |
| 8 | city root · baked mesh | 167.54 × 0.01 × 126.80 | 0.00, 0.00, 0.00 | 5,948 | 1 | 5,948 |
| 9 | buildCity, batch 0 · baked mesh outline | 15.66 × 5.21 × 15.51 | 0.00, 0.00, 0.00 | 5,656 | 1 | 5,656 |
| 10 | buildCity, batch 0 · baked mesh | 15.60 × 5.15 × 15.45 | 0.00, 0.00, 0.00 | 5,656 | 1 | 5,656 |

</details>

<details>
<summary>Park from inside the bus · 514,426 triangles in the ranked frame</summary>

View `city (-17.75, 2.78)` at 08:34. Sources include `02-world.js buildCity and buildBus`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 1 PointLight. The frustum estimate included 22 glow or transparent meshes and 206,410 triangles on visible shadow casters. [Screenshot](round-16/iphone-perf-bus16-free-seat.jpg)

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
<summary>Photo viewfinder outdoors · 279,567 triangles in the ranked frame</summary>

View `city (-25.00, -53.20)` at 12:08. Sources include `02-world.js buildCity, 09-mainloop.js ptStart`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow. The frustum estimate included 0 glow or transparent meshes and 96,852 triangles on visible shadow casters. [Screenshot](round-16/pc-perf-photo16-viewfinder.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | buildCity, distant scenery · baked mesh outline | 639.90 × 66.05 × 601.50 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 2 | buildCity, distant scenery · baked mesh | 638.10 × 65.15 × 599.73 | 0.00, 0.00, 0.00 | 36,618 | 1 | 36,618 |
| 3 | farm static · baked mesh | 76.91 × 12.44 × 29.50 | 0.00, 0.00, 0.00 | 19,682 | 1 | 19,682 |
| 4 | buildCity, batch 0 · baked mesh | 45.20 × 10.48 × 45.20 | 0.00, 0.00, 0.00 | 12,198 | 1 | 12,198 |
| 5 | buildCity, batch 0 · baked mesh | 168.00 × 10.18 × 50.00 | 0.00, 0.00, 0.00 | 10,672 | 1 | 10,672 |
| 6 | city root · baked mesh | 2.64 × 3.90 × 2.64 | 0.00, 0.00, 0.00 | 52 | 189 (189 instanced here) | 9,828 |
| 7 | buildCity, batch 0 · baked mesh | 45.20 × 8.87 × 29.23 | 0.00, 0.00, 0.00 | 9,438 | 1 | 9,438 |
| 8 | buildCity, batch 0 · baked mesh outline | 42.74 × 8.77 × 29.21 | 0.00, 0.00, 0.00 | 8,976 | 1 | 8,976 |
| 9 | buildCity, batch 0 · baked mesh | 168.00 × 12.03 × 33.30 | 0.00, 0.00, 0.00 | 8,946 | 1 | 8,946 |
| 10 | buildCity, batch 0 · baked mesh outline | 42.74 × 10.53 × 42.43 | 0.00, 0.00, 0.00 | 8,852 | 1 | 8,852 |

</details>

<details>
<summary>Velvet Room vote · 42,105 triangles in the ranked frame</summary>

View `mafia (0.00, -3.31)` at 21:19. Sources include `09-mainloop.js mfBuildRooms and mfNpcs`. Visible lights with nonzero intensity were 1 HemisphereLight, 1 DirectionalLight shadow, 5 PointLight. The frustum estimate included 7 glow or transparent meshes and 16,648 triangles on visible shadow casters. [Screenshot](round-16/pc-perf-mafia16-vote.jpg)

| Rank | Mesh or builder | Size in local mesh coordinates | Mesh origin x,y,z | Tris per copy | Copies in view | Tris for this draw object |
| ---: | --- | --- | --- | ---: | ---: | ---: |
| 1 | mfBuildRooms, batch 0 · baked mesh | 18.90 × 3.20 × 14.90 | 0.00, 0.00, 0.00 | 11,404 | 1 | 11,404 |
| 2 | mfBuildRooms, batch 0 · baked mesh outline | 18.34 × 3.24 × 14.44 | 0.00, 0.00, 0.00 | 8,988 | 1 | 8,988 |
| 3 | mfBuildRooms, batch 0 · Plane | 0.83 × 0.73 × 0.20 | 7.52, 0.00, 3.30 | 1,088 | 1 | 1,088 |
| 4 | mfBuildRooms, batch 0 · Tube | 0.79 × 1.30 × 0.06 | 6.20, 0.00, 3.41 | 640 | 1 | 640 |
| 5 | mfNpcs regular · baked mesh | 0.62 × 0.73 × 0.54 | -1.90, 1.03, 0.43 | 620 | 1 | 620 |
| 6 | mfBuildRooms, batch 0 · Extrude | 0.88 × 1.53 × 0.48 | 6.20, 0.00, 3.94 | 528 | 1 | 528 |
| 7 | mfBuildRooms, batch 0 · Tube | 0.81 × 1.31 × 0.08 | 6.20, 0.00, 3.45 | 480 | 1 | 480 |
| 8 | Poppy / peer avatar · baked mesh | 0.64 × 0.81 × 0.55 | -1.52, 1.03, -1.22 | 416 | 1 | 416 |
| 9 | mfNpcs regular · baked mesh | 0.64 × 0.81 × 0.55 | -0.85, 1.03, 1.76 | 404 | 1 | 404 |
| 10 | mfBuildRooms, batch 1 · Lathe | 0.28 × 0.19 × 0.28 | -4.79, 1.72, 2.55 | 400 | 4 | 400 |

</details>
