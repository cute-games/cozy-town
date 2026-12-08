# Fix list (owner 6 Dec ~02:50: "anything said as not checked / still open / not fixed goes on the fix list automatically ... use chatgpt credits")
Every pass: new grade 2-3 finds first, then work down this list (grade 1 too). Mark DONE (stamp) or keep OPEN with why. New "not checked / still open / not fixed" items from any report are added here the moment they are written.
Still holds: kit lines are never made weaker without the owner's OK (find a cut within the limits); Mafia/darts items are fixed by the main chat on their branches (listed so nothing is lost); design choices: pick the plain obvious option and say which.
ChatGPT credits: Codex fix worker (tools/hunt/CODEX.md) fixes batches from this list on claude/hunt-codex-fixes; Claude reviews and takes them in. Codex also does the picture checks (fix verify, lag before/after).
| Item | Grade | Kind | Who | Status |
| --- | ---: | --- | --- | --- |
| OWNER ANSWER 7 Dec 21:2x (main chat): P17 may leave holiday colliders out of the count (HOL.cols). Rewrite P17 that way (old -> new in the report), then bring back the 3 taken-back fixes r23 B04 (presents solid, friends pushed out), r07 B04 (Santa solid), r44 C03 (Flower Corner lamp blockers only in October). r30 B02 (Pet Show rival names) stays out: it breaks P41, not P17 | 2 | owner OK | hunt loop | OPEN |
| OWNER 6 Dec 14:46 ("the scuff hunter should have caught these"): every pass must also look for (1) ceilings/surfaces drawn unlit so they glow white at night (MeshBasicMaterial on room ceilings), (2) signs and number plates floating off or askew from their door/wall, (3) stairs that end facing a wall. Main chat fixed the flats/house/vet ones on claude/play-3; hunt: sweep every other interior | 2 | checklist | hunt loop | OPEN |
| OWNER ANSWER 6 Dec 16:52: Market shelves split into more pieces = YES (the E1/N40 +10% piece limit may be exceeded once for the Market, 10 -> 18; note it old -> new in the report) | - | owner OK | hunt loop | SENT to Codex fix worker batch 14 (only if it still saves a lot after batch 12's clip) |
| Stamps: the main chat uses 2026120620+ for its branches; the hunt keeps below 20 or goes above the live stamp when it merges | - | process | hunt loop | NOTE |
| FULL KIT on hunt tip f66d1f0 + main (6 Dec, main chat): P32 the test itself failed: `farmRide` reads `P.horse.h` while `P.horse` is null (TypeError at farmRide); not failing on main. Find why the horse is gone (r?? horse/friend fixes) | 3 | kit fail | hunt loop | FIX 2026120616: cause = r10 C04 (Codex batch 8) made the paddock horse's button 'Ride or feed' opening a card, so the kit's 'Ride' tap started no ride; undone (one tap 'Ride' again; r10 C04 back to OPEN). Recheck: PFU_ONLY run this pass |
| FULL KIT: P34 cows did not come to the trough (17.5 m -> 17.4 m): the kit calls `farmFeed(x,z,kinds,1.6,'x')` (old 5 args); hunt changed it to `farmFeed(x,z,kinds,msg)` and feeding now runs on the shared clock. Not failing on main. Fix the game or ask the owner before any kit change (kit lines are never made weaker) | 3 | kit fail | hunt loop | FIX 2026120616: game fixed, kit unchanged: fed cows/pigs/hens walk to the food by their own time as well as the clock (the clock still wins, so friends match); the kit steps time without moving the clock. Recheck: PFU_ONLY run this pass |
| FULL KIT: P1 save round trip failed (detail cut in the log: rerun `PFU_ONLY=P1 --only pfu` and read `stages/pfu.json`); not failing on main | 3 | kit fail | hunt loop | FIX 2026120616: cause = r3 C01 (batch 6): `yard.bw` (bowl) drained for a pet staying inside, so save pfu2-stage2 differs by the seconds played; undone (r3 C01 back to the owner). Recheck: PFU_ONLY run this pass |
| The hunt pass's quick kit does not run the pfu stage: run the full check (or at least `--only pfu`) before asking the owner to merge #97 | - | process | hunt loop | OPEN |
| r24 C01/B01/B02 fixes (campsite seen by friends, duet stars, duet note): no pictures taken | - | verify | Codex | OPEN |
| Real iPad/iPhone sizes and two players for every fix | - | verify | Codex bots (simulated); real devices: owner's Try-it-for-real notebook | OPEN |
| r1 A01-A05 lag (town, farm, Pet Shop, Flower Shop, club) | 2 | lag/leak | hunt loop | OPEN |
| r1 A06 dart geometry not freed | 1 | bug | hunt loop | DONE (Codex batch 10: already fixed by Darts 2, memory flat) |
| r1 B01 shop Close scrolls away on phone | 1 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r1 B02 shelf seam lines | 1 | bug | hunt loop | DONE 2026120611 (Codex batch 7) |
| r1 B03 big note on sideways phone | 1 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r1 B04 darts: no total, no exit hint | 2 | bug | main chat (Mafia/darts branch) | OPEN |
| r1 C02 Mafia table square collider | 2 | bug | hunt loop | OPEN |
| r1 C03 off-board dart lands on north wall | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r2 B01 Salon card covers the customer on a sideways phone | 2 | bug | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r2 A01 Salon dye leaks geometry | 2 | lag/leak | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r2 A02 homework paper geometry not freed | 1 | lag/leak | hunt loop | DONE (Codex batch 3, checked again in batch 4) |
| r2 A03 Tree Park one big batch | 1 | lag/leak | hunt loop | OPEN |
| r2 B03 school result cut on sideways phone | 1 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r2 B04 zip-line post in the finish view | 1 | bug | hunt loop | DONE 2026120610 (Codex batch 6) |
| r2 B05 "Buy & place it" away from home | 1 | bug | hunt loop | DONE 2026120610 (Codex batch 6) |
| r3 C01 Pet told "Stay here" inside the house gets no bowl/toy help | 2 | care rule | OWNER | OPEN: the batch 6 change (bowl drains for a pet staying inside) broke kit line P1 (save pfu2-stage2: the bowl number changes between load and reload) and was marked "care rule, owner's call" in round 3; undone 2026120616. Owner: should a pet staying inside use the bowl? If yes, P1 needs your OK to treat the bowl like hunger (drifts while playing) |
| r3 B01 Dress up card covers the pet's head on a sideways phone | 2 | bug | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r3 A01 hat swap rebuilds the pet, geometry grows | 2 | lag/leak | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r3 A02 guest lamp toggle rebuilds furniture | 2 | lag/leak | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r3 A03/A04 photo view and bus cabin submit 300-600k triangles | 2 | lag/leak | hunt loop | DONE 2026120619+ (Codex batch 13, taken 6 Dec ~17:40 Vilnius): Duck Pond photo 608k -> 521k, Cozy Park photo 381k -> 271k, bus cabin 542k -> 504k (rest is in view) |
| r3 A05 photo client label textures not freed | 1 | lag/leak | hunt loop | DONE 2026120608 (Codex batch 4) |
| r3 B03 bus travel card sunny while it snows | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): snowy bus card |
| r4 C05 winter daily quest "Cook pumpkin soup" with no way to get a pumpkin | 2 | bug | hunt loop | DONE 2026120610 (already fixed (Codex batch 6 check)) |
| r4 C03 Market buys eggs/milk after closing | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): Market sale shut after closing |
| r4 A01 garden badge textures not freed | 1 | lag/leak | hunt loop | DONE 2026120608 (Codex batch 4) |
| r4 A02 full Map still draws the whole town behind it | 2 | lag/leak | hunt loop | DONE 2026120619+ (Codex batch 13, taken 6 Dec ~17:40 Vilnius): the map holds the last town picture, 500k -> 0 triangles while open |
| r5 B02 repeated wrong marks on one homework answer each count | 1 | bug | hunt loop | DONE 2026120611 (Codex batch 7) |
| r5 A01 school students and planes not freed | 2 | lag/leak | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r5 A02 designer Move/Cancel grows geometry | 2 | lag/leak | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r5 A03 Pet Show rivals not freed | 2 | lag/leak | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r6 B04 "Slow down" toast hidden behind the phone | 1 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r6 A01 home shop thumbnails keep geometries | 2 | lag/leak | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r6 A02 stable road facing town submits ~870k triangles | 2 | lag/leak | hunt loop | DONE 2026120619+ (Codex batch 13, taken 6 Dec ~17:40 Vilnius): 946k -> 930k (the rest is in view; more needs fewer segments far away) |
| r6 A03 first horse-return path 41-47 ms | 1 | lag/leak | hunt loop | DONE 2026120618 (Codex batch 11: home search stops at the yard, 55.3 -> 5.7 ms) |
| r7 B01 bar purchase toast covers part of the Gelato row on a sideways iPhone | 1 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r7 B03 open Calendar keeps the sun after snow starts | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): calendar sky refreshes |
| r7 B04 you can walk through Santa | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): Santa solid |
| r7 B05 friends see a zip-line rider upright, no handle | 1 | bug | hunt loop | DONE 2026120611 (Codex batch 7) |
| r7 C03 pizza timer runs while you look up the flat number | 1 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r7 A01 Christmas scenery ~20k triangles at Flower Corner | 1 | lag/leak | hunt loop | DONE 2026120622 (batch 14) |
| r7 A02 VIP pizza name-tag textures not freed | 1 | lag/leak | hunt loop | DONE 2026120608 (Codex batch 4) |
| r8 B01 Just me dance shows a second lane | 1 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r8 A01 mirror preview geometries not freed | 2 | lag/leak | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r8 A02 temporary dancer geometry not freed | 1 | lag/leak | hunt loop | DONE 2026120608 (Codex batch 4) |
| r9 B01 painted board says 20 coins on your first (free) ride | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): boards say first ride free |
| r9 B02 pet card shows steak/tennis but uses fish/yarn | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): card shows the food/toy used |
| r9 B03 Friends Lane hedge bright green in winter | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): hedge snow cap |
| r9 A01 selection marker geometry not freed | 1 | lag/leak | hunt loop | DONE (Codex batch 3, checked again in batch 4) |
| r9 A02 client reviewer meshes not freed | 1 | lag/leak | hunt loop | DONE (Codex batch 3, checked again in batch 4) |
| r10 C03 reload during homework restarts the lesson | 1 (nothing lost but time; pay still comes) | bug | hunt loop | DONE 2026120616 (Codex batch 10: homework paper and marks come back after a reload) |
| r10 C04 after the riding licence the paddock horse has Ride, no Feed | 1 (hand-feeding is a little extra; one action per horse) | bug | hunt loop | OPEN: the batch 8 'Ride or feed' card broke kit line P32 (the Ride tap must start the ride at once); undone 2026120616. Needs a way that keeps Ride one tap (e.g. a second Feed button next to it) |
| r10 C06 reload mid-haircut brings a new client | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9)
| r10 A01 scold sprite textures not freed | 1 | lag/leak | hunt loop | DONE 2026120608 (Codex batch 4) |
| r10 A02 salon wish portrait geometry not freed | 1 | lag/leak | hunt loop | DONE 2026120608 (Codex batch 4) |
| r11 C04 auto update reloads while on the swing | 2 | bug | hunt loop | DONE 2026120610 (already fixed (Codex batch 6 check)) |
| r11 C05 school Fun Facts counts for Bookworm (library quest) | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): Fun Facts no longer count for Bookworm |
| r11 B02 two overlapping rugs flicker | 1 (looks only, only when rugs overlap) | bug | hunt loop | DONE 2026120611 (Codex batch 7) |
| r11 A01 litter geometry/sparkles not freed | 2 | lag/leak | hunt loop | DONE 2026120608 (Codex batch 4) |
| r11 A02 sold/moved furniture geometry not freed | 1 | lag/leak | hunt loop | DONE 2026120609 (Codex batch 5) |
| r11 A03 old decorate grid not freed on a new floor | 1 | lag/leak | hunt loop | DONE 2026120609 (Codex batch 5) |
| r12 B01 open shop card keeps the old open/closed note | 2 | bug | hunt loop | DONE (Codex batch 3, stamp 2026120607) |
| r12 B02 other players see a pet that waits outside in the shop | 2 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r12 A01 crop change rebuilds the house shell without freeing it | 2 | lag/leak | hunt loop | DONE 2026120609 (Codex batch 5) |
| r12 B03-B06, A02 | 1 | bug | hunt loop | B03, B05, B06, A02 DONE 2026120616 (Codex batch 10); B04 OPEN (winter ground snow needs a world rebuild: owner's call) |
| r13 B01 Photos chat loses older pictures after four | 2 | bug | hunt loop | OPEN: Codex fix (keep every photo of the 40 kept messages) NOT taken: up to 40 photos (~1 MB+) in the save; keeping 4 is a save-size limit. Owner's choice: keep more photos (bigger save) or keep 4 |
| r13 A02 Tree Park view of town ~918k triangles | 2 | lag/leak | hunt loop | DONE 2026120619+ (Codex batch 13, taken 6 Dec ~17:40 Vilnius): 920k -> 915k (the rest is in view) |
| r13 C06, B02, B03 | 1 | bug | hunt loop | DONE 2026120616 (Codex batch 10) |
| r14 C02 horse walks home through houses from east of Tree Park | 2 | bug | hunt loop | DONE 2026120610 (Codex batch 6) |
| r14 C05 horse stuck when its rider disconnects | 2 | bug | hunt loop | DONE 2026120609 (Codex batch 5) |
| r14 C06, B01-B05, A01 | 1 | bug | hunt loop | C06, B01-B05 DONE 2026120616 (Codex batch 10); A01 DONE 2026120618 (batch 11: hidden corner map not painted) |
| r15 A01 Duck Dock view of town ~914k triangles | 2 | lag/leak | hunt loop | DONE 2026120619+ (Codex batch 13, taken 6 Dec ~17:40 Vilnius): 888k -> 828k (the rest is in view) |
| r15 B01, C02-C04 | 1 | bug | hunt loop | DONE 2026120616 (Codex batch 10) |
| r16 C03 classes after hours | 1 | bug | hunt loop | DONE 2026120611 (Codex batch 7) |
| r16 B01-B03 | 1 | bug | hunt loop | DONE 2026120616 (Codex batch 10) |
| r17 B01 stale guest pet card says success | 1 | bug | hunt loop | DONE 2026120610 (Codex batch 6) |
| r17 A02, A03, B02, B03 | 1 | bug | hunt loop | A02, B02, B03 DONE 2026120616 (Codex batch 10); A03 OPEN: Codex's split of the flower stands (118.8k -> 86.4k triangles in the window view) adds pieces 10 -> 16 and fails kit E1 (more than +10% needs the owner's OK): undone; owner's call |
| r18 B01 two ceiling lamps at one spot | 1 | bug | hunt loop | DONE 2026120610 (Codex batch 6) |
| r18 B02 guest stays seated when the host puts the sofa away | 1 | bug | hunt loop | DONE 2026120608 (Codex batch 4) |
| r18 B03 lamb walks through the combine | 1 | bug | hunt loop | DONE 2026120606: r18 B03 redo on the shared clock (Codex batch 2) |
| r20 C01 tapping bare Mafia table felt casts a vote | 2 | bug | main chat (Mafia/darts branch) | OPEN |
| r21 C02 one tap on the Mafia stop icon ends the match, no confirm | 2 | bug | main chat (Mafia/darts branch) | OPEN |
| r20 B02 watcher sees the darts player sitting in midair | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r19 C02 two library shelves near the entrance can't be read | 1 | bug | hunt loop | DONE 2026120612 (Codex batch 8) |
| r19 B01 toy train cars overlap on bends, r19 B02 Hard obby flag at eye height | 1 | bug | hunt loop | B01 DONE 2026120616 (Codex batch 10), B02 DONE 2026120611 |
| r19 A01 Library 21.9k triangles facing the exit, r20 A01 farm ~25k triangles off-screen | 1 | lag/leak | hunt loop | r19 A01 DONE 2026120618; r20 A01 SENT batch 14 |
| r20 B01 teacher floats for watchers, B03 wrong horse coat for watchers, B04 vet dog on floor for watchers, B05 pizza box missing for watchers | 1 | bug | hunt loop | PART DONE 2026120605: B03 horse coat fixed (Codex batch 1); B01, B04, B05 DONE 2026120606 (batch 2) |
| r21 B01 swing/slide riders stand still for watchers, B02 salon customer invisible for watchers, B03 floating on apartment stairs for watchers | 1 | bug | hunt loop | DONE 2026120606: r21 B01/B02/B03 (Codex batch 2) |
| r22 C04 tied Mafia night picks favour the earlier seat, no explanation | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r22 C01 claw Play button on at the daily cap (no coins taken, toast says empty) | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): claw Play off at the daily cap |
| r22 C02 Pet a friend's pet through the Pet Shop floors | 1 | bug | hunt loop | DONE 2026120604 (same storey only) |
| r22 B01 claw idle for watchers, B04 ducks feed only for the feeder, B03 shoes in the Duck Dock deck for watchers | 1 | bug | hunt loop | DONE 2026120606: r22 B01/B04/B03 (Codex batch 2) |
| r18 A02 fade edges still draw while opaque | 1 | lag/leak | hunt loop | DONE 2026120623 (Codex batch 15: no world draw under a fully opaque fade) |
| r23 A01 Market draws all 31.8k shelf triangles facing the door | 1 (lag) | bug | hunt loop | DONE 2026120619 (batch 12: bake clip, no new pieces) |
| r23 A02 town distant scenery 73k tris mostly off-screen | 1 (lag) | bug | hunt loop | DONE (batch 15: already culled by the draw range; tighter span saved 0 more) |
| r23 B04 Christmas Square gifts walk-through | 1 | bug | hunt loop | DONE 2026120605 (Codex fix worker batch 1, reviewed): presents solid |
| r23 B05 sidestep seen by friends as a forward walk; B06 sprint seen with walk step rate | 1 | bug | hunt loop | DONE 2026120611 (Codex batch 7) |
| r24 A01 shoreline 20k tris mostly off-screen at the camp, r24 A02 Pet Shop shell 33.9k off-screen | 1 (lag) | bug | hunt loop | r24 A02 DONE 2026120619 (batch 12); r24 A01 DONE 2026120622 (batch 14) |
| r23 A01 Market, r23 A02 far scenery | 1 (lag) | bug | hunt loop | OPEN |
| r23 B04 gifts, B05 sidestep, B06 sprint (watcher view) | 1 | bug | hunt loop | B04 DONE 2026120618 (batch 11: friends kept outside the Christmas gifts); B05/B06 DONE (batch 12 recheck: already fixed) |
| r25 C01 bus timetable misses a 4th (Welcome Bus) day | 2 | bug | hunt loop | DONE 2026120605 (whole week listed) |
| r25 C02 Driver Dot says the free return ends 12:00 | 2 | bug | hunt loop | DONE 2026120605 (says the real time) |
| r25 C03 Chef's Ciao! card opens over a dance | 2 | bug | hunt loop | DONE 2026120605 (waits until the dance and its score screen are over) |
| r25 recheck r24 B02: friend's stars blank once (their result came after 1.2 s) | 1 | bug | hunt loop | DONE 2026120606: r25 B02 late stars (Codex batch 2) |
| r25 recheck r24 B01: duet note now under the banner (Codex expected it by the buttons) | 1 | bug | hunt loop | DONE 2026120606: duet note fixed to the bottom under the buttons |
| r25 B01 a walking horse passes through jump rails | 1 | bug | hunt loop | DONE 2026120606: rails block walking horses (Codex batch 2) |
| r25 A01 school classroom furniture drawn when out of view | 1 | lag | hunt loop | DONE 2026120618 (batch 11: bake clip draw range) |
| r25 A02 336 duplicate triangles in the jump props | 1 | lag | hunt loop | DONE 2026120606: duplicates removed (Codex batch 2) |
| r25 A03 jump field facing town 1.04M triangles | 2 | lag | hunt loop | DONE 2026120619+ (Codex batch 13, taken 6 Dec ~17:40 Vilnius): 1.046M -> 1.039M (the rest is in view) |
| r24 lag far trees + r22 C02 pet same storey + r25 C01-C03 + Codex batch 1: picture verify | - | verify | Codex | OPEN |
| r20 B01 teacher floats, B04 vet dog on the floor, B05 pizza box missing (watcher views) | 1 | bug | hunt loop | DONE 2026120606 (Codex batch 2) |
| r26 B04 Mafia ghost sees "Vote time!" without vote controls | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r26 A01 two 168 m town batches ~20.6k tris off-screen (Market Street, Friends Lane) | 1 (lag) | lag | hunt loop | OPEN (splitting adds pieces: kit E1/N40, owner's OK like the Market) |
| r26 C01, B01, B02, B03 + r24 B01 + Codex batch 2: picture verify | - | verify | Codex | DONE: round 27 rechecks pass, except r26 C01 iPad Calendar badge (row below) |
| Codex batch 3 (sent 6 Dec ~04:30): r2 B01, r2 A01, r3 B01, r3 A01, r3 A02, r5 A01-A03, r6 A01, r8 A01, r12 B01, r13 B01 | - | fix | Codex fix worker | DONE: 11 of 12 taken (stamp 2026120607), r13 B01 not taken (save size) |
| r26 C01 (rest) iPad Calendar home-tile badge stays when the grid opened just before 20:00 and the Pet Show closes | 1 | bug | hunt loop | DONE 2026120610 (Codex batch 6) |
| r27 C01 two friends book the same vet time at once | 2 | bug | hunt loop | DONE (stamp 2026120607): the smaller player id keeps it on both screens, the other is told and picks again |
| r27 B01 guest stays seated in midair when the host moves the sofa | 1 | bug | Codex fix worker | DONE 2026120608 (Codex batch 4) |
| r27 B02 friends do not see the cow/hen/pig feeding | 1 | bug | Codex fix worker | DONE 2026120608 (Codex batch 4: cows, pigs, hens on the shared clock) |
| r27 A01 vet lobby/upstairs furniture 11.5k/7.2k tris off-screen facing the exit | 1 (lag) | lag | hunt loop | DONE 2026120619 (batch 12: bake clip, no new pieces) |
| r27 A02 Café/Bakery/Ice Cream furniture 4.5-11.7k tris off-screen facing the exit | 1 (lag) | lag | hunt loop | DONE 2026120619 (batch 12: bake clip, no new pieces) |
| r27 lag: pet yard splash tub 273k tris, farm stables yard 327k tris in view | 2 (lag) | lag | hunt loop | OPEN (asked Codex round 28 for the top meshes there) |
| Codex batch 4 (sent 6 Dec ~05:20 Vilnius): r27 B01+r18 B02, r27 B02, r2 A02, r3 A05, r4 A01, r7 A02, r8 A02, r9 A01, r9 A02, r10 A01, r10 A02, r11 A01 | - | fix | Codex fix worker | DONE 2026120608: 9 commits taken (r2 A02, r9 A01, r9 A02 were already done in batch 3) |
| Codex batch 3 + r27 C01: picture verify | - | verify | Codex | OPEN (round 28 VERIFY) |
| Codex batch 5 (sent 6 Dec ~06:25 Vilnius, on top of 5f1c5ac): r12 A01, r11 A02, r11 A03, r14 C05, r12 B02, r1 B01, r1 B03, r2 B03, r6 B04, r7 B01, r7 C03, r8 B01 | - | fix | Codex fix worker | DONE 2026120609 (9650d2d, all 12 taken) |
| Codex batch 6 (sent 6 Dec ~07:25 Vilnius, on top of 9650d2d): r3 C01, r14 C02, r4 C05, r11 C04, r2 B04, r2 B05, r10 C04, r17 B01, r18 B01, r28 C02, r28 B03, r26 C01 rest | - | fix | Codex fix worker | DONE 2026120610: 9 taken; r4 C05, r11 C04 already fixed; r10 C04 design choice (one action per horse), stays OPEN for the owner |
| Codex batch 4+5 + r28 C01: picture verify | - | verify | Codex | OPEN (round 29 VERIFY) |
| r28 C01 a friend walking in front hides a photo client, still 5 stars; friend's badge in the photo | 2 | bug | hunt loop | DONE 2026120608 (verify in round 29) |
| r28 C02 party hat tip cut at the top of a Jump, still 5 stars | 1 | bug | hunt loop | DONE 2026120610 (Codex batch 6) |
| r28 B03 watchers see the pizza box float in front of the chest, hands below it | 1 | bug | hunt loop | DONE 2026120610 (Codex batch 6) |
| r28 B02 watchers lose the salon customer as soon as she stands (no walk out) | 1 | bug | hunt loop | DONE 2026120611 (Codex batch 7) |
| r28 B01 beach sandcastle stages not shared (friend walks through it) | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9)
| r28 A01 Toy Store 16.1k / Salon 3.6k fixture triangles off-screen facing the exit | 1 (lag) | lag | hunt loop | OPEN (splitting adds pieces: kit E1/N40, owner's OK like the Market) |
| r28 A02 salon wish portrait not freed | 1 | lag/leak | hunt loop | DONE 2026120608 (= r10 A02, Codex batch 4; round 28 played the build before it) |
| r26 C01 (rest) iPad Calendar tile badge, r3 B01 (rest) Dress up card still clips the pet head close up (round 28 recheck) | 1 | bug | hunt loop | r3 B01 rest DONE 2026120618 (batch 11: lens shift frames the pet head beside the card); r26 C01 rest OPEN (batch 12) |
| Codex batch 6 + r29 C01/C02/A01: picture verify | - | verify | Codex | DONE (round 30: all pass; r2 B04 post moved but a tree still blocks, see r30 B01) |
| r29 C01 two friends boarding at once get the same bus seat | 2 | bug | hunt loop | DONE 2026120610 (bigger id moves to a free seat, `busTick`) |
| r29 C02 two friends picking pets a few seconds apart get two separate Pet Shows | 2 | bug | hunt loop | DONE 2026120610 (later host joins the earlier show, `psmTick`) |
| r29 A01 shared Pet Show stage pets: name textures not freed | 1 | leak | hunt loop | DONE 2026120610 (`mpFreeAv` in `psEnd`) |
| r29 B01 Tree Park logs: player stands 12-32 cm above the round log near its sides | 1 | bug | hunt loop | DONE 2026120611 (Codex batch 7) |
| Codex batch 7 (sent 6 Dec ~08:20 Vilnius): r29 B01, r16 C03, r19 B02, r5 B02, r11 B02, r10 C06, r23 B05, r23 B06, r28 B02, r7 B05, r1 B02 | - | fix | Codex fix worker | DONE 2026120611: 10 taken (a8d392f); r10 C06 skipped (no bytes left) |
| Codex batch 7 + r30 A02: picture verify | - | verify | Codex | OPEN (round 31 VERIFY) |
| r30 C01 Mafia body tap on someone who can't be picked picks a different person | 2 | bug | main chat (Mafia/darts branch) | OPEN |
| r30 A02 a friend's planting/picking rebuilt their whole house (also while you are indoors) | 2 | lag | hunt loop | DONE 2026120611 (crops in their own group, `laneCrops`) |
| r30 B01 Tree Park Easy/Medium finish: support tree blocks the straight-ahead view | 1 | bug | hunt loop | DONE 2026120612 (Codex batch 8) |
| r30 B02 shared Pet Show: town rival named differently on two screens when you own a pet with its default name | 1 | bug | hunt loop | DONE 2026120612 (Codex batch 8) |
| r30 B03 parasol placed under a chandelier goes into it (the other order is blocked) | 1 | bug | hunt loop | DONE 2026120612 (Codex batch 8) |
| r30 B04 sideways iPhone: after the bus moves you to another seat, the camera still faces the old window | 1 | bug | hunt loop | DONE 2026120612 (Codex batch 8) |
| r30 A01 Christmas tree bulb materials not freed at New Year | 1 | leak | hunt loop | DONE 2026120612 (Codex batch 8) |
| Joined file size limit | - | size | owner | DONE: owner raised it to 5.0 MB (6 Dec, kit v7 a573a84f); hunt-fixes 3,101,090 bytes at stamp 2026120613 |
| Codex batch 8 + r31 C01/B01: picture verify | - | verify | Codex | OPEN (round 32 VERIFY) |
| r31 C01 two friends tap the same Back Bar stool at once and both sit | 2 | bug | hunt loop | DONE 2026120612 (any seat: the bigger player id stands up, `mpTick`) |
| r31 B01 host's overlapping rugs flicker after an earlier rug is put away | 2 | bug | hunt loop | DONE 2026120612 (rug levels re-set on remove, `removeHomeItem`) |
| r31 A01 club darts lane: ~18k club triangles off-screen | 1 (lag) | lag | hunt loop | OPEN (splitting adds pieces: kit E1/N40, owner's OK like the Market) |
| r31 B02 friend's zip-line grip has no links to the cable | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9) |
| r31 B03 beach tennis: watcher sees no racket, ball or coach | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9) |
| r31 B04 Back Bar: friend doesn't see Tony serve | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9) |
| r31 B05 friend sinks into the high bar stool | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9) |
| r31 B06 beach surf: foam stripe detached from the water | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9) |
| r31 Mafia ghost sees "Vote time!" (r26 B04 again) | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r32 C02 camp tent gone for a sleeping guest when the builder leaves | 2 | bug | hunt loop | DONE 2026120614 |
| r32 C03 third camper in the same berth | 2 | bug | hunt loop | DONE 2026120614 |
| r32 C04 door 31 blocked for a pizza carrier going elsewhere | 2 | bug | hunt loop | DONE 2026120614 |
| r32 C01 fire pole: success message, nothing moves | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9) |
| r32 B01 fire engine cab: no front windshield | 1 | bug | hunt loop | DONE 2026120615 (Codex batch 9) |
| r32 A01 Toy Store 16.1k triangles off-screen facing the door (= r28 A01) | 1 (lag) | lag | hunt loop | OPEN (splitting adds pieces: kit E1/N40, owner's OK like the Market) |
| r31 C01/B01 fixes: picture verify on 2026120612+ (round 32 tested an older build) | - | verify | Codex | DONE (round 33: all PASS)
| r32 C02/C03/C04 fixes: verify | - | verify | Codex | DONE (round 33: all PASS)
| Lag cut this pass: none (time went to the 3 grade-2 fixes and the merged kit run) | - | lag | hunt loop | replaced by the row below
| r33 C01 Darts 2: two friends press Play darts at once, both play the left board | 2 | bug | main chat (Mafia/darts branch) | OPEN |
| r33 B02 darts gallery shows the last player's darts under the new name; Again keeps old hits | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r33 B03 Mafia sheep stars come back from the last match on the first tap | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r26 B04 Mafia ghost sees "Vote time!" (r33: partial, the subtitle says watch) | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r22 C04 tied Mafia night picks (r33: still reproduces on Mafia v3) | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r33 C02 two campers pick the same tent berth at the same moment | 2 | bug | hunt loop | DONE 2026120615 (`mpTick`: the bigger id moves to the free berth or hears "tent is full") |
| r33 B01 bakery bread display: rolls hidden inside the brown slab | 1 | bug | hunt loop | DONE 2026120616 (Codex batch 10) |
| r33 A01 Market 31.8k shelf triangles off-screen facing the exit (= r23 A01; Café 12.1k, Bakery 5.9k, Ice Cream 4.5k) | 1 (lag) | lag | hunt loop | OPEN (splitting adds pieces: kit E1/N40, owner's OK like the Market) |
| r33 C02 fix: verify (two campers at once) + Codex batch 9 pictures on 2026120615 | - | verify | Codex | OPEN (round 34 VERIFY) |
| Lag cut 6 Dec ~12:20 pass: none (the kit was running; a lag measure next to it breaks its timing lines) | - | lag | hunt loop | OPEN |
| r34 C01 vet picker stale after a friend books; r34 C02 cancel during a check-up | 2 | bug | hunt loop | DONE 2026120617 |
| r34 A01 Tree Park: 33.4k farm instance triangles off-screen (9 draws) | 1 (lag) | lag | hunt loop | DONE 2026120623 (Codex batch 15: farm instance bounds, e.g. Tree Park entrance 100.5k -> 67.1k) (splitting adds pieces: kit E1/N40, owner's OK like the Market) |
| r34 B01 Clothes Shop pink folded item hidden by the west wall; r34 B02 library visitors greet with shop lines | 1 | bug | Codex fix worker | DONE 2026120618 (batch 11) |
| r34 owner's stairs item: home, vet, apartment stair tops still face a wall before the next floor shows (Pet Shop OK) | 2 | bug | hunt loop | MAIN CHAT (claude/play-3, owner 14:46: stairs, flats/house/vet): Codex batch 13's own stairs fix was taken, then UNDONE the same pass so the two fixes do not clash; the hunt only reports stairs now |
| Lag cut 6 Dec ~14:20 pass: none (the only big costs left need more pieces: owner's OK) | - | lag | hunt loop | OPEN |
| Codex batch 12 (sent 6 Dec ~15:20 Vilnius): the bake clip draw-range trick (no new pieces) on the lag rows that waited for more pieces (Market, Café/Bakery/Ice Cream, vet, Toy Store/Salon, club darts lane, Pet Shop shell, town batches) + r23 B05/B06 + r26 C01 rest | - | fix | Codex fix worker | OPEN (batch 12) |
| Codex batch 11 pictures (lens shift on Dress up, clip draw range in library/classrooms): verify in a hunt round | - | verify | Codex | OPEN (round 36 VERIFY) |
| r35 C01 walk-in vet check-up: booking another time on the phone frees the walk-in slot for a friend | 2 | bug | hunt loop | DONE 2026120619 (phone shows the running check-up, no picker; `ACT.vetbk` refuses during a check-up) |
| r35 B01 a friend in the classroom aisle hides the pupil the teacher must tap | 2 | bug | hunt loop | DONE 2026120619 (`tcCut` hides friends in the room and their pets) |
| r35 B02 friend sees the teacher's dog floating 0.85 m up during class | 1 | bug | hunt loop | DONE 2026120619+ (Codex batch 13, taken 6 Dec ~17:40 Vilnius) (`mpPetsTick` hides a teacher's pets during class) |
| r35 B03 loose sheets sunk into the classroom desks | 1 | bug | hunt loop | DONE 2026120619+ (Codex batch 13, taken 6 Dec ~17:40 Vilnius) |
| r35 B04 Mafia rematch lobby shows the old game's chat | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r24 A02 Pet Shop shell, r28/r32 A01 Toy Store/Salon, r31 A01 club darts lane (lag) | 1 (lag) | lag | hunt loop | DONE 2026120619 (batch 12) |

| r36 B01 sideways iPhone claw: the aim card covers all 14 capsules at Stop and Drop | 2 | bug | hunt loop | DONE 2026120619+ (6 Dec ~17:30): compact aim card (`psc aim`, like the Pet Show) and the camera looks lower on short sideways screens; measured 14/14 under the card -> 0/14 (card top 233 px, capsules 184-210 px); iPad unchanged; round 37 VERIFY |
| r36 B02 a friend in the Toy Store aisle hides the claw tray | 2 | bug | hunt loop | DONE 2026120619+: `clawCut` hides friends in the Toy Store and their pets from your claw view (like the classroom); round 37 VERIFY |
| r36 C01 claw: no way out once a paid try starts | 1 | bug | hunt loop | DONE 2026120622 (batch 14) |
| r36 B03 fire engine front tyre outline breaks | 1 | bug | hunt loop | DONE 2026120622 (batch 14) |
| r36 B04 friend sees the rider's thighs inside the horse | 1 | bug | hunt loop | DONE 2026120622 (batch 14) |
| r36 A01 Fire Station 2.7k / Pizzeria 3.8k prop triangles off-screen | 1 (lag) | lag | hunt loop | DONE 2026120622 (batch 14) |
| Batch 13 stair view: possible hitch on each climb | - | lag | hunt loop | DROPPED: batch 13 stairs undone (main chat builds the stairs) |
| Stamp: the hunt stays at 2026120619 (the main chat uses 20+; 19 is still bigger than main's 15, so players update when #97 is merged) | - | process | hunt loop | NOTE || r37 C03 pizza shift-end call (`dlAfter` -> `dlShut`) covers the darts aim; next tap stays in the sway phase | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r37 B01 obby pet mid-air for watchers, r37 B02 Easy sign across the view, r34 A01 farm bounds, r18 A02, r23 A02 | 1 | bug/lag | Codex batch 15 | DONE 2026120623 (Codex batch 15, all four; r23 A02 no change needed) |
| Codex batch 14 stairs commit 7cb235d6 (landing clip materials reused) | - | stairs | main chat (claude/play-3) | NOT TAKEN: main chat owns stairs |

| r38 C01 two walk-ins in one vet slot both get an exam and both pay | 2 | bug | hunt loop | DONE 2026120623 (`vetStep`: smaller id keeps Dr. Rūta, the other stops before paying) |
| r38 C02 Flower house card: a plant placed before does not count (card text does not say so) | 1 | text | hunt loop | DONE 2026120624 (step reads 'Put 2 new flowers or plants in your house') |
| r38 B01 Bakery pastries hover ~40 mm over the case | 1 | scuff | hunt loop | DONE 2026120624 (donuts y .92 -> .885, buns .93 -> .913, cupcakes 1 cm lower: all touch the case floor at .85) |
| r38 B02 Bakery/Ice Cream glass case: dark ink band from the outline hull | 1 | scuff | hunt loop | DONE 2026120624 (`glassCase`: no outline on the see-through glass; picture check in round 40 VERIFY) |
| r38 B03 Vet (both floors) and Salon ceilings unlit, glow white at night (owner checklist item 1) | 1 | scuff | hunt loop | NO CHANGE 2026120624: shop rooms keep their daytime light at night (lights on, `applySky` indoor branch); only homes and rooms with lamps dim, ceiling included. A dark ceiling over a fully lit vet would look wrong. Owner: say if shops should get darker at night |
| r38 A01 Clothes Shop mannequin flower crown 9.2k tris | 1 (lag) | lag | hunt loop | OPEN: the crown is the players' own hat model; fewer petals shows close up (Codex), so it needs a far/near version (LOD), not a plain cut |
| r38 B04 Mafia Detective notes repeat the same check line | 1 | bug | main chat (Mafia/darts branch) | OPEN |
| r38 stairs: home 2-6, vet 2, apartments 2-3, friend's house 2-3 still show a wall at the top (Pet Shop ramps fine) | 2 | stairs | main chat (claude/play-3) | OPEN |
| r39 (early notes) Pet Shop ducks, Mafia swipe, fade frame | 1-2 | various | hunt loop / main chat | DONE: read in round-39.md, rows below |
| r39 C01 vet walk-in stops at 13:00 when a friend booked 13:00 | 2 | bug | hunt loop | DONE 2026120625 (walk-in keeps the slot it started in: `VX.vd/vh`) |
| r39 B03 Pet Shop ducks swim through the bridge deck | 1 | scuff | hunt loop | DONE 2026120625 (one duck each side of the bridge: pen `lanes`) |
| r39 C02 Mafia: a look-around swipe that starts on a body casts a vote at once (`mfTapScene` on pointerdown) | 2 | bug | main chat (Mafia) | OPEN |
| r39 C03 classroom: a tap ~106 px from a goofing pupil still stops it | 1 | design | hunt loop | NO CHANGE: the wide tap ring is on purpose (small fingers, kids); a tap right on another child already wins (r6 C02) |
| r39 B01 a friend in the classroom sees the teacher facing empty desks | 1 | new feature | owner's call | OPEN (needs a watcher's copy of the class or a "lesson on" sign: a new feature) |
| r39 B02 Pet Shop top ceiling stays bright at night (unlit plane) | 1 | scuff | owner's call | NO CHANGE, same as r38 B03: shops keep daytime light at night; say if shops should darken at night |
| r39 A01 lower-floor pen animals drawn behind the solid storey (2.2-2.6k tris) | 1 (lag) | lag | hunt loop | OPEN (needs a line-of-sight test per floor wing: the atrium shows them) |
| r40 C01 a knock is accepted after the visitor went home: the host's late "Come in!" pulls them into the host's house | 2 | bug | hunt loop | DONE 2026120626 (`visTick`: knock off when you leave the lane or walk 8 m from the door; `hostSeeKnock`: the host's card closes) |
| r40 B01 two bus riders step off onto one spot (park and beach) | 1 | scuff | hunt loop | DONE 2026120626 (`busArrive`: each seat has its own spot, `BUS.ride.k`) |
| r40 B02 Market freezer scoops sunk in the blue top | 1 | scuff | hunt loop | DONE 2026120626 (scoops at 1.07, on the top) |
| r40 A01 a friend moving one item rebuilds all the guest's furniture (`visFill`) | 1 (lag) | lag | hunt loop | OPEN (keep unchanged pieces by row key; needs a two-player test of seats, lamps and collisions) |
| r41 C01 two pupils mount the one lesson horse; Stan charges a pupil while the horse is taken | 2 | bug | hunt loop | DONE 2026120627 (`farmTargets`: no Get on while a friend rides it; `farmActLesson`: no charge then; `farmExtra`: two at once, the bigger id gets off with a lesson message, the paid lesson stays free) |
| r41 B01 café cake case dark outline band | 1 | scuff | hunt loop | DONE 2026120627 (`buildCafe` glass `ol:false`, like `glassCase`) |
| r41 B03 Clothes Shop green mannequin inside Ms. Stitch | 1 | scuff | hunt loop | DONE 2026120627 (mannequin moved (3.2,0.9) -> (2.0,-0.7)) |
| r41 B02 a friend does not see the horse eat from your hand (`farmHandFeed` sets a local `h.act` only) | 1 | scuff | hunt loop | OPEN (needs a new presence field like `ff`; two-player test) |
| r41 lag: buildSky far trees + hills batch 25k tris in park views; also farm static instances (189 x 52 tris) | 1 (lag) | lag | hunt loop | hills DONE 2026120627 (-9,072); far trees OPEN |
| r42 B01 far hills snow darker after the half-hill cut | 2 | scuff (my regression) | hunt loop | DONE 2026120628 (`snowLow`: weights from the whole ball's bottom) |
| r42 C01 saved two-room Designer order stuck in Room 1 while decorating | 2 | bug | hunt loop | DONE 2026120628 (bar button Room 2 ➡️ / ⬅️ Room 1) |
| r42 A01 Apartments by the park floor 1: 148 draws, batching opaque fittings -> 106 (same tris, same pixels) | 1 (lag) | lag | hunt loop | OPEN (batch in `buildAptFloor`; check the stair camera too) |
| r42 B02 Pizzeria oven mouth plate stands off the dome at the sides | 1 | scuff | hunt loop | OPEN (`buildPizzeria`: seat the rim into the dome) |
| r42 B03 Toy Store claw: a watcher sees the capsule lifted from an empty spot of its own tray | 1 | scuff | hunt loop | DONE 2026120642 (`clawWatch`: the watcher's nearest tray capsule (same colour first) is taken out while the friend's capsule is in the claw; back on a slip; on a win it leaves and the tray refills to 14). Two-player picture check: Codex round 56 VERIFY |
| r43 C01 Duck Dock: a close feed takes the bread but some ducks keep their old far goal | 1 | bug | hunt loop | DONE 2026120629 (`duckFeedAt`: every spot checked with `duckGo`; no way there: the duck stops and looks) |
| r43 B01 Tree Park zip line: the view jumps ~1 m forward at the landing | 1 | scuff | hunt loop | DONE 2026120629 (`tpZip`: you land where the cable ends, on the pad) |
| r43 B02 own home: toy train track goes into the back wall | 1 | scuff | hunt loop | DONE 2026120629 (toy train depth 0.8 -> 1.04 m, the loop's real size) |
| r43 A01 Pet Shop fixtures drawn when off screen | 1 (lag) | lag | hunt loop | DONE 2026120629 (`bake(pr,...,clip 1)`; floor-by-floor hiding still OPEN) |
| r44 C01 Pet Show watcher can't leave | 2 | not working | hunt loop | DONE 2026120630 (🚪 Leave) |
| r44 B01 Pet Show card hides the pet on a sideways iPhone | 2 | scuff | hunt loop | DONE 2026120630 (card at the right; verify in round 45) |
| r44 C02 no-pet friend can't watch after declining | 1 | not working | hunt loop | DONE 2026120630 |
| r44 C03 invisible Halloween lamp blockers all year | 1 | not working | hunt loop | DONE 2026120630 |
| r44 toy train saved at the old spot stays 6 cm in the wall | 1 | scuff | hunt loop | OPEN (old saves keep their spot; a load-time nudge would move a player's furniture: leave unless the owner wants it) |
| r44 lag: Flower Shop fixture batches 47k tris, Flower Corner far scenery 2x20k, park station/fountain instances | 1 (lag) | lag | hunt loop | OPEN (needs before/after pixel pairs; kit was running) |
| r45 VERIFY: r44 C01 Leave, B01 sideways show cards, C02 no-pet watch, C03 lamp blockers | - | verify | Codex | DONE (all PASS in round 45) |
| r45 B01 friend's pet doesn't show its yard play (agility course, splash tub): stays on the owner's trail | 1 | scuff (multiplayer) | hunt loop | OPEN (design question: each player sees their OWN yard gear at the same spot, so a shared pose could play over empty grass or other gear; needs a choice: share the pose only when the watcher has the same gear there, or hide the friend's pet while it plays) |
| r45 B02 friend's dog in midair over the Pet Shop atrium | 1 | scuff | hunt loop | DONE 2026120631 (`mpPetsTick`: a friend's pet in the Pet Shop never steps where `psSupport` finds no floor of that storey; verify in round 46) |
| r45 A01 riding trail far woods: facing town = 884k triangles, 646 draws (away: 19k) | 2 (lag) | lag | hunt loop | OPEN (same family as the Duck Dock / Tree Park town-view rows: needs a far town version; fog ends at 270 m, town is ~250 m away, so no cheap cull) |
| r46 VERIFY: r45 B02 friend's pet over the atrium | - | verify | Codex | DONE (PASS in round 46: 0 of 30,618 samples over the opening) |
| r46 B01 friend's pets lift to stair height while still on the Pet Shop landing | 2 | scuff (multiplayer) | hunt loop | DONE 2026120632 (`mpPetsTick`: each pet keeps its own height `q.cy` from `psSupport`; verify in round 47) |
| r46 C01 your own pet stays a floor up when you stand right below it | 2 | not working | hunt loop | DONE 2026120632 (`psPet`: a whole floor apart (>2.5 m) counts even within 2.5 m sideways; verify in round 47) |
| r46 C02 friend's pet stuck across the Pet Shop opening after Friends Go | 1 | not working (multiplayer) | hunt loop | DONE 2026120632 (`mpPetsTick`: 2.5 s away from its trail spot or a floor away -> placed at its spot or by the owner; verify in round 47) |
| r46 B02 feet sunk into the beach return boardwalk | 1 | scuff | hunt loop | DONE 2026120632 (`brAt` +7.5 cm on the boardwalk x -30..-19, z -1..1; verify in round 47) |
| r46 lag: School approach on a sideways phone 138,795 tris (farm static 19.6k + 189 farm instances, town batch 0 pieces, far hills) | 1 (lag) | lag | hunt loop | OPEN (all already baked or instanced; the farm is behind the school: needs a cull test with pixel pairs; no cut this pass, kit was running) |
| r47 VERIFY: r46 B01 stairs heights, C02 Friends Go, B02 beach boardwalk | - | verify | Codex | DONE (PASS in round 47); r46 C01 partial -> r47 C01 |
| r47 C01 your dog's Pet Shop recovery can land in the stair hole and stay stuck | 2 | not working | hunt loop | DONE 2026120633 (`psPet`: after `nearMe` the spot must have floor at your height in `psSupport`, else 16 spots round you, else your own spot; verify in round 48) |
| r47 B01 your dog's recovery can land over the open middle beside the upper rail | 2 | scuff | hunt loop | DONE 2026120633 (same check as C01; verify in round 48) |
| r47 B02 feet 13 cm up on the Duck Dock approach before the first plank | 1 | scuff | hunt loop | DONE 2026120633 (`LAKEW` strip keeps its 1.2 m lead-in for walking, `brAt` height only from `h0`; verify in round 48) |
| r47 B03 a friend's bunny jumps 3-6 m when its owner pauses on the Pet Shop floor 2 west landing (the 2.5 s friend-pet recovery fires) | 1 | scuff (multiplayer) | hunt loop | OPEN (Codex: follow the trail round the rail on ordinary floor changes, hard reset only for Friends Go; needs care in `mpPetsTick`) |
| r47 apartment stairs: climb to floors 2 and 3 still fills the view with the stairwell wall before the fade | 2 | stairs | main chat | OPEN (stairs belong to the main chat) |
| r47 Mafia (3 games, 19/19 body taps hit) | - | Mafia | main chat | no new finds |
| r48 C01 two vet check-ups at once when one starts just before the hour and the other just after (different time slots) | 2 | multiplayer | hunt loop | DONE 2026120634 (presence `vx` = start time; `vetStart` waits while a friend's check-up runs, `vetStep` keeps the earlier one; verify in round 49) |
| r48 C02 an open Vet app still says "seeing your pets now" and shows old coins after the check-up | 1 | UI | hunt loop | DONE 2026120634 (`vetEnd` re-draws the open Vet app; verify in round 49) |
| r48 C03 School after 21:00: arrival says start the lesson, the desk then says closed | 1 | text | hunt loop | DONE 2026120635 (`enterClass` says School is closed after hours) |
| r48 B01 a friend watching the vet sees the pet on the table but Dr. Rūta idle (and in the bear room at her small-pet spot) | 1 | multiplayer look | hunt loop | OPEN (needs the exam phase in presence) |
| r48 Mafia (2 games, 16/16 body taps hit) | - | Mafia | main chat | no new finds |
| r48 lag: Tree Park logs from below 616k tris / playground slide 603k (town batches seen from inside the park) | 1 | lag | hunt loop | OPEN |
| r49 B01 apartment pizza recipient stands 8-12 cm above the doorstep during the handoff (`startCut`/`cutUpdate` root height) | 1 | look | hunt loop | OPEN |
| r49 stairs tops (home 2-6, vet 2: window and Upstairs sign fill the view; apartments 2-3: shaft wall) | 2 | look | main chat | OPEN (claude/play-3) |
| r50 B01 two friends race for one bus seat: both step off at the same spot (`busTick` re-seat kept the old `R.k`) | 1 | multiplayer look | hunt loop | DONE 2026120636 (`R.k` set to the new seat) |
| r50 C01 Toy Store claw Try again / Play again live after 23:00, the tap then says closed | 1 | UI | hunt loop | DONE 2026120636 (`clawResult` disables it when the store is shut and shows when it opens) |
| r50 B02 Toy Store castle turrets overhang their white stand | 1 | look | hunt loop | DONE 2026120636 (castle on the stand at 0.88 size) |
| r50 A01 Mafia sleep screen: the hidden table is still drawn (29k-72k tris, 133-523 draws per frame) | 2 | lag | main chat | OPEN (Mafia: Codex suggests skipping the scene draw while the lids are fully shut) |
| r50 B03 Mafia sheep tip covers the night status line on a sideways iPhone | 1 | Mafia UI | main chat | OPEN |
| r50 lag: Market Street Walk 454k tris / Bus Cabin Park 441k (town batches) | 1 | lag | hunt loop | OPEN |
| r50 stairs tops (same as r49) | 2 | look | main chat | OPEN (claude/play-3) |
| r51 B02 farm: the standing "Milk a cow" prompt gives milk with the nearest cow 7 m away (avatar stays standing, far cow plays the standing clip) | 1 | look | hunt loop | DONE 2026120638 (`farmMilk`: only a cow within 3.5 m plays along and "You milked a cow!"; else "You took the fresh pail of milk!") |
| r51 lag: Trail Far Wood 882k tris (town batches seen from the trail, same as r45 A01) | 1 | lag | hunt loop | OPEN |
| r51 stairs tops (same as r49/r50) | 2 | look | main chat | OPEN (claude/play-3) |
| r53 C01 vet: a booked player is told "go upstairs" while a friend's exam runs over | 1 | not working | hunt loop | DONE 2026120640 (`vetDesk`: booked + `vetPeerExam()` -> "Dr. Rūta is with ...'s pet; your time is kept") |
| r53 C02 Adopt name: caret jumps to the end at closing time | 1 | not working | hunt loop | DONE 2026120640 (`dayTick` keeps selectionStart/End/Direction around `renderAdopt`) |
| r53 A01 pizza doorstep room: floor/wall/plate materials never freed | 1 | lag | hunt loop | DONE 2026120640 (`peekRoom` + `startCut` put them in `tex`; `endCut` disposes) |
| r53 B01 a standing friend's shoe outlines dip 24-42 mm into the floor (dark tabs at the toes) | 1 | scuff | hunt loop | OPEN (`makePerson` shoes: people model = shared part, needs a whole-game picture pass) |
| r53 Mafia: 2 of 16 body taps on sideways iPhone at (700,233) picked Pip, not Big Sal | 1 | not working | main chat | OPEN (claude/mafia-v3) |
| r53 lag: Flower Shop stands 23.7k tris (+23.6k outline) in one view, 45 pots; Xmas Tree Gifts Side 479k (city 427k) | 1 | lag | hunt loop | OPEN |
| r54 C01 Adopt name: a cleared name comes back at closing time (typing gives "MiloSnowy") | 1 | not working | hunt loop | DONE 2026120641 (`dayTick` and colour pick put the typed text back after `renderAdopt`; Adopt still falls back to the suggestion when empty) |
| r54 C02 first claw card: Play stays on after 23:00 | 1 | not working | hunt loop | DONE 2026120641 (`clawOpen` checks `shopOpen('toys')`; `dayTick` updates an open card's Play) |
| r54 B01 Hair Salon waiting bench: no Sit down | 1 | scuff | hunt loop | DONE 2026120641 (`buildSalon` registers it with `benchReg`: 2 seats) |
| r54 A01 pizza doorstep lamp shade material never freed | 1 | lag | hunt loop | DONE 2026120641 (`peekRoom` puts `userData.shade` materials in `tex`) |
| r54 lag: Market Street walk 452k tris (city batch ~453k); bus cabin from the park 444k | 1 | lag | hunt loop | OPEN (town batch cut needs a picture pass) |
| r55 C01 Pet Show: after your own show today, a friend's later show offers no Just watch (stage says See you next Saturday) | 2 | not working | hunt loop | DONE 2026120705 (`openShow` checks a friend's open show before `showDone`; `psJoinCard` lists no pets once your show is done) |
| r55 C02 Adopt: a cleared name after a coat change submits the old typed name | 1 | not working | hunt loop | DONE 2026120804 (`ACT.acol` keeps the first suggestion) |
| r55 B01 farm combine exhaust floats 0.63 m over the body from side/rear | 1 | scuff | hunt loop | OPEN |
| r55 A01 Designer job: floor lamp shade material not freed on room switch | 1 | lag | hunt loop | OPEN |
| r56 C01 darts board best score resets after reload | 1 | not working | main chat (darts) | OPEN |
| r56 A01 Clothes Shop: 293 thumbnail geometries left after first open | 1 | lag | hunt loop | DONE 2026120804 (`shopModelThumb` frees its meshes after the picture, like the furniture thumb; Codex to measure in round 73/74) |
| r56 B01 Clothes Shop glasses thumbnails cut at the edge | 1 | scuff | hunt loop | OPEN |
| r57 C01 Bank calls a Market Sell-tab sale "My House" | 1 | not working | hunt loop | DONE 2026120705 (`ACT.fsell1` names it "Sold eggs" / "Sold milk"); claw win shown as "Toy Store" left as is |
| r57 B01 claw: a slipped capsule stays inside its neighbour | 1 | scuff | hunt loop | OPEN |
| r57 B02 Duck Dock sign board vanishes from the pier side | 1 | scuff | hunt loop | DONE 2026120706 (a second board on the pier side of the post) |
| r58 C04 Vet app says "50 a visit" but charges 50 per pet | 2 | not working | hunt loop | DONE 2026120705 (Vet app and sideways header say "50 a pet") |
| r58 C01 open phone: date widget weather badge stays "Sunny" in snow/rain (sideways iPhone) | 1 | not working | hunt loop | DONE 2026120705 (`phClock` swaps the `.uiwid .uiwx` badge too) |
| r58 B01 a friend crossing the zebra can show inside a stopped car on the watcher's screen | 2 | scuff | hunt loop | OPEN (cars are per-screen; needs a shared traffic rule, multiplayer: bigger job, max effort) |
| r58 C02 open phone keeps yesterday's steps after midnight | 1 | not working | hunt loop | DONE (round 59: passes on live 2026120704, no change needed) |
| r58 C03 Vet waiting benches: no Sit down | 1 | not working | hunt loop | DONE 2026120705 (`buildVet` registers both benches with `benchReg`: 2 seats each) |
| r58 A01 traffic-light bulbs: 3 new materials per light (extra draws) | 1 | lag | hunt loop | DONE 2026120705 (3 shared bulb materials `TL_BULB`; same colours; bake merges them per chunk). Draw count before/after NOT MEASURED yet (kit running) |
| r59 A01 magazine pictures leave 179-228 geometries after closing | 2 | lag | hunt loop | DONE 2026120706 (`magThumb` frees the piece and its glow clones after the shot, like `thumb`) |
| r59 C01 magazine: tapping a sofa colour you already own recolours the other sofa for 10 coins | 2 | not working | hunt loop | DONE 2026120706 (`magOwnC`: that colour's dot shows your piece of that colour) |
| r59 B01 wall mirror figure keeps the old sweater colour | 1 | scuff | hunt loop | OPEN (the figure is baked into the house shell; needs a shell rebuild after the mirror closes, or its own small mesh: UI-phone part) |
| r60 C01 third beach shell points to a "Home shop" that no longer exists | 1 | not working | hunt loop | DONE 2026120707 (`pickShell` tip: home magazine 📖 under Storage) |
| r60 B01 Pet Show stage says "See you next Saturday!" while a friend's show is open | 1 | scuff | hunt loop | DONE 2026120707 (`psTargetLabel` checks `psOpenGather` first, like `openShow`) |
| r60 B02 fire pole button label cut on iPad and sideways iPhone | 1 | scuff | hunt loop | DONE 2026120707 (label "Pretend fire-pole slide") |
| r60 lag: Library bookcases (books 12 tris each) | 1 | lag | hunt loop | OPEN (7 Dec: dropping each book's bottom and back faces saved 3.7-5.7k tris but changed the pictures: those faces cast the book shadows; undone) |
| r61 B01 Pet Show stage prompt cuts "watch" on iPad and sideways iPhone | 1 | scuff | hunt loop | DONE 2026120709 (`psTargetLabel`: "Join or watch the Pet Show") |
| r61 B02 claw machine says "empty for today" while the tray is full and a friend can play | 1 | scuff | hunt loop | DONE 2026120709 (`clawEmptyNote`/`clawEmpty` name your own 10-prize daily limit) |
| r61 B03 town pets' bows and party hats black on the Pet Show stage | 1 | scuff | hunt loop | DONE 2026120709 (`psModel` keeps the already-baked outfit parts out of the second bake) |
| r61 B04 two players at one claw cabinet: a watcher may see the other friend's claw | 1 | multiplayer | hunt loop | OPEN (needs a seat claim at the cabinet like `clawOpen`/`ACT.clawgo`; a new rule, not a one-line fix) |
| r62 C01 home decorating bar buttons ignore taps (Place/Cancel) | 3 | not working | hunt loop | DONE 2026120710 (`#bar.mgBar{pointer-events:auto}`) |
| r62 C02 magazine sofa recolour labelled "My House" in the Bank | 1 | scuff | hunt loop | DONE 2026120710 (`UIPH_ACTW` mrecol/mrecolu -> New colour) |
| r62 B01 My room plan lists only ground-floor furniture when you own a second floor | 1 | scuff | hunt loop / owner | OPEN (`magPlan` shows floor 1 only; showing the floor you stand on or a floor switch is a small design choice) |
| r63 C01 selling the last My stuff piece jumps to the magazine back cover | 1 | not working | hunt loop | DONE 2026120711 (`sellTap` stays on the last My stuff spread) |
| r63 B01 sideways iPhone quiz Favourite spot label touches Window | 1 | scuff | hunt loop | OPEN until round 64 re-check (main #108 widened the label column) |
| r67 B01 claw win on your last coins: Play again greyed with no reason | 1 | scuff | hunt loop | DONE 2026120801 (`clawResult` win branch: coins note) |
| r68 B01 My room plan legend: 12 types clip the last row, 14 types have markers 13-14 with no row | 1 | scuff | main chat (magazine) | OPEN (`magPlan` list `slice(0,12)` + fixed rows; needs a layout choice) |
| r69 B01 claw first card open overnight keeps the old 10-prizes note at 07:00 | 1 | scuff | hunt loop | DONE 2026120801 (`dayTick` -> `clawOpen(1)` quiet redraw) |
| r70 B01 School homework Answer key text 3.25:1 on mint | 1 | scuff | hunt loop | DONE 2026120802 (`.tkey` #167a45) |
| r71 C01 shared Pet Show contestant has no Leave on the countdown | 2 | not working | hunt loop | DONE 2026120803 (`psLv(1)` on `psWaitCard`, `ACT.psleave` sets `PSM.no`) |
| r71 C01 rest: Leave for a contestant once the show is on stage | 2 | design | owner | OPEN (friends would see your pet's turn end in oopsies; owner to say if a contestant may leave mid-show) |
| r72 B01 shop accent colours: white text on the selected tab / Buy button is under 4.5:1 in 10 of 12 shops (truck 3.1, pets 3.24, seeds 3.31, icecream 3.33, beach 3.35, market 3.52, bakery 3.77, flowers 3.88, pizza 4.25, clothes 4.30; only toys and cafe pass) | 1 | scuff | owner | OPEN (shop colours are the 6 Dec shop design; fixing one shop would break 'same part, same rules'. Choice: darker shade only behind white text in every shop, or keep) |
| r73 B01 guest inside a wardrobe the host placed, r73 A01 floor lamp Move/Cancel leak | 2 / 1 | bug / lag | hunt loop | DONE 2026120805 (`visFill` pushes a standing guest out; `lampFree`); Codex to verify in round 74 |
| Lag cut 8 Dec ~17:2x pass: none (the kit was running) | - | lag | hunt loop | OPEN |
| r74 C01 Escape on the paid photo result card made the booking wait again (paid twice after reload), r74 C02 sideways iPhone Messages row kept Town chat in the right pane | 2 | bug | hunt loop | DONE 2026120806 (`ACT.ptlater` ends a paid shoot as Bye; `ACT.chat` switches to Messages); Codex to verify in round 75 |
| r74 A01 Photographer auto-framing 109-273 ms per setup/background change (6 occlusion raycasts, SwiftShader host) | 2 | lag | hunt loop | DONE 9 Dec main chat (`ptOcc` cut copies near the shoot; same answers, rays 5-6x faster) |
| r74 B01 two sleepers' name badges overlap above the camp tent | 1 | scuff | hunt loop | OPEN |
| r74 B02 a friend asleep in the camp tent shows open eyes to watchers | 1 | scuff | hunt loop | OPEN |
| Lag cut 8 Dec ~18:2x pass: none (the kit was running) | - | lag | hunt loop | OPEN |
| r75 C01 rest: touch (iPad, sideways iPhone) has no Leave button during a dance practice round; Escape now works on PC (2026120807). A new HUD button is the owner's call | 1 | UI | owner | OPEN |
| Lag cut 8 Dec ~19:2x pass: none (the kit was running) | - | lag | hunt loop | OPEN |
| r77 B01 friend's pet yard play not shown to the watcher (same as r45 B01) | 1 | scuff (multiplayer) | owner | OPEN (design question) |
| r77 A01 School entrance hall: lockers and trophy cabinet drawn when facing the exit (2,184 tris, 2 draws) | 1 | lag | hunt loop | OPEN (bounded bake per fixture + pixel proof) |
