# HANDOFF — read this first (one page; updated 4 Dec 2026, day)

## Hunt loop (hourly scheduled task, since 5 Dec 2026)
- Codex hunts (inspection only) on `claude/hunt-codex` (`tools/hunt/round-NN.md`); Claude fixes grade 2-3 on `claude/hunt-fixes` (one PR to main, the owner merges). `tools/hunt/LOCK` = a pass is running (stale after 50 min); `tools/hunt/HANDLED.md` = every find and what was done.
- 5 Dec 00:xx: round 1 handled (stamp 2026120501): dance music files back (they went with the club music in d2002e7), roster labels for club/salon/vet, practice button label. Quick kit: no new fails vs main. Round 2 sent to Codex.
- 5 Dec 01:xx: round 2 handled (stamp 2026120502): furniture held in the placing preview is saved in My stuff (reload lost paid items), vet booking kept for a pet that stayed home, riding lesson no "jump now" while standing, pizza chat no notepad, message card moves off the Tree Park guide. Quick kit: no new fails vs main (B1 = Rosie's bus text on load, in main's own full-kit list). Round 3 sent to Codex.
- 5 Dec 02:xx: round 3 handled (stamp 2026120503): photo re-frames when a pose (Sit) no longer fits, name badges kept out of the photo. Not fixed: pet staying inside counts as "at home" (care rule, owner's call), Dress up card layout, lag finds (job 2). Quick kit: no new fails vs main. Round 4 sent to Codex.
- 5 Dec 03:xx: round 4 handled (stamp 2026120504): café/bakery/ice cream/pizza boards show the real prices, party invitation and party arrow drop when the host's party is gone, Map route out of the level-2 garden back beds, Photographer booking in the Job app (+ badge), no daily recipe you can't get food for (winter pumpkin soup), Little Chef needs a sandwich, mailbox disco text. Not fixed: Map draws the town behind it (lag job), small ones. Quick kit: no new fails vs main. Round 5 sent to Codex.
- 5 Dec 04:xx: round 5 handled (stamp 2026120505): My pets (and the license) in Settings with one pet, beach timetable text (morning bus only on days with no trip), school tap picks the child under the finger, Pet Show scores the paw where it was drawn, wall things can't hang inside each other, bear lock lists healthy weeks. Not fixed: lag finds (job 2), homework retries (grade 1). Round 6 sent to Codex.
- 5 Dec 05:xx: round 6 handled (stamp 2026120506): sale timer no longer replaces other cards, Friends list keeps its scroll, vet booking not lost mid-exam, bob length visible, dark-mode gift name, Ieva's after-hours greeting. Codex's round-5 rechecks were on the pre-fix build: re-check in round 7. Not fixed: lag finds (job 2), toast behind phone (grade 1). Quick kit: no new fails vs main. Round 7 sent to Codex.
- 5 Dec 06:xx: round 7 handled (stamp 2026120507): Velvet Room seat taken by a sitting friend, Calendar on 31 Dec keeps Santa and fireworks with the New Year line, darts button while a dart flies, dark-mode locked gift name (round 6 B02 again). Not fixed: lag finds (job 2), small ones (grade 1). Round 8 sent to Codex after the fixes were pushed.
- 5 Dec 07:1x: Codex round 8 still working (Mafia, dance-off, Friends Lane, clothes/dress-up); its early notes: round 7 fixes pass. Nothing new to fix this pass.
- 5 Dec 08:xx: round 8 handled (stamp 2026120508): Mafia table for someone without a seat (no crash at night, 👀 Close), Clothes Shop won't sell a colour you own, guest stays when the host uses the home mirror, party arrow goes when the host goes offline, Dance! on the disco floor of your storey, home seats taken by a sitting friend. Not fixed: lag finds (job 2), Just me second lane (grade 1). Quick kit: no new fails vs main. Round 9 sent to Codex after the push.
- 5 Dec 09:xx: round 9 handled (stamp 2026120509): a client piece held in Move is kept on reload, a dog from the front yard reaches the agility course, Flower Shop New in! counts for quests and XP, fern/bonsai/lavender count for Flower house, an open bus timetable follows the bus leaving. Not fixed: lag finds (job 2), small ones (grade 1). Quick kit: no new fails vs main. Round 10 sent to Codex after the push.
- 5 Dec 10:xx: round 10 handled (stamp 2026120510): a reload on the photo result card no longer stops photo bookings, vet slot buttons book the time they show, an open chat list shows new messages, the riding guide keeps clear of messages, an open bus timetable's rows follow the bus (r9 C05), dark-mode audio delay number. Not fixed: homework/salon reload restarts, horse feed after the licence (grade 1), lag finds (job 2). Round 11 sent to Codex after the push.
- 5 Dec 11:xx: round 11 handled (stamp 2026120511): buying the second floor clears the stair landing (pieces go to My stuff), a new big house no longer gets the old-save shrink on reload, an open Quest card follows midnight, no update reload while on a swing, the decorating bar fits a sideways iPhone. Not fixed: Bookworm at school, overlapping rugs (grade 1), lag finds (job 2). Quick kit: no new fails vs main. Round 12 sent to Codex after the push.

## 4 Dec 2026 day: the club, made to look great and playable (branch `claude/club-v2`, stamp 2026120409, PR #88, the owner merges; backup `backup-2026-12-04c` = main 62ccced)
- Club models block "the club's own models" in `js/09-mainloop.js` (before `buildMafia`): gramophone, clock, fireplace (teardrop flames, animated, glow), sconce, dartboard, cards/chips, bottles, neon signs, 11 code-painted pictures (MF_PAINT); Codex added mfMChesterfield, mfMBarStool, mfMBoothBench. Each scored by a critic alone in the studio (`/home/claude/w/studio.py` makes contact sheets): 7-8/10.
- Play: sit on any seat (sofa, stools, booths, card chairs; "Taken" when a regular sits there), `mfSitAndBar`; bar menu `mfMenu` (MF_MENU: 6 items, coins, hunger) at the counter or by sitting on a stool. Behind the bar is closed to guests (col). Regulars stand in groups (MF_GRP, MF_SPOTS 7th field) facing each other; one talks (arms), others listen, now and then all laugh; group lines MF_GRPL/MF_BARL. Barman wipes a glass, holds it up when he serves.
- Room light (`mfRoomLight`) hangs over the room you are in. Game lamps via `mfLamps` (lampPool).
- Checks: `tools/mafia` 22/22 (mafiat), bar/sit test 12/12 (2 screens), npcgeo 0 route problems (obstacles now read from L.cols). Paintings: owner asked about free public-domain art (question open: img/ folder outside the 3.0 MB file?).
- Paintings: 5 real public-domain paintings the owner picked (Louis Wain cats x4, Henriette Ronner-Knip kittens) in `img/*.png` (~170 KB, outside the 3.0 MB joined file), loaded only when you enter the club (`MF_ART`, `mfArtLoad`); the code painting shows if a file can't load. Kit runs on one file can't load img/ (fallback).
- Drawer (owner 4 Dec, later): club music, maybe from "The Nine Lives of Er The Cat" soundtrack, https://opengameart.org/content/the-nine-lives-of-er-the-cat-full-soundtrack (check its licence first).
- 4 Dec late: PR #89 (stamp 2026120410): owner's cleanup (no neon signs, no chandelier, no floor/table lamps; wall lamps are real game lamps via mfSconceLamps; game window and game sofa; bigger poker/gramophone tables; piano x1.35), Codex jukebox mfMJukebox. Later the same day the owner removed the music: the jukebox is decoration only, no songs, no music/ folder.
- Waiting on the owner: rebuild the club inside the real building (Apartments by the park, outside 20.2 x 10.5 m; club now 18.6 x 14.6). Plan given: three rooms side by side (Velvet ~9.5x9.8, Back Bar ~5.5x9.8, Card Room ~4.5x5), windows only on outer walls. Questions open: club fills the whole floor behind door 31 or only the back half; go after PR #89 is merged.
- Open: pets can sit right beside you and fill the view when you sit (old G4-205); critic room scores V 7, B 6-7, C 8.
- 4 Dec evening: PR #90 merged (music gone, jukebox decoration). PR #91 open, branch `claude/club-v4`, stamp 2026120412 (not live; live 2026120411): darts room in place of poker (big board MF_DBS 2.4 at y 1.78, chalk scoreboard `mfMChalk`, game `mfDartStart`/`mfThrow`/MFD, P.sit.tg = the action button while seated), simple stools `mfMStool`, order by looking at the barman (`inter` y:1.7, findTarget weighs t.y by pitch), barman wipes with a cloth, booth table `mfMBoothTable` rebuilt simple (rboxGeo, ~1.6k tris). Codex inspections: `tools/club-scuff-codex.md` and `-2.md` on branch `claude/club-scuff-codex` (pictures there). Fixed from them: 01-06, 08, 10-11, 13, 15-17, N01-N03, N05, N08; Mafia phone panel starts below the round buttons and scrolls. Tests in /home/claude/w: mafiat 22, bartest 12, darttest 12, npcgeo 0, n01test (stand-up spots, dart in flight, wide miss, lamp glide).
- Left for later (Codex IDs): 07 panel covers right seats (goes into the Mafia redesign), 09 big regulars' arms in the booth table, 12 square table collider, 14 small, 18 score only on the side wall, 19-21 small looks, N04 regulars pop at 0.75 m, N06 iPad action button under the panel (panel Leave works), N07 phone hides the talk log, N09 bubbles overlap on phone, N10 phone order menu close scrolls away, N11 small vote tiles, N12 seam on the booth cap.
- Owner 4 Dec 20:18: floor plan stays as it is (drop the rebuild). Mafia "no menu" redesign: YES, build it on a new branch from main after #91 is merged (`claude/mafia-nomenu`). Agreed plan: at the table during a game the view is locked at your seat (facing the table); tap/click a person to pick them (night action, vote), a ring under them and an icon over the head; votes show as small voter tokens over the person voted for; at night your own eyes close (eyelids over the screen) unless your role is awake, and awake roles see the others with eyes shut; talk = 4 big emoji buttons (no phrase lists); as little text as possible (a small top bar: phase icon, timer); short scenes for dawn and the verdict (the existing banners). Skip: the owner didn't answer; keep it as a small 🙅 button. Fixes Codex 07, N06, N07, N09, N11 on the way. Effort: max (new system, multiplayer).

- 4 Dec 23:20, owner playing the live club (stamp 2026120412). PR #92 (`claude/club-peers`, stamp 2026120413): friends standing in the club, salon and vet were never drawn (presence positions past |x| 2000 were thrown away in js/03-game.js line ~1730; club ox 5200, salon 4100, vet 4500); now < 20000. Full check started 23:25 (`/tmp/kit2/fullpeer.log`), merge after it shows no new fails vs main (main's own fails, full kit 4 Dec: B1 C1 C2b C3 C4 N10 N16 N26 N32 N33 N35 N36 N37 N39 N41 P3 P9 P11-P15 P19 P29 P36 T1-T4 W1; P16/P26 can time out on a busy machine, rerun alone).
- NEXT JOBS (owner, 4 Dec 23:19-23:21), in this order:
  DONE 5 Dec night (this chat): PR #93 (Mafia no-menu + dance music restored + partner on score screen; full check OK, waiting for "merge 93"), PR #95 on top of it (pet dance seen by friends, golden teddy/trophy sparkles, Christmas tree glows on bulbs, no lamp blobs; full check OK). PR #94 = the hourly hunt loop (scheduled task "Cozy Town bug hunt loop", Codex chat 6b12b652). Owner question open: violet outlines (INK is dark violet by design) keep or near-black? Lag: measured town ~450k tris/frame (Codex tools/hunt/round-01.md on claude/hunt-codex has the table); no real-GPU repro here.
  1. DONE 5 Dec (branch claude/mafia-nomenu, stamp 2026120414): Mafia without menus. mfPlay/mfGameOn/mfPick/mfEmo/mfShutEyes in js/09-mainloop.js; css 'the Mafia game without menus'; test tools/mafia/check-mafia-nomenu.py (29 checks, FORCE_M=1 makes you Mafia). Leftover small: on a sideways iPhone bubbles of far speakers can still touch the pill; game-over still uses the old panel.
  (old line) Mafia "no menu" (approved, see the plan line above). Owner is angry it is not in yet: "eyes not closing", "menu still there", "view not frozen". Notes for the build: hide #mfUi while body.mfPlaying (keep it for lobby/gather/end); a small top pill (phase icon + timer) and a bottom row of 4 emoji talk buttons (from MF_PH: 👉 Accuse needs a target, 🛡️ Defend, 👍 Agree, 🤔 Doubt; ghosts: 👻), Ready (day), 🙅 Skip (vote), 🛑 End (host); pick by tapping a person: project each L.seats[i] head (y 1.5) to the screen, nearest within ~70 px; on PC no pointer lock while mfPlaying (pointer lock is asked in js/03-game.js ~2546, mlCan()); view lock: each frame in mfTick while seated and playing set P.yaw to face the table centre, pitch ~-0.28; tags over heads (#mfTags, projected like mfBubbles): ring/🎯 on your pick, 🗳️ voter tokens over the voted person, 👻, 🎩 partner, detective ✅/🎩; night: if your role sleeps (town) or ghost-not, CSS eyelids close over the screen; awake roles (mafia, doctor, detective) see the others with eyes shut: heads are baked (bakePerson) so add skin-coloured lid meshes to p.head (regulars L.npc[i], skin MF_BOTS[i][1]; peers a.av.head) and show them at night. Update tools mafiat (22 checks use the panel buttons via mfAct, fine) and add checks for tap-pick, lock, lids.
  2. Lag + light (owner: "lagging, lower triangles in the whole area", "lighting scuffy: lit somewhere, not elsewhere"). Measure first (renderer.info triangles and draw calls per room, fps in the harness at iPad size), cut the club's triangles hard (piano, jukebox, benches, fireplace, gramophone, paintings frames, people), and replace the one gliding room PointLight + 4-nearest lamp pools with an even, fixed light per room (no light that moves or switches with you). Kit E1/N40/P19 must still pass.
     Owner 23:22 (picture of the jukebox): "too many details, paint those details instead of making them". So small parts become painted canvas textures on simple shapes: jukebox grille, buttons, record stack and turntable; bench tufting and mouldings; piano keys; fireplace bricks; frames. Same everywhere in the club.
  3. Darts: difficulty and 2 players with a scoreboard. NEW: give the owner a short plan first and wait for OK (my draft: Easy/Normal/Hard = wobble .03/.06/.10; 2 players take turns at the line, 3 darts each, 3 rounds, the chalkboard shows both names and totals, the winner gets a cheer; online through presence like the Mafia stamp; vs a regular when alone).
  4. Owner's play-test bugs, 4 Dec 23:22-23:30 (his pictures, private page: https://claude.ai/artifact/Y3b3qYtnfREwkx7e9oGfov ; keep them out of this public repo, they show family names); fix each, check like a player:
     a. Lag on his desktop PC even outside in town (not only the club). Measure fps and triangles in town at night with the winter look, Christmas tree and lamps; find what got heavy recently (snow, lamp pools, tree lights).
     b. Dance-off together with a friend (2 players): no music at all (the volume slider shows 70). Practice alone was fine earlier.
     c. Dance-off score screen with 2 players: only YOU stand on the floor; the friend (winner Isabella) is missing from the scene.
     d. When she dances with her pet (pet practice), the other player does not see the pet; and her name tag sits on her head under the disco ball.
     e. The big teddy bear (furniture) looks bad: lumpy, faceted, stray grey slivers sticking out of it, a fat outline; the trophy next to it has the same stray slivers. Remake both clean.
     f. Outlines in her house look violet, not the usual dark ink (pink room, night light): check the outline colour under coloured lamp light / the room's light.
     g. The town Christmas tree: the lights are not put on correctly: big glowing blobs float off the tree and in front of it, bulbs sit off the cone. Put the bulbs on the tree surface, keep glows small.
     h. Street lamps at night have big green/red/yellow glow blobs around the head (the Christmas light glows leaking onto lamps?). Lamps should have their one warm glow.

## 4 Dec 2026 night (owner away: "build all the shit I asked for today"): one PR from `claude/tonight` (stamps 2026120403-06), merge is the owner's
- 🎩 Mafia (`js/09-mainloop.js`, block "MAFIA: the Velvet Room", before boot): flat 31, floor 3, apartments by the park (`mfDoor` in 02-world: APT.b 'ap3', f3 d1; a delivery or decorating job there wins).
  Room `mafia` (makeLoc ox 5200). Table of 7: real players in the room + regulars (MF_BOTS). Roles 2 Mafia, Doctor, Detective, 3 Townsfolk, seeded by game id. Phases on realMs (MF_T): roles 9, night 30, dawn 7, day 50, vote 22, verdict 7 s; all acted = 3 s.
  The starter is the host: sends `st.mf` (seats, phase, events, bot chat, detective checks) via hpStamp/hpFields; others send `mf` {g,j,np,vt,rd,c}. Host leaves = game ends. Phrases MF_PH (9 tabs, ~95; {p} = pick a player). Ghosts: Ghost tab only. Coins 20 win / 5 lose, 3 games a day (S.mf).
  Check `tools/mafia/check-mafia.py` (2 players + 5 regulars, full game): 18/18 on 4 screen shapes. Viewer rounds 4: mood 7, playability 8.
- 🐾 Dance practice in the game: song screen row "Practise with" (pets in the room, not horses) or Just me. No Dance Buddy person (bot logic stays, its body is off the scene); a pet = perfect plan, hops beside your dancer (`dnPetPose`); alone = no events. Only your score (body.dnPractice hides the bar; one result card). The test page keeps the Buddy. Check `tools/dance-lab/tools/check-dance-pet.py` 9/9; dance songs check 22/22.
- 🗺️ Big map badges (Codex commit 80aa4a7 + Claude fix): badges outside each roof on the door side, names and friends' names never over roofs; corner map without badges (705d344). Check `tools/map/check-map-badges.py` 12/12.
- 🛍️ Home shop (`renderCatalog`, 04-panels): SHOP_CATS 13 tabs + New in!, shelf cards with `thumb()` pictures (colour per piece `shopCol`), detail view. Check `tools/shop/check-home-shop.py` 12/12. Critic 7.5/10 (owner wanted 10: more rounds open).
- Quick kit run on the joined file: see the PR. Not verified: real devices, real friends playing Mafia together.


## 3 Dec 2026: two songs + song screen + vote spinner (PR from `claude/dance-songs`, stamp 2026120301) - owner: build the spinner too (1b), skip the full check (2)
- Songs: Alley Cat + Week 34 Piecemeal (owner's 🕺 pick; Collected loop). Piecemeal made like Alley Cat: `tools/dance-lab/tools/build-song.py piecemeal music-src/piecemeal.ogg` (DANCE_SCALE=6),
  charts `chart3.py` (DANCE_HOLD_FLOOR=.3; Alley Cat's charts come out identical). In the game: `DN_SONGS`/`DN_PM_LOOP`/`DN_PM_CHARTS` (09-mainloop); round ids `beat7`+song+speed+level+`-`;
  a partner below DN_SONG_BUILD (2026120301) gets Alley Cat on the old ids. Piecemeal ("Sweet") still uses the Funky moves (no Sweet style yet).
- Flow: Dance! -> who card (Practice with Dance Buddy / each friend here) -> song screen (`dnSongScreen`, hear a bit, Easy/Hard; Settings › Dance level removed) -> Ready.
  Friend on this version: ask (`vote-` id, st ask, `vt`,`pk`) -> card -> guest song screen (st pk) -> guest Ready (st vote, pk) -> asker spins (`dnVote`, seeded, never 3 in a row per partner) and sends `sp` -> `#dnSpin` 4.5 s -> 3-2-1.
  Practice in the game = the test page's bot (`dnTestRound(f,pick)`, `dnSolo()`), no coins. Score screen: Again (same song+level) / Other song / Done.
- Checked: `tools/dance-lab/tools/check-dance-songs.py` (kit harness, 3 test players incl. one on the old live game): 22/22 PASS; split check PASS; picture viewers on iPad/PC/iPhone, light+dark.
  Owner skipped the full check. Kit line N39 (party4.py) still expects the old Dance! flow (Dance! -> straight to the friend's card): rewrite it before the next full check (old -> new listed).
- Not done: high-score tables, songs 3-4 (not picked), a Sweet dance style. Not verified: real devices, real two players, how Piecemeal feels.

## (done 3 Dec, see above) song selection + the whole way into the dance (owner's decisions, 27 Nov 2026)
- Owner's verdict on the dance test: 8/10, "very good"; mapping can get more precise later.
- Live main: #64 (2026112702) and #77 (2026112703, phones: no corner map, 🗺️ chip opens the big map). Backups backup-2026-11-27c/d.
- Flow: Dance! spot → practice alone (Dance Buddy bot) or invite a friend → both pick song + level (Easy/Hard) → screen shows both picks, a pointer ticks between them faster/slower → random pick ("boom"); one player's pick can win at most 2 times in a row (3rd time the other's pick wins) → 3-2-1 → dance → score screen: Again / Other song / Done.
- Practice is always possible (also with friends around); practice rounds give no coins.
- Global high-score table per song (open questions: split by Easy/Hard? do practice rounds count? ask after the owner picks songs).
- Songs: 4 to start, picked by the owner with the 🕺 button on "Pick the Music" (https://claude.ai/artifact/TrHuYLAzRNLuAykyYJTxq8, database collection `dance4`; Yes picks in `picks`). Page now plays only the artists' own files (no AI-made long drafts; 4 songs got their full file: Hella Bumps 0:59, Ludum Dare 0:59, Talking Cute 2:32, Dance Field 0:55). Tallbeard songs are short loops (14-35 s); Week 30 has Rough + Smoov (most likely all he made; zip not kept). Owner does NOT want AI-made music.
- Round length: decide with the owner after the 4 songs are picked. Each song needs very good mapping (chart3.py pipeline, per-song checks).
- Settings › Dance level moves into the song screen (one place to choose).
- Older-version partners keep getting Alley Cat (round-id prefixes by a.v).
- Plan is agreed in outline, not built. Start: read the owner's 4 picks from `dance4`, then a short plan with the song-screen mockup.

## Dance branch `claude/dance-pass` (27 Nov 2026, stamp 2026112720) — test copy only, NOT live
- Live main is PR #64 (2026112702). PR #77 `claude/phone-map` (no corner map on phones, 🗺️ chip opens the big map, kit N26 rewritten) waits for the owner's "merge #77".
- This branch (worktree was /tmp/dfx) = Codex dance work + owner picks: arrows fall down, see-through, pass through; flashy floor/rays; score screen = banner + one card per dancer (`dnResultCards`, CSS at the end of css/style-1.css, "🏆" comments); camera = soft push on each bar (`fx.push`), no tilt.
- Charts: `tools/dance-map/chart3.py <loop.json> <steady|fast> <easy|hard> <mp3>` → `DN_CHARTS6` (rows [t,lane,double,hold s]). Round ids `beat6{n|s}{e|h}-` when the partner's version ≥ DN_HOLD_BUILD (2026112720), else beat5 as before. Starter picks via SET.danceEasy (Settings › Dance level). Holds: `dnRelease`/`dnHoldDone`, 10 pts/s, early let-go = What?, wire field `hb` keeps hold points apart from hit points.
- Checked: autoplay holds complete, early release = What? + combo 0, touch lift releases, Easy/Hard/old prefixes (photo tools in /home/claude/w/dance-photos: dp5 score screen, dp7 holds, dp8 prefixes). NOT run: the kit on this branch, two real players.
- To go live later: rebase on main, stamp above live, full check, owner's merge.

## Where things stand (25 Nov 2026)
- **Live: `main` = the merge of pull request #34, stamp 2026112504, joined game 2,463,690 bytes.** Backups: `backup-2026-11-25` (c974534), `backup-2026-11-25c` (ad8827f, main before #34).
- Merged in the night of 24-25 Nov: #29 Pet Shop taller top floor + painted windows in all interiors; #30 house paint works and costs 150 coins, friends see the colour, calm duck and owl;
  #31 Tree Park parkour obby in town; #32 horses ride anywhere and walk home in groups; #34 friends (accept, remove, block), texts, voice calls, world chat.
- **#34 rests until the owner pastes the new Firebase rules** (`tools/social/FIREBASE-STEPS.md`, rules `tools/social/firebase-rules.json`): until then the Friends app says "Coming soon".
  Its tests: `tools/social/` (rules_test.js 138, logic_test.js 34, sdk_shapes.js 13, test_social.py 109). **Pull request #33 (another version of the same) must NOT be merged**: with its rules
  a stranger can become a child's friend and read texts (the comment on #33 has the list).
- First full check of main after #30-#32 (655069d, 25 Nov): nothing new broken. Open and older than that night: P8, P9, P29, P36 FAIL the same on ffeb0b3 (cause not found; P9/P29/P36 compare
  with an "older version"); C4: the mini-map button overlaps its zoom buttons on iPad landscape (a player can see it); the pfu stage's lines P11-P24 fail as a "Page.goto timeout" cascade
  inside the stage and PASS alone (`PFU_ONLY=`); P25 breaks at page `p25-A-new-0` on this kind of machine (kit problem); P19 needs a GPU.
- Kit commit ad8827f (C2b and P17 rewritten for the park in town) went straight to main by mistake (kit files only). Push with `git push origin HEAD:refs/heads/<branch>`, never a plain `git push`
  from a branch made from `origin/main`.
- Not verified on real devices: everything from that night (iPad Safari microphone and sound for calls, real Firebase rules, speed with the obby in town, how the horses and the waddle feel).
- Music: the pick page "Pick the Music" has play buttons for all 49 songs; only Yes picks go into the game later, as separate files (see FOREMAN.md).
## Where things stand (27 Nov 2026)
- **Live: `main` = b6c97f8 (PR #63, stamp 2026112620, 26 Nov 22:2x)**: lamps (colour light, night dimming, 4 ceiling lamps), My stuff tab, sell 50%, recolour 10 coins, CozyCoin font,
  mini-map tidy, dance-off to slice 12b + Windows shader fix. Owner skipped the full check. Backup: `backup-2026-11-26` (= main before #63).
- **Branch `claude/fix-mm-cards` = PR #64 (not merged, stamp 2026112701)**: − + font fix, sell chip/card names; bus news as texts from Rosie (`rosieBus` in 02-world), no "Next bus" pill;
  notepad hidden (`#pad{display:none}`, data kept); `dnLeave` resets camera zoom/fov (the "wide glitch"); phones sideways only (`ROT` shim at the top of 00-core: turns body,
  innerWidth/Height, clientX/Y, getBoundingClientRect, elementFromPoint, matchMedia and @media/vw-vh rules); compact sideways-phone bars + 🗺️ fold chip (`#bFold`, 08-hud) + joystick left.
  Kit harness `center()` maps taps for ROT (in /home/claude/w/gh4 and rel2 copies; put it into the kit zip and list it old → new). Full check running in /home/claude/w/rel2.
- Dance: ChatGPT (Codex chat, local) builds slice 13 on `chatgpt/dance-game` (arrows pass through, judgements by the dancer, dude..., disco + night, beat bounce). Check it in the owner's Edge.
- Dance Map maker live at `dance-map/` (+ `tools/dance-map/analyse.py`, librosa): the game does not load maps yet. Owner maps the cat song to show the style.
- Shop icons: mock (3D thumbs on round pads) shown; owner wants "simplified drawing of a 3D picture" - waiting a/b/c. Shop look: tabs by kind (picked a).
- Emoji set same on every device: asked, no answer. Pet shadows thrown far from pets (floating snake): not fixed. Nibbles tag over the run button on iPad: not fixed.
- **Next job: the easel (owner 27 Nov, "go")**. Plan: buyable item `easel`; tap → drawing card (8 colours, 3 brushes, eraser, undo, clear, done); a drawing = small JPEG
  (256x192, ~10 KB) kept in the save (cap 12, oldest asked before delete); a "Framed drawing" wall item showing it (canvas texture); send to an online friend through the
  texts (#34: only after the owner pastes the Firebase rules; size cap; arrives in My stuff). Effort max (saves + online). Red-team the plan first.

## Older (2 Nov 2026 and before)
- **Horses in town** (24 Nov, branch `claude/horse-town`, stamp 2026112497+): ride anywhere in town (door = "horses wait outside"; the lesson stays at the farm);
  a horse let go walks home on pavements/zebras/park paths/farm roads (`HN` block in `js/03-game.js` after `RIDE_POSE_X`: 0.5 m walk map + one way-home field,
  built a few ms a frame in town; walk = fixed 0.1 s steps from the record [horse,x,z,time], sent online as presence `rh`), groups of near horses (2 wide, single
  file at zebras). The only town-farm way is the x -50 road's end between the farm walls (`hnMouth`, crossed like a zebra). Proof: a ride-into-town script (outside the repo).
- **Speed (24 Nov, branch `claude/perf-1`, stamp 2026112496, pull request "Speed: less lag on weak devices")**: exact faster ground fix for pets and animals (`boxIn`),
  hidden places skipped in the per-frame matrix update (`scene.updateMatrixWorld` in `boot`), Ieva's brush (an undefined store that made all later vector maths make garbage),
  auto speed steps `AQ`/`AQ_STEPS` in `09-mainloop.js` (pixel ratio 2 -> 1.5 -> 1.25 + 1024 shadows + small things cast none -> 1 no shadows -> far things hidden at 130 m; key `cozytown-q`;
  off in test browsers (`navigator.webdriver`) unless `window.__aqTest`; tapping Pretty resets). Measure scripts: `tools/perf-wip/`. Real devices NOT VERIFIED.
- Live: `main` = a47bb1a (pet update 1, stamp 2026102902). Backups: `backup-2026-10-31`, `backup-2026-11-01`, `backup-2026-11-02` = main a47bb1a
  (kit A2 wants a backup branch dated today: make `backup-YYYY-MM-DD` from main on the day of a check).
- **Pets and Farm Update (PFU)**, branch `claude/exciting-feynman-ea1031` (stands in for the run doc's `pfu` branch): all 6 stages built (economy, night skip,
  morning bus, hats; pet brain, food, vet booking; yards and gear; vet station, big-needs pets, 3-floor Pet Shop; Pet Show and animal license; the farm,
  horses and riding), 4 picture passes fixed. Stamp **2026110206**, joined game **2,339,970 bytes** (limit 3.0 MB). **State: ready for the pull request**
  (the foreman opens it; the owner merges). Never push to main.
- Full check (2 Nov, `--full`, stamp 2026110205): 132 PASS; FAIL P19 (allowed: no GPU here), P36 and T1-T4 (iPhone, PC; T1 iPad). Reruns: **T1-T4 PASS on all three
  screens** (timing: they ran after game 20:00), **P36 PASS alone twice**. Picture pass 4 changed only the jump view and when Ieva says her pets line; quick kit after it:
  **90 of 91 PASS** (only P19). check_split S1-S4 PASS. Details, every FAIL and every leftover mark: `tools/PFU-REPORT.md` section 11.
- **Still open for the owner**: P19/P25 on the real iPad; `tools/PFU-TRY-IT.md` (try it for real: Karolis and Izabele); Sonnet viewers on the 12 retakes of picture pass 4
  (the foreman's scratchpad `pics-fix4/` + `list.txt`); the cows are the book's picked blocky model (grade 1, models frozen).

## Read first
1. `CLAUDE.md`, this file. 2. `tools/PFU-REPORT.md` (sections 1-11: checks, rewrites, marks; section 12: every stage's code notes: save v2 names, night skip `CLK.sk`/`gameMs()`,
pet brain, yard/gear, vet, big pets/`PACKM`/`packBuild`, Pet Show, farm). 3. The run doc `kit/kits/pfu-night-run.json` and briefs in `kit/entries/` (book copies; `kit/README.md`).

## The split game and checks
- Edit `js/*.js`, `css/`; the stamp `const COZY_BUILD=` stays inline in `index.html`.
  1. `python3 tools/split/split.py join . <dir>/github-new.html --edited`; live = join of a main checkout (`git worktree add <dir> a47bb1a`).
  2. Kit: `python3 tools/kit-v7/make_v7.py` (rebuilds `cozy-check-v7.zip`), unzip, `strip_online.py` both files, run `cozy_check2.py --live-claude ... --new-claude ...
     --live-web ... --backup <live> --backup-title backup-YYYY-MM-DD --only files,counts,saves,night3,run4,pfu` (quick kit, ~75 min) or `--full` (~140 min).
  3. `python3 tools/split/split.py split <bundle> .` 4. `tools/split/check_split.py --site . --tested ... --live ... --three <kit>/cozycheck/three-r128.min.js`.
- PFU kit lines: `tools/kit-v7/pfu.py` (stage `pfu`; `PFU_ONLY=P36` runs some with `--only pfu`). Fixtures: `tools/check-fixtures/save-pfu*.json`.
- P2, P9, P29, P35, P36 need PFU_OLD_WEB=<join of a47bb1a>; B1 accepts a new friends key for a save that had none (25 Nov, owner's OK). New line B3 (`tools/kit-v7/sockey.py`): the friends key
  is made once and kept. Fixture `save-soc1-friends.json` (key, 2 friends, 1 blocked) comes with `save-soc1-friends.online` (its friends' threads for the test database).
  Pictures: `tools/pfu-wip/shots_pfu.py <kit>/cozycheck <joined> <out>` (`ONLY='farm,...'` for some scenes). Playwright 1.63.0.
- **Kit timing**: the teacher stages (T1-T4) play on the real one clock (a game day = 15 real minutes); classes come only at game 8:00-20:00. A stage that starts late
  in the game day fails with 'no message from the school came'. Rerun it alone just after game 8:00 (game time = clockAt(Date.now()): 8:00 is 252.9 s into each
  900 s day counted from 1 Jan 2026 UTC); a stopped run continues with the same command (finished stages are skipped).
- Run nothing heavy next to a check (N13/N15/P25 fail on timing alone).

## Open / not verified (all in `tools/PFU-REPORT.md` 6, 11, 12)
- Real iPad: P19 (30+ fps, 2 players) and P25 (first load); C1-WK, F3 (after upload), G (real devices, sounds, friends together).
- Older items stay open: G4-205/222, G4-279, G4-285, run 4's 15 grade-1 marks (`tools/RUN-4-REPORT.md`).
- Kit v7 changes 27 Nov (in `cozy-check-v7.zip`, old → new): N35 "Notepad switch: off hides it, on brings it back" → "Notepad gone (owner 27 Nov): never shown, no Settings switch, pages kept";
  N41 "the pill shows the next bus with its weekday" → "Rosie texts the next bus with its weekday at the stop"; P3 "the pill" → "Rosie's text at the stop"; N36 ceiling lamps built for a 3.2 m room
  (same 3.2 m limit); harness `center()`, `book_swipe` and C3's joystick drag map their touch points for an upright phone (ROT); harness can serve `music/` from `COZY_REPO` (off by default: the dance
  clock then waits on real audio and N39 hangs).
