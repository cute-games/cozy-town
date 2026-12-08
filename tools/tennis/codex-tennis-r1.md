# Codex job: Tennis with friends (round 1)
Branch: `claude/tennis-codex` (from main f2fb157). Claude reviews each round here (kit, play-tester, photographer, critic) and writes the next round's file.
Read CLAUDE.md and HANDOFF.md first. Rules: edit js/ and css/ only; one commit per item; no COZY_BUILD stamp, no ?v= hashes, no dance-test copy (Claude does those at merge); no Math.random for anything shared (use the shared clock, data sent online, or a seeded hash); old saves and old game versions keep working; test data named ZZTEST; never push to main.

Today: the beach (js/02-world.js about lines 1077-1230: tnS, coachTalk, TN, updTennis, #tnHud) has one court where you rally against Coach Sunny.

Owner's ask: make tennis something you can really PLAY - with a friend or with NPCs - fun and responsive for the player, and good-looking for the player AND for people watching.

1. Match vs a friend in the shared room: two players take the two court ends, other players can watch. Ball and score agree on both screens (one player owns the ball and sends each hit; results come from that data + a seeded hash). Copy how football / dance-off / darts already sync online and use the same Firebase path style. Older game versions must ignore the new data without errors.
2. Match vs NPC: Coach Sunny stays; add easy / medium / hard (or a friendly NPC opponent if it fits the existing pattern). First to 5 points (or the existing scoring if there is one); a clear winner moment and a small coin reward like other minigames.
3. Feel: clear timing window and visible aim; works with iPad touch AND PC keyboard; hit sound and a little feedback (squash, dust, trail); score readable on iPhone, iPad and PC. Nothing laggy or unfair.
4. Looks: court, net, racket swing and ball trail look good from the player's eyes and from a spectator standing beside the court; light and dark mode.
5. Speed: no new lag (the beach's triangle count at most +10%); keep it cheap on iPad.

Deliver: commits on this branch, pushed; a short tools/tennis/codex-result-r1.md (what changed old -> new, how to start a friend match, what you could not test).

## STYLE RULES (must follow; Claude rejects anything that drifts)
Match the game, do not invent a new style. Before writing code, read the existing tennis code AND the football duel mode in js/03-game.js (fbFree, fbEnd, fbHudOff, FB.mode 'duel'/'team', the #fbHud) - the friend match must copy football's duel flow: how players join, how the HUD shows, how it ends, how online data is sent.
- 3D: only the game's helpers from js/00-core.js (box, cyl, sph, cone, rbox, toon, mat, the OL ink outline, bake). Toon colours from the existing beach/tennis palette. No new materials systems, no textures, no shaders, no post effects.
- UI: the existing panel and HUD classes (openPanel with class="who"/"line"/"row"/"note", buttons "btn mint"/"btn white", the #tnHud and #fbHud pattern). No new CSS look: new rules must reuse the existing variables, fonts, radii and shadows. Short kid-friendly text with an emoji, like Coach Sunny's lines.
- Feedback: existing SFX.* sounds, toast(), floatText(); coins like the tennis code does now (S.coins += , SFX.coin(), change()).
- Saves: new data only under S.tennis; old saves without it must load.
- Nothing extra nobody asked for (no new menus, shops, settings screens).
