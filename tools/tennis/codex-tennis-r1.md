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
